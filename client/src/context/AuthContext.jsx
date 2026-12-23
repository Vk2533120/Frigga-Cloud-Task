import { createContext, useContext, useEffect, useState } from 'react';
import * as api from '../api/puzzleApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On page load, if a token is saved, ask the server who it belongs to
  useEffect(() => {
    if (!api.getToken()) {
      setLoading(false);
      return;
    }
    api.getMe()
      .then((data) => setUser(data.user))
      .catch(() => api.clearToken())
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const onExpired = () => setUser(null);
    window.addEventListener('auth-expired', onExpired);
    return () => window.removeEventListener('auth-expired', onExpired);
  }, []);

  const finishAuth = (data) => {
    api.setToken(data.token);
    setUser(data.user);
  };
  const login = async (email, password) => finishAuth(await api.login(email, password));
  const register = async (name, email, password) =>
    finishAuth(await api.register(name, email, password));
  const logout = () => {
    api.clearToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);