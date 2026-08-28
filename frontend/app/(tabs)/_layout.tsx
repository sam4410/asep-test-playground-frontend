import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './index';
import InvoiceListScreen from './[feature]';
import AddInvoiceScreen from './add';
import { COLORS } from '../../constants/Colors';

const Tab = createBottomTabNavigator();

const TabLayout = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: { backgroundColor: COLORS.card, borderTopColor: COLORS.border, height: 60 },
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.subtext,
          tabBarLabelStyle: { fontSize: 11, fontWeight: '500', marginBottom: 4 },
        }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Invoices" component={InvoiceListScreen} />
        <Tab.Screen name="Add Invoice" component={AddInvoiceScreen} />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

export default TabLayout;
