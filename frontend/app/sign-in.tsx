import React, { useState } from 'react';
import { View, Text, Button, ActivityIndicator, Platform, StyleSheet } from 'react-native';
import { useSSO } from '@clerk/expo';
import { useAuth } from '@clerk/expo';
import Constants from 'expo-constants';

const SignInScreen = () => {
    const { startSSOFlow } = useSSO();
    const { getToken } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSignIn = async (strategy: 'oauth_apple' | 'oauth_google') => {
        setLoading(true);
        setError(null);
        try {
            const { createdSessionId, setActive } = await startSSOFlow({ strategy });
            if (createdSessionId && setActive) {
                await setActive({ session: createdSessionId });
            }
        } catch (err: unknown) {
            setError('An error occurred during sign-in. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sign In</Text>
            {loading && <ActivityIndicator color="#0D9488" size="large" />}
            {error && <Text style={styles.error}>{error}</Text>}
            {Platform.OS === 'ios' && (
                <Button
                    title="Continue with Apple"
                    onPress={() => handleSignIn('oauth_apple')}
                    disabled={loading}
                />
            )}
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
        marginBottom: 24,
    },
    error: {
        color: '#DC2626',
        marginBottom: 16,
    },
});

export default SignInScreen;