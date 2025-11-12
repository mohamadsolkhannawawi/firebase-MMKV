import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert } from 'react-native';
import auth from '@react-native-firebase/auth';
import { useAuth } from '@context/AuthContext';
import { clearUserSession } from '@services/MMKVStorage';
import StyledButton from '@components/StyledButton';
import { COLORS } from '@constants/colors';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const InfoRow: React.FC<{
  icon: string;
  label: string;
  value?: string | null;
}> = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <Icon name={icon} size={24} color={COLORS.accent} style={styles.infoIcon} />
    <View>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const ProfileScreen: React.FC = () => {
  const { user, setUser } = useAuth();

  const handleLogout = async () => {
    console.log('[Profile] Memulai proses logout...');
    try {
      await auth().signOut();
      console.log('[Profile] User berhasil logout dari Firebase.');
      clearUserSession(); // Hapus sesi dari MMKV
      setUser(null); // Update state global
      console.log('[Profile] Logout selesai.');
    } catch (error) {
      console.error('[Profile] Gagal melakukan logout:', error);
      Alert.alert('Logout Gagal', (error as any)?.message ?? String(error));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Profil Pengguna</Text>
        <View style={styles.card}>
          <InfoRow
            icon="account-circle-outline"
            label="Nama Lengkap"
            value={user?.fullName}
          />
          <InfoRow icon="at" label="Username" value={user?.username} />
          <InfoRow icon="email-outline" label="Email" value={user?.email} />
        </View>
        <Text style={styles.explanation}>
          Hi, {user?.username}, tombol berikut adalah tombol untuk keluar dari
          akun Anda.
        </Text>
        <StyledButton
          title="Logout"
          onPress={handleLogout}
          style={{ backgroundColor: '#E74C3C' }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    marginBottom: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoIcon: {
    marginRight: 15,
  },
  infoLabel: { fontSize: 14, color: 'gray' },
  infoValue: { fontSize: 18, color: COLORS.text, fontWeight: '500' },
  explanation: {
    fontSize: 16,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 15,
  },
});

export default ProfileScreen;
