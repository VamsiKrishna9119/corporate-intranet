import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User } from '../types';
import { getUserByEmail, USERS } from '../data';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('chq_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        return USERS.find(u => u.id === parsed.id) || null;
      } catch { return null; }
    }
    return null;
  });

  const login = useCallback((email: string, password: string): boolean => {
    const found = getUserByEmail(email);
    if (found && found.password === password) {
      setUser(found);
      localStorage.setItem('chq_user', JSON.stringify({ id: found.id }));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('chq_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
