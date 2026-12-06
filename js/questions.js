/**
 * Kod Zirvesi – 124 Soruluk Müfredat Uyumlu Soru Havuzu (24 Ana + 100 Yeni Soru)
 * Konular:
 *   1) Bilgisayar Veriyi Nasıl Saklar (Hafıza / Dosya) – 30 Soru
 *   2) Sabit ve Değişken Farkı – 30 Soru
 *   3) Değişken İsimlendirme Kuralları – 36 Soru
 *   4) Günlük Problemlerde Değişken Belirleme – 28 Soru
 */

export const CATEGORIES = {
  concepts: {
    id: "concepts",
    name: "Bilgisayar Veriyi Nasıl Saklar (Hafıza/Dosya)",
    shortName: "Hafıza & Dosya",
    icon: "💾",
    color: "#38bdf8"
  },
  constvar: {
    id: "constvar",
    name: "Sabit ve Değişken Farkı",
    shortName: "Sabit / Değişken",
    icon: "⚖️",
    color: "#a855f7"
  },
  naming: {
    id: "naming",
    name: "Değişken İsimlendirme Kuralları",
    shortName: "İsimlendirme Kuralları",
    icon: "🔤",
    color: "#f97316"
  },
  problem: {
    id: "problem",
    name: "Günlük Problemlerde Değişken Belirleme",
    shortName: "Problemde Değişken",
    icon: "🧩",
    color: "#10b981"
  }
};

export const QUESTION_BANK = [
  // =========================================================
  // İLK 24 SORU (MEVCUT HAVUZ)
  // =========================================================
  {
    id: "q1",
    category: "concepts",
    question: "Bilgisayar problem çözerken verileri geçici olarak nerede saklar?",
    options: ["Hafızada (RAM)", "Sabit Diskte", "Yazıcıda", "Ekran Kartında"],
    correct: 0,
    explanation: "Bilgisayar verileri geçici hafıza konumlarında tutar; program kapanınca bu veriler silinir.",
    tip: "Bilgisayar verileri geçici hafıza konumlarında tutar; program kapanınca bu veriler silinir."
  },
  {
    id: "q2",
    category: "concepts",
    question: "Bir değişkene program çalışırken yeni bir değer atandığında içindeki eski değere ne olur?",
    options: ["Silinir, yerine yeni değer yazılır", "Eski değerle toplanır", "Yan yana yazılır", "Sabit diske taşınır"],
    correct: 0,
    explanation: "Hafızada ayrılan alan aynı anda tek bir değer tutar; yeni değer gelince eski değer silinir.",
    tip: "Hafızada ayrılan alan aynı anda tek bir değer tutar; yeni değer gelince eski değer silinir."
  },
  {
    id: "q3",
    category: "concepts",
    question: "Programın çalışması bittiğinde veya bilgisayar kapatıldığında geçici hafızadaki verilere ne olur?",
    options: ["Silinir", "Otomatik sabit olur", "Değişken ismi değişir", "Silinmeden kalır"],
    correct: 0,
    explanation: "Geçici hafızadaki veriler kalıcı değildir; elektrik kesilince veya program kapanınca silinir.",
    tip: "Geçici hafızadaki veriler kalıcı değildir; elektrik kesilince veya program kapanınca silinir."
  },
  {
    id: "q4",
    category: "concepts",
    question: "Verilerin bilgisayar kapatıldıktan sonra da silinmemesi için sabit disk gibi kalıcı ortama kaydedilmiş hâline ne denir?",
    options: ["Dosya", "Sabit", "Parametre", "Operatör"],
    correct: 0,
    explanation: 'Kalıcı olarak saklanan yapılara "dosya" (Program dosyaları ve Veri dosyaları) denir.',
    tip: 'Kalıcı olarak saklanan yapılara "dosya" (Program dosyaları ve Veri dosyaları) denir.'
  },
  {
    id: "q5",
    category: "concepts",
    question: "Bilgisayarın yapması istenen komutları ve işlemleri içeren dosya türü hangisidir?",
    options: ["Program dosyaları", "Veri dosyaları", "Geçici bellek", "Sabitler"],
    correct: 0,
    explanation: "Komutları içeren dosyalara program dosyaları, verileri tutanlara ise veri dosyaları denir.",
    tip: "Komutları içeren dosyalara program dosyaları, verileri tutanlara ise veri dosyaları denir."
  },
  {
    id: "q6",
    category: "constvar",
    question: "Problemin çözüm süreci boyunca değeri asla değişmeyen verilere ne ad verilir?",
    options: ["Sabit", "Değişken", "Veri dosyası", "Camel Karakter"],
    correct: 0,
    explanation: 'Program başından sonuna kadar aynı kalan değerler "Sabit" olarak tanımlanır.',
    tip: 'Program başından sonuna kadar aynı kalan değerler "Sabit" olarak tanımlanır.'
  },
  {
    id: "q7",
    category: "constvar",
    question: "Program çalıştığı sürece içindeki değeri değişebilen ancak ismi hiç değişmeyen yapı hangisidir?",
    options: ["Değişken", "Sabit", "Komut", "Sembol"],
    correct: 0,
    explanation: "Kova analojisindeki gibi kovanın içindeki veri değişir ama üzerindeki isim etiketi değişmez.",
    tip: "Kova analojisindeki gibi kovanın içindeki veri değişir ama üzerindeki isim etiketi değişmez."
  },
  {
    id: "q8",
    category: "constvar",
    question: "Aşağıdakilerden hangisi bir programda sabit olarak tanımlanmalıdır?",
    options: ["Pi sayısı (3.14)", "Oyuncunun puanı", "Ürünün indirimli fiyatı", "Kullanıcının yaşı"],
    correct: 0,
    explanation: "Pi sayısı matematiksel olarak hiç değişmediği için sabit olarak tanımlanır.",
    tip: "Pi sayısı matematiksel olarak hiç değişmediği için sabit olarak tanımlanır."
  },
  {
    id: "q9",
    category: "constvar",
    question: "Dairenin alanını (Alan = pi * r * r) hesaplayan bir programda kullanıcı farklı yarıçaplar (r) girmektedir. Hangisi sabittir?",
    options: ["pi", "r (Yarıçap)", "Alan", "Girilen her sayı"],
    correct: 0,
    explanation: "Yarıçap ve alan her hesaplamada değişirken pi değeri hep aynı kalır.",
    tip: "Yarıçap ve alan her hesaplamada değişirken pi değeri hep aynı kalır."
  },
  {
    id: "q10",
    category: "constvar",
    question: "Bir mağaza programında fiyat = 50 olarak tanımlanmış, kampanya başlayınca fiyat = 40 yapılmıştır. Burada fiyat nedir?",
    options: ["Değişken", "Sabit", "Program dosyası", "Yasaklı komut"],
    correct: 0,
    explanation: "Program çalışırken değeri değişebildiği için fiyat bir değişkendir.",
    tip: "Program çalışırken değeri değişebildiği için fiyat bir değişkendir."
  },
  {
    id: "q11",
    category: "naming",
    question: "Değişkenlere isim verirken aşağıdakilerden hangisi ile başlanmalıdır?",
    options: ["Bir karakter (harf)", "Rakam", "Matematiksel sembol", "Boşluk"],
    correct: 0,
    explanation: "Değişken isimleri mutlaka bir harf (karakter) ile başlamalıdır; rakamla başlayamaz.",
    tip: "Değişken isimleri mutlaka bir harf (karakter) ile başlamalıdır; rakamla başlayamaz."
  },
  {
    id: "q12",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi rakamla başladığı için yanlıştır?",
    options: ["1sayi", "sayi1", "toplam1", "not2"],
    correct: 0,
    explanation: "Değişken isimlerinin başında rakam bulunamaz (1sayi yanlış, sayi1 doğrudur).",
    tip: "Değişken isimlerinin başında rakam bulunamaz (1sayi yanlış, sayi1 doğrudur)."
  },
  {
    id: "q13",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi isimlendirme kurallarına göre doğrudur?",
    options: ["okulNo", "Okul No.", "1okul", "okul?"],
    correct: 0,
    explanation: "Değişken isimlerinde boşluk, nokta veya soru işareti kullanılamaz; okulNo doğrudur.",
    tip: "Değişken isimlerinde boşluk, nokta veya soru işareti kullanılamaz; okulNo doğrudur."
  },
  {
    id: "q14",
    category: "naming",
    question: "İkinci kelimenin ilk harfinin büyük yazıldığı (tcKimlikNo gibi) isimlendirme yöntemine ne denir?",
    options: ["Camel Karakter", "Sabit Değer", "Veri Dosyası", "Komut İsmi"],
    correct: 0,
    explanation: "Küçük harfle başlayıp sonraki kelimenin ilk harfini büyük yazmaya Camel Karakter denir.",
    tip: "Küçük harfle başlayıp sonraki kelimenin ilk harfini büyük yazmaya Camel Karakter denir."
  },
  {
    id: "q15",
    category: "naming",
    question: "Değişken isimlerinde boşluk karakteri yerine aşağıdakilerden hangisi kullanılabilir?",
    options: ["Alt çizgi (_)", "Soru işareti (?)", "Artı (+)", "Nokta (.)"],
    correct: 0,
    explanation: "Boşluk yerine alt çizgi (_) kullanılabilir (toplam_puan gibi).",
    tip: "Boşluk yerine alt çizgi (_) kullanılabilir (toplam_puan gibi)."
  },
  {
    id: "q16",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi özel karakter içerdiği için geçersizdir?",
    options: ["soru?", "soru", "soru1", "ilk_soru"],
    correct: 0,
    explanation: "?, *, /, -, +, #, %, & gibi özel karakterler değişken isminde kullanılamaz.",
    tip: "?, *, /, -, +, #, %, & gibi özel karakterler değişken isminde kullanılamaz."
  },
  {
    id: "q17",
    category: "naming",
    question: "Programlama dillerinde kullanılan komut isimleri değişken ismi olarak neden kullanılamaz?",
    options: [
      "Dil tarafından özel komut olarak ayrıldığı için",
      "Çok kısa oldukları için",
      "Rakam içerdikleri için",
      "Büyük harfle başladıkları için"
    ],
    correct: 0,
    explanation: "if, for, while, else, do, int gibi komut kelimeleri değişken adı olamaz.",
    tip: "if, for, while, else, do, int gibi komut kelimeleri değişken adı olamaz."
  },
  {
    id: "q18",
    category: "naming",
    question: "Aşağıdakilerden hangisi programlama komut ismi olduğu için değişken adı olamaz?",
    options: ["while", "sayac", "toplam", "sonuc"],
    correct: 0,
    explanation: "while bir döngü komutudur; değişken ismi olarak kullanılamaz.",
    tip: "while bir döngü komutudur; değişken ismi olarak kullanılamaz."
  },
  {
    id: "q19",
    category: "naming",
    question: '"Doğum yılı" bilgisini Camel Karakter kuralına ve Türkçe karakter uyarısına uygun yazılmış hâli hangisidir?',
    options: ["dogumYili", "Doğum Yılı", "1dogumYili", "dogum-yili"],
    correct: 0,
    explanation: "Türkçe karakter (ğ, ı) ve boşluk kullanmadan dogumYili şeklinde yazılmalıdır.",
    tip: "Türkçe karakter (ğ, ı) ve boşluk kullanmadan dogumYili şeklinde yazılmalıdır."
  },
  {
    id: "q20",
    category: "naming",
    question: "Değişken isimlerinde Türkçe karakter (ç, ğ, ı, ö, ş, ü) kullanımı hakkında aşağıdakilerden hangisi doğrudur?",
    options: [
      "Bazı platformlar desteklemediği için tavsiye edilmez",
      "Kesinlikle zorunludur",
      "Sadece başta kullanılır",
      "Sabitlerde zorunludur"
    ],
    correct: 0,
    explanation: "Bazı yazılımlar Türkçe karakterleri desteklemediği için İngilizce karakterler tercih edilir.",
    tip: "Bazı yazılımlar Türkçe karakterleri desteklemediği için İngilizce karakterler tercih edilir."
  },
  {
    id: "q21",
    category: "problem",
    question: "Bir sinema salonu bilet satış programında aşağıdakilerden hangisi uygun bir değişken ismidir?",
    options: ["biletFiyati", "Bilet Fiyatı", "1bilet", "bilet?"],
    correct: 0,
    explanation: "Anlamlı, boşluksuz ve Türkçe karaktersiz biletFiyati ismi en uygun seçenektir.",
    tip: "Anlamlı, boşluksuz ve Türkçe karaktersiz biletFiyati ismi en uygun seçenektir."
  },
  {
    id: "q22",
    category: "problem",
    question: "Bir yolculuk rezervasyon programında yolcunun gideceği yeri tutmak için en uygun değişken ismi hangisidir?",
    options: ["varisYeri", "x", "Varış Yeri", "varis-yeri"],
    correct: 0,
    explanation: "Değişken ismi içerdiği değerle tutarlı ve anlaşılır olmalıdır (varisYeri).",
    tip: "Değişken ismi içerdiği değerle tutarlı ve anlaşılır olmalıdır (varisYeri)."
  },
  {
    id: "q23",
    category: "problem",
    question: "Bir çalışanın maaşını hesaplayan programda çalışılan süreyi tutmak için hangisi geçerli bir değişken ismidir?",
    options: ["calismaSaati", "çalışma saati", "2calisma", "for"],
    correct: 0,
    explanation: "Boşluk ve Türkçe karakter içermeyen calismaSaati geçerli bir isimdir.",
    tip: "Boşluk ve Türkçe karakter içermeyen calismaSaati geçerli bir isimdir."
  },
  {
    id: "q24",
    category: "naming",
    question: "Aşağıdaki eşleştirmelerden hangisi yanlıştır?",
    options: ["Okul No. (Doğru)", "sayi1 (Doğru)", "tcKimlikNo (Doğru)", "1sayı (Yanlış)"],
    correct: 0,
    explanation: "Okul No. hem boşluk hem nokta içerdiği için yanlış bir değişken ismidir.",
    tip: "Okul No. hem boşluk hem nokta içerdiği için yanlış bir değişken ismidir."
  },

  // =========================================================
  // YENİ 100 SORU – BÖLÜM 1: HAFIZA VE DOSYA KAVRAMI (q25–q49: 25 Soru)
  // =========================================================
  {
    id: "q25",
    category: "concepts",
    question: "Programların kullandığı metin, tablo veya fotoğraf gibi bilgileri kalıcı olarak saklayan dosya türü hangisidir?",
    options: ["Veri dosyaları", "Program dosyaları", "Geçici hafıza", "Sabit değerler"],
    correct: 0,
    explanation: "İşlenen ve saklanan bilgileri tutan dosyalara veri dosyaları denir.",
    tip: "İşlenen ve saklanan bilgileri tutan dosyalara veri dosyaları denir."
  },
  {
    id: "q26",
    category: "concepts",
    question: "Önce 'yas = 14' ardından 'yas = 15' ataması yapıldığında hafızadaki 'yas' konumunda hangi değer bulunur?",
    options: ["15", "14", "29", "14 ve 15 birlikte"],
    correct: 0,
    explanation: "Bir hafıza konumu aynı anda yalnızca tek bir değer tutar; 15 yazıldığında eski değer olan 14 silinir.",
    tip: "Bir hafıza konumu aynı anda yalnızca tek bir değer tutar; 15 yazıldığında eski değer olan 14 silinir."
  },
  {
    id: "q27",
    category: "concepts",
    question: "Bir metin belgesinde yazı yazarken henüz 'Kaydet' demeden elektrik kesilirse yazılar neden kaybolur?",
    options: [
      "Yazılar henüz geçici hafızada (RAM) tutulduğu için",
      "Sabit disk elektrik gidince kendini sıfırladığı için",
      "Klavye hafızası dolduğu için",
      "Monitör kapandığı için"
    ],
    correct: 0,
    explanation: "Kaydedilmemiş veriler geçici hafızada (RAM) bulunur ve elektrik kesildiğinde silinir.",
    tip: "Kaydedilmemiş veriler geçici hafızada (RAM) bulunur ve elektrik kesildiğinde silinir."
  },
  {
    id: "q28",
    category: "concepts",
    question: "Bir öğrencinin hazırladığı ödev belgesini yarın tekrar açabilmek için ne yapması gerekir?",
    options: [
      "Sabit disk gibi kalıcı bir ortama dosya olarak kaydetmesi",
      "Sadece geçici hafızada (RAM) bırakması",
      "Bilgisayarı hemen kapatması",
      "Değişken ismini silmesi"
    ],
    correct: 0,
    explanation: "Bilgilerin daha sonra tekrar kullanılabilmesi için kalıcı depolama ortamına dosya olarak kaydedilmesi gerekir.",
    tip: "Bilgilerin daha sonra tekrar kullanılabilmesi için kalıcı depolama ortamına dosya olarak kaydedilmesi gerekir."
  },
  {
    id: "q29",
    category: "concepts",
    question: "Aşağıdakilerden hangisi kalıcı depolama ortamına örnek gösterilebilir?",
    options: ["Sabit Disk (HDD / SSD)", "Geçici Bellek (RAM)", "Monitör", "Klavye"],
    correct: 0,
    explanation: "Sabit disk (HDD/SSD) elektrik kesilse bile dosyaları kalıcı olarak saklayan depolama birimidir.",
    tip: "Sabit disk (HDD/SSD) elektrik kesilse bile dosyaları kalıcı olarak saklayan depolama birimidir."
  },
  {
    id: "q30",
    category: "concepts",
    question: "Bir hafıza alanında önce 'sehir = Ankara' sonra 'sehir = İzmir' yazıldığında 'Ankara' verisine ne olur?",
    options: ["Silinir", "İzmir ile birleşir", "Program dosyasına dönüşür", "Sabit olarak saklanır"],
    correct: 0,
    explanation: "Aynı değişkene yeni bir değer atandığında önceki değer silinir ve yerine yenisi yazılır.",
    tip: "Aynı değişkene yeni bir değer atandığında önceki değer silinir ve yerine yenisi yazılır."
  },
  {
    id: "q31",
    category: "concepts",
    question: "Bilgisayarda dosya kavramı genel olarak hangi iki ana gruba ayrılır?",
    options: [
      "Program dosyaları ve Veri dosyaları",
      "Sabit dosyalar ve Hareketli dosyalar",
      "Rakam dosyaları ve Harf dosyaları",
      "Geçici dosyalar ve Kova dosyaları"
    ],
    correct: 0,
    explanation: "Bilgisayardaki dosyalar, komutları tutan program dosyaları ve bilgileri tutan veri dosyaları olarak ayrılır.",
    tip: "Bilgisayardaki dosyalar, komutları tutan program dosyaları ve bilgileri tutan veri dosyaları olarak ayrılır."
  },
  {
    id: "q32",
    category: "concepts",
    question: "Bir hesap makinesi uygulamasını çalıştıran komutların bulunduğu dosya aşağıdakilerden hangisidir?",
    options: ["Program dosyası", "Veri dosyası", "Geçici değişken", "Sabit değer"],
    correct: 0,
    explanation: "Bilgisayarın gerçekleştireceği komutları barındıran dosyalar program dosyasıdır.",
    tip: "Bilgisayarın gerçekleştireceği komutları barındıran dosyalar program dosyasıdır."
  },
  {
    id: "q33",
    category: "concepts",
    question: "Okuldaki tüm 9. sınıf öğrencilerinin isim ve numaralarını saklayan liste dosyası hangi dosya türüne girer?",
    options: ["Veri dosyası", "Program dosyası", "Geçici hafıza", "Komut kelimesi"],
    correct: 0,
    explanation: "Öğrenci listesi gibi bilgileri depolayan dosyalar veri dosyası olarak adlandırılır.",
    tip: "Öğrenci listesi gibi bilgileri depolayan dosyalar veri dosyası olarak adlandırılır."
  },
  {
    id: "q34",
    category: "concepts",
    question: "Bir değişken hafızada aynı anda en fazla kaç farklı değer tutabilir?",
    options: ["Yalnızca 1 değer", "En fazla 2 değer", "10 değer", "Sınırsız değer"],
    correct: 0,
    explanation: "Hafızada bir değişken için ayrılan alan aynı anda yalnızca tek bir değer saklayabilir.",
    tip: "Hafızada bir değişken için ayrılan alan aynı anda yalnızca tek bir değer saklayabilir."
  },
  {
    id: "q35",
    category: "concepts",
    question: "Bir oyunda 'can = 3', sonra 'can = 2', en son 'can = 1' yapıldığında hafızadaki 'can' değişkeninde hangi değer kalır?",
    options: ["1", "3", "6", "321"],
    correct: 0,
    explanation: "Her yeni atamada eski değer silindiği için hafızada yalnızca en son atanan değer (1) kalır.",
    tip: "Her yeni atamada eski değer silindiği için hafızada yalnızca en son atanan değer (1) kalır."
  },
  {
    id: "q36",
    category: "concepts",
    question: "Sabit disk üzerindeki bir veri dosyasının geçici hafızadan (RAM) en önemli farkı nedir?",
    options: [
      "Bilgisayar kapatıldığında da bilgilerin silinmeden kalıcı olması",
      "Sadece tek bir sayı saklayabilmesi",
      "Elektrik gidince hemen boşalması",
      "İsim verilememesi"
    ],
    correct: 0,
    explanation: "Sabit diskteki dosyalar kalıcıdır; RAM ise yalnızca program çalışırken verileri geçici olarak tutar.",
    tip: "Sabit diskteki dosyalar kalıcıdır; RAM ise yalnızca program çalışırken verileri geçici olarak tutar."
  },
  {
    id: "q37",
    category: "concepts",
    question: "Bir program çalıştırılırken bilgisayarın geçici hafızada (RAM) veriler için ayırdığı etiketli alanlara ne denir?",
    options: ["Hafıza konumu (Değişken / Sabit)", "Yazıcı kuyruğu", "Kablo hattı", "Ekran parlaklığı"],
    correct: 0,
    explanation: "Bilgisayar verileri hafızada belirli isimlerle etiketlenmiş konumlarda (sabit ve değişkenlerde) tutar.",
    tip: "Bilgisayar verileri hafızada belirli isimlerle etiketlenmiş konumlarda (sabit ve değişkenlerde) tutar."
  },
  {
    id: "q38",
    category: "concepts",
    question: "Bir öğrencinin çektiği sınıf fotoğrafını bilgisayarında sakladığı dosya hangi türe örnektir?",
    options: ["Veri dosyası", "Program dosyası", "Geçici bellek", "Komut listesi"],
    correct: 0,
    explanation: "Fotoğraf, ses, metin gibi içerikleri barındıran dosyalar veri dosyasıdır.",
    tip: "Fotoğraf, ses, metin gibi içerikleri barındıran dosyalar veri dosyasıdır."
  },
  {
    id: "q39",
    category: "concepts",
    question: "Program kapanıp ertesi gün tekrar açıldığında, sadece RAM'de tutulan (dosyaya kaydedilmemiş) bir skor bilgisi ne durumdadır?",
    options: [
      "Silinmiş durumdadır",
      "Kendiliğinden iki katına çıkmıştır",
      "Sabit değere dönüşmüştür",
      "Hiç değişmeden bekliyordur"
    ],
    correct: 0,
    explanation: "RAM geçici bellek olduğu için program kapatıldığında içindeki kaydedilmemiş veriler silinir.",
    tip: "RAM geçici bellek olduğu için program kapatıldığında içindeki kaydedilmemiş veriler silinir."
  },
  {
    id: "q40",
    category: "concepts",
    question: "'not = 60' atamasından sonra 'not = 95' yapılırsa eski 60 değerine ne olur?",
    options: [
      "Üzerine 95 yazıldığı için 60 silinir",
      "60 ve 95'in ortalaması alınır",
      "60 sayısı sabit diske kopyalanır",
      "Değişken hata verir"
    ],
    correct: 0,
    explanation: "Yeni bir değer atandığında önceki değer silinir ve hafızada yalnızca yeni değer tutulur.",
    tip: "Yeni bir değer atandığında önceki değer silinir ve hafızada yalnızca yeni değer tutulur."
  },
  {
    id: "q41",
    category: "concepts",
    question: "Bir kütüphane uygulamasında hem kitap kayıt programı hem de kitapların listesi vardır. Kitap listesi hangisidir?",
    options: ["Veri dosyası", "Program dosyası", "Geçici hafıza", "Yasaklı kelime"],
    correct: 0,
    explanation: "Kitapların adlarını ve bilgilerini barındıran liste dosyası bir veri dosyasıdır.",
    tip: "Kitapların adlarını ve bilgilerini barındıran liste dosyası bir veri dosyasıdır."
  },
  {
    id: "q42",
    category: "concepts",
    question: "Aşağıdaki durumlardan hangisinde bilgiler kalıcı olarak saklanmış olur?",
    options: [
      "Bilgiler sabit diskte bir dosyaya kaydedildiğinde",
      "Bilgiler sadece program çalışırken RAM'de tutulduğunda",
      "Ekranda yazı görünüp kaydedilmeden kapatıldığında",
      "Değişkene yeni değer atanıp program kapatıldığında"
    ],
    correct: 0,
    explanation: "Kalıcı saklama yalnızca sabit disk gibi kalıcı depolama birimlerine dosya olarak kaydedilince gerçekleşir.",
    tip: "Kalıcı saklama yalnızca sabit disk gibi kalıcı depolama birimlerine dosya olarak kaydedilince gerçekleşir."
  },
  {
    id: "q43",
    category: "concepts",
    question: "Bir çizim programının kendi çalıştırma komutlarını barındıran dosya aşağıdakilerden hangisidir?",
    options: ["Program dosyası", "Veri dosyası", "Sabit değer", "Geçici değişken"],
    correct: 0,
    explanation: "Uygulamanın çalışmasını sağlayan komutları içeren dosya program dosyasıdır; çizilen resim ise veri dosyasıdır.",
    tip: "Uygulamanın çalışmasını sağlayan komutları içeren dosya program dosyasıdır; çizilen resim ise veri dosyasıdır."
  },
  {
    id: "q44",
    category: "concepts",
    question: "Hafıza konumlarını kovalara benzettiğimizde, kovanın içine yeni bir top koymak için önce ne olur?",
    options: [
      "Eski veri çıkar (silinir) ve yerine yeni veri yerleşir",
      "Kovanın ismi değişir",
      "Kova sabit diske dönüşür",
      "Kovanın içine hiç veri konulamaz"
    ],
    correct: 0,
    explanation: "Hafıza konumunda aynı anda bir değer bulunur; yeni değer geldiğinde eski değer silinir.",
    tip: "Hafıza konumunda aynı anda bir değer bulunur; yeni değer geldiğinde eski değer silinir."
  },
  {
    id: "q45",
    category: "concepts",
    question: "Bir müzik uygulamasında şarkının ses kaydı hangi dosya türüne örnektir?",
    options: ["Veri dosyası", "Program dosyası", "Geçici bellek", "Anahtar kelime"],
    correct: 0,
    explanation: "Müzik, video, resim ve belge dosyaları işlenen içeriği saklayan veri dosyalarıdır.",
    tip: "Müzik, video, resim ve belge dosyaları işlenen içeriği saklayan veri dosyalarıdır."
  },
  {
    id: "q46",
    category: "concepts",
    question: "Önce 'isim = Ayşe' sonra 'isim = Zeynep' ataması yapıldığında ekrana 'isim' yazdırılırsa ne görünür?",
    options: ["Zeynep", "Ayşe", "Ayşe Zeynep", "Hiçbir şey"],
    correct: 0,
    explanation: "Değişken en son atanan değeri saklar; 'Ayşe' silinmiş ve yerine 'Zeynep' yazılmıştır.",
    tip: "Değişken en son atanan değeri saklar; 'Ayşe' silinmiş ve yerine 'Zeynep' yazılmıştır."
  },
  {
    id: "q47",
    category: "concepts",
    question: "Bilgisayarın geçici hafızası (RAM) ile ilgili aşağıdakilerden hangisi doğrudur?",
    options: [
      "Program çalışırken verileri geçici tutar, kapanınca siler",
      "Verileri elektrik kesilse bile yıllarca saklar",
      "Sadece yazıcıdan çıktı almak için kullanılır",
      "Program dosyalarının tek kalıcı deposudur"
    ],
    correct: 0,
    explanation: "RAM geçici çalışma belleğidir; güç kesildiğinde veya program sonlandığında içeriği silinir.",
    tip: "RAM geçici çalışma belleğidir; güç kesildiğinde veya program sonlandığında içeriği silinir."
  },
  {
    id: "q48",
    category: "concepts",
    question: "Bir okul yönetim sisteminde notları hesaplayan yazılım hangi dosya, öğrencilerin karne notları listesi hangi dosyadır?",
    options: [
      "Yazılım: Program dosyası — Not listesi: Veri dosyası",
      "Yazılım: Veri dosyası — Not listesi: Program dosyası",
      "İkisi de geçici hafızadır",
      "İkisi de sadece sabittir"
    ],
    correct: 0,
    explanation: "İşlemleri yapan yazılım program dosyası, saklanan öğrenci notları ise veri dosyasıdır.",
    tip: "İşlemleri yapan yazılım program dosyası, saklanan öğrenci notları ise veri dosyasıdır."
  },
  {
    id: "q49",
    category: "concepts",
    question: "Program içinde verilerin hafızada karıştırılmadan bulunabilmesi için her hafıza konumuna ne verilir?",
    options: ["Benzersiz ve anlamlı bir isim", "Sadece bir nokta işareti", "Rastgele bir boşluk", "Dosya uzantısı"],
    correct: 0,
    explanation: "Hafızadaki verilere kolayca erişebilmek için her sabit ve değişkene kurallara uygun bir isim verilir.",
    tip: "Hafızadaki verilere kolayca erişebilmek için her sabit ve değişkene kurallara uygun bir isim verilir."
  },

  // =========================================================
  // YENİ 100 SORU – BÖLÜM 2: SABİT VE DEĞİŞKEN FARKI (q50–q74: 25 Soru)
  // =========================================================
  {
    id: "q50",
    category: "constvar",
    question: "Aşağıdakilerden hangisi bir programda SABİT olarak tanımlanmalıdır?",
    options: ["Bir haftadaki gün sayısı (7)", "Günlük hava sıcaklığı", "Öğrencinin sınav notu", "Otomobilin anlık hızı"],
    correct: 0,
    explanation: "Bir haftadaki gün sayısı her zaman 7'dir ve hiç değişmediği için sabit olarak tanımlanır.",
    tip: "Bir haftadaki gün sayısı her zaman 7'dir ve hiç değişmediği için sabit olarak tanımlanır."
  },
  {
    id: "q51",
    category: "constvar",
    question: "Aşağıdakilerden hangisi bir programda DEĞİŞKEN olarak tanımlanmalıdır?",
    options: ["Telefonun anlık pil yüzdesi", "Bir gündeki saat sayısı (24)", "Pi sayısı (3.14)", "Bir yıldaki ay sayısı (12)"],
    correct: 0,
    explanation: "Telefonun pil yüzdesi zamanla azalıp arttığı için değişken olarak tanımlanmalıdır.",
    tip: "Telefonun pil yüzdesi zamanla azalıp arttığı için değişken olarak tanımlanmalıdır."
  },
  {
    id: "q52",
    category: "constvar",
    question: "Bir takvim uygulamasında 'bir yıldaki ay sayısı = 12' değeri hangisidir?",
    options: ["Sabit", "Değişken", "Veri dosyası", "Yasaklı komut"],
    correct: 0,
    explanation: "Bir yıldaki ay sayısı (12) asla değişmeyeceği için sabit olarak tanımlanır.",
    tip: "Bir yıldaki ay sayısı (12) asla değişmeyeceği için sabit olarak tanımlanır."
  },
  {
    id: "q53",
    category: "constvar",
    question: "Süre çevirme programında girilen saati dakikaya çevirirken '60' değeri neden sabittir?",
    options: [
      "Bir saat her zaman 60 dakika olduğu ve hiç değişmediği için",
      "Kullanıcı her seferinde 60'ı değiştirdiği için",
      "60 sayısı çift sayı olduğu için",
      "Değişkenler sayı tutamadığı için"
    ],
    correct: 0,
    explanation: "Bir saat daima 60 dakikadır; program boyunca aynı kaldığı için 60 sabit, girilen saat ise değişkendir.",
    tip: "Bir saat daima 60 dakikadır; program boyunca aynı kaldığı için 60 sabit, girilen saat ise değişkendir."
  },
  {
    id: "q54",
    category: "constvar",
    question: "Bir market kasasında müşterinin sepetindeki toplam tutar neden DEĞİŞKEN olmalıdır?",
    options: [
      "Yeni ürün eklendikçe veya çıkarıldıkça tutar sürekli değiştiği için",
      "Sepet tutarı her müşteride aynı olduğu için",
      "Sabitler para birimi tutamadığı için",
      "Kasada hiç sabit kullanılmadığı için"
    ],
    correct: 0,
    explanation: "Program akışı boyunca değeri artabilen veya azalabilen veriler değişken olarak tanımlanır.",
    tip: "Program akışı boyunca değeri artabilen veya azalabilen veriler değişken olarak tanımlanır."
  },
  {
    id: "q55",
    category: "constvar",
    question: "Fizik problemlerinde kullanılan 'yerçekimi ivmesi = 9.8' verisi aşağıdakilerden hangisidir?",
    options: ["Sabit", "Değişken", "Program dosyası", "Camel Karakter"],
    correct: 0,
    explanation: "Yerçekimi ivmesi (9.8) çözüm süreci boyunca aynı kaldığından sabit olarak tanımlanır.",
    tip: "Yerçekimi ivmesi (9.8) çözüm süreci boyunca aynı kaldığından sabit olarak tanımlanır."
  },
  {
    id: "q56",
    category: "constvar",
    question: "Bir öğrencinin dönem boyunca yaptığı devamsızlık gün sayısı programda hangisi olarak tutulmalıdır?",
    options: ["Değişken", "Sabit", "Program dosyası", "Komut ismi"],
    correct: 0,
    explanation: "Devamsızlık sayısı öğrenciye ve günlere göre artabileceği için değişkendir.",
    tip: "Devamsızlık sayısı öğrenciye ve günlere göre artabileceği için değişkendir."
  },
  {
    id: "q57",
    category: "constvar",
    question: "Geometri programında 'üçgenin iç açıları toplamı = 180' bilgisi nedir?",
    options: ["Sabit", "Değişken", "Veri dosyası", "Özel karakter"],
    correct: 0,
    explanation: "Üçgenin iç açıları toplamı her zaman 180 derecedir; değişmediği için sabittir.",
    tip: "Üçgenin iç açıları toplamı her zaman 180 derecedir; değişmediği için sabittir."
  },
  {
    id: "q58",
    category: "constvar",
    question: "Aşağıdaki ikililerden hangisinde 1. veri SABİT, 2. veri DEĞİŞKEN'dir?",
    options: [
      "Bir gündeki saat sayısı (24) — Anlık hava sıcaklığı",
      "Öğrencinin boyu — Öğrencinin kilosu",
      "Oyun skoru — Pi sayısı (3.14)",
      "Araç hızı — Sepet tutarı"
    ],
    correct: 0,
    explanation: "Bir gündeki saat sayısı (24) hiç değişmeyen bir sabittir; hava sıcaklığı ise sürekli değişen bir değişkendir.",
    tip: "Bir gündeki saat sayısı (24) hiç değişmeyen bir sabittir; hava sıcaklığı ise sürekli değişen bir değişkendir."
  },
  {
    id: "q59",
    category: "constvar",
    question: "Bir kargo firması tüm paketler için sabit 50 TL taban ücret almakta, paket ağırlığı ise müşteriden müşteriye değişmektedir. Hangisi DEĞİŞKENDİR?",
    options: ["Paket ağırlığı", "Sabit taban ücret (50 TL)", "1 kilogramın 1000 gram olması", "Haftadaki gün sayısı"],
    correct: 0,
    explanation: "Her gönderide paket ağırlığı farklı olacağı için ağırlık değişken, sabit taban ücret ise sabittir.",
    tip: "Her gönderide paket ağırlığı farklı olacağı için ağırlık değişken, sabit taban ücret ise sabittir."
  },
  {
    id: "q60",
    category: "constvar",
    question: "Sabitler ile ilgili aşağıdaki ifadelerden hangisi DOĞRUDUR?",
    options: [
      "Programın başından sonuna kadar değeri aynı kalır",
      "Her adımda değeri kullanıcı tarafından değiştirilir",
      "Yalnızca oyun skorlarını saklamak için kullanılır",
      "İsimleri rakamla başlamak zorundadır"
    ],
    correct: 0,
    explanation: "Sabitler, problemin çözümü boyunca değeri değiştirilemeyen verilerdir.",
    tip: "Sabitler, problemin çözümü boyunca değeri değiştirilemeyen verilerdir."
  },
  {
    id: "q61",
    category: "constvar",
    question: "Bir karenin çevresini hesaplayan programda (Çevre = 4 * kenar) '4' sayısı ve 'kenar' uzunluğu sırasıyla nedir?",
    options: [
      "4: Sabit — kenar: Değişken",
      "4: Değişken — kenar: Sabit",
      "İkisi de sabittir",
      "İkisi de değişkendir"
    ],
    correct: 0,
    explanation: "Karenin kenar sayısı her zaman 4 (sabit), kullanıcı tarafından girilen kenar uzunluğu ise değişkendir.",
    tip: "Karenin kenar sayısı her zaman 4 (sabit), kullanıcı tarafından girilen kenar uzunluğu ise değişkendir."
  },
  {
    id: "q62",
    category: "constvar",
    question: "Bir fatura yazılımında tüm ürünlerde aynı uygulanan 'KDV oranı = 0.20' hangisine örnektir?",
    options: ["Sabit", "Değişken", "Veri dosyası", "Geçersiz isim"],
    correct: 0,
    explanation: "Program boyunca sabit olarak belirlenen vergi/KDV oranı sabittir.",
    tip: "Program boyunca sabit olarak belirlenen vergi/KDV oranı sabittir."
  },
  {
    id: "q63",
    category: "constvar",
    question: "Bir araba yarışı oyununda aşağıdakilerden hangisi DEĞİŞKEN olarak tanımlanır?",
    options: ["Arabanın anlık hızı", "1 dakikanın 60 saniye olması", "Pi sayısı", "Bir haftadaki gün sayısı"],
    correct: 0,
    explanation: "Yarış boyunca arabanın hızı sürekli arttığı ve azaldığı için değişkendir.",
    tip: "Yarış boyunca arabanın hızı sürekli arttığı ve azaldığı için değişkendir."
  },
  {
    id: "q64",
    category: "constvar",
    question: "Aşağıdakilerden hangisi DEĞİŞKEN değildir (Sabittir)?",
    options: ["1 metrenin 100 santimetre olması", "Öğrencinin aldığı yazılı notu", "Mağazadaki stok adedi", "Günlük adım sayısı"],
    correct: 0,
    explanation: "1 metre daima 100 santimetredir; evrensel ve değişmez olduğu için sabittir.",
    tip: "1 metre daima 100 santimetredir; evrensel ve değişmez olduğu için sabittir."
  },
  {
    id: "q65",
    category: "constvar",
    question: "Bir su ısıtıcı simülasyonunda 'suyun kaynama noktası = 100' sabitken, 'anlık su sıcaklığı' nedir?",
    options: ["Değişken", "Sabit", "Program dosyası", "Komut kelimesi"],
    correct: 0,
    explanation: "Isıtıcı çalıştıkça suyun sıcaklığı arttığı için anlık su sıcaklığı değişkendir.",
    tip: "Isıtıcı çalıştıkça suyun sıcaklığı arttığı için anlık su sıcaklığı değişkendir."
  },
  {
    id: "q66",
    category: "constvar",
    question: "Bir öğrencinin klavyeden adını girmesini isteyen programda 'ogrenciAdi' neden değişkendir?",
    options: [
      "Programı kullanan her öğrenci farklı bir ad girebileceği için",
      "Metinler sabit olarak saklanamadığı için",
      "Tüm öğrencilerin adı aynı olduğu için",
      "İsminde büyük harf bulunduğu için"
    ],
    correct: 0,
    explanation: "Kullanıcıdan alınan ve kişiden kişiye farklılaşan bilgiler değişken olarak tanımlanır.",
    tip: "Kullanıcıdan alınan ve kişiden kişiye farklılaşan bilgiler değişken olarak tanımlanır."
  },
  {
    id: "q67",
    category: "constvar",
    question: "Kova analojisinde kovanın üzerindeki etiket ile içindeki malzeme neyi temsil eder?",
    options: [
      "Etiket: Değişkenin adı — İçindeki malzeme: Değişkenin değeri",
      "Etiket: Sabit disk — İçindeki malzeme: Monitör",
      "Etiket: Değişkenin değeri — İçindeki malzeme: Değişkenin adı",
      "Etiket: Program dosyası — İçindeki malzeme: Klavye"
    ],
    correct: 0,
    explanation: "Kovanın üzerindeki etiket değişmeyen 'değişken adını', içine koyulan ve değişebilen malzeme ise 'değeri' temsil eder.",
    tip: "Kovanın üzerindeki etiket değişmeyen 'değişken adını', içine koyulan ve değişebilen malzeme ise 'değeri' temsil eder."
  },
  {
    id: "q68",
    category: "constvar",
    question: "Bir okul sınav değerlendirme programında ders geçme sınırı herkes için 50 olarak belirlenmiştir. '50' değeri nedir?",
    options: ["Sabit", "Değişken", "Veri dosyası", "Özel sembol"],
    correct: 0,
    explanation: "Tüm öğrenciler için aynı kalan ve program boyunca değişmeyen sınır değeri sabittir.",
    tip: "Tüm öğrenciler için aynı kalan ve program boyunca değişmeyen sınır değeri sabittir."
  },
  {
    id: "q69",
    category: "constvar",
    question: "Bir e-ticaret sitesinde 'sepettekiUrunSayisi' başlangıçta 0, sonra 1, sonra 3 oluyor. Bu veri nedir?",
    options: ["Değişken", "Sabit", "Komut ismi", "Program dosyası"],
    correct: 0,
    explanation: "Alışveriş süresince değeri sürekli güncellendiği için sepettekiUrunSayisi bir değişkendir.",
    tip: "Alışveriş süresince değeri sürekli güncellendiği için sepettekiUrunSayisi bir değişkendir."
  },
  {
    id: "q70",
    category: "constvar",
    question: "Dairenin çevresini hesaplayan (Çevre = 2 * pi * r) programda aşağıdakilerden hangisi DEĞİŞKENDİR?",
    options: ["r (Yarıçap)", "pi (3.14)", "2 sayısı", "Formülün kendisi"],
    correct: 0,
    explanation: "2 ve pi değerleri her zaman sabit kalır; kullanıcının girdiği yarıçap (r) ve sonuç olan çevre değişkendir.",
    tip: "2 ve pi değerleri her zaman sabit kalır; kullanıcının girdiği yarıçap (r) ve sonuç olan çevre değişkendir."
  },
  {
    id: "q71",
    category: "constvar",
    question: "Aşağıdakilerden hangisi bir programda SABİT olarak tanımlanmaya en uygundur?",
    options: ["Suyun donma noktası (0 derece)", "Bugünkü rüzgâr hızı", "Müşterinin sipariş tutarı", "Kütüphanedeki ödünç kitap sayısı"],
    correct: 0,
    explanation: "Suyun deniz seviyesinde donma noktası (0 derece) değişmeyen bir değer olduğu için sabittir.",
    tip: "Suyun deniz seviyesinde donma noktası (0 derece) değişmeyen bir değer olduğu için sabittir."
  },
  {
    id: "q72",
    category: "constvar",
    question: "Bir sağlık uygulamasında kullanıcının gün içinde attığı 'adimSayisi' neden sabit olamaz?",
    options: [
      "Kullanıcı yürüdükçe adım sayısı sürekli arttığı için",
      "Adım sayısı çok büyük olduğu için",
      "Sabitler yalnızca metin tutabildiği için",
      "İsminde Türkçe karakter olmadığı için"
    ],
    correct: 0,
    explanation: "Değeri sürekli güncellenen veriler sabit olamaz; değişken olarak tanımlanmalıdır.",
    tip: "Değeri sürekli güncellenen veriler sabit olamaz; değişken olarak tanımlanmalıdır."
  },
  {
    id: "q73",
    category: "constvar",
    question: "Aşağıdaki gruplardan hangisinin TAMAMI değişkendir?",
    options: [
      "Sınav puanı, hava sıcaklığı, oyun skoru",
      "Pi sayısı, haftadaki gün sayısı, yıldaki ay sayısı",
      "Bir gündeki saat sayısı, sınav puanı, yerçekimi ivmesi",
      "Üçgenin iç açıları toplamı, karenin kenar sayısı, 1 saatteki dakika"
    ],
    correct: 0,
    explanation: "Sınav puanı, hava sıcaklığı ve oyun skoru sürekli farklı değerler alabildiği için tamamı değişkendir.",
    tip: "Sınav puanı, hava sıcaklığı ve oyun skoru sürekli farklı değerler alabildiği için tamamı değişkendir."
  },
  {
    id: "q74",
    category: "constvar",
    question: "Aşağıdaki gruplardan hangisinin TAMAMI sabittir?",
    options: [
      "Pi sayısı (3.14), haftadaki gün sayısı (7), yıldaki ay sayısı (12)",
      "Öğrencinin yaşı, ürün fiyatı, kalan can",
      "Pi sayısı, öğrencinin notu, rüzgâr hızı",
      "Sepet tutarı, araç hızı, günlük adım sayısı"
    ],
    correct: 0,
    explanation: "Pi sayısı, haftadaki gün sayısı ve yıldaki ay sayısı hiç değişmeyen evrensel sabitlerdir.",
    tip: "Pi sayısı, haftadaki gün sayısı ve yıldaki ay sayısı hiç değişmeyen evrensel sabitlerdir."
  },

  // =========================================================
  // YENİ 100 SORU – BÖLÜM 3: DEĞİŞKEN İSİMLENDİRME KURALLARI (q75–q99: 25 Soru)
  // =========================================================
  {
    id: "q75",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi GEÇERSİZDİR?",
    options: ["9sinif", "sinif9", "sinif_9", "dokuzuncuSinif"],
    correct: 0,
    explanation: "Değişken isimleri rakamla başlayamaz; '9sinif' yerine 'sinif9' kullanılmalıdır.",
    tip: "Değişken isimleri rakamla başlayamaz; '9sinif' yerine 'sinif9' kullanılmalıdır."
  },
  {
    id: "q76",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi boşluk içerdiği için YANLIŞTIR?",
    options: ["ad soyad", "adSoyad", "ad_soyad", "ogrenciAdSoyad"],
    correct: 0,
    explanation: "Değişken isimlerinde boşluk bırakılamaz; kelimeler 'adSoyad' veya 'ad_soyad' şeklinde birleştirilmelidir.",
    tip: "Değişken isimlerinde boşluk bırakılamaz; kelimeler 'adSoyad' veya 'ad_soyad' şeklinde birleştirilmelidir."
  },
  {
    id: "q77",
    category: "naming",
    question: "'urun-fiyati' değişken ismi neden geçersizdir?",
    options: [
      "Tire (-) özel karakterini içerdiği için",
      "İki kelimeden oluştuğu için",
      "Küçük harfle başladığı için",
      "İçinde rakam olmadığı için"
    ],
    correct: 0,
    explanation: "Tire (-) çıkarma işlemi sembolüdür ve değişken isminde kullanılamaz; doğrusu 'urun_fiyati' veya 'urunFiyati' olmalıdır.",
    tip: "Tire (-) çıkarma işlemi sembolüdür ve değişken isminde kullanılamaz; doğrusu 'urun_fiyati' veya 'urunFiyati' olmalıdır."
  },
  {
    id: "q78",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi programlama kurallarına TAMAMEN uygundur?",
    options: ["sinav_ortalamasi", "sınav ortalaması", "1sinavOrtalamasi", "sinav/ortalamasi"],
    correct: 0,
    explanation: "'sinav_ortalamasi' harfle başlar, Türkçe karakter ve boşluk içermez, izin verilen alt çizgi (_) sembolünü kullanır.",
    tip: "'sinav_ortalamasi' harfle başlar, Türkçe karakter ve boşluk içermez, izin verilen alt çizgi (_) sembolünü kullanır."
  },
  {
    id: "q79",
    category: "naming",
    question: "Aşağıdakilerden hangisi programlama komut ismi olduğu için değişken adı olarak KULLANILAMAZ?",
    options: ["if", "puan", "hiz", "yas"],
    correct: 0,
    explanation: "'if' koşul komutudur; programlama dillerinin ayrılmış komut kelimeleri değişken ismi yapılamaz.",
    tip: "'if' koşul komutudur; programlama dillerinin ayrılmış komut kelimeleri değişken ismi yapılamaz."
  },
  {
    id: "q80",
    category: "naming",
    question: "'Öğrenci numarası' bilgisinin Camel Karakter kuralına uygun yazımı hangisidir?",
    options: ["ogrenciNumarasi", "Öğrenci Numarası", "ogrenci-numarasi", "1ogrenciNumarasi"],
    correct: 0,
    explanation: "Camel Karakter kuralında boşluk ve Türkçe karakter kullanılmaz, ikinci kelimenin ilk harfi büyük yazılır: ogrenciNumarasi.",
    tip: "Camel Karakter kuralında boşluk ve Türkçe karakter kullanılmaz, ikinci kelimenin ilk harfi büyük yazılır: ogrenciNumarasi."
  },
  {
    id: "q81",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi özel karakter (#, %, $, @) içerdiği için GEÇERSİZDİR?",
    options: ["kdv%orani", "kdvOrani", "kdv_orani", "kdv20"],
    correct: 0,
    explanation: "Yüzde (%) özel bir semboldür ve değişken isminde kullanılamaz; 'kdvOrani' veya 'kdv_orani' kullanılmalıdır.",
    tip: "Yüzde (%) özel bir semboldür ve değişken isminde kullanılamaz; 'kdvOrani' veya 'kdv_orani' kullanılmalıdır."
  },
  {
    id: "q82",
    category: "naming",
    question: "'toplam+puan' ifadesi neden geçerli bir değişken adı olamaz?",
    options: [
      "Artı (+) matematiksel sembolü içerdiği için",
      "Çok uzun olduğu için",
      "Harfle başladığı için",
      "Rakam içermediği için"
    ],
    correct: 0,
    explanation: "+, -, *, / gibi matematiksel semboller değişken isimlerinde kesinlikle kullanılamaz.",
    tip: "+, -, *, / gibi matematiksel semboller değişken isimlerinde kesinlikle kullanılamaz."
  },
  {
    id: "q83",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi komut kelimesi olduğu için GEÇERSİZDİR?",
    options: ["else", "sonuc1", "toplamTutar", "ilk_deger"],
    correct: 0,
    explanation: "'else' bir programlama komut kelimesidir; değişken ismi olarak kullanılamaz.",
    tip: "'else' bir programlama komut kelimesidir; değişken ismi olarak kullanılamaz."
  },
  {
    id: "q84",
    category: "naming",
    question: "'2_donem_notu' değişken adındaki hata aşağıdakilerden hangisidir?",
    options: [
      "Rakam ile başlaması",
      "Alt çizgi içermesi",
      "Küçük harf içermesi",
      "Üç kelimeden oluşması"
    ],
    correct: 0,
    explanation: "Alt çizgi kullanımı doğrudur ancak değişken ismi '2' rakamıyla başlayamaz; doğrusu 'donem2_notu' olabilir.",
    tip: "Alt çizgi kullanımı doğrudur ancak değişken ismi '2' rakamıyla başlayamaz; doğrusu 'donem2_notu' olabilir."
  },
  {
    id: "q85",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi Türkçe karakter içermediği için en sağlıklı tercihtir?",
    options: ["kullaniciSifresi", "kullanıcıŞifresi", "şifre_1", "öğrenciYaşı"],
    correct: 0,
    explanation: "Farklı sistemlerde hata yaşamamak için ç, ğ, ı, ö, ş, ü olmadan 'kullaniciSifresi' şeklinde yazılmalıdır.",
    tip: "Farklı sistemlerde hata yaşamamak için ç, ğ, ı, ö, ş, ü olmadan 'kullaniciSifresi' şeklinde yazılmalıdır."
  },
  {
    id: "q86",
    category: "naming",
    question: "Aşağıdaki değişken isimlerinden hangisi DOĞRUDUR?",
    options: ["kitapSayfaSayisi", "kitap.sayfa.sayisi", "kitap sayfa sayisi", "3kitapSayfasi"],
    correct: 0,
    explanation: "'kitapSayfaSayisi' harfle başlar, nokta veya boşluk içermez ve Camel Karakter kuralına uyar.",
    tip: "'kitapSayfaSayisi' harfle başlar, nokta veya boşluk içermez ve Camel Karakter kuralına uyar."
  },
  {
    id: "q87",
    category: "naming",
    question: "Komut kelimeleri kuralına göre aşağıdaki doğru/yanlış eşleştirmelerinden hangisi HATALIDIR?",
    options: ["for (Doğru)", "dersAdi (Doğru)", "toplam_skor (Doğru)", "2puan (Yanlış)"],
    correct: 0,
    explanation: "'for' bir döngü komutudur; bu yüzden değişken adı olarak doğru değil YANLIŞTIR.",
    tip: "'for' bir döngü komutudur; bu yüzden değişken adı olarak doğru değil YANLIŞTIR."
  },
  {
    id: "q88",
    category: "naming",
    question: "Özel karakter kuralına göre aşağıdaki değişken değerlendirmelerinden hangisi YANLIŞTIR?",
    options: ["soru? (Doğru)", "not1 (Doğru)", "ogrenci_no (Doğru)", "Okul No (Yanlış)"],
    correct: 0,
    explanation: "'soru?' soru işareti özel karakterini içerdiği için geçersiz (Yanlış) bir değişken ismidir.",
    tip: "'soru?' soru işareti özel karakterini içerdiği için geçersiz (Yanlış) bir değişken ismidir."
  },
  {
    id: "q89",
    category: "naming",
    question: "'fiyat$' ifadesinin değişken adı olarak kullanılamama nedeni nedir?",
    options: [
      "Dolar ($) özel karakterini içermesi",
      "Beş harften oluşması",
      "Rakam bulunmaması",
      "Küçük harfle başlaması"
    ],
    correct: 0,
    explanation: "Değişken isimlerinde alt çizgi (_) dışında $, ?, !, #, % gibi özel karakterler kullanılamaz.",
    tip: "Değişken isimlerinde alt çizgi (_) dışında $, ?, !, #, % gibi özel karakterler kullanılamaz."
  },
  {
    id: "q90",
    category: "naming",
    question: "Değişken isimlerinin içinde rakam kullanımıyla ilgili doğru kural hangisidir?",
    options: [
      "Başta olmamak şartıyla ismin ortasında veya sonunda rakam kullanılabilir",
      "Değişken isminde hiçbir yerde rakam kullanılamaz",
      "Değişken ismi yalnızca rakamlardan oluşmalıdır",
      "Rakam mutlaka en başta bulunmalıdır"
    ],
    correct: 0,
    explanation: "Değişken isimleri rakamla başlayamaz ama harften sonra rakam içerebilir (Örn: sinav1, not2).",
    tip: "Değişken isimleri rakamla başlayamaz ama harften sonra rakam içerebilir (Örn: sinav1, not2)."
  },
  {
    id: "q91",
    category: "naming",
    question: "'Ders Saati' bilgisini alt çizgi (_) yöntemine göre en doğru nasıl isimlendiririz?",
    options: ["ders_saati", "Ders Saati", "ders-saati", "1_ders_saati"],
    correct: 0,
    explanation: "Boşluk yerine alt çizgi (_) kullanılarak ve harfle başlayarak 'ders_saati' yazılmalıdır.",
    tip: "Boşluk yerine alt çizgi (_) kullanılarak ve harfle başlayarak 'ders_saati' yazılmalıdır."
  },
  {
    id: "q92",
    category: "naming",
    question: "Aşağıdaki isimlerden hangisi nokta (.) içerdiği için GEÇERSİZDİR?",
    options: ["ad.soyad", "ad_soyad", "adSoyad", "adSoyad1"],
    correct: 0,
    explanation: "Nokta (.) değişken isimlerinde kullanılamaz; yerine alt çizgi (_) veya Camel Karakter tercih edilir.",
    tip: "Nokta (.) değişken isimlerinde kullanılamaz; yerine alt çizgi (_) veya Camel Karakter tercih edilir."
  },
  {
    id: "q93",
    category: "naming",
    question: "Aşağıdakilerden hangisi 'int' veya 'do' gibi ayrılmış komut kelimesi DEĞİLDİR (değişken adı olabilir)?",
    options: ["miktar", "int", "while", "if"],
    correct: 0,
    explanation: "'int', 'while' ve 'if' programlama komut kelimeleridir; 'miktar' ise geçerli bir değişken adıdır.",
    tip: "'int', 'while' ve 'if' programlama komut kelimeleridir; 'miktar' ise geçerli bir değişken adıdır."
  },
  {
    id: "q94",
    category: "naming",
    question: "'urun*adedi' ifadesi neden hatalı bir değişken ismidir?",
    options: [
      "Çarpma sembolü (*) özel karakterini içerdiği için",
      "Küçük harflerle yazıldığı için",
      "Türkçe karakter içermediği için",
      "Rakam kullanılmadığı için"
    ],
    correct: 0,
    explanation: "Yıldız (*) çarpma operatörüdür ve değişken adlarında kullanılamaz; doğrusu 'urunAdedi' veya 'urun_adedi' olmalıdır.",
    tip: "Yıldız (*) çarpma operatörüdür ve değişken adlarında kullanılamaz; doğrusu 'urunAdedi' veya 'urun_adedi' olmalıdır."
  },
  {
    id: "q95",
    category: "naming",
    question: "'kargo takip no' ifadesinin Camel Karakter kuralına uygun hâli hangisidir?",
    options: ["kargoTakipNo", "Kargo Takip No", "kargo.takip.no", "1kargoTakipNo"],
    correct: 0,
    explanation: "Camel Karakter yönteminde ilk kelime küçük, sonraki her kelimenin ilk harfi büyük ve bitişik yazılır: kargoTakipNo.",
    tip: "Camel Karakter yönteminde ilk kelime küçük, sonraki her kelimenin ilk harfi büyük ve bitişik yazılır: kargoTakipNo."
  },
  {
    id: "q96",
    category: "naming",
    question: "Aşağıdaki 4 değişkenden hangisi GEÇERLİ bir isimlendirmedir?",
    options: ["ogrenci_sayisi", "öğrenci sayısı", "ogrenci&sayisi", "5ogrenci"],
    correct: 0,
    explanation: "'ogrenci_sayisi' harfle başlar, boşluk/özel karakter/Türkçe karakter içermez ve alt çizgi kullanır.",
    tip: "'ogrenci_sayisi' harfle başlar, boşluk/özel karakter/Türkçe karakter içermez ve alt çizgi kullanır."
  },
  {
    id: "q97",
    category: "naming",
    question: "'gün_sayısı' yerine neden 'gun_sayisi' yazmak daha doğrudur?",
    options: [
      "ü ve ı Türkçe karakterleri bazı sistemlerde sorun çıkarabileceği için",
      "Alt çizgi kullanılamadığı için",
      "Değişken isimleri 10 harften uzun olamadığı için",
      "Sadece büyük harf kullanılabildiği için"
    ],
    correct: 0,
    explanation: "Türkçe karakterler (ç, ğ, ı, ö, ş, ü) her platformda desteklenmediği için İngilizce karşılıkları tercih edilir.",
    tip: "Türkçe karakterler (ç, ğ, ı, ö, ş, ü) her platformda desteklenmediği için İngilizce karşılıkları tercih edilir."
  },
  {
    id: "q98",
    category: "naming",
    question: "Tire (-) ve sembol kurallarına göre aşağıdaki doğru/yanlış sınıflandırmalarından hangisi HATALIDIR?",
    options: ["toplam-puan (Doğru)", "sayi2 (Doğru)", "biletFiyati (Doğru)", "while (Yanlış)"],
    correct: 0,
    explanation: "'toplam-puan' tire (-) özel karakterini içerdiği için doğru değil YANLIŞ bir değişken ismidir.",
    tip: "'toplam-puan' tire (-) özel karakterini içerdiği için doğru değil YANLIŞ bir değişken ismidir."
  },
  {
    id: "q99",
    category: "naming",
    question: "Bir değişken ismi seçerken aşağıdaki kurallardan hangisine DİKKAT EDİLMELİDİR?",
    options: [
      "Harfle başlamalı, boşluk/özel karakter içermemeli ve anlamlı olmalıdır",
      "Mutlaka rakamla başlamalı ve soru işareti ile bitmelidir",
      "Her zaman if, for veya while kelimelerinden biri seçilmelidir",
      "Kelimeler arasında mutlaka boşluk bırakılmalıdır"
    ],
    correct: 0,
    explanation: "İyi bir değişken ismi harfle başlar, boşluk ve özel karakter içermez, komut kelimesi değildir ve ne tuttuğunu açıkça anlatır.",
    tip: "İyi bir değişken ismi harfle başlar, boşluk ve özel karakter içermez, komut kelimesi değildir ve ne tuttuğunu açıkça anlatır."
  },

  // =========================================================
  // YENİ 100 SORU – BÖLÜM 4: GÜNLÜK PROBLEMLERDE DEĞİŞKEN BELİRLEME (q100–q124: 25 Soru)
  // =========================================================
  {
    id: "q100",
    category: "problem",
    question: "Okul kütüphanesinde ödünç verilen kitabın adını saklamak için en uygun değişken ismi hangisidir?",
    options: ["kitapAdi", "Kitap Adı", "1kitap", "kitap?"],
    correct: 0,
    explanation: "Boşluk, rakam başlangıcı ve özel karakter içermeyen 'kitapAdi' en uygun değişken ismidir.",
    tip: "Boşluk, rakam başlangıcı ve özel karakter içermeyen 'kitapAdi' en uygun değişken ismidir."
  },
  {
    id: "q101",
    category: "problem",
    question: "Bir hastane randevu programında hastanın randevu saatini tutmak için en doğru değişken ismi hangisidir?",
    options: ["randevuSaati", "Randevu Saati", "randevu-saati", "a"],
    correct: 0,
    explanation: "Hem anlamlı hem de Camel Karakter kuralına uygun olan 'randevuSaati' en doğru tercihtir.",
    tip: "Hem anlamlı hem de Camel Karakter kuralına uygun olan 'randevuSaati' en doğru tercihtir."
  },
  {
    id: "q102",
    category: "problem",
    question: "E-ticaret kargo takip programında paketin takip numarasını saklamak için hangi değişken adı uygundur?",
    options: ["takipNo", "Takip No.", "1takipNo", "takip#no"],
    correct: 0,
    explanation: "'takipNo' boşluk, nokta ve özel karakter içermez; kargo takip numarasını açıkça ifade eder.",
    tip: "'takipNo' boşluk, nokta ve özel karakter içermez; kargo takip numarasını açıkça ifade eder."
  },
  {
    id: "q103",
    category: "problem",
    question: "Okul yoklama sisteminde bir öğrencinin devamsızlık gününü tutmak için en uygun değişken adı hangisidir?",
    options: ["devamsizlikGunu", "devamsızlık günü", "2devamsizlik", "if"],
    correct: 0,
    explanation: "Türkçe karakter ve boşluk kullanmadan, anlamlı yazılan 'devamsizlikGunu' en uygun değişkendir.",
    tip: "Türkçe karakter ve boşluk kullanmadan, anlamlı yazılan 'devamsizlikGunu' en uygun değişkendir."
  },
  {
    id: "q104",
    category: "problem",
    question: "Akıllı ev klima sisteminde odanın mevcut sıcaklığını saklamak için hangi değişken ismi seçilmelidir?",
    options: ["odaSicakligi", "oda sıcaklığı", "oda-sicakligi", "x1"],
    correct: 0,
    explanation: "Problemi doğrudan anlatan ve kurallara tam uyan 'odaSicakligi' en doğru değişken ismidir.",
    tip: "Problemi doğrudan anlatan ve kurallara tam uyan 'odaSicakligi' en doğru değişken ismidir."
  },
  {
    id: "q105",
    category: "problem",
    question: "Bir basketbol maçı skor tabelası programında hangi değişken çifti en uygundur?",
    options: ["evSahibiSkor, deplasmanSkor", "biletFiyati, koltukNo", "kitapAdi, yazarAdi", "kisaKenar, uzunKenar"],
    correct: 0,
    explanation: "Maç skor tabelası probleminde iki takımın puanlarını anlatan 'evSahibiSkor' ve 'deplasmanSkor' seçilmelidir.",
    tip: "Maç skor tabelası probleminde iki takımın puanlarını anlatan 'evSahibiSkor' ve 'deplasmanSkor' seçilmelidir."
  },
  {
    id: "q106",
    category: "problem",
    question: "Market kasa uygulamasında müşterinin alacağı ürün miktarını ve ödeyeceği tutarı saklamak için hangisi uygundur?",
    options: ["urunAdedi, toplamTutar", "1adet, toplam tutar", "a, b", "for, while"],
    correct: 0,
    explanation: "'urunAdedi' ve 'toplamTutar' hem isimlendirme kurallarına uyar hem de kasa problemini net biçimde anlatır.",
    tip: "'urunAdedi' ve 'toplamTutar' hem isimlendirme kurallarına uyar hem de kasa problemini net biçimde anlatır."
  },
  {
    id: "q107",
    category: "problem",
    question: "Bir otopark ücret hesaplama programında aracın içeride kaldığı süreyi tutmak için en uygun değişken hangisidir?",
    options: ["parkSuresi", "Park Süresi", "1parkSuresi", "park/suresi"],
    correct: 0,
    explanation: "'parkSuresi' boşluk, Türkçe karakter ve özel sembol içermeyen anlamlı bir değişken adıdır.",
    tip: "'parkSuresi' boşluk, Türkçe karakter ve özel sembol içermeyen anlamlı bir değişken adıdır."
  },
  {
    id: "q108",
    category: "problem",
    question: "Bir kafe sipariş programında müşterinin istediği içeceğin adını tutmak için en doğru değişken hangisidir?",
    options: ["icecekAdi", "içecek adı", "icecek?adi", "while"],
    correct: 0,
    explanation: "Boşluksuz ve Türkçe karaktersiz 'icecekAdi' kafe sipariş problemi için en uygun değişkendir.",
    tip: "Boşluksuz ve Türkçe karaktersiz 'icecekAdi' kafe sipariş problemi için en uygun değişkendir."
  },
  {
    id: "q109",
    category: "problem",
    question: "Elektrik faturası hesaplayan bir programda ödenmesi gereken tutar için hangi değişken ismi uygundur?",
    options: ["faturaTutari", "Fatura Tutarı", "fatura$tutari", "9fatura"],
    correct: 0,
    explanation: "'faturaTutari' kurallara tam uyan, anlaşılır ve hatasız bir değişken ismidir.",
    tip: "'faturaTutari' kurallara tam uyan, anlaşılır ve hatasız bir değişken ismidir."
  },
  {
    id: "q110",
    category: "problem",
    question: "Bir su sayacı okuma programında önceki ve yeni sayaç değerleri için en uygun değişken çifti hangisidir?",
    options: ["ilkEndeks, sonEndeks", "1endeks, 2endeks", "ilk endeks, son endeks", "a, b"],
    correct: 0,
    explanation: "Harfle başlayan, boşluksuz ve açıklayıcı 'ilkEndeks' ve 'sonEndeks' isimleri en doğru seçimdir.",
    tip: "Harfle başlayan, boşluksuz ve açıklayıcı 'ilkEndeks' ve 'sonEndeks' isimleri en doğru seçimdir."
  },
  {
    id: "q111",
    category: "problem",
    question: "Bir hava durumu uygulamasında havadaki nem miktarını tutmak için en uygun değişken ismi hangisidir?",
    options: ["nemOrani", "nem%orani", "Nem Oranı", "1nem"],
    correct: 0,
    explanation: "'nemOrani' özel karakter (%) ve boşluk içermediği için geçerli ve anlamlı bir isimdir.",
    tip: "'nemOrani' özel karakter (%) ve boşluk içermediği için geçerli ve anlamlı bir isimdir."
  },
  {
    id: "q112",
    category: "problem",
    question: "Bir sağlık ve yürüyüş uygulamasında kullanıcının günlük adım sayısını tutan en iyi değişken hangisidir?",
    options: ["gunlukAdim", "günlük adım", "gunluk-adim", "z"],
    correct: 0,
    explanation: "'gunlukAdim' tek harfli anlamsız isimlerden ve kural dışı yazımlardan uzak, en doğru seçenektir.",
    tip: "'gunlukAdim' tek harfli anlamsız isimlerden ve kural dışı yazımlardan uzak, en doğru seçenektir."
  },
  {
    id: "q113",
    category: "problem",
    question: "Bir otel rezervasyon sisteminde misafirin kalacağı gün sayısını saklamak için hangi değişken adı uygundur?",
    options: ["geceSayisi", "Gece Sayısı", "3gece", "gece+sayisi"],
    correct: 0,
    explanation: "Camel Karakter kuralına uygun ve Türkçe karaktersiz 'geceSayisi' en doğru değişken adıdır.",
    tip: "Camel Karakter kuralına uygun ve Türkçe karaktersiz 'geceSayisi' en doğru değişken adıdır."
  },
  {
    id: "q114",
    category: "problem",
    question: "Bir eczane stok takip programında hangi değişken çifti problemi en iyi karşılar?",
    options: ["ilacAdi, stokMiktari", "koltukNo, salonAdi", "yolcuAdi, varisYeri", "sinav1, sinav2"],
    correct: 0,
    explanation: "Eczane stok takibinde ilacın adını ve kalan adedini anlatan 'ilacAdi' ve 'stokMiktari' seçilmelidir.",
    tip: "Eczane stok takibinde ilacın adını ve kalan adedini anlatan 'ilacAdi' ve 'stokMiktari' seçilmelidir."
  },
  {
    id: "q115",
    category: "problem",
    question: "İki sınavın ortalamasını hesaplayan programda en doğru değişken grubu hangisidir?",
    options: ["sinav1, sinav2, ortalama", "1sinav, 2sinav, ort?", "Sınav 1, Sınav 2, Sonuç", "x, y, z"],
    correct: 0,
    explanation: "'sinav1', 'sinav2' ve 'ortalama' hem isimlendirme kurallarına uygundur hem de ne sakladığını açıkça gösterir.",
    tip: "'sinav1', 'sinav2' ve 'ortalama' hem isimlendirme kurallarına uygundur hem de ne sakladığını açıkça gösterir."
  },
  {
    id: "q116",
    category: "problem",
    question: "Bir müzik çalar uygulamasında çalan parçanın adını tutmak için en uygun değişken ismi hangisidir?",
    options: ["sarkiAdi", "şarkı adı", "1sarki", "sarki!"],
    correct: 0,
    explanation: "Türkçe karakter, boşluk ve ünlem içermeyen 'sarkiAdi' en uygun değişken ismidir.",
    tip: "Türkçe karakter, boşluk ve ünlem içermeyen 'sarkiAdi' en uygun değişken ismidir."
  },
  {
    id: "q117",
    category: "problem",
    question: "Bir yemek tarifi uygulamasında yemeğin kaç kişilik olduğunu tutmak için hangi değişken ismi uygundur?",
    options: ["porsiyonSayisi", "Porsiyon Sayısı", "porsiyon.sayisi", "else"],
    correct: 0,
    explanation: "Nokta ve boşluk içermeyen, anlamlı 'porsiyonSayisi' yemek tarifi uygulaması için en doğru seçimdir.",
    tip: "Nokta ve boşluk içermeyen, anlamlı 'porsiyonSayisi' yemek tarifi uygulaması için en doğru seçimdir."
  },
  {
    id: "q118",
    category: "problem",
    question: "Bir taksi ücret hesaplama programında gidilen mesafeyi tutmak için hangi değişken ismi en uygundur?",
    options: ["gidilenKm", "Gidilen Km.", "2km", "gidilen-km"],
    correct: 0,
    explanation: "'gidilenKm' boşluk, nokta ve tire içermediği için kurallara tam uyar ve anlamlıdır.",
    tip: "'gidilenKm' boşluk, nokta ve tire içermediği için kurallara tam uyar ve anlamlıdır."
  },
  {
    id: "q119",
    category: "problem",
    question: "Bir kurye teslimat uygulamasında siparişin anlık durumunu tutmak için en uygun değişken hangisidir?",
    options: ["siparisDurumu", "sipariş durumu", "siparis?durumu", "for"],
    correct: 0,
    explanation: "'siparisDurumu' anlaşılır, boşluksuz ve Türkçe karaktersiz doğru bir değişken adıdır.",
    tip: "'siparisDurumu' anlaşılır, boşluksuz ve Türkçe karaktersiz doğru bir değişken adıdır."
  },
  {
    id: "q120",
    category: "problem",
    question: "Akıllı bahçe sulama sisteminde toprağın nem seviyesini tutan en uygun değişken ismi hangisidir?",
    options: ["toprakNemi", "Toprak Nemi", "1toprakNemi", "toprak%nemi"],
    correct: 0,
    explanation: "Harfle başlayan ve özel karakter içermeyen 'toprakNemi' en doğru isimlendirmedir.",
    tip: "Harfle başlayan ve özel karakter içermeyen 'toprakNemi' en doğru isimlendirmedir."
  },
  {
    id: "q121",
    category: "problem",
    question: "Bir spor salonu üyelik programında üyenin numarasını saklamak için hangi değişken adı uygundur?",
    options: ["uyeNumarasi", "üye numarası", "uye.no", "9uye"],
    correct: 0,
    explanation: "'uyeNumarasi' Türkçe karakter, boşluk ve nokta içermediği için geçerli ve açıktır.",
    tip: "'uyeNumarasi' Türkçe karakter, boşluk ve nokta içermediği için geçerli ve açıktır."
  },
  {
    id: "q122",
    category: "problem",
    question: "Havalimanı bagaj kontrol programında valizin ağırlığını saklamak için en uygun değişken ismi hangisidir?",
    options: ["bagajAgirligi", "bagaj ağırlığı", "bagaj-agirligi", "do"],
    correct: 0,
    explanation: "Türkçe karakter ve tire içermeyen 'bagajAgirligi' problemi net biçimde anlatır.",
    tip: "Türkçe karakter ve tire içermeyen 'bagajAgirligi' problemi net biçimde anlatır."
  },
  {
    id: "q123",
    category: "problem",
    question: "Bir dikdörtgenin alanını hesaplayan programda hangi değişken çifti en uygundur?",
    options: ["kisaKenar, uzunKenar", "hastaAdi, randevuSaati", "ucusKodu, bagajKg", "sarkiAdi, sanatci"],
    correct: 0,
    explanation: "Dikdörtgen alan hesabı probleminde kenar uzunluklarını belirten 'kisaKenar' ve 'uzunKenar' en doğru seçimdir.",
    tip: "Dikdörtgen alan hesabı probleminde kenar uzunluklarını belirten 'kisaKenar' ve 'uzunKenar' en doğru seçimdir."
  },
  {
    id: "q124",
    category: "problem",
    question: "Bir banka ATM programında kullanıcının hesabındaki parayı ve çektiği tutarı saklamak için hangisi uygundur?",
    options: ["hesapBakiyesi, cekilenTutar", "Hesap Bakiyesi, Çekilen Tutar", "1bakiye, 2tutar", "int, if"],
    correct: 0,
    explanation: "'hesapBakiyesi' ve 'cekilenTutar' tüm isimlendirme kurallarına uyan anlamlı değişkenlerdir.",
    tip: "'hesapBakiyesi' ve 'cekilenTutar' tüm isimlendirme kurallarına uyan anlamlı değişkenlerdir."
  }
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Bir sorunun seçeneklerini karıştırarak yeni kopyasını döndürür.
 */
export function prepareQuestionInstance(rawQuestion) {
  const indexed = rawQuestion.options.map((text, idx) => ({
    text,
    isCorrect: idx === rawQuestion.correct
  }));
  const shuffled = shuffleArray(indexed);
  const newCorrect = shuffled.findIndex((o) => o.isCorrect);
  return {
    ...rawQuestion,
    options: shuffled.map((o) => o.text),
    correct: newCorrect
  };
}

/**
 * 124 soruluk havuzdan her öğrenci için 4 kategoriden dengeli 15 ana soru + 109 yedek soru oluşturur.
 * Dağılım: Hafıza/Dosya (4), Sabit-Değişken (4), İsimlendirme Kuralları (4), Problemde Değişken (3) = 15 soru.
 */
export function buildBalancedQuestionDeck() {
  const byCategory = {
    concepts: shuffleArray(QUESTION_BANK.filter((q) => q.category === "concepts")),
    constvar: shuffleArray(QUESTION_BANK.filter((q) => q.category === "constvar")),
    naming: shuffleArray(QUESTION_BANK.filter((q) => q.category === "naming")),
    problem: shuffleArray(QUESTION_BANK.filter((q) => q.category === "problem"))
  };

  const counts = {
    concepts: 4,
    constvar: 4,
    naming: 4,
    problem: 3
  };

  const mainQueue = [];
  const reserves = {};

  for (const cat of Object.keys(byCategory)) {
    const picked = byCategory[cat].slice(0, counts[cat]);
    const rest = byCategory[cat].slice(counts[cat]);
    mainQueue.push(...picked.map(prepareQuestionInstance));
    reserves[cat] = rest.map(prepareQuestionInstance);
  }

  return {
    questions: shuffleArray(mainQueue),
    reserves
  };
}
