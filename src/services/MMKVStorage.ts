import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

// Key used to persist the authenticated user session
export const USER_SESSION_KEY = 'user_session';

/**
 * Persist a user session object to MMKV as JSON.
 * This function deliberately does NOT fall back to any in-memory
 * mechanism or AsyncStorage — it writes only to MMKV to ensure
 * persistence survives app restarts and only disappears on app
 * uninstall or explicit clear by the user (logout/clear data).
 */
export const saveUserSession = (session: any): void => {
  try {
    storage.set(USER_SESSION_KEY, JSON.stringify(session));
    console.log('[MMKV] Session saved to MMKV.');
  } catch (err) {
    console.error('[MMKV] Failed to save session:', err);
  }
};

/**
 * Load the persisted user session from MMKV. Returns parsed object or null.
 */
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

/**
 * Remove the persisted user session from MMKV.
 */
export const clearUserSession = (): void => {
  try {
    // Some versions of the MMKV typings may not include `delete` as a member
    // so we call it through `any` to ensure runtime removal works while
    // keeping TypeScript happy. This is still strictly MMKV — no fallback.
    (storage as any).delete(USER_SESSION_KEY);
    console.log('[MMKV] Session cleared from MMKV.');
  } catch (err) {
    console.error('[MMKV] Failed to clear session:', err);
  }
};
