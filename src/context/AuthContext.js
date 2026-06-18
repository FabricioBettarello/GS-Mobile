import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS, loadItem, removeItem, saveItem } from '../services/storage';

const TEST_USERS = [
  { email: 'fiap@teste.com', password: '123456', name: 'Avaliador FIAP' },
];

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const session = await loadItem(STORAGE_KEYS.session, null);
      if (active) {
        setUser(session);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  async function signIn(email, password) {
    const normalized = String(email).trim().toLowerCase();
    const match = TEST_USERS.find(
      (item) => item.email === normalized && item.password === password
    );
    if (!match) {
      return { ok: false, message: 'E-mail ou senha inválidos.' };
    }
    const session = { email: match.email, name: match.name };
    await saveItem(STORAGE_KEYS.session, session);
    setUser(session);
    return { ok: true };
  }

  async function signOut() {
    await removeItem(STORAGE_KEYS.session);
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, loading, signIn, signOut }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}
