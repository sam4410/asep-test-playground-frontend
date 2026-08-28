import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuth } from '@clerk/expo';
import Constants from 'expo-constants';
import { Invoice } from '../types';

const API_BASE = Constants.expoConfig?.extra?.apiUrl ?? 'http://localhost:8000';

const AddInvoiceScreen = () => {
  const { getToken } = useAuth();
  const [clientName, setClientName] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddInvoice = async () => {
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
        body: JSON.stringify({
          client_name: clientName,
          amount: parseInt(amount, 10),
          status: 'unpaid', // Default status
        } as Invoice),
      });

      if (!response.ok) {
        throw new Error('Failed to add invoice');
      }

      // Reset form fields
      setClientName('');
      setAmount('');
    } catch (err) {
      setError(err.message);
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
        placeholder="Client Name"
        value={clientName}
        onChangeText={setClientName}
      />
      <TextInput
        style={styles.input}
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />
      <Button title="Add Invoice" onPress={handleAddInvoice} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F6FBFA',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F2624',
    marginBottom: 20,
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
    width: '80%',
    marginBottom: 16,
  },
  error: {
    color: '#DC2626',
    marginBottom: 20,
  },
});

export default AddInvoiceScreen;