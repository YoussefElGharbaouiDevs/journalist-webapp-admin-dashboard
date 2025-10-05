import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for demo purposes
const mockUser: User = {
  id: '1',
  email: 'admin@newsplatform.com',
  full_name: 'Admin User',
  role: 'admin',
  avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=150',
  created_at: '2024-01-01T00:00:00Z',
  last_login: new Date().toISOString(),
  is_active: true,
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('admin_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Mock login - in real app, this would call Supabase auth
      if (email === 'admin@newsplatform.com' && password === 'admin123') {
        setUser(mockUser);
        localStorage.setItem('admin_user', JSON.stringify(mockUser));
      } else if (email === 'journalist@newsplatform.com' && password === 'journalist123') {
        const journalistUser = { ...mockUser, role: 'journalist' as const, full_name: 'Journalist User' };
        setUser(journalistUser);
        localStorage.setItem('admin_user', JSON.stringify(journalistUser));
      } else {
        throw new Error('Invalid credentials');
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('admin_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};