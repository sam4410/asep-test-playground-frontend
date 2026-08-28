import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { useAuth } from '@clerk/expo';
import { Invoice } from '../types';
import Constants from 'expo-constants';

const FeatureScreen = () => {
  const { userId } = useAuth();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await fetch(`${Constants.expoConfig?.extra?.apiUrl}/invoices`, {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
          },
        });
        if (!response.ok) {
          throw new Error('Failed to fetch invoices');
        }
        const data = await response.json();
        setInvoices(data);
      } catch (err) {
        setError("An error occurred while fetching invoices.");
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchInvoices();
    }
  }, [userId]);

  const handleDeleteInvoice = async (invoiceId: number) => {
    try {
      const response = await fetch(`${Constants.expoConfig?.extra?.apiUrl}/invoices/${invoiceId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${await getToken()}`,
        },
      });
      if (!response.ok) {
        throw new Error('Failed to delete invoice');
      }
      setInvoices(invoices.filter(invoice => invoice.id !== invoiceId));
    } catch (err) {
      setError("An error occurred while deleting the invoice.");
    }
  };

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text style={styles.error}>{error}</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Invoices</Text>
      <FlatList
        data={invoices}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.invoiceItem}>
            <Text style={styles.clientName}>{item.client_name}</Text>
            <Text style={styles.amount}>${item.amount}</Text>
            <Text style={styles.status}>{item.status}</Text>
            <Button title="Delete" onPress={() => handleDeleteInvoice(item.id)} />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F6FBFA',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F2624',
    marginBottom: 16,
  },
  invoiceItem: {
    padding: 16,
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderColor: '#DCEFEC',
    borderWidth: 1,
  },
  clientName: {
    fontSize: 18,
    color: '#0F2624',
  },
  amount: {
    fontSize: 16,
    color: '#5C7A76',
  },
  status: {
    fontSize: 14,
    color: '#0D9488',
  },
  error: {
    color: '#DC2626',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default FeatureScreen;