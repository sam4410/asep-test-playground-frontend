import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import Constants from 'expo-constants';
import { useAuth } from '@clerk/expo';
import { ApiResponse } from '../types';

const API_BASE = Constants.expoConfig?.extra?.apiUrl ?? 'http://localhost:8000';

const InvoiceListScreen = () => {
    const { getToken } = useAuth();
    const [invoices, setInvoices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchInvoices = async () => {
        setLoading(true);
        setError(null);
        try {
            const token = await getToken();
            const response = await fetch(`${API_BASE}/invoices/`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (!response.ok) {
                throw new Error('Failed to fetch invoices');
            }
            const data: ApiResponse<any[]> = await response.json();
            setInvoices(data.data);
        } catch (err) {
            setError('An error occurred while fetching invoices. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInvoices();
    }, []);

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator color="#0D9488" size="large" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        );
    }

    const renderInvoiceItem = ({ item }: { item: any }) => (
        <View style={styles.invoiceCard}>
            <Text style={styles.invoiceTitle}>{item.title}</Text>
            <Text style={styles.invoiceAmount}>${item.amount.toFixed(2)}</Text>
            <Text style={styles.invoiceStatus}>{item.status}</Text>
        </View>
    );

    return (
        <FlatList
            data={invoices}
            renderItem={renderInvoiceItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContainer}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
    );
};

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F6FBFA',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F6FBFA',
    },
    errorText: {
        color: '#DC2626',
        fontSize: 16,
    },
    listContainer: {
        paddingBottom: 32,
    },
    invoiceCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 8,
        elevation: 3,
    },
    invoiceTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#0F2624',
    },
    invoiceAmount: {
        fontSize: 16,
        fontWeight: '500',
        color: '#0F2624',
    },
    invoiceStatus: {
        fontSize: 14,
        fontWeight: '400',
        color: '#5C7A76',
    },
    separator: {
        height: 1,
        backgroundColor: '#DCEFEC',
    },
});

export default InvoiceListScreen;