import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuth } from '@clerk/expo';
import Constants from 'expo-constants';

const API_BASE = Constants.expoConfig?.extra?.apiUrl ?? 'http://localhost:8000';

const AddInvoiceScreen = () => {
    const { getToken } = useAuth();
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [status, setStatus] = useState('unpaid');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async () => {
        setLoading(true);
        setError(null);
        try {
            const token = await getToken();
            const response = await fetch(`${API_BASE}/invoices/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ title, amount: parseFloat(amount), status }),
            });
            if (!response.ok) {
                throw new Error('Failed to create invoice');
            }
            // Optionally reset the form or navigate back
            setTitle('');
            setAmount('');
            setStatus('unpaid');
        } catch (err) {
            setError('An error occurred while creating the invoice. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add Invoice</Text>
            {loading && <ActivityIndicator color="#0D9488" size="large" />}
            {error && <Text style={styles.error}>{error}</Text>}
            <TextInput
                style={styles.input}
                placeholder="Invoice Title"
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={styles.input}
                placeholder="Amount"
                value={amount}
                keyboardType="numeric"
                onChangeText={setAmount}
            />
            <View style={styles.buttonContainer}>
                <Button title="Create Invoice" onPress={handleSubmit} disabled={loading} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F6FBFA',
        padding: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#0F2624',
        marginBottom: 24,
    },
    input: {
        borderWidth: 1,
        borderColor: '#DCEFEC',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
        backgroundColor: '#FFFFFF',
        color: '#0F2624',
        width: '100%',
        marginBottom: 16,
    },
    buttonContainer: {
        width: '100%',
    },
    error: {
        color: '#DC2626',
        marginBottom: 16,
    },
});

export default AddInvoiceScreen;