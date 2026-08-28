import React, { useEffect } from 'react';
import { ClerkProvider, RedirectToSignIn } from '@clerk/expo';
import { NavigationContainer } from '@react-navigation/native';
import TabLayout from './app/(tabs)/_layout';
import * as Sentry from '@sentry/react-native';
import Constants from 'expo-constants';

const App = () => {
  const apiUrl = Constants.expoConfig?.extra?.apiUrl || 'http://localhost:8000';

  useEffect(() => {
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      enableAutoSessionTracking: true,
      // Additional options can be added here
    });
  }, []);

  return (
    <ClerkProvider
      publishableKey={process.env.CLERK_PUBLISHABLE_KEY}
      tokenCache={{}}
    >
      <NavigationContainer>
        <TabLayout />
      </NavigationContainer>
    </ClerkProvider>
  );
};

export default App;
