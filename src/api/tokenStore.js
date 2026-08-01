import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

// One key, encrypted at rest on device. Web has no SecureStore, so fall back to
// localStorage there (dev/web only — production auth is the native app).
const KEY = 'bazaar.auth.token';
const isWeb = Platform.OS === 'web';

export async function saveToken(token) {
  if (isWeb) return void localStorage.setItem(KEY, token);
  await SecureStore.setItemAsync(KEY, token);
}

export async function loadToken() {
  if (isWeb) return localStorage.getItem(KEY);
  return SecureStore.getItemAsync(KEY);
}

export async function clearToken() {
  if (isWeb) return void localStorage.removeItem(KEY);
  await SecureStore.deleteItemAsync(KEY);
}
