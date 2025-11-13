import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from 'react';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { storage } from '@services/MMKVStorage';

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
  const [user, setUser] = useState<AuthUser | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        // 1) Prefer Firebase auth current user if available (token persisted by Firebase SDK)
        const current = auth().currentUser;
        if (current) {
          console.log('[Auth] Firebase currentUser found. Fetching profile...');
          const uid = current.uid;
          const userDoc = await firestore().collection('users').doc(uid).get();
          const userData = (userDoc.data() as Record<string, any>) ?? {};
          const session = { ...current.toJSON(), ...userData } as AuthUser;
          setUser(session);
          storage.set('user_session', JSON.stringify(session));
          setInitializing(false);
          return;
        }

        // 2) If no firebase user, try to load session from MMKV
        const sessionString = storage.getString('user_session');
        const mmkvSession = sessionString
          ? (JSON.parse(sessionString) as AuthUser)
          : null;
        if (mmkvSession) {
          console.log('[Auth] Session loaded from MMKV.');
          setUser(mmkvSession);
        } else {
          console.log('[Auth] No persisted session found.');
        }
      } catch (err) {
        console.error('[Auth] Initialization error:', err);
      } finally {
        setInitializing(false);
      }
    };

    init();
  }, []);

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
