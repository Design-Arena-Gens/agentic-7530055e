'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('memorycoach_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = async (email: string, password: string) => {
    const mockUser: User = {
      id: Math.random().toString(36),
      email,
      name: email.split('@')[0],
      preferredLanguage: 'en',
      createdAt: new Date(),
      isPremium: false,
      streak: 0,
      xp: 0,
      badges: []
    };
    setUser(mockUser);
    localStorage.setItem('memorycoach_user', JSON.stringify(mockUser));
  };

  const signup = async (email: string, password: string, name: string) => {
    const mockUser: User = {
      id: Math.random().toString(36),
      email,
      name,
      preferredLanguage: 'en',
      createdAt: new Date(),
      isPremium: false,
      streak: 0,
      xp: 0,
      badges: []
    };
    setUser(mockUser);
    localStorage.setItem('memorycoach_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('memorycoach_user');
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem('memorycoach_user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
