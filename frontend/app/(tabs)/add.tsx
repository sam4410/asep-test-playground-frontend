import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import Constants from 'expo-constants';

const API_BASE = Constants.expoConfig?.extra?.apiUrl ?? 'http://localhost:8000';

const AddHabitScreen = () => {
  const { authHeader } = useAuth();
  const [habitName, setHabitName] = useState('');
  const [error, setError] = useState('');

  const handleAddHabit = async () => {
    if (!habitName) {
      setError('Habit name is required');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/habits/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeader,
        },
        body: JSON.stringify({ name: habitName }),
      });

      if (!response.ok) {
        throw new Error('Failed to add habit');
      }

      // Clear the input field after successful addition
      setHabitName('');
      setError('');
      // Optionally, navigate back or show a success message
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Habit</Text>
      <TextInput
        style={styles.input}
        placeholder="Habit Name"
        value={habitName}
        onChangeText={setHabitName}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Add Habit" onPress={handleAddHabit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  error: {
    color: 'red',
    marginBottom: 12,
  },
});

export default AddHabitScreen;