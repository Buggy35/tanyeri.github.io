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
  royalRoad: "https://www.royalroad.com/fiction/176898/the-morning-dreams",   // Royal Road sayfan açılınca linki tırnak içine yaz. Boşsa "yakında" görünür.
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
  hero_ust:    { tr: "Epik Fantastik Yeni Bir Evren", en: "A Dark Epic Fantasy Universe" },
  hero_soz:    { tr: "“Bu dünyanın tanrıları seni sevmiyorlar. Hiç sevmediler.”",
                 en: "“The gods of this world do not love you. They never did.”" },
  hero_soz_kaynak: { tr: "— Ahom Ulyum Papiloun", en: "— Ahom Ulyum Papiloun" },
  hero_btn1:   { tr: "Okumaya Başla",   en: "Start Reading" },
  hero_btn2:   { tr: "Dünyayı Keşfet",  en: "Explore the World" },
  kaydir:      { tr: "Aşağı Kaydır",    en: "Scroll Down" },

  /* --- Saga bölümü --- */
  saga_ust:    { tr: "İlk Saga", en: "The First Saga" },
  saga_baslik: { tr: "Tanyeri'nin Şeytanı",       en: "Dawnhold's Demon" },
  saga_tanim:  { tr: "Tanyeri, bereketli toprakları, geçilmez dağları, bitmeyen savaşlarla kaplı bir kıta. Burada tanrılar hem gökte süzüldü. Hem de yerde yürüdüler. Şimdi yolculuk için yeni bir aday var. Göklerde mi süzülecek yoksa yerde mi yürüyecek kendi seçecek.",
                 en: "Dawnhold —a continent of fertile lands, impassable mountains, and ceaseless wars. Here, gods once soared through the heavens and walked upon the earth. Now, a new candidate has emerged for the journey. It is up to them to choose whether to soar in the skies or walk upon the ground." },
  kapak_ust:    { tr: "Birinci Kitap", en: "Book One" },
  kapak_baslik: { tr: "Gündüz Düşleri", en: "Morning Dreams" },
  kapak_alt:    { tr: "Tanyeri'nin Şeytanı — İlk Saga", en: "Dawnhold's Demon — The First Saga" },
  kapak_not:    { tr: "Kapak yakında", en: "Cover art coming soon" },
  kitap_baslik: { tr: "Gündüz Düşleri", en: "Morning Dreams" },
  kitap_alt:    { tr: "Morning Dreams", en: "Gündüz Düşleri" },
  kitap_tanim:  { tr: "Şampiyon Kültü, ışık ve karanlık arasındaki bir savaş değil. Her ikisinin de, onları ele geçirecek kadar acımasız veya çaresiz herhangi bir el tarafından kontrol edebileceği bir dünyadaki eski bir gelenek sadece; savaş kanlı ve bedeli her zaman başkası ödüyor.",
                  en: "The Champion Cult is not a war between light and darkness. It is merely an ancient tradition in a world where both can be controlled by any hand ruthless or desperate enough to seize them; the war is bloody, and the price is always paid by someone else." },
  kitap_not:    { tr: "Türkçe aslından yazılıyor; İngilizce çevirisi Royal Road'da yayımlanacak.",
                  en: "Written in Turkish; the English translation is serialized on Royal Road." },
  yakinda:      { tr: "— yakında —", en: "— coming soon —" },

  /* --- Karakterler bölümü --- */
  kar_ust:    { tr: "Yolcular",    en: "The Travelers" },
  kar_baslik: { tr: "Karakterler", en: "Characters" },

  /* --- Atlas bölümü --- */
  atlas_ust:    { tr: "Dünya", en: "The World" },
  atlas_baslik: { tr: "Atlas", en: "Atlas" },
  atlas_tanim:  { tr: "Tanyeri, mevsimlerin durduğu, binlerce yıllık kadim kültürlerin birbiriyle iç içe geçtiği sonsuz bir kazandır.",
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
  { no: "VII",   baslik: { tr: "Bahar Toprakları",                              en: "The Spring Lands" },                                   dosya: "" },
  { no: "VIII",  baslik: { tr: "Liman Kasabası",                              en: "The Port Town" },                                   dosya: "" },
  { no: "IX",    baslik: { tr: "Yanmış Kadın",                              en: "The Burned Woman" },                                   dosya: "" },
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
    unvan:  { tr: "Gümüşkan Düşsüz", en: "Silverblood Dreamless" },
    tanim:  { tr: "Gümüşkan Reenya Düşsüz, 3.Çağ'da Gümüşsoy bir Hane olan Düşderin'li Düşsüz'lerin küçük kızı olarak doğdu. Her zaman bir çelik kadar sert, bir sincap kadar meraklı fakat bir köpek kadar suratsızdı. Büyü onu seçti. O da büyüyü. Tanrılarına en yüce hislerle bağlandı. Fakat şimdi, dünya değişiyor. Ve dünyanın değiştiği noktada. Reenya ilk kez beklemediği tarafta olacak.", en: "" },
  },
  {
    ad: "Adeen",
    renk: "gold",
    unvan:  { tr: "Altınkemik Aslanağzı", en: "Goldbone" },
    tanim:  { tr: "Adeen Aslanağzı bir savaşçı, bir savaş efendisi, ordu komutanı. Yani öyle olması gerekiyordu. Altınsoy bir ailenin, kıtanın en zengin, en yüce hanelerinden birinin ikinci oğlu olmak bunu gerektirir çünkü. Oysa Adeen, hayatı boyunca bunların hiçbiri olmadı. Olamadı. Fakat şimdi, değişen dünyada onun da bir rolü var. Ve dünya değişirse, sen de değişirsin...", en: "" },
  },
  {
    ad: "Leani",
    renk: "root",
    unvan:  { tr: "Leani Laleler", en: "Daughter of Cherrybelow" },
    tanim:  { tr: "Leani, sıradan bir hayatın hayaliyle büyüdü. Kirazaltı'nda bir terzinin en büyük kızı olarak doğdu. Kardeşlerine annelik yaptı. Bir balıkçının oğluna aşık oldu, o oğlanla evlendi. Bazen dünya büyük hayalperestlere sönük hayatlar verir. Bazen de en sıradanlar en yüce olayların taşıyıcısıdır. Leani, acıyı omuzlarında taşıdı. Bu dünyanın karanlık yönlerini gördü ve şimdi her şeyden vazgeçmiş durumda. Fakat tam da vazgeçtiği noktada yeni bir yol onu bekliyor.", en: "" },
  },
  {
    ad: "Segdro",
    renk: "ember",
    unvan:  { tr: "", en: "" },
    tanim:  { tr: "Segdro'nun bir doğum tarihi yok. Bir soyadı da yok. Tanrıya şükürler olsun ki ailesi ona bir isim verecek kadar önemsediler onu. Bir çocuk olmak kolay değil. Hele de Vidlisi bir çocuk olmak hiç değil. Bunların üzerine bir de diğer sorunlar var. Segdro Aptal, Segdro Konuşamıyor, Segdro Zayıf... herkes öyle diyor. Peki dünya değişiyorsa, Segdro neden onu ellerinde tutuyor gibi hissediyor?", en: "" },
  },
];


/* ------------------------------------------------------------
   5) ATLAS — İç deniz + topraklar
   mevsim seçenekleri: "winter", "spring", "summer", "autumn"
   ------------------------------------------------------------ */
const IC_DENIZ = {
  baslik: { tr: "Dünyanın Kalbi", en: "Heart of the World" },
  altBaslik: "Heart of the World",
  tanim:  { tr: "Dünya'nın Kalbi, Tanyeri'nin ortasında bulunan devasa bir iç denizdir. Kuzeyde Neres ve Ulgidis nehirleriyle, Batıda Parselus, Asradin, Goran nehirleri ve Gasel körfeziyle. Güneyde büyük Kama boğazıyla, kıtayı çevreleyen okyanuslara bağlanır ve neredeyse her toprağa dokunmuş olur. ", en: "" },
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
