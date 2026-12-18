import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('loadlink_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('loadlink_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  const refreshMe = async () => {
    const token = localStorage.getItem('loadlink_token');
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await api.get('/auth/me');
      setUser(data.user);
      setProfile(data.profile);
      localStorage.setItem('loadlink_user', JSON.stringify(data.user));
      localStorage.setItem('loadlink_profile', JSON.stringify(data.profile));
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshMe();
  }, []);

  const setSession = (token, userData, profileData = null) => {
    localStorage.setItem('loadlink_token', token);
    localStorage.setItem('loadlink_user', JSON.stringify(userData));
    localStorage.setItem('loadlink_profile', JSON.stringify(profileData));
    setUser(userData);
    setProfile(profileData);
  };

  const logout = () => {
    localStorage.removeItem('loadlink_token');
    localStorage.removeItem('loadlink_user');
    localStorage.removeItem('loadlink_profile');
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, setSession, logout, refreshMe }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
