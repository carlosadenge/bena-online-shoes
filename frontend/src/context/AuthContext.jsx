import { createContext, useContext, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;
const AuthContext = createContext(null);

function loadSavedAuth() {
  try {
    const saved = localStorage.getItem('auth');
    return saved ? JSON.parse(saved) : { token: null, user: null };
  } catch {
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadSavedAuth);

  function saveAuth(data) {
    const newAuth = { token: data.token, user: data.user };
    localStorage.setItem('auth', JSON.stringify(newAuth));
    setAuth(newAuth);
  }

  async function sendAuthRequest(path, body) {
    const res = await fetch(`${API_URL}/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    saveAuth(data);
  }

  function login(email, password) {
    return sendAuthRequest('login', { email, password });
  }

  function register(name, email, password) {
    return sendAuthRequest('register', { name, email, password });
  }

  function logout() {
    localStorage.removeItem('auth');
    setAuth({ token: null, user: null });
  }

  const value = {
    user: auth.user,
    token: auth.token,
    isLoggedIn: Boolean(auth.token),
    isAdmin: auth.user?.role === 'admin',
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}