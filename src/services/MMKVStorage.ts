import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

// Key yang digunakan untuk menyimpan sesi pengguna yang terotentikasi
export const USER_SESSION_KEY = 'user_session';


// Simpan objek sesi pengguna ke MMKV sebagai JSON.
export const saveUserSession = (session: any): void => {
  try {
    storage.set(USER_SESSION_KEY, JSON.stringify(session));
    console.log('[MMKV] Session saved to MMKV.');
  } catch (err) {
    console.error('[MMKV] Failed to save session:', err);
  }
};

// Muat sesi pengguna yang dipersistenkan dari MMKV. 
// Mengembalikan objek yang sudah di-parse atau null.
export const loadUserSession = (): any | null => {
  try {
    const raw = storage.getString(USER_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.error('[MMKV] Failed to load session:', err);
    return null;
  }
};

// Hapus sesi pengguna yang dipersistenkan dari MMKV.
export const clearUserSession = (): void => {
  try {
    // Pengecekan berbagai API penghapusan yang mungkin tersedia pada runtime MMKV.
    const mmkv: any = storage;
    if (typeof mmkv.delete === 'function') {
      mmkv.delete(USER_SESSION_KEY);
    } else if (typeof mmkv.remove === 'function') {
      mmkv.remove(USER_SESSION_KEY);
    } else if (typeof mmkv.removeItem === 'function') {
      mmkv.removeItem(USER_SESSION_KEY);
    } else if (typeof mmkv.set === 'function') {
      // Cara terakhir, gunakan MMKV untuk menimpa key dengan string kosong
      mmkv.set(USER_SESSION_KEY, '');
    } else {
      // Jika tidak ada yang di atas, log pesan untuk memberikan informasi
      console.warn(
        '[MMKV] No removal API available on storage; cannot clear session.',
      );
    }
    console.log('[MMKV] Session cleared from MMKV.');
  } catch (err) {
    console.error('[MMKV] Failed to clear session:', err);
  }
};
