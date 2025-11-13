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
    // Some runtimes / versions expose different removal APIs on MMKV.
    // Try the most common ones and remain strictly MMKV-only (no in-memory fallback).
    const mmkv: any = storage;
    if (typeof mmkv.delete === 'function') {
      mmkv.delete(USER_SESSION_KEY);
    } else if (typeof mmkv.remove === 'function') {
      mmkv.remove(USER_SESSION_KEY);
    } else if (typeof mmkv.removeItem === 'function') {
      mmkv.removeItem(USER_SESSION_KEY);
    } else if (typeof mmkv.set === 'function') {
      // As a last-resort use MMKV to overwrite the key with an empty string
      // so loadUserSession() will see no usable JSON and return null. This
      // keeps behavior in MMKV only and avoids throwing when the remove API
      // isn't present on the runtime object.
      mmkv.set(USER_SESSION_KEY, '');
    } else {
      // If none of the above exist, log a helpful message but do not fallback
      // to an in-memory store — we must keep persistence semantics intact.
      console.warn(
        '[MMKV] No removal API available on storage; cannot clear session.',
      );
    }
    console.log('[MMKV] Session cleared from MMKV.');
  } catch (err) {
    console.error('[MMKV] Failed to clear session:', err);
  }
};
