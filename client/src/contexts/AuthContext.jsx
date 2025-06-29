import { createContext, useContext, useState, useEffect } from 'react';
import API from '../API/API.mjs';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Controlla se l'utente è già loggato all'avvio
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userData = await API.getUserInfo();
        setUser(userData);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (credentials) => {
    const userData = await API.logIn(credentials);
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    await API.logOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve essere usato dentro AuthProvider');
  }
  return context;
}