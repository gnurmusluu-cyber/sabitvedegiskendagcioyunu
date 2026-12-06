# 🏔️ Kod Zirvesi: Sabit ve Değişkenler Tırmanışı

9. sınıf **Sabitler, Değişkenler ve Değişken İsimlendirme Kuralları** konusu için tasarlanmış, kalıcı bulut veritabanına sahip, çok oyunculu eğitsel web oyunu.

## ✨ Öne Çıkan Özellikler

- **Kalıcı Çok Oyunculu Veritabanı (`localStorage` kullanmaz):**
  - **Firebase Realtime Database** ile okul/ev interneti fark etmeksizin tüm telefon, tablet ve bilgisayarlardan canlı yarışma ve kalıcı kayıt.
  - Yerel / okul içi ağ (LAN) testleri için ek kurulum gerektirmeyen **SQLite kalıcı sunucu (`server.py`)** desteği.
- **Sınıf / Şube Sistemi:** Üyelik gerektirmeden Ad/Takma Ad + Şube (`9-A`..`9-F` veya **Özel Oda Kodu**) ile anında katılım.
- **Öğretmen Kontrol Paneli (PIN: `1234`):**
  - Akıllı tahta tam ekran **Canlı Projeksiyon İzleme Modu** (tüm sınıfın dağ yamacındaki anlık ilerlemesi).
  - Sonuçları Türkçe karakter destekli **CSV / Excel** olarak indirme.
  - Yalnızca öğretmen onayı ile şube veya tüm verileri **Sıfırlama**.
- **Dağcı Avatar Stüdyosu:** 5 kıyafet rengi, 4 başlık/kask, 4 sırt çantası/ekipman ile canlı önizleme.
- **15 İstasyonluk 2.5D Dağ Tırmanışı:** Halat fırlatma, +200m yükselme, **Kombo Ateşi** (`x2` / `x3`), çürük kaya kırılma ve 1 cümlelik öğretici ipucu kartı, zirvede kamp ateşi, bayrak ve havai fişek kutlaması.
- **Oyunlaştırma:** 3 Tırmanış Halatı, **Çürük Kaya Dedektörü (50:50)** ve **Çelik Kanca (Kalkan)** jokerleri, 4 otomatik rozet (*Zirve Fatihi*, *Hız Tırmanıcısı*, *İsimlendirme Ustası*, *Pes Etmeyen Dağcı*).
- **40 Soruluk Müfredat Havuzu:** 4 kategoriden dengeli rastgele 15 soru + yedek havuz.
- **Web Audio API:** Harici dosya gerektirmeyen canlı ses efektleri ve sağ üstte ses aç/kapat butonu.

---

## ☁️ Bulut Kurulumu (Firebase Realtime Database – 2 Dakika)

Okul ve ev internetinden herkesin aynı anda yarışabilmesi için:

1. [Firebase Console](https://console.firebase.google.com/) adresine girip ücretsiz yeni bir proje oluşturun.
2. Sol menüden **Build → Realtime Database → Create Database** adımlarını izleyin (bölge: `europe-west1`).
3. **Rules** sekmesine bu projedeki `database.rules.json` içeriğini yapıştırıp **Publish** butonuna basın.
4. **Project Settings (⚙️) → General → Your apps → Web (`</>`)** bölümünden bir web uygulaması ekleyin ve verilen `firebaseConfig` bilgilerini `js/firebase-config.js` dosyasındaki ilgili alanlara yapıştırın.
5. Bu klasörü ücretsiz olarak **Netlify Drop**, **GitHub Pages**, **Vercel** veya **Firebase Hosting** üzerine yükleyip bağlantıyı öğrencilerinize paylaşın!

---

## 💻 Hemen Yerelde Çalıştırma ve Test (Kalıcı SQLite Sunucu)

Firebase bilgilerini henüz girmeden tüm oyunu ve kalıcı çok oyunculu veritabanını denemek için terminalde proje klasöründe şu komutu çalıştırın:

```bash
python3 server.py
```

Ardından tarayıcınızda **`http://localhost:8080`** adresini açın.
- Tüm skorlar, rozetler ve liderlik tablosu `kod_zirvesi.db` dosyasında kalıcı olarak saklanır (sayfa yenilense veya sunucu yeniden başlasa bile silinmez).
- Öğretmen Kontrol Paneli PIN kodu: **`1234`**
