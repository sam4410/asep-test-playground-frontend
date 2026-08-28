import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useAuth } from '@clerk/expo';
import Constants from 'expo-constants';

const AddInvoiceScreen = () => {
  const { userId } = useAuth();
  const [clientName, setClientName] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('unpaid'); // Default status

  const handleAddInvoice = async () => {
    if (!clientName || !amount) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    try {
      const response = await fetch(`${Constants.expoConfig?.extra?.apiUrl}/invoices`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${await getToken()}`,
        },
        body: JSON.stringify({
          client_name: clientName,
          amount: parseInt(amount, 10),
          status,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to add invoice');
      }

      Alert.alert('Success', 'Invoice added successfully!');
      // Reset form fields
      setClientName('');
      setAmount('');
      setStatus('unpaid');
    } catch (err) {
      Alert.alert('Error', 'An error occurred while adding the invoice.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Invoice</Text>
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
        keyboardType="numeric"
        onChangeText={setAmount}
      />
      <Button title="Add Invoice" onPress={handleAddInvoice} />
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
  input: {
    height: 40,
    borderColor: '#DCEFEC',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
});

export default AddInvoiceScreen;