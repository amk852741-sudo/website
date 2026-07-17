import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  email: string;
  role: 'buyer' | 'seller' | 'admin';
  name?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, role: 'buyer' | 'seller' | 'admin', name?: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('tr_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email: string, role: 'buyer' | 'seller' | 'admin', name?: string) => {
    const newUser = { email, role, name };
    setUser(newUser);
    localStorage.setItem('tr_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tr_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
