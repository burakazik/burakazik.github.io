// Sitedeki kişisel bilgilerin hepsi burada. Sadece tırnak içlerini değiştir.
// Boş bıraktığın bağlantılar ("") sitede hiç görünmez.
const ICERIK = {
  ad: "Burak Azık",
  rol: "Yazılım mühendisliği öğrencisi",
  hakkimda:
    "Yazılım mühendisliği birinci sınıftayım. Algoritma ve programlama çalışıyorum; bir konuyu gerçekten anladığımı, onu ekranda çalıştırabildiğimde anlıyorum. Bu site de o denemelerin toplandığı yer.",

  eposta: "",    // örnek: "ben@ornek.com" (herkese açık görünür)
  github: "https://github.com/burakazik",
  linkedin: "",
  instagram: "",

  // Yeni proje eklemek için bir { ... } bloğunu kopyalayıp altına yapıştır.
  projeler: [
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
