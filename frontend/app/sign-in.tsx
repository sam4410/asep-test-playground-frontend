import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useSSO, useAuth } from '@clerk/expo';

const SignInScreen = () => {
  const { startSSOFlow } = useSSO();
  const { isSignedIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignInWithGoogle = async () => {
    setLoading(true);
    setError(null);
    try {
      const { createdSessionId, setActive } = await startSSOFlow({ strategy: 'oauth_google' });
      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
      }
    } catch (err: unknown) {
      setError("An error occurred while signing in with Google.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignInWithApple = async () => {
    setLoading(true);
    setError(null);
    try {
      const { createdSessionId, setActive } = await startSSOFlow({ strategy: 'oauth_apple' });
      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
      }
    } catch (err: unknown) {
      setError("An error occurred while signing in with Apple.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      {error && <Text style={styles.error}>{error}</Text>}
      <Button title="Continue with Google" onPress={handleSignInWithGoogle} disabled={loading} />
      {Platform.OS === 'ios' && (
        <Button title="Continue with Apple" onPress={handleSignInWithApple} disabled={loading} />
      )}
      {loading && <ActivityIndicator />}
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F2624',
  },
  error: {
    color: '#DC2626',
    marginBottom: 10,
  },
});

export default SignInScreen;