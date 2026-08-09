import { useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'auth_token';

export interface AuthState {
  token: string | null;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
  loadToken: () => Promise<string | null>;
  authHeader: Record<string, string>;
}

export function useAuth(): AuthState {
  const [token, setToken] = useState<string | null>(null);

  const login = useCallback(async (newToken: string) => {
    await AsyncStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem(TOKEN_KEY);
    setToken(null);
  }, []);

  const loadToken = useCallback(async () => {
    const stored = await AsyncStorage.getItem(TOKEN_KEY);
    setToken(stored);
    return stored;
  }, []);

  useEffect(() => { loadToken(); }, [loadToken]);

  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  return { token, login, logout, loadToken, authHeader };
}