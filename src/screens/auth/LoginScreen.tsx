import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

import CustomInput from '@components/CustomInput';
import StyledButton from '@components/StyledButton';
import { COLORS } from '@constants/colors';
import { emailValidationSchema } from '@utils/validation';
import { useAuth } from '@context/AuthContext';
import { saveUserSession } from '@services/MMKVStorage';

const LoginSchema = Yup.object().shape({
  email: emailValidationSchema,
  password: Yup.string().required('Password tidak boleh kosong'),
});

const LoginScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();

  const handleLogin = async (values: { email: string; password: string }) => {
    setLoading(true);
    console.log('[Login] Memulai proses login untuk email:', values.email);
    try {
      // 1. Login dengan Firebase Auth
      const userCredential = await auth().signInWithEmailAndPassword(
        values.email,
        values.password,
      );
      const authUser = userCredential.user;
      console.log(
        '[Login] User berhasil login di Firebase Auth. UID:',
        authUser.uid,
      );

      // 2. Ambil data tambahan dari Firestore
      console.log('[Login] Mengambil data pengguna dari Firestore...');
      const userDoc = await firestore()
        .collection('users')
        .doc(authUser.uid)
        .get();

      if (!userDoc.exists) {
        throw new Error('Data pengguna tidak ditemukan di database.');
      }

      const userData = userDoc.data();
      console.log('[Login] Data pengguna berhasil diambil dari Firestore.');

      // 3. Gabungkan data Auth dan Firestore untuk sesi
      const sessionData = { ...authUser.toJSON(), ...userData };

      // 4. Simpan sesi ke MMKV
      saveUserSession(sessionData);

      // 5. Update state global
      setUser(sessionData as any);
      console.log('[Login] Login dan penyimpanan sesi berhasil.');
    } catch (error) {
      console.error('[Login] Gagal melakukan login:', error);
      Alert.alert(
        'Login Gagal',
        'Email atau password salah. Silakan coba lagi.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Selamat Datang!</Text>
        <Text style={styles.subtitle}>Login untuk melanjutkan.</Text>

        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={LoginSchema}
          onSubmit={handleLogin}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <View style={styles.form}>
              <CustomInput
                iconName="mail-outline"
                placeholder="Email"
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
                error={errors.email}
                touched={touched.email}
              />
              <CustomInput
                iconName="lock-closed-outline"
                placeholder="Password"
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
                error={errors.password}
                touched={touched.password}
                secureTextEntry
              />
              <StyledButton
                title="Login"
                onPress={handleSubmit}
                loading={loading}
              />
            </View>
          )}
        </Formik>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Belum punya akun? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.linkText}>Daftar di sini</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 30,
  },
  form: {
    width: '100%',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: COLORS.text,
  },
  linkText: {
    fontSize: 14,
    color: COLORS.accent,
    fontWeight: 'bold',
  },
});

export default LoginScreen;
