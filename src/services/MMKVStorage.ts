// Dynamic import + fallback for environments where the native MMKV module is not
// available (e.g. web, some test runners, or when native module isn't linked).
let storage: any = undefined;
const USER_SESSION_KEY = 'user_session';

try {
  // Use require to avoid static import evaluation at module load time
  // which caused runtime errors when native module wasn't available.
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const mmkvModule = require('react-native-mmkv');
  // The module may export MMKV as a named export or default; try to handle both.
  const MMKVConstructor = mmkvModule?.MMKV ?? mmkvModule?.default ?? mmkvModule;
  if (typeof MMKVConstructor === 'function') {
    storage = new MMKVConstructor();
    console.log('[MMKV] Initialized native MMKV storage.');
  } else {
    throw new Error('MMKV constructor not found');
  }
} catch (err) {
  // Fallback to an in-memory Map-based storage to avoid crashes during render.
  // This ensures the app can still run (useful for debugging, web, or tests).
  console.warn(
    '[MMKV] Native MMKV not available, using in-memory fallback.',
    (err as any)?.message ?? err,
  );
  const map = new Map<string, string>();
  storage = {
    set: (k: string, v: string) => map.set(k, v),
    getString: (k: string) => (map.has(k) ? (map.get(k) as string) : undefined),
    delete: (k: string) => map.delete(k),
  };
}

/**
 * Menyimpan data sesi pengguna ke storage (MMKV atau fallback).
 * @param user Objek pengguna untuk disimpan.
 */
export const saveUserSession = (user: object) => {
  try {
    console.log('[MMKV] Menyimpan sesi pengguna...');
    storage.set(USER_SESSION_KEY, JSON.stringify(user));
    console.log('[MMKV] Sesi pengguna berhasil disimpan.');
  } catch (error) {
    console.error('[MMKV] Gagal menyimpan sesi pengguna:', error);
  }
};

/**
 * Memuat data sesi pengguna dari storage.
 * @returns Objek pengguna atau null jika tidak ditemukan.
 */
export const loadUserSession = () => {
  try {
    console.log('[MMKV] Mengambil sesi pengguna dari Local Storage...');
    const session = storage.getString(USER_SESSION_KEY);
    if (session) {
      console.log('[MMKV] Akses data dari Local Storage berhasil.');
      return JSON.parse(session);
    }
    console.log('[MMKV] Tidak ada sesi pengguna yang ditemukan.');
    return null;
  } catch (error) {
    console.error('[MMKV] Gagal memuat sesi pengguna:', error);
    return null;
  }
};

/**
 * Menghapus data sesi pengguna dari storage.
 */
export const clearUserSession = () => {
  try {
    console.log('[MMKV] Menghapus sesi pengguna dari Local Storage...');
    storage.delete(USER_SESSION_KEY);
    console.log('[MMKV] Sesi pengguna berhasil dihapus.');
  } catch (error) {
    console.error('[MMKV] Gagal menghapus sesi pengguna:', error);
  }
};
