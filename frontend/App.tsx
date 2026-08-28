import React from 'react';
import { ClerkProvider } from '@clerk/expo';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TabLayout from './app/(tabs)/_layout';
import Constants from 'expo-constants';

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

const App = () => {
    return (
        <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
            <SafeAreaView style={{ flex: 1 }}>
                <NavigationContainer>
                    <TabLayout />
                </NavigationContainer>
            </SafeAreaView>
        </ClerkProvider>
    );
};

export default App;