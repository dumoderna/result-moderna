import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { UserProfile } from '../types/user-profile';
import {
  initAuth,
  keycloakLogin,
  keycloakLogout,
  setMockUser,
  isLoggedIn,
} from './keycloak/keycloak.service';

interface AuthContextValue {
  currentUser: UserProfile | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: () => void;
  logout: () => Promise<void>;
  setMock: (user: UserProfile) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initAuth().then((user) => {
      setCurrentUser(user);
      setLoading(false);
    });
  }, []);

  function login() {
    keycloakLogin();
  }

  async function logout() {
    setCurrentUser(null);
    await keycloakLogout();
  }

  function setMock(user: UserProfile) {
    setMockUser(user);
    setCurrentUser(user);
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser || isLoggedIn(),
        loading,
        login,
        logout,
        setMock,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
