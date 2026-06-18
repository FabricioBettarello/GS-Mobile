import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  session: '@orbita:session',
  fields: '@orbita:fields',
  seeded: '@orbita:seeded',
  settings: '@orbita:settings',
};

export async function saveItem(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

export async function loadItem(key, fallback = null) {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

export async function removeItem(key) {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    return false;
  }
}
