/**
 * Kod Zirvesi: Sabit ve Değişkenler Tırmanışı
 * Firebase Realtime Database Yapılandırması (Canlı Bulut Veritabanı)
 */
export const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "kod-zirvesi.firebaseapp.com",
  databaseURL: "https://kod-zirvesi-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "kod-zirvesi"
};

/**
 * Firebase Realtime Database bağlantısının yapılandırılıp yapılandırılmadığını kontrol eder.
 */
export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG.databaseURL &&
    !FIREBASE_CONFIG.databaseURL.includes("BURAYA_")
  );
}
