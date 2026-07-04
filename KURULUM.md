# TANYERİ SİTESİ — KURULUM VE KULLANIM REHBERİ

Bu site tamamen senin kontrolünde çalışacak şekilde tasarlandı.
Kod bilgisi gerekmez. Sadece **iki şeyi** düzenleyeceksin:

1. `icerik.js` → sitedeki bütün metinler (tanıtımlar, karakterler, sözlük, bölüm listesi)
2. `bolumler/` klasörü → bölüm metinlerinin .txt dosyaları

`index.html` ve `oku.html` dosyalarına hiç dokunmana gerek yok — onlar tasarım.

---

## 1. SİTEYİ YAYINLAMA (GitHub Pages — ücretsiz, tek seferlik)

1. **github.com** adresine git, ücretsiz bir hesap aç (varsa giriş yap).
2. Sağ üstteki **+** işaretine bas → **New repository**.
3. Repository name kısmına şunu yaz: `KULLANICIADIN.github.io`
   (örnek: kullanıcı adın `dawnhold` ise → `dawnhold.github.io`)
   **Public** seç → **Create repository**.
4. Açılan sayfada **"uploading an existing file"** linkine tıkla.
5. Bu klasördeki HER ŞEYİ sürükleyip bırak:
   - `index.html`
   - `oku.html`
   - `icerik.js`
   - `bolumler` klasörünün içindeki dosyalar
     (GitHub klasör sürüklemeyi destekler; klasörü olduğu gibi bırak.)
6. Alttaki yeşil **Commit changes** düğmesine bas.
7. 1-2 dakika bekle. Siten şu adreste yayında:
   **https://KULLANICIADIN.github.io**

> Not: Kendi alan adını (örn. tanyeri.com / dawnhold.com) bağlamak istersen,
> repo Settings → Pages → Custom domain kısmından yapılır. İstediğinde
> bunu birlikte adım adım hallederiz.

---

## 2. METİNLERİ DEĞİŞTİRME

1. GitHub'da reponu aç → `icerik.js` dosyasına tıkla.
2. Sağ üstteki **kalem (✏️)** simgesine bas.
3. İstediğin metni tırnak içinde düzenle. Dosyanın içinde her bölümün
   Türkçe açıklaması var; "Buraya ... yaz" yazan yerler seni bekliyor.
4. **Commit changes** → site 1-2 dakika içinde güncellenir.

Kurallar:
- Tırnakları ve satır sonundaki virgülleri silme.
- Metnin içinde tırnak gerekiyorsa `\"` şeklinde yaz.
- Bir metnin `en:` kısmını boş bırakırsan (`en: ""`), İngilizce modda
  o metin Türkçe görünür — yani İngilizce'yi sonra tamamlayabilirsin.

---

## 3. YENİ BÖLÜM YAYIMLAMA (Royal Road rutini)

Royal Road'a İngilizce bölümü koyduğun gün, Türkçesini siteye koymak
için yapman gerekenler:

**Adım 1 — Metin dosyasını ekle**
1. GitHub'da reponu aç → `bolumler` klasörüne gir.
2. **Add file → Create new file**.
3. Dosya adı: `bolum-11.txt` (bölüm numarasına göre).
4. Pages'teki bölüm metnini kopyala-yapıştır.
   Biçim kuralları (bolumler/ornek.txt dosyasında da yazıyor):
   - Boş satır = yeni paragraf
   - `>` ile başlayan paragraf = epigraf (ortalanmış italik)
   - Tek başına `***` satırı = sahne arası süsü
   - `*kelime*` = italik
5. **Commit changes**.

**Adım 2 — Bölümü listeye bağla**
1. `icerik.js` dosyasını aç → kalem simgesi.
2. `BOLUMLER` listesinde ilgili satırı bul, örneğin:
   ```
   { no: "XI", baslik: { tr: "Bölüm Adı", en: "Chapter Title" }, dosya: "" },
   ```
   Satır yoksa aynı biçimde yeni bir satır ekle.
3. `dosya: ""` kısmını `dosya: "bolum-11.txt"` yap. Başlığı da yaz.
4. **Commit changes**. Bölüm artık ana sayfadaki listede tıklanabilir
   ve okuyucu sayfasında açılıyor.

Toplam süre: 2-3 dakika.

---

## 4. SIK SORULANLAR

**Kapak geldiğinde ne yapacağım?**
Kapağı bana getir; kapak görselini kitap kartına yerleştirilmiş yeni bir
`index.html` hazırlarım, tek dosya değiştirirsin.

**Bilgisayarımda önizleme yapabilir miyim?**
`index.html`'e çift tıklarsan tasarım açılır ama bölüm dosyaları
tarayıcı güvenliği yüzünden yerelde yüklenmez. En pratik yol: değişikliği
GitHub'a yükleyip sitede görmek. (İstersen yerel önizleme kurulumunu da
anlatırım.)

**Bir şeyi bozarsam?**
GitHub her değişikliğin kaydını tutar (History). Hiçbir şey kaybolmaz;
eski sürüme tek tıkla dönülür. İçin rahat olsun.

**Royal Road linki açılınca?**
`icerik.js` → `AYARLAR` → `royalRoad: ""` kısmına linki yaz. Footer'daki
"yakında" otomatik olarak gerçek linke dönüşür.
