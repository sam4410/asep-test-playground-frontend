import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './index';
import FeatureScreen from './[feature]';
import AddScreen from './add';

const Tab = createBottomTabNavigator();

const TabLayout = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#DCEFEC',
          },
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ tabBarLabel: 'Home' }} 
        />
        <Tab.Screen 
          name="Feature" 
          component={FeatureScreen} 
          options={{ tabBarLabel: 'Feature' }} 
        />
        <Tab.Screen 
          name="Add" 
          component={AddScreen} 
          options={{ tabBarLabel: 'Add' }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default TabLayout;