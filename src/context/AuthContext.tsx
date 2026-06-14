import React, { createContext, useContext, useState, useCallback } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string, location: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoggedIn: false,
  login: () => false,
  register: () => false,
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, _password: string): boolean => {
    if (!email || !_password) return false;
    const newUser: User = {
      id: Date.now().toString(),
      name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
      email,
      avatar: '',
      location: 'İstanbul',
      joinDate: new Date().toISOString().split('T')[0],
      bio: 'Paylaş360 kullanıcısı',
    };
    setUser(newUser);
    return true;
  }, []);

  const register = useCallback((name: string, email: string, _password: string, location: string): boolean => {
    if (!name || !email || !_password) return false;
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      avatar: '',
      location: location || 'İstanbul',
      joinDate: new Date().toISOString().split('T')[0],
      bio: 'Paylaş360 kullanıcısı',
    };
    setUser(newUser);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
