import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { useAuth } from '@context/AuthContext';
import { loadUserSession } from '@services/MMKVStorage';
import StyledButton from '@components/StyledButton';
import { COLORS } from '@constants/colors';

const HomeScreen = () => {
  const { user } = useAuth();

  const testMMKVAccess = () => {
    try {
      console.log('[Home] Memulai tes akses MMKV secara manual...');
      const session = loadUserSession();
      if (session) {
        console.log('[Home] Sesi ditemukan di MMKV:', session);
        Alert.alert(
          'Akses Berhasil',
          `Data untuk user ${session.username} berhasil diakses dari Local Storage.`,
        );
      } else {
        console.log('[Home] Tidak ada sesi yang ditemukan di MMKV.');
        Alert.alert(
          'Akses Gagal',
          'Tidak ada data sesi yang ditemukan di Local Storage.',
        );
      }
    } catch (error) {
      console.error('[Home] Gagal mengakses MMKV:', error);
      Alert.alert('Error', 'Terjadi kesalahan saat membaca data lokal.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Tab Home</Text>
        <Text style={styles.greeting}>
          Hi, {user?.fullName || 'Pengguna'}, selamat datang!
        </Text>
        <Text style={styles.description}>
          Di sini Anda dapat menguji apakah informasi login Anda dapat diakses
          dari local storage.
        </Text>
        <StyledButton
          title="Test Akses Local Storage (MMKV)"
          onPress={testMMKVAccess}
          style={{ backgroundColor: COLORS.accent }}
        />
        <Text style={styles.explanation}>
          Tombol di atas adalah tombol untuk melakukan tes akses data dari Local
          Storage dengan MMKV secara eksplisit. Ketika ditekan, aplikasi akan
          mencoba membaca data sesi yang tersimpan dan menampilkan log di
          terminal.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
  },
  greeting: {
    fontSize: 20,
    color: COLORS.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 30,
  },
  explanation: {
    fontSize: 14,
    color: COLORS.text,
    textAlign: 'center',
    marginTop: 20,
    paddingHorizontal: 10,
  },
});

export default HomeScreen;
