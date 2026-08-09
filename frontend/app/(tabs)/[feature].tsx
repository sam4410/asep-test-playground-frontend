import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import Constants from 'expo-constants';
import { useNavigation } from '@react-navigation/native';

const API_BASE = Constants.expoConfig?.extra?.apiUrl ?? 'http://localhost:8000';

const HabitsScreen = () => {
  const { authHeader } = useAuth();
  const [habits, setHabits] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchHabits = async () => {
      try {
        const response = await fetch(`${API_BASE}/habits/`, {
          method: 'GET',
          headers: {
            ...authHeader,
          },
        });
        if (!response.ok) {
          throw new Error('Failed to fetch habits');
        }
        const data = await response.json();
        setHabits(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchHabits();
  }, [authHeader]);

  const renderHabit = ({ item }) => (
    <TouchableOpacity style={styles.habitItem} onPress={() => navigation.navigate('Habit Details', { habitId: item.id })}>
      <Text style={styles.habitName}>{item.name}</Text>
      <Text style={styles.habitStreak}>Streak: {item.streak}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Habits</Text>
      <FlatList
        data={habits}
        renderItem={renderHabit}
        keyExtractor={(item) => item.id.toString()}
      />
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
  habitItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  habitName: {
    fontSize: 18,
  },
  habitStreak: {
    fontSize: 14,
    color: '#666',
  },
});

export default HabitsScreen;