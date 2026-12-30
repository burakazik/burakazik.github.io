// Sitedeki kişisel bilgilerin hepsi burada. Sadece tırnak içlerini değiştir.
// Boş bıraktığın bağlantılar ("") sitede hiç görünmez.
const ICERIK = {
  ad: "Burak Azık",
  rol: "Yazılım mühendisliği öğrencisi",
  hakkimda:
    "Selam! Yazılım mühendisliğinde ilk yılım. Şu sıralar algoritmalarla uğraşıyorum, öğrendikçe yaptıklarımı buraya ekleyeceğim :)",

  eposta: "",    // örnek: "ben@ornek.com" (herkese açık görünür)
  github: "https://github.com/burakazik",
  linkedin: "",
  instagram: "",

  // Yeni proje eklemek için bir { ... } bloğunu kopyalayıp altına yapıştır.
  projeler: [
    {
      ad: "Harput: Casusun Kaçışı",
      aciklama: "Tarayıcıda oynanan 3D kaçış oyunu. Üç kişilik bir ekiple yaptık.",
      araclar: "JavaScript, Three.js",
      link: "https://sagsoldirsek.vercel.app/",
    },
    {
      ad: "Bebek Adımları",
      aciklama: "Java öğrenirken yazdığım 22 küçük program. İlk satırdan burs sistemine kadar.",
      araclar: "Java",
      link: "https://github.com/burakazik/bebek-adimlari",
    },
    {
      ad: "Sıralama akışı",
      aciklama: "Kabarcık sıralamayı akış şemasıyla aynı anda, adım adım gösteren panel.",
      araclar: "JavaScript, SVG",
      link: "#ust",
    },
    {
      ad: "İkili arama",
      aciklama: "Tuttuğun sayıyı 100 sayı arasından en fazla 7 adımda bulan küçük deney.",
      araclar: "JavaScript",
      link: "#deney",
    },
    {
      ad: "Bu site",
      aciklama: "Arkada akan ışık hazır video değil, ekran kartında her karede hesaplanıyor.",
      araclar: "HTML, CSS, WebGL",
      link: "",
    },
  ],
};
