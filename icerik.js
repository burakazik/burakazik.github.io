// Sitedeki kişisel bilgilerin hepsi burada. Sadece tırnak içlerini değiştir.
// Boş bıraktığın bağlantılar ("") sitede hiç görünmez.
const ICERIK = {
  ad: "Burak Azık",
  rol: "Yazılım mühendisliği öğrencisi",
  // İlk paragraf büyük yazılır, altına istediğin kadar paragraf ekleyebilirsin.
  hakkimda: [
    "Selam! Ben Burak, Fırat Üniversitesi'nde yazılım mühendisliği okuyorum. Daha ilk yılım.",
    "Bu bölümü bana en uygunu olduğunu düşündüğüm için seçtim. İlk Java dosyamı ekim başında yazdım, ekrana sadece adımı ve kısa bir cümle yazdırıyordu. Sonra koşullar, döngüler, metotlar ve diziler geldi. Hepsini öğrencilere burs hesaplayan bir programda bir araya getirdim.",
    "İki ekip arkadaşımla Harput: Casusun Kaçışı adında 3D bir oyun yaptık ve katıldığımız yarışmada 3. olduk.",
    "Şu sıralar algoritmalarla uğraşıyorum. Öğrendikçe yaptıklarımı buraya ekleyeceğim :)",
  ],
  kisaca: [
    ["Okul", "Fırat Üniversitesi"],
    ["Bölüm", "Yazılım Mühendisliği, 1. sınıf"],
    ["Öğrendiğim dil", "Java"],
    ["Şu an çalıştığım konu", "Algoritmalar"],
  ],

  eposta: "",    // örnek: "ben@ornek.com" (herkese açık görünür)
  github: "https://github.com/burakazik",
  linkedin: "",
  instagram: "",

  // Yeni proje eklemek için bir { ... } bloğunu kopyalayıp altına yapıştır.
  // Projeye tıklanınca metin, ekip, gruplar ve dugmeler açılır; kullanmadığını silebilirsin.
  projeler: [
    {
      ad: "Harput: Casusun Kaçışı",
      aciklama: "Tarayıcıda oynanan 3D kaçış oyunu. Yarışmada 3. olduk.",
      araclar: "JavaScript, Three.js",
      metin: [
        "Yıl 1234, Harput Kalesi kuşatma altında ve sen zindandasın. Gün doğmadan üç anahtarı bulup nöbetçilere yakalanmadan kaleden çıkman gerekiyor.",
        "Oyunu üç kişilik bir ekiple yaptık ve katıldığımız yarışmada 3. olduk. Kurulum istemiyor, bilgisayarda tarayıcıdan açılıyor. Kulaklıkla oynamanı öneririm.",
      ],
      ekip: ["Burak Azık", "Ali Coşkun", "Yusuf Burak Meydan"],
      dugmeler: [
        ["Oyunu oyna", "https://sagsoldirsek.vercel.app/"],
        ["Kodlarına bak", "https://github.com/alicoskun1/Harput-Casusun-Kacisi-v3.0"],
      ],
    },
    {
      ad: "Bebek Adımları",
      aciklama: "Java öğrenirken yazdığım 22 küçük program. İlk satırdan burs sistemine kadar.",
      araclar: "Java",
      klasor: "https://github.com/burakazik/bebek-adimlari/blob/main/",
      gruplar: [
        ["İlk adımlar", "01-ilk-adimlar", [
          ["Merhaba", "İlk Java dosyam"],
          ["UcMesaj", "Ekrana üç satır yazar"],
          ["IsimKarti", "Çerçeveli isim kartı çizer"],
          ["IkiIslem", "İki sayıyla beş işlem yapar"],
          ["DaireHesap", "Dairenin çevresini ve alanını bulur"],
          ["SaatDonusturme", "Saniyeyi saat, dakika ve saniyeye çevirir"],
          ["NotOrtalamasi", "İki dersin ortalamasını alır"],
        ]],
        ["Kararlar", "02-kararlar", [
          ["NotHarfi2", "Puanı harf notuna çevirir"],
          ["ArtikYil", "Yılın artık yıl olup olmadığını söyler"],
          ["EnBuyuk", "Üç sayının en büyüğünü bulur"],
          ["Taksi", "Gece zammıyla taksi ücretini hesaplar"],
          ["Quiz", "Üç cevabı kontrol edip doğruları sayar"],
          ["Bilet", "Yaşa ve öğrenciliğe göre bilet fiyatı verir"],
          ["Mantik", "İndirim hakkını tek koşulla bulur"],
          ["Menu", "Kütüphane menüsü"],
        ]],
        ["Döngüler", "03-donguler", [
          ["Carpim", "Çarpım tablosu yazar"],
          ["Toplam", "0 girilene kadar sayıları toplar"],
          ["Tahmin", "Sayı tahmin oyunu"],
          ["Dogrula", "Geçerli not girilene kadar sorar"],
          ["Faiz", "Paranın kaç yılda ikiye katlandığını bulur"],
          ["Menu2", "Çıkış seçilene kadar dönen menü"],
        ]],
        ["Burs sistemi", "04-burs-sistemi", [
          ["Uygulama", "Gelire ve not ortalamasına göre bursu hesaplar"],
        ]],
      ],
      dugmeler: [["Hepsini GitHub'da gör", "https://github.com/burakazik/bebek-adimlari"]],
    },
  ],
};
