import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextValue {
  user: User | null;
  login: (email: string, remember: boolean) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const MOCK_USER: User = {
  name: 'Aadheeswer T M',
  email: 'aadheeswer@nimbuscrm.com',
  role: 'Product Manager',
  company: 'Nimbus CRM',
  avatarColor: 'bg-indigo-500',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const remembered = localStorage.getItem('crm-remember-user');
    return remembered ? JSON.parse(remembered) : null;
  });

  const login = (email: string, remember: boolean) => {
    const loggedInUser = { ...MOCK_USER, email };
    setUser(loggedInUser);
    if (remember) {
      localStorage.setItem('crm-remember-user', JSON.stringify(loggedInUser));
    }
    sessionStorage.setItem('crm-session-user', JSON.stringify(loggedInUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('crm-remember-user');
    sessionStorage.removeItem('crm-session-user');
  };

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
