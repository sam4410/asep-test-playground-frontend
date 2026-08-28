import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './index';
import InvoiceListScreen from './[feature]';
import AddInvoiceScreen from './add';

const Tab = createBottomTabNavigator();

const TabLayout = () => {
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <NavigationContainer>
                <Tab.Navigator
                    screenOptions={{
                        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: '#DCEFEC', height: 60 },
                        tabBarActiveTintColor: '#0D9488',
                        tabBarInactiveTintColor: '#5C7A76',
                        tabBarLabelStyle: { fontSize: 11, fontWeight: '500', marginBottom: 4 },
                    }}
                >
                    <Tab.Screen name="Home" component={HomeScreen} />
                    <Tab.Screen name="Invoices" component={InvoiceListScreen} />
                    <Tab.Screen name="Add Invoice" component={AddInvoiceScreen} />
                </Tab.Navigator>
            </NavigationContainer>
        </SafeAreaView>
    );
};

export default TabLayout;