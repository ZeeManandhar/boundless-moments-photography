import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('bm_admin_token')));

  useEffect(() => {
    const token = localStorage.getItem('bm_admin_token');
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .me()
      .then((data) => setAdmin(data.user))
      .catch(() => {
        localStorage.removeItem('bm_admin_token');
        setAdmin(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(
    () => ({
      admin,
      loading,
      login: async (credentials) => {
        const data = await api.login(credentials);
        localStorage.setItem('bm_admin_token', data.token);
        setAdmin(data.user);
        return data;
      },
      logout: () => {
        localStorage.removeItem('bm_admin_token');
        setAdmin(null);
      }
    }),
    [admin, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
