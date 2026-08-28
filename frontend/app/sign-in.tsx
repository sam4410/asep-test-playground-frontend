import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuth } from '@clerk/expo';
import Constants from 'expo-constants';

const API_BASE = Constants.expoConfig?.extra?.apiUrl ?? 'http://localhost:8000';

const SignInScreen = () => {
  const { startSSOFlow, setActive } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async (provider: 'oauth_apple' | 'oauth_google') => {
    setLoading(true);
    setError(null);
    try {
      const { createdSessionId } = await startSSOFlow({ strategy: provider });
      if (createdSessionId) {
        await setActive({ session: createdSessionId });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      {loading && <ActivityIndicator color="#0D9488" size="large" />}
      {error && <Text style={styles.error}>{error}</Text>}
      <Button
        title="Continue with Apple"
        onPress={() => handleSignIn('oauth_apple')}
        disabled={loading}
      />
      <Button
        title="Continue with Google"
        onPress={() => handleSignIn('oauth_google')}
        disabled={loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F6FBFA',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F2624',
    marginBottom: 20,
  },
  error: {
    color: '#DC2626',
    marginBottom: 20,
  },
});

export default SignInScreen;
