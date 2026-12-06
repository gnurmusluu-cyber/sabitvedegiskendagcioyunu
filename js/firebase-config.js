/**
 * Kod Zirvesi: Sabit ve Değişkenler Tırmanışı
 * Firebase Realtime Database Yapılandırması
 *
 * Okul ve ev internetinden tüm öğrencilerin aynı anda yarışabilmesi için
 * ücretsiz Firebase Console (https://console.firebase.google.com) üzerinden
 * bir proje oluşturup Realtime Database etkinleştirin ve aşağıya kendi
 * yapılandırma bilgilerinizi yapıştırın.
 *
 * Adım adım rehber için README.md dosyasına bakın.
 */
export const FIREBASE_CONFIG = {
  apiKey: "BURAYA_FIREBASE_API_KEY",
  authDomain: "BURAYA_PROJE_ID.firebaseapp.com",
  databaseURL: "https://BURAYA_PROJE_ID-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "BURAYA_PROJE_ID",
  storageBucket: "BURAYA_PROJE_ID.appspot.com",
  messagingSenderId: "BURAYA_SENDER_ID",
  appId: "BURAYA_APP_ID"
};

/**
 * Firebase bilgilerinin doldurulup doldurulmadığını kontrol eder.
 */
export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG.databaseURL &&
    !FIREBASE_CONFIG.databaseURL.includes("BURAYA_") &&
    FIREBASE_CONFIG.apiKey &&
    !FIREBASE_CONFIG.apiKey.includes("BURAYA_")
  );
}
