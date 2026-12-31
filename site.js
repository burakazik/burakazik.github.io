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
  const manzara = `<svg class="manzara" viewBox="0 0 640 460" preserveAspectRatio="none" aria-hidden="true">
<defs>
<linearGradient id="n-gok" x2="0" y2="1"><stop stop-color="#0a1530"/><stop offset="1" stop-color="#2d5f92"/></linearGradient>
<linearGradient id="n-su" x2="0" y2="1"><stop stop-color="#5fa9d6"/><stop offset=".35" stop-color="#2873a8"/><stop offset="1" stop-color="#12456f"/></linearGradient>
<linearGradient id="n-cim" x2="0" y2="1"><stop stop-color="#2f6a58"/><stop offset="1" stop-color="#173f37"/></linearGradient>
<radialGradient id="n-ay"><stop offset=".35" stop-color="#f6f0d8" stop-opacity=".45"/><stop offset="1" stop-color="#f6f0d8" stop-opacity="0"/></radialGradient>
</defs>
<rect width="640" height="170" fill="url(#n-gok)"/>
<g fill="#dcecff"><circle cx="60" cy="38" r="1.6"/><circle cx="130" cy="72" r="1.2"/><circle cx="190" cy="28" r="1.8"/><circle cx="262" cy="60" r="1.2"/><circle cx="330" cy="26" r="1.5"/><circle cx="410" cy="66" r="1.2"/><circle cx="590" cy="30" r="1.6"/><circle cx="556" cy="96" r="1.2"/></g>
<circle cx="478" cy="58" r="62" fill="url(#n-ay)"/><circle cx="478" cy="58" r="23" fill="#f6f0d8"/><circle cx="470" cy="52" r="5" fill="#e2dabb"/><circle cx="486" cy="66" r="3.5" fill="#e2dabb"/>
<path d="M0 128Q70 84 150 118T320 122T470 108T640 122V170H0z" fill="#1d466f"/>
<path d="M0 146Q90 116 190 142T400 140T640 138V175H0z" fill="#173a58"/>
<path d="M0 154Q160 144 320 154T640 152V460H0z" fill="url(#n-cim)"/>
<g fill="#123a38"><path d="M30 168l18-52 18 52zM36 146l12-42 12 42zM76 172l14-42 14 42zM81 154l9-32 9 32zM566 170l18-54 18 54zM572 148l12-42 12 42zM532 172l13-38 13 38z"/></g>
<path d="M276 154C262 210 236 250 214 300S176 400 160 460H480C464 400 448 350 426 300S378 210 364 154z" fill="#d5b27a"/>
<path d="M283 154C270 210 246 250 225 300S188 400 173 460H467C452 400 437 350 415 300S370 210 357 154z" fill="url(#n-su)"/>
<g class="dalga" fill="none" stroke="#c9e9ff" stroke-width="3" stroke-linecap="round" opacity=".5"><path d="M300 196h26M330 226h34M268 256h30M352 288h38M244 316h36M306 340h44M222 398h46M372 412h48M288 440h52"/></g>
<g stroke="#4f9a76" stroke-width="3" stroke-linecap="round" fill="none"><path d="M26 214l-5-11M28 214v-13M30 214l5-11M176 222l-4-9M178 222v-11M180 222l4-9M118 440l-5-12M120 440v-14M122 440l5-12M610 216l-5-11M612 216v-13M614 216l5-11M468 226l-4-9M470 226v-11M472 226l4-9M520 438l-5-12M522 438v-14M524 438l5-12"/></g>
</svg>`;
  const ciftci = `<path d="M36 90h12v14H33q0-6 3-6zM52 90h12v8q3 0 3 6H52z" fill="#3b2a22"/><path d="M31 62h38l-3 32H52l-2-14-2 14H34z" fill="#3d6cb0"/><path d="M50 51q-18 1-25 10l-5 22 9 3 6-16v10h30V70l6 16 9-3-5-22q-7-9-25-10z" fill="#d8584b"/><path d="M38 66h24v16H38zM38 66l-3-13M62 66l3-13" fill="#3d6cb0" stroke="#3d6cb0" stroke-width="4"/><circle cx="24" cy="86" r="5" fill="#eeb68a"/><circle cx="76" cy="86" r="5" fill="#eeb68a"/><path d="M34 34q0 23 16 23t16-23z" fill="#eeb68a"/><path d="M35 41q2 18 15 18t15-18q-5 5-9 3-6-3-12 0-4 2-9-3z" fill="#7a4a2b"/><path d="M45 49q5 4 10 0" stroke="#fff1e2" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="43" cy="37" r="2.2" fill="#24170f"/><circle cx="57" cy="37" r="2.2" fill="#24170f"/><ellipse cx="50" cy="30" rx="30" ry="6.5" fill="#d9a441"/><path d="M34 29q1-19 16-19t16 19q-16 5-32 0z" fill="#efc463"/><path d="M34 25q16 5 32 0v4q-16 5-32 0z" fill="#9b4a2f"/>`;
  const tilki = `<path d="M38 98Q4 98 7 66q3-20 20-18-4 20 16 34z" fill="#e2722c"/><path d="M7 66q3-20 20-18-2 9 1 16-10 8-21 2z" fill="#fff3e2"/><path d="M34 104q-6-32 12-46h20q12 18 8 46z" fill="#ea7f35"/><path d="M47 62q8 22 5 42h14q6-24-2-42z" fill="#fff3e2"/><path d="M44 96h12v8H42q0-5 2-8zM62 96h12q3 3 3 8H62z" fill="#3a2420"/><path d="M29 34 31 6l20 17zM77 34 75 6 55 23z" fill="#ea7f35"/><path d="M34 26l1-12 9 8zM72 26l-1-12-9 8z" fill="#3a2420"/><path d="M27 32q26-20 52 0 0 19-26 33-26-14-26-33z" fill="#ea7f35"/><path d="M27 34q15 3 21 18l5 13q-25-12-26-31zM79 34q-15 3-21 18l-5 13q25-12 26-31z" fill="#fff3e2"/><ellipse cx="53" cy="61" rx="4.6" ry="3.6" fill="#24170f"/><circle cx="43" cy="40" r="3" fill="#24170f"/><circle cx="63" cy="40" r="3" fill="#24170f"/><circle cx="44" cy="39" r="1" fill="#fff"/><circle cx="64" cy="39" r="1" fill="#fff"/>`;
  const tavuk = `<path d="M44 90v13m-7 1 7-5 7 5M60 90v13m-7 1 7-5 7 5" stroke="#f0a42e" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 66Q6 46 12 30q8 4 12 12 1-10 8-14 6 12 6 24z" fill="#e9dcc3"/><path d="M17 58q12 6 24-2 14-4 15-20 2-14 15-14 14 1 14 20 2 50-34 51-34-1-34-35z" fill="#fdf7ea"/><path d="M32 64q18-8 32 8-10 16-26 9-7-7-6-17z" fill="#e3d3b5"/><path d="M40 70q9-2 16 5M42 77q6 0 10 3" stroke="#c9b48e" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M61 25q-4-12 5-10 1-10 8-4 8-5 8 5 7 1 2 12-11-8-23-3z" fill="#df453d"/><path d="M84 36l13 5-13 6z" fill="#f0a42e"/><path d="M82 47q7 2 4 11-7 0-7-10z" fill="#df453d"/><circle cx="75" cy="37" r="3" fill="#24170f"/><circle cx="76" cy="36" r="1" fill="#fff"/>`;
  const misir = `<path d="M50 6q19 10 19 50 0 34-19 38-19-4-19-38 0-40 19-50z" fill="#f6c640"/><g stroke="#d99a1f" stroke-width="1.8" fill="none"><path d="M44 9q-6 40 0 84M56 9q6 40 0 84M37 20q-4 34 1 66M63 20q4 34-1 66"/><path d="M38 20q12 5 24 0M34 30q16 6 32 0M32 40q18 6 36 0M31 50q19 6 38 0M31 60q19 6 38 0M32 70q18 6 36 0"/></g><path d="M43 14q-5 14-6 30" stroke="#fff0b0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M50 105Q8 96 17 38q26 22 33 67z" fill="#58a548"/><path d="M50 105q42-9 33-67-26 22-33 67z" fill="#458c3b"/><path d="M50 105q-17-20 0-46 17 26 0 46z" fill="#79c463"/><path d="M23 50q14 22 25 50M77 50q-14 22-25 50" stroke="#2f6f2d" stroke-width="1.6" fill="none"/>`;
  const kayikResmi = `<svg viewBox="0 0 160 62" aria-hidden="true"><path d="M112 40 150 2" stroke="#d9b27c" stroke-width="5" stroke-linecap="round"/><path d="M104 40l12 1-7 16q-7 3-10-3z" fill="#d9b27c"/><ellipse cx="80" cy="54" rx="66" ry="6" fill="#0a2c49" opacity=".5"/><path d="M4 14q76 18 152 0-8 36-36 42H40Q12 50 4 14z" fill="#8a5631"/><path d="M4 14q76 18 152 0l-3 9q-73 17-146 0z" fill="#b87b49"/><path d="M14 36q66 14 132 0M24 47q56 9 112 0" stroke="#6a3f22" stroke-width="2.4" fill="none"/></svg>`;

  // Durum 4 bit: çiftçi 1, tilki 2, tavuk 4, mısır 8. Bit 1 ise karşı kıyıda. x, y: kıyıdaki yeri (%).
  const kisiler = [
    { ad: "Çiftçi", bit: 1, resim: ciftci, x: 20, y: 93 },
    { ad: "Tilki", bit: 2, resim: tilki, x: 8.5, y: 65 },
    { ad: "Tavuk", bit: 4, resim: tavuk, x: 8.5, y: 97 },
    { ad: "Mısır", bit: 8, resim: misir, x: 22, y: 63 },
  ];
  let durum, hamle, bitti, mesgul, oyun = 0;
  const bekle = (ms) => new Promise((r) => setTimeout(r, sakin ? 0 : ms));

  const ayni = (d, a, b) => !(d & a) === !(d & b);
  // Çiftçinin olmadığı kıyıda biri yenirse: [yazı, yenenin sırası]
  const yenen = (d) => ayni(d, 4, 1) ? null : ayni(d, 2, 4) ? ["Tilki tavuğu yedi.", 2] : ayni(d, 4, 8) ? ["Tavuk mısırı yedi.", 3] : null;
  // Çiftçi tek başına ya da yanındaki biriyle geçer.
  const hamleler = (d) => kisiler.filter(({ bit }) => ayni(d, bit, 1)).map(({ bit }) => d ^ (bit | 1));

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

  $("nehir").innerHTML = manzara;
  const kayik = ekle($("nehir"), "div", "", "kayik");
  kayik.innerHTML = kayikResmi;
  for (const k of kisiler) {
    k.dugme = ekle($("nehir"), "button");
    k.dugme.type = "button";
    k.dugme.innerHTML = `<svg viewBox="0 0 100 106" aria-hidden="true">${k.resim}</svg>`;
    ekle(k.dugme, "span", k.ad);
    k.dugme.onclick = () => {
      if (bitti || mesgul) return;
      if (!ayni(durum, k.bit, 1)) { $("nehir-durum").textContent = "Çiftçi diğer kıyıda, önce onu geri getir."; return; }
      gec(durum ^ (k.bit | 1));
    };
  }

  const koy = (e, x, y, ms) => {
    e.style.transitionDuration = ms + "ms";
    e.style.left = x + "%";
    e.style.top = y + "%";
  };
  const kayikX = (karsi) => (karsi ? 61.5 : 38.5);
  const kiyiyaKoy = (k, ms) => {
    const karsi = durum & k.bit;
    koy(k.dugme, karsi ? 100 - k.x : k.x, k.y, ms);
    k.dugme.style.zIndex = Math.round(k.y);
    k.dugme.classList.remove("kayikta");
    k.dugme.setAttribute("aria-label", `${k.ad}, ${karsi ? "karşı" : "bu"} kıyıda`);
  };

  const gec = async (yeni) => {
    const bu = oyun;
    mesgul = true;
    const binenler = kisiler.filter(({ bit }) => (durum ^ yeni) & bit);
    const yerles = (karsi, ms) => {
      koy(kayik, kayikX(karsi), 90, ms);
      binenler.forEach((k, i) => koy(k.dugme, kayikX(karsi) + (binenler.length === 1 ? 0 : i ? 4.6 : -4.6), 88, ms));
    };
    for (const k of binenler) { k.dugme.classList.add("kayikta"); k.dugme.style.zIndex = 94; }
    yerles(durum & 1, 320);
    await bekle(340);
    if (bu !== oyun) return;
    yerles(yeni & 1, 800);
    await bekle(820);
    if (bu !== oyun) return;
    durum = yeni;
    hamle++;
    for (const k of binenler) kiyiyaKoy(k, 320);
    const kayip = yenen(durum);
    bitti = !!kayip || durum === 15;
    if (kayip) kisiler[kayip[1]].dugme.classList.add("yendi");
    $("nehir-durum").textContent = kayip ? `${kayip[0]} Baştan dene.`
      : durum === 15 ? `${hamle} hamlede hepsi karşıda!${hamle === 7 ? " Bundan kısa yol yok." : " 7 hamlede de oluyor."}`
      : `Hamle: ${hamle}`;
    await bekle(340);
    if (bu === oyun) mesgul = false;
  };
  const bas = () => {
    oyun++;
    durum = hamle = 0;
    bitti = mesgul = false;
    koy(kayik, kayikX(0), 90, 300);
    for (const k of kisiler) { k.dugme.classList.remove("yendi"); kiyiyaKoy(k, 300); }
    $("nehir-durum").textContent = "Hamle: 0";
  };
  $("nehir-bas").onclick = bas;
  $("nehir-coz").onclick = async () => {
    bas();
    const bu = oyun;
    await bekle(400);
    for (const adim of coz(0)) {
      if (bu !== oyun) return;
      await gec(adim);
    }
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
