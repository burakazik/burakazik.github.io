const $ = (id) => document.getElementById(id);
const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ekle = (ust, etiket, yazi, sinif) => {
  const e = document.createElement(etiket);
  if (yazi) e.textContent = yazi;
  if (sinif) e.className = sinif;
  ust.append(e);
  return e;
};

// Öğe kaydırınca ilk kez ekrana girdiğinde bir kere çalışır.
const gorununce = (oge, is) => new IntersectionObserver(([g], goz) => {
  if (g.isIntersecting) { goz.disconnect(); is(); }
}, { rootMargin: "0px 0px -14%" }).observe(oge);

const renk = (ad) => getComputedStyle(document.documentElement).getPropertyValue(ad).trim();

/* ---------- İçerik (icerik.js) ---------- */
{
  document.title = ICERIK.ad;
  for (const e of document.querySelectorAll("[data-alan]")) e.textContent = ICERIK[e.dataset.alan];

  $("kisaca").before(...ICERIK.hakkimda.map((m) => ekle($("hakkimda-yazi"), "p", m)));
  for (const [ad, deger] of ICERIK.kisaca) {
    const satir = ekle($("kisaca"), "div");
    ekle(satir, "dt", ad);
    ekle(satir, "dd", deger);
  }

  for (const p of ICERIK.projeler) {
    const proje = ekle(ekle(ekle($("liste"), "div", "", "sahne genis"), "div", "", "ekran proje"), "details");
    proje.open = true;
    const bas = ekle(proje, "summary");
    ekle(bas, "h3", p.ad);
    ekle(bas, "p", p.aciklama);
    ekle(bas, "span", p.araclar);

    const detay = ekle(proje, "div", "", "detay");
    if (p.gorseller) {
      const kare = ekle(detay, "div", "", "gorseller");
      for (const [src, alt] of p.gorseller) Object.assign(ekle(kare, "img"), { alt, loading: "lazy", width: 1280, height: 720, src });
    }
    for (const m of p.metin || []) ekle(detay, "p", m, "giris-yazi");
    const ikili = (liste, sinif) => {
      if (!liste) return;
      const dl = ekle(detay, "dl", "", sinif);
      for (const [ad, deger] of liste) {
        const satir = ekle(dl, "div");
        ekle(satir, "dt", ad);
        ekle(satir, "dd", deger);
      }
    };
    ikili(p.ozellikler, "ozellikler");
    ikili(p.ekip, "ekip");
    if (p.son) ekle(detay, "p", p.son);
    let no = 0;
    for (const [baslik, klasor, programlar] of p.gruplar || []) {
      const grup = ekle(detay, "div", "", "grup");
      ekle(grup, "h4", baslik);
      const ol = ekle(grup, "ol");
      ol.start = no + 1;
      for (const [ad, ne] of programlar) {
        const li = ekle(ol, "li");
        li.style.setProperty("--i", no++);
        const a = ekle(li, "a");
        a.href = `${p.klasor}${klasor}/${ad}.java`;
        ekle(a, "i", String(no));
        ekle(a, "b", ad);
        ekle(a, "span", ne);
      }
    }
    const sira = ekle(detay, "div", "", "sira");
    (p.dugmeler || []).forEach(([ad, adres], i) => { ekle(sira, "a", ad, i ? "dugme cam" : "dugme").href = adres; });
  }
  const baglar = [
    ["E-posta gönder", ICERIK.eposta && "mailto:" + ICERIK.eposta],
    ["LinkedIn", ICERIK.linkedin],
    ["Instagram", ICERIK.instagram],
    ["GitHub", ICERIK.github],
  ].filter(([, adres]) => adres);
  const logolar = {
    LinkedIn: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    Instagram: "M7 0h10a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7zM7 2.2A4.8 4.8 0 0 0 2.2 7v10A4.8 4.8 0 0 0 7 21.8h10a4.8 4.8 0 0 0 4.8-4.8V7A4.8 4.8 0 0 0 17 2.2zM12 5.8a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM18.4 4.2a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z",
    GitHub: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  };
  for (const [ad, adres] of baglar) {
    const a = ekle($("baglantilar"), "a", ad, "dugme");
    a.href = adres;
    if (logolar[ad]) a.insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${logolar[ad]}"/></svg>`);
  }
  if (!baglar.length) ekle($("baglantilar"), "p", "İletişim bağlantıları yakında burada.");
}

/* ---------- Yatan ekran: kodu yazar, çıktısını gösterir ---------- */
{
  // Kodlar bebek-adimlari deposundaki programların main gövdeleri. "> " ile başlayan satır kullanıcının girdisi.
  const programlar = [
    {
      ad: "Tahmin",
      kod: `while (tahmin != HEDEF) {
  tahmin = scanner.nextInt();
  deneme++;

  if (tahmin < HEDEF) {
    System.out.println("Daha buyuk");
  } else if (tahmin > HEDEF) {
    System.out.println("Daha kucuk");
  }
}
System.out.println("Bildin! Deneme: " + deneme);`,
      cikti: ["> 50  Daha kucuk", "> 40  Daha buyuk", "> 42  Bildin! Deneme: 3"],
    },
    {
      ad: "Faiz",
      kod: `double tutar = 1000;
int yil = 0;

while (tutar <= 2000) {
  tutar = tutar * 1.07;
  yil++;
}

System.out.println("Yil: " + yil);`,
      cikti: ["Yil: 11"],
    },
    {
      ad: "Merhaba",
      kod: `String isim = "Burak Azık";
System.out.println("Merhaba, " + isim + "!");
System.out.println("Bu benim ilk Java dosyam.");`,
      cikti: ["Merhaba, Burak Azık!", "Bu benim ilk Java dosyam."],
    },
  ];
  const parcala = (kod) => kod
    .split(/("[^"]*"|\b(?:String|double|int|while|if|else)\b|\b\d+(?:\.\d+)?\b)/)
    .filter(Boolean)
    .map((s) => [s, /^["\d]/.test(s) ? "d" : /^(String|double|int|while|if|else)$/.test(s) ? "k" : ""]);

  let sira = 0, harf = 0, satir = 0, parcalar, zaman, calisiyor = !sakin;

  const ciz = () => {
    const p = programlar[sira];
    const kod = $("kod");
    kod.replaceChildren();
    let kalan = harf;
    for (const [s, sinif] of parcalar) {
      if (kalan <= 0) break;
      ekle(kod, "span", s.slice(0, kalan), sinif);
      kalan -= s.length;
    }
    if (harf < p.kod.length) ekle(kod, "span", "", "imlec");
    $("satirlar").textContent = p.kod.slice(0, harf).split("\n").map((_, i) => i + 1).join("\n");
    $("komut").textContent = harf < p.kod.length ? "" : "$ java " + p.ad;
    $("cikti").textContent = p.cikti.slice(0, satir).join("\n");
  };

  const ilerle = () => {
    clearTimeout(zaman);
    const p = programlar[sira];
    let bekle = 34;
    if (harf < p.kod.length) {
      harf++;
      while (p.kod[harf] === " " && p.kod[harf - 1] === " ") harf++; // girintiyi tek vuruşta geç
      if (harf >= p.kod.length) bekle = 700;
    } else if (satir < p.cikti.length) {
      satir++;
      bekle = satir < p.cikti.length ? 650 : 3600;
    } else {
      return sec((sira + 1) % programlar.length);
    }
    ciz();
    if (calisiyor) zaman = setTimeout(ilerle, bekle);
  };

  const sec = (i) => {
    clearTimeout(zaman);
    sira = i;
    parcalar = parcala(programlar[i].kod);
    // Duraklatılmışken seçilen program yazılmadan, tamamlanmış görünür.
    harf = calisiyor ? 0 : programlar[i].kod.length;
    satir = calisiyor ? 0 : programlar[i].cikti.length;
    [...$("sekmeler").children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    ciz();
    if (calisiyor) zaman = setTimeout(ilerle, 400);
  };

  programlar.forEach((p, i) => {
    const b = ekle($("sekmeler"), "button", p.ad);
    b.type = "button";
    b.onclick = () => sec(i);
  });

  const dugme = () => { $("oynat").textContent = calisiyor ? "Duraklat" : "Devam et"; };
  $("oynat").onclick = () => {
    calisiyor = !calisiyor;
    dugme();
    if (calisiyor) ilerle(); else clearTimeout(zaman);
  };
  dugme();
  sec(0);

  // Yatış: kendi kendine sallanır; fare üstündeyken fareyi izler. Duraklat hepsini durdurur.
  const yatir = (ekran, guc) => {
    const sahne = ekran.parentElement;
    let x = 4 * guc, y = -12 * guc, sure = 0, once = 0, fare = null, boy = 1, ekranda = false;
    // Kutu uzadıkça (proje açılınca) yatış azalır, yazı okunur kalır.
    new ResizeObserver(() => { boy = Math.min(1, 620 / ekran.offsetHeight); }).observe(ekran);
    sahne.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = sahne.getBoundingClientRect();
      fare = [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1];
    }, { passive: true });
    sahne.addEventListener("pointerleave", () => { fare = null; });
    new IntersectionObserver(([g]) => { ekranda = g.isIntersecting; }, { rootMargin: "120px" }).observe(sahne);
    const salla = (ms) => {
      requestAnimationFrame(salla);
      if (!ekranda) { once = ms; return; }
      const dt = Math.min(ms - once, 50);
      once = ms;
      if (calisiyor && !fare) sure += dt / 1000;
      const genis = innerWidth > 860 ? 17 : 9;
      const hy = fare ? fare[0] * genis * 0.8 : -Math.cos(sure * 0.75) * genis;
      const hx = fare ? -fare[1] * 8 : 3 + Math.sin(sure * 0.5) * 3;
      const k = 1 - Math.exp(-dt / 180);
      x += (hx * guc * boy - x) * k;
      y += (hy * guc * boy - y) * k;
      ekran.style.setProperty("--x", x.toFixed(2) + "deg");
      ekran.style.setProperty("--y", y.toFixed(2) + "deg");
    };
    requestAnimationFrame(salla);
  };
  if (!sakin) {
    yatir($("ekran"), 1);
    yatir($("hakkimda-yazi"), 0.6); // uzun yazı rahat okunsun diye daha hafif
    for (const e of document.querySelectorAll(".proje")) yatir(e, 0.45);
    for (const e of document.querySelectorAll(".deney .ekran")) yatir(e, 0.6);
    yatir($("iletisim-kutu"), 0.75);
    for (const e of document.querySelectorAll("#liste > .sahne, .deney > *, #hakkimda > .sahne, #iletisim > .ekran")) {
      const kap = e.classList.contains("ekran") ? e.parentElement : e;
      kap.classList.add("bekle");
      gorununce(kap, () => kap.classList.add("geldi"));
    }
  }
}
/* ---------- İkili arama ---------- */
{
  const ara = () => {
    const hedef = +$("hedef").value;
    let alt = 1, ust = 100, adim = 0, orta;
    $("hedef-yazi").textContent = hedef;
    $("adimlar").replaceChildren();
    do {
      orta = Math.floor((alt + ust) / 2);
      adim++;
      const li = ekle($("adimlar"), "li", "", orta === hedef ? "buldu" : "");
      ekle(li, "b", String(orta));
      const ray = ekle(li, "div");
      const aralik = ekle(ray, "i");
      aralik.style.left = alt - 1 + "%";
      aralik.style.width = ust - alt + 1 + "%";
      ekle(ray, "u").style.left = orta - 0.5 + "%";
      ekle(li, "span", orta === hedef ? "buldum" : hedef > orta ? "daha büyük" : "daha küçük");
      if (hedef > orta) alt = orta + 1; else ust = orta - 1;
    } while (orta !== hedef);
    $("sonuc").textContent = `${hedef} sayısını ${adim} adımda buldum.`;
  };
  $("hedef").oninput = ara;
  ara();
}

/* ---------- Deneylere kısa yol ---------- */
document.querySelectorAll(".deney").forEach((d, i) => {
  d.id = "deney-" + (i + 1);
  ekle($("deney-sec"), "a", d.dataset.ad, "dugme cam").href = "#" + d.id;
});
/* ---------- Nehir bulmacası ---------- */
{
  // Durum 4 bit: çiftçi 1, tilki 2, tavuk 4, mısır 8. Bit 1 ise karşı kıyıda.
  const kisiler = [["Çiftçi", "🧑‍🌾", 1], ["Tilki", "🦊", 2], ["Tavuk", "🐔", 4], ["Mısır", "🌽", 8]];
  let durum, hamle, bitti, zaman;

  const ayni = (d, a, b) => !(d & a) === !(d & b);
  const yenen = (d) => ayni(d, 4, 1) ? "" : ayni(d, 2, 4) ? "Tilki tavuğu yedi." : ayni(d, 4, 8) ? "Tavuk mısırı yedi." : "";
  // Çiftçi tek başına ya da yanındaki biriyle geçer.
  const hamleler = (d) => kisiler.filter(([, , bit]) => ayni(d, bit, 1)).map(([, , bit]) => d ^ (bit | 1));

  // Genişlik öncelikli arama: en kısa yolu bulur.
  const coz = (bas) => {
    const onceki = new Map([[bas, null]]);
    for (const d of onceki.keys()) { // gezilirken eklenen durumlar da sırayla gelir
      if (d === 15) break;
      for (const y of hamleler(d)) if (!yenen(y) && !onceki.has(y)) onceki.set(y, d);
    }
    const yol = [];
    for (let d = 15; d !== bas; d = onceki.get(d)) yol.unshift(d);
    return yol;
  };

  const dugmeler = kisiler.map(([ad, resim, bit]) => {
    const b = ekle(ekle($("nehir"), "div"), "button");
    b.type = "button";
    ekle(b, "span", resim).setAttribute("aria-hidden", "true");
    b.append(ad);
    b.onclick = () => {
      clearTimeout(zaman);
      if (bitti) return;
      if (!ayni(durum, bit, 1)) { $("nehir-durum").textContent = "Çiftçi diğer kıyıda, önce onu geri getir."; return; }
      gec(durum ^ (bit | 1));
    };
    return b;
  });

  const ciz = (yazi) => {
    kisiler.forEach(([ad, , bit], i) => {
      dugmeler[i].classList.toggle("karsi", !!(durum & bit));
      dugmeler[i].setAttribute("aria-label", `${ad}, ${durum & bit ? "karşı" : "bu"} kıyıda`);
    });
    $("nehir-durum").textContent = yazi;
  };
  const gec = (yeni) => {
    durum = yeni;
    hamle++;
    const kayip = yenen(durum);
    bitti = !!kayip || durum === 15;
    ciz(kayip ? `${kayip} Baştan dene.`
      : durum === 15 ? `${hamle} hamlede hepsi karşıda!${hamle === 7 ? " Bundan kısa yol yok." : " 7 hamlede de oluyor."}`
      : `Hamle: ${hamle}`);
  };
  const bas = () => {
    clearTimeout(zaman);
    durum = hamle = 0;
    bitti = false;
    ciz("Hamle: 0");
  };
  $("nehir-bas").onclick = bas;
  $("nehir-coz").onclick = () => {
    bas();
    const yol = coz(durum);
    const adim = () => {
      gec(yol.shift());
      if (yol.length) zaman = setTimeout(adim, 1000);
    };
    zaman = setTimeout(adim, 400);
  };
  bas();
}

/* ---------- int taşması ---------- */
{
  const EN_BUYUK = 2147483647;
  let sayi;
  const bitler = Array.from({ length: 32 }, () => ekle($("bitler"), "i"));
  const ciz = () => {
    $("tasma-sayi").textContent = sayi.toLocaleString("tr-TR");
    $("tasma-sayi").classList.toggle("eksi", sayi < 0);
    const ikili = (sayi >>> 0).toString(2).padStart(32, "0");
    bitler.forEach((b, i) => { b.textContent = ikili[i]; b.className = ikili[i] === "1" ? "bir" : ""; });
    $("tasma-not").textContent = sayi < 0 ? "Taştı! En baştaki bit 1 olunca sayı eksi sayılıyor."
      : sayi === EN_BUYUK ? "int'e sığan en büyük sayı bu. Bir kez daha bas."
      : `Sınıra ${EN_BUYUK - sayi} kaldı.`;
  };
  $("tasma-ekle").onclick = () => { sayi = (sayi + 1) | 0; ciz(); }; // | 0: Java'daki int gibi 32 bitte tutar
  $("tasma-bas").onclick = () => { sayi = EN_BUYUK - 3; ciz(); };
  $("tasma-bas").click();
}

/* ---------- Monte Carlo ile pi ---------- */
{
  const c = $("pi").getContext("2d");
  const kenar = $("pi").width, r = kenar / 2;
  const ic = renk("--vurgu"), dis = renk("--ikinci");
  let atilan, iceride, bekleyen = 0, parca = 0, calisan = false;

  const yaz = () => {
    const tahmin = (4 * iceride) / atilan;
    $("pi-sayi").textContent = atilan ? tahmin.toFixed(4).replace(".", ",") : "?";
    $("pi-not").textContent = atilan
      ? `${atilan.toLocaleString("tr-TR")} noktanın ${iceride.toLocaleString("tr-TR")} tanesi içeride. Gerçek pi: 3,1416`
      : "Henüz nokta yok.";
  };
  const at = () => {
    const n = sakin ? bekleyen : Math.min(bekleyen, parca);
    for (let i = 0; i < n; i++) {
      const x = Math.random() * kenar, y = Math.random() * kenar;
      const icinde = (x - r) ** 2 + (y - r) ** 2 <= r * r;
      if (icinde) iceride++;
      c.fillStyle = icinde ? ic : dis;
      c.fillRect(x - 1.5, y - 1.5, 3, 3);
    }
    atilan += n;
    bekleyen -= n;
    calisan = bekleyen > 0;
    if (calisan) requestAnimationFrame(at);
    yaz();
  };
  const ekleNokta = (n) => { bekleyen += n; parca = Math.ceil(bekleyen / 60); if (!calisan) { calisan = true; at(); } };
  const temizle = () => {
    atilan = iceride = bekleyen = 0;
    c.clearRect(0, 0, kenar, kenar);
    c.strokeStyle = renk("--soluk");
    c.lineWidth = 2;
    c.beginPath();
    c.arc(r, r, r - 1, 0, Math.PI * 2);
    c.stroke();
    yaz();
  };
  $("pi-az").onclick = () => ekleNokta(100);
  $("pi-cok").onclick = () => ekleNokta(10000);
  $("pi-bas").onclick = temizle;
  temizle();
  gorununce($("pi"), () => ekleNokta(1500)); // görününce kendi kendine başlar
}

/* ---------- EBOB: tek tek deneme ile Öklid ---------- */
{
  const yaris = () => {
    const a = +$("ebob-a").value, b = +$("ebob-b").value;
    $("ebob-a-yazi").textContent = a;
    $("ebob-b-yazi").textContent = b;

    let aday = Math.min(a, b), deneme = 1;
    while (a % aday || b % aday) { aday--; deneme++; }

    const adimlar = [];
    for (let x = a, y = b; y; [x, y] = [y, x % y]) adimlar.push(`${x} % ${y} = ${x % y}`);

    $("ebob-sonuc").textContent = `EBOB(${a}, ${b}) = ${aday}`;
    $("ebob-yaris").replaceChildren();
    const enCok = Math.max(deneme, adimlar.length);
    for (const [ad, n] of [["Tek tek deneme", deneme], ["Öklid", adimlar.length]]) {
      const satir = ekle($("ebob-yaris"), "div");
      ekle(satir, "span", ad);
      ekle(satir, "b", `${n} adım`);
      ekle(ekle(satir, "div"), "i").style.width = (n / enCok) * 100 + "%";
    }
    $("ebob-adimlar").replaceChildren();
    for (const s of adimlar) ekle($("ebob-adimlar"), "li", s);
  };
  $("ebob-a").oninput = $("ebob-b").oninput = yaris;
  yaris();
}

/* ---------- Arkadaki ışık akışı (WebGL) ---------- */
{
  const tuval = $("akis");
  const gl = tuval.getContext("webgl", { antialias: false, alpha: false });
  const kod = `
precision highp float;
uniform vec2 boyut; uniform float t, kay; uniform vec3 fare, isik1, isik2, isik3, zemin;
float tel(float u, float f, float faz){ return pow(.5 + .5*sin(u*f + faz), 14.); }
void main(){
  vec2 p = (gl_FragCoord.xy*2. - boyut) / boyut.y;
  float oran = boyut.x / boyut.y;
  float y = p.y - kay*1.1;
  float orta = oran*.30 + oran*.42*sin(y*.95 + .5) + .10*sin(y*2.1 - t*.25);
  float en = .10 + .34*pow(.5 + .5*sin(y*1.25 + 2.4 + t*.08), 1.6);
  float dy = p.y - fare.y;
  float cekim = exp(-dy*dy*2.2) * fare.z;
  orta += (fare.x - orta) * cekim * .6;
  en *= 1. - .35*cekim;
  float u = (p.x - orta) / en;
  float govde = exp(-u*u*1.3);
  float hale = exp(-abs(u)*.85) * .22;
  float bukum = u + .22*sin(y*2.4 - t*.6);
  float teller = tel(bukum, 9., y*1.5 - t*.5)*.8
               + tel(bukum, 17., -y*2.2 + t*.7)*.55
               + tel(bukum, 31., y*3. - t*.9)*.35;
  float nabiz = .75 + .25*sin(y*3.5 + t*1.4);
  vec3 renk = mix(isik1, isik2, smoothstep(-1.1,.2,u));
  renk = mix(renk, isik3, smoothstep(.1,1.5,u));
  vec3 c = renk*(govde*.34 + hale) + renk*teller*govde*nabiz*.85;
  c += mix(isik1, vec3(1.), .6)*pow(teller*govde*.62, 3.)*.35;
  c *= 1. + .7*fare.z*exp(-dot(p - fare.xy, p - fare.xy)*3.);
  float sol = smoothstep(-oran, oran*.15, p.x);
  c *= mix(.30, 1., sol) * (oran < 1. ? .55 : 1.2);
  c = 1. - exp(-c*1.25);
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453) - .5)/160.;
  gl_FragColor = vec4(zemin + c, 1.);
}`;
  const golge = (tur, kaynak) => {
    const s = gl.createShader(tur);
    gl.shaderSource(s, kaynak);
    gl.compileShader(s);
    return s;
  };
  const prog = gl && gl.createProgram();
  if (gl) {
    gl.attachShader(prog, golge(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(prog, golge(gl.FRAGMENT_SHADER, kod));
    gl.linkProgram(prog);
  }
  if (gl && gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const konum = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(konum);
    gl.vertexAttribPointer(konum, 2, gl.FLOAT, false, 0, 0);
    const [uB, uT, uK, uF] = ["boyut", "t", "kay", "fare"].map((ad) => gl.getUniformLocation(prog, ad));
    for (const ad of ["isik1", "isik2", "isik3"]) gl.uniform3f(gl.getUniformLocation(prog, ad), ...renk("--" + ad).split(" ").map(Number));
    const nokta = document.createElement("canvas").getContext("2d");
    nokta.fillStyle = getComputedStyle(document.documentElement).backgroundColor;
    nokta.fillRect(0, 0, 1, 1);
    gl.uniform3f(gl.getUniformLocation(prog, "zemin"), ...[...nokta.getImageData(0, 0, 1, 1).data].slice(0, 3).map((n) => n / 255));
    let kay = scrollY / innerHeight;
    const fare = [0, 0, 0], imlec = [0, 0, 0]; // x, y, etki (0-1)
    if (!sakin) {
      addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        imlec[0] = (e.clientX * 2 - innerWidth) / innerHeight;
        imlec[1] = 1 - (e.clientY * 2) / innerHeight;
        if (fare[2] < 0.02) { fare[0] = imlec[0]; fare[1] = imlec[1]; }
        imlec[2] = 1;
      }, { passive: true });
      document.documentElement.addEventListener("pointerleave", () => { imlec[2] = 0; });
    }

    const boyutla = () => {
      const o = Math.min(devicePixelRatio, 1.25);
      tuval.width = Math.round(tuval.clientWidth * o);
      tuval.height = Math.round(tuval.clientHeight * o);
      gl.viewport(0, 0, tuval.width, tuval.height);
    };
    const kare = (ms) => {
      const hedef = scrollY / innerHeight;
      kay = sakin ? hedef : kay + (hedef - kay) * 0.09; // kaydırmayı yumuşakça izler
      gl.uniform2f(uB, tuval.width, tuval.height);
      gl.uniform1f(uT, sakin ? 4 : ms / 1000);
      gl.uniform1f(uK, kay);
      for (let i = 0; i < 3; i++) fare[i] += (imlec[i] - fare[i]) * 0.07;
      gl.uniform3f(uF, fare[0], fare[1], fare[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!sakin) requestAnimationFrame(kare);
    };
    boyutla();
    addEventListener("resize", () => { boyutla(); if (sakin) kare(0); });
    if (sakin) addEventListener("scroll", () => kare(0), { passive: true });
    requestAnimationFrame(kare);
  }
}
