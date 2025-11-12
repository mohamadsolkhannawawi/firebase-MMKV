import { useState, useEffect } from 'react';
import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { loadUserSession } from '@services/MMKVStorage';

interface AuthUser extends FirebaseAuthTypes.User {
  fullName?: string;
  username?: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    // Coba muat sesi dari MMKV saat aplikasi pertama kali dimulai
    const session = loadUserSession();
    if (session) {
      setUser(session);
    }
    setInitializing(false);
  }, []);

  return { user, initializing, setUser };
};
