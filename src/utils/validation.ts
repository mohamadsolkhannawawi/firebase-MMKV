import * as Yup from 'yup';

export const passwordValidationSchema = Yup.string()
  .required('Password tidak boleh kosong')
  .min(8, 'Password minimal 8 karakter')
  .matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
    'Password harus mengandung huruf besar, huruf kecil, angka, dan karakter spesial',
  );

export const emailValidationSchema = Yup.string()
  .email('Format email tidak valid')
  .required('Email tidak boleh kosong');
