/* ============================================================
   TANYERİ — İÇERİK DOSYASI
   ------------------------------------------------------------
   Sitedeki BÜTÜN metinler bu dosyadan gelir.
   Tasarıma (index.html, oku.html) dokunmana gerek yok.
   Bir metni değiştirmek için buradaki tırnak içini düzenle,
   kaydet, GitHub'a yükle — site kendini günceller.

   KURALLAR:
   - Tırnak işaretlerini silme: "metin buraya"
   - Metnin içinde tırnak kullanacaksan şöyle yaz: \"
   - Her satırın sonundaki virgüllere dokunma.
   ============================================================ */


/* ------------------------------------------------------------
   1) GENEL AYARLAR
   ------------------------------------------------------------ */
const AYARLAR = {
  siteBasligi: "Tanyeri — Dawnhold",
  tiktok:    "https://www.tiktok.com/@dawnhold",
  instagram: "https://www.instagram.com/dawnhold",
  royalRoad: "",   // Royal Road sayfan açılınca linki tırnak içine yaz. Boşsa "yakında" görünür.
  yil: "2026",
};


/* ------------------------------------------------------------
   2) GENEL METİNLER (tr = Türkçe, en = İngilizce)
   EN kısmını boş bırakırsan o metin İngilizce modda da Türkçe görünür.
   ------------------------------------------------------------ */
const METIN = {
  /* --- Menü --- */
  nav_saga:    { tr: "Saga",        en: "Saga" },
  nav_bolum:   { tr: "Bölümler",    en: "Chapters" },
  nav_chars:   { tr: "Karakterler", en: "Characters" },
  nav_atlas:   { tr: "Atlas",       en: "Atlas" },
  nav_arsiv:   { tr: "Arşiv",       en: "Archive" },

  /* --- Açılış (hero) --- */
  hero_ust:    { tr: "Karanlık Epik Fantastik Bir Evren", en: "A Dark Epic Fantasy Universe" },
  hero_soz:    { tr: "“Bir gün bir hırsız yanlış kişiyi soyar ve tanrılar doğar. Dünya böyle bir yer.”",
                 en: "“One day a thief robs the wrong man, and gods are born. That is the kind of world this is.”" },
  hero_soz_kaynak: { tr: "— Tanyeri kayıtlarından", en: "— from the records of Dawnhold" },
  hero_btn1:   { tr: "Okumaya Başla",   en: "Start Reading" },
  hero_btn2:   { tr: "Dünyayı Keşfet",  en: "Explore the World" },
  kaydir:      { tr: "Aşağı Kaydır",    en: "Scroll Down" },

  /* --- Saga bölümü --- */
  saga_ust:    { tr: "Birinci Saga", en: "The First Saga" },
  saga_baslik: { tr: "Şeytan",       en: "Dawnhold's Demon" },
  saga_tanim:  { tr: "Buraya saganın tanıtım metnini kendi cümlelerinle yaz.",
                 en: "" },
  kapak_ust:    { tr: "Birinci Kitap", en: "Book One" },
  kapak_baslik: { tr: "Gündüz Düşleri", en: "Morning Dreams" },
  kapak_alt:    { tr: "Şeytan — Birinci Saga", en: "Dawnhold's Demon — The First Saga" },
  kapak_not:    { tr: "Kapak yakında", en: "Cover art coming soon" },
  kitap_baslik: { tr: "Gündüz Düşleri", en: "Morning Dreams" },
  kitap_alt:    { tr: "Morning Dreams", en: "Gündüz Düşleri" },
  kitap_tanim:  { tr: "Buraya kitabın tanıtım metnini kendi cümlelerinle yaz.",
                  en: "" },
  kitap_not:    { tr: "Türkçe aslından yazılıyor; İngilizce çevirisi Royal Road'da yayımlanacak.",
                  en: "Written in Turkish; the English translation is serialized on Royal Road." },
  yakinda:      { tr: "— yakında —", en: "— coming soon —" },

  /* --- Karakterler bölümü --- */
  kar_ust:    { tr: "Yolcular",    en: "The Travelers" },
  kar_baslik: { tr: "Karakterler", en: "Characters" },

  /* --- Atlas bölümü --- */
  atlas_ust:    { tr: "Dünya", en: "The World" },
  atlas_baslik: { tr: "Atlas", en: "Atlas" },
  atlas_tanim:  { tr: "Buraya dünyayı tanıtan kısa bir metin yaz.",
                  en: "" },

  /* --- Arşiv bölümü --- */
  arsiv_ust:    { tr: "Arşiv", en: "Archive" },
  arsiv_baslik: { tr: "İki Dilde Bir Dünya", en: "One World, Two Tongues" },
  arsiv_tanim:  { tr: "Buraya arşivi / sözlüğü tanıtan kısa bir metin yaz.",
                  en: "" },

  /* --- Alt kısım (footer) --- */
  foot_satir: { tr: "Şafağın söktüğü yerde anlatılan hikâyeler.", en: "Stories told where the dawn breaks." },
  foot_rr:    { tr: "Royal Road — yakında", en: "Royal Road — coming soon" },
  foot_hak:   { tr: "© {yil} Tanyeri Evreni. Tüm hakları saklıdır.", en: "© {yil} The Dawnhold Universe. All rights reserved." },

  /* --- Okuyucu sayfası (oku.html) --- */
  oku_geri:   { tr: "← Bölümler", en: "← Chapters" },
  oku_onceki: { tr: "← Önceki",   en: "← Previous" },
  oku_sonraki:{ tr: "Sonraki →",  en: "Next →" },
  oku_hata:   { tr: "Bölüm yüklenemedi. Dosya adını kontrol et.", en: "Chapter could not be loaded." },
};


/* ------------------------------------------------------------
   3) BÖLÜMLER
   ------------------------------------------------------------
   Yeni bölüm yayımlamak için:
   1. bolumler/ klasörüne yeni bir .txt dosyası ekle (örn: bolum-11.txt)
      (Biçim kuralları için bolumler/ornek.txt dosyasına bak.)
   2. Aşağıdaki listeye BİR satır ekle.

   dosya: ""  →  bölüm "yakında" olarak görünür, tıklanamaz.
   dosya: "bolum-1.txt"  →  bölüm yayında, tıklanınca açılır.
   ------------------------------------------------------------ */
const BOLUMLER = [
  { no: "Giriş", baslik: { tr: "Her Şeyin Başladığı ve Bittiği Yer", en: "Where Everything Begins and Ends" }, dosya: "" },
  { no: "I",     baslik: { tr: "Cehennemin Kıyısı",             en: "The Edge of Hell" },                   dosya: "" },
  { no: "II",    baslik: { tr: "İki Saattir Sizi Bekliyorum",   en: "I've Been Waiting Two Hours for You" }, dosya: "" },
  { no: "III",   baslik: { tr: "Pazarlık",                      en: "The Bargain" },                        dosya: "" },
  { no: "IV",    baslik: { tr: "Yine de Alacağız",              en: "We'll Take It Anyway" },               dosya: "" },
  { no: "V",     baslik: { tr: "Bir Ayrılık",                   en: "A Parting" },                          dosya: "" },
  { no: "VI",    baslik: { tr: "İnanmaya Hazır",                en: "Ready to Believe" },                   dosya: "" },
  { no: "VII",   baslik: { tr: "",                              en: "" },                                   dosya: "" },
  { no: "VIII",  baslik: { tr: "",                              en: "" },                                   dosya: "" },
  { no: "IX",    baslik: { tr: "",                              en: "" },                                   dosya: "" },
  { no: "X",     baslik: { tr: "Tuz ve Kül",                    en: "Salt and Ash" },                       dosya: "" },
];


/* ------------------------------------------------------------
   4) KARAKTERLER
   renk seçenekleri: "silver" (gümüş), "gold" (altın),
                     "ember" (kor), "root" (kök yeşili)
   ------------------------------------------------------------ */
const KARAKTERLER = [
  {
    ad: "Reenya",
    renk: "silver",
    unvan:  { tr: "Gümüşkan · Düşsüz", en: "Silverblood · Dreamless" },
    tanim:  { tr: "Buraya Reenya'nın tanıtımını kendi cümlelerinle yaz.", en: "" },
  },
  {
    ad: "Adeen",
    renk: "gold",
    unvan:  { tr: "Altınkemik", en: "Goldbone" },
    tanim:  { tr: "Buraya Adeen'in tanıtımını yaz.", en: "" },
  },
  {
    ad: "Leani",
    renk: "root",
    unvan:  { tr: "Kirazaltı'nın Kızı", en: "Daughter of Cherrybelow" },
    tanim:  { tr: "Buraya Leani'nin tanıtımını yaz.", en: "" },
  },
  {
    ad: "Segdro",
    renk: "ember",
    unvan:  { tr: "Sessiz Çocuk", en: "The Silent Boy" },
    tanim:  { tr: "Buraya Segdro'nun tanıtımını yaz.", en: "" },
  },
];


/* ------------------------------------------------------------
   5) ATLAS — İç deniz + topraklar
   mevsim seçenekleri: "winter", "spring", "summer", "autumn"
   ------------------------------------------------------------ */
const IC_DENIZ = {
  baslik: { tr: "Dünyanın Kalbi", en: "Heart of the World" },
  altBaslik: "Heart of the World",
  tanim:  { tr: "Buraya iç denizin tanıtımını yaz.", en: "" },
};

const TOPRAKLAR = [
  {
    ad: { tr: "Boğazaltı", en: "Underthroat" },
    mevsim: "winter",
    tanim: { tr: "Buraya bölgenin tanıtımını yaz.", en: "" },
  },
  {
    ad: { tr: "Anakucağı Ormanları", en: "Mothercradle Forests" },
    mevsim: "spring",
    tanim: { tr: "Buraya bölgenin tanıtımını yaz.", en: "" },
  },
  {
    ad: { tr: "Yazahir", en: "Eversummer" },
    mevsim: "summer",
    tanim: { tr: "Buraya bölgenin tanıtımını yaz.", en: "" },
  },
  {
    ad: { tr: "Festival Bölgesi", en: "The Festival Region" },
    mevsim: "autumn",
    tanim: { tr: "Buraya bölgenin tanıtımını yaz.", en: "" },
  },
];


/* ------------------------------------------------------------
   6) SÖZLÜK (Arşiv bölümündeki TR → EN çiftleri)
   ------------------------------------------------------------ */
const SOZLUK = [
  { tr: "Tanyeri",          en: "Dawnhold" },
  { tr: "Gündüz Düşleri",   en: "Morning Dreams" },
  { tr: "Düşsüz",           en: "Dreamless" },
  { tr: "Yazahir",          en: "Eversummer" },
  { tr: "Dünyanın Kalbi",   en: "Heart of the World" },
  { tr: "Aslanağzı",        en: "Lionsmaw" },
  { tr: "Boğazaltı",        en: "Underthroat" },
  { tr: "Anakucağı",        en: "Mothercradle" },
  { tr: "Tuz ve Kül",       en: "Salt and Ash" },
];
