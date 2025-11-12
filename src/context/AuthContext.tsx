import React, { createContext, useContext, useState, ReactNode } from 'react';
import { loadUserSession } from '@services/MMKVStorage';

// Define a minimal user shape used across the app. We avoid depending on the
// full Firebase types here because parts of the app build session objects from
// a combination of auth and Firestore data (so some fields are optional).
export interface AuthUser {
  uid: string;
  email?: string | null;
  fullName?: string;
  username?: string;
  // allow additional properties (e.g. from auth().toJSON())
  [key: string]: any;
}

interface AuthContextType {
  user: AuthUser | null;
  setUser: React.Dispatch<React.SetStateAction<AuthUser | null>>;
  initializing: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUser | null>(
    () => loadUserSession() as AuthUser | null,
  );
  const [initializing] = useState(false); // Inisialisasi sekarang sinkron dari MMKV

  return (
    <AuthContext.Provider value={{ user, setUser, initializing }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
