import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';
import { useAuth } from '@context/AuthContext';
import { COLORS } from '@constants/colors';
import StyledButton from '@components/StyledButton';

type MahasiswaItem = {
  id: string;
  nama?: string;
  nim?: string;
  jurusan?: string;
};

const MahasiswaScreen: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [mahasiswa, setMahasiswa] = useState<MahasiswaItem[]>([]);

  const fetchMahasiswa = async () => {
    setLoading(true);
    console.log('[Mahasiswa] Mengambil data mahasiswa dari Firestore...');
    try {
      const list: MahasiswaItem[] = [];
      const snapshot = await firestore().collection('mahasiswa').get();
      snapshot.forEach(doc => {
        list.push({ id: doc.id, ...doc.data() });
      });
      setMahasiswa(list);
      console.log('[Mahasiswa] Data mahasiswa berhasil diambil.');
    } catch (error) {
      console.error('[Mahasiswa] Gagal mengambil data:', error);
      Alert.alert('Error', 'Gagal mengambil data mahasiswa dari server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMahasiswa();
  }, []);

  const renderItem = ({ item }: { item: MahasiswaItem }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemName}>{item.nama}</Text>
      <Text style={styles.itemDetail}>NIM: {item.nim}</Text>
      <Text style={styles.itemDetail}>Jurusan: {item.jurusan}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Data Mahasiswa</Text>
        <Text style={styles.greeting}>
          Hi, {user?.username}, tombol berikut adalah tombol untuk memuat ulang
          data mahasiswa dari Firebase.
        </Text>
        <StyledButton
          title="Fetch Ulang Data"
          onPress={fetchMahasiswa}
          loading={loading}
        />
        {loading && mahasiswa.length === 0 ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={{ marginTop: 20 }}
          />
        ) : (
          <FlatList
            data={mahasiswa}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            style={styles.list}
            ListEmptyComponent={() => (
              <Text style={styles.emptyText}>Tidak ada data mahasiswa.</Text>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1, padding: 20 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 10,
    marginTop: 20,
  },
  greeting: {
    fontSize: 16,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 15,
  },
  list: { marginTop: 20 },
  itemContainer: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  itemName: { fontSize: 18, fontWeight: 'bold', color: COLORS.accent },
  itemDetail: { fontSize: 14, color: COLORS.text, marginTop: 5 },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: 'gray',
  },
});

export default MahasiswaScreen;
