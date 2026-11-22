import { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from './api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [checking, setChecking] = useState(true);

  // checks for a saved token on page load so the user stays logged in
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      setChecking(false);
      return;
    }
    apiRequest('/auth/me')
      .then((response) => setCurrentUser(response.user))
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setChecking(false));
  }, []);

  const saveSession = (response) => {
    localStorage.setItem('token', response.token);
    setCurrentUser(response.user);
    return response.user;
  };

  const login = async (email, password) =>
    saveSession(await apiRequest('/auth/signin', { method: 'POST', body: { email, password } }));

  const register = async (name, email, password) =>
    saveSession(await apiRequest('/auth/signup', { method: 'POST', body: { name, email, password } }));

  const logout = async () => {
    try {
      await apiRequest('/auth/signout');
    } catch {
      /* it's fine if this fails since everything gets cleared anyway */
    }
    localStorage.removeItem('token');
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, checking, isAdmin: currentUser?.role === 'admin', login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
