// File: App.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from '@navigation/AppNavigator';
import { AuthProvider } from '@context/AuthContext';

const App: React.FC = () => {
  return (
    // AuthProvider akan menyediakan data pengguna ke seluruh aplikasi
    <AuthProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
};

export default App;
