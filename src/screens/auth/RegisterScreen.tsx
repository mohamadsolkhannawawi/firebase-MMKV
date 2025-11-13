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
import {
  passwordValidationSchema,
  emailValidationSchema,
} from '@utils/validation';
import { useAuth } from '@context/AuthContext';
import { saveUserSession } from '@services/MMKVStorage';

const RegisterSchema = Yup.object().shape({
  fullName: Yup.string().required('Nama lengkap tidak boleh kosong'),
  username: Yup.string().required('Username tidak boleh kosong'),
  email: emailValidationSchema,
  password: passwordValidationSchema,
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Password tidak cocok')
    .required('Konfirmasi password tidak boleh kosong'),
});

const RegisterScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();

  const handleRegister = async (values: {
    fullName: string;
    username: string;
    email: string;
    password: string;
    confirmPassword?: string;
  }) => {
    setLoading(true);
    console.log(
      '[Register] Memulai proses registrasi untuk email:',
      values.email,
    );
    try {
      // 1. Buat user di Firebase Auth
      const userCredential = await auth().createUserWithEmailAndPassword(
        values.email,
        values.password,
      );
      const authUser = userCredential.user;
      console.log(
        '[Register] User berhasil dibuat di Firebase Auth. UID:',
        authUser.uid,
      );

      // 2. Simpan informasi tambahan di Firestore
      const userData = {
        uid: authUser.uid,
        email: values.email,
        fullName: values.fullName,
        username: values.username,
        createdAt: firestore.FieldValue.serverTimestamp(),
      };
      console.log('[Register] Menyimpan data pengguna ke Firestore...');
      await firestore().collection('users').doc(authUser.uid).set(userData);
      console.log('[Register] Data pengguna berhasil disimpan di Firestore.');

      // 3. Gabungkan data Auth dan Firestore untuk sesi
      const sessionData = { ...authUser.toJSON(), ...userData };

      // 4. Simpan sesi ke MMKV
      saveUserSession(sessionData);

      // 5. Update state global
      setUser(sessionData as any);
      console.log('[Register] Registrasi dan login berhasil.');
    } catch (error) {
      console.error('[Register] Gagal melakukan registrasi:', error);
      Alert.alert('Registrasi Gagal', (error as any)?.message ?? String(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Buat Akun Baru</Text>
        <Text style={styles.subtitle}>Isi detail di bawah untuk memulai.</Text>

        <Formik
          initialValues={{
            fullName: '',
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
          }}
          validationSchema={RegisterSchema}
          onSubmit={handleRegister}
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
                iconName="person-outline"
                placeholder="Nama Lengkap"
                onChangeText={handleChange('fullName')}
                onBlur={handleBlur('fullName')}
                value={values.fullName}
                error={errors.fullName}
                touched={touched.fullName}
              />
              <CustomInput
                iconName="at-outline"
                placeholder="Username"
                onChangeText={handleChange('username')}
                onBlur={handleBlur('username')}
                value={values.username}
                error={errors.username}
                touched={touched.username}
              />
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
              <CustomInput
                iconName="lock-closed-outline"
                placeholder="Konfirmasi Password"
                onChangeText={handleChange('confirmPassword')}
                onBlur={handleBlur('confirmPassword')}
                value={values.confirmPassword}
                error={errors.confirmPassword}
                touched={touched.confirmPassword}
                secureTextEntry
              />
              <StyledButton
                title="Register"
                onPress={handleSubmit}
                loading={loading}
              />
            </View>
          )}
        </Formik>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Sudah punya akun? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.linkText}>Login di sini</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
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
  form: { width: '100%' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  footerText: { fontSize: 14, color: COLORS.text },
  linkText: { fontSize: 14, color: COLORS.accent, fontWeight: 'bold' },
});

export default RegisterScreen;
