import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuth } from '@clerk/expo';
import Constants from 'expo-constants';
import { Invoice } from '../types';

const API_BASE = Constants.expoConfig?.extra?.apiUrl ?? 'http://localhost:8000';

const InvoiceListScreen = () => {
  const { getToken } = useAuth();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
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
      const data = await response.json();
      setInvoices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#0D9488" size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: Invoice }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.client_name}</Text>
      <Text style={styles.body}>Amount: ${item.amount}</Text>
      <Text style={styles.body}>Status: {item.status}</Text>
    </View>
  );

  return (
    <FlatList
      data={invoices}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ paddingBottom: 32 }}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F6FBFA',
  },
  card: {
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
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0F2624',
  },
  body: {
    fontSize: 14,
    fontWeight: '400',
    color: '#0F2624',
    lineHeight: 20,
  },
  error: {
    color: '#DC2626',
    marginBottom: 20,
  },
  separator: {
    height: 1,
    backgroundColor: '#DCEFEC',
  },
});

export default InvoiceListScreen;
