# Tasarım — Konuşma, Sahne/Gölgeleme, Sınav, Mantık ve Tekrar iyileştirmeleri

**Tarih:** 2026-12-06
**Proje:** espanol-b2 PWA (index.html + curriculum.js)
**Durum:** Onaylı — uygulama aşamasına geçiliyor

## Niyet ve neden

Kullanıcı, önceki veri-set entegrasyonundan sonra uygulamayı test etti ve beş alanda geliştirme istedi:
1. Konuşma (speaking) içeriği yetersiz → daha fazlaScene/Shadowing/Roleplay girişi.
2. Sahne ve gölgeleme içeriği yetersiz → A0–C1 yelpazesinde yeni madde.
3. Sınav çok kolay → zorlaşmalı, o seviye **ve alt seviyelerini** kapsamalı, karışık sorular.
4. Mantık studio çok başlangıç seviyesinde → seviye bazlı cümle-uydurma alanı, cümle değerlendirmesi + hata geribildirimi, seviye bazlı ilerleme.
5. Tekrar: büyük/küçük harf duyarlılığı **kaldırılsın**, İspança harf duyarlılığı (ñ, á, é, í, ó, ú, ü) **kalsın**.

Kendi iyileştirme önerilerim (kullanıcı onaylı):
- Mantık builder'da cümle-kurma puanı ve ipucu sistemi.
- Sınavda yazılı bölümde tam eşleşme yerine boşluk doldurma / anahtar kelime puanı.
- Roleplay'te recognition başarısız olduğunda metin girmeye devam etme imkanı (zaten var, ama geri bildirim daha açıklayıcı olacak).
- İlerleme şeridi: logic builder'da seviye bazlı "kazanılan puan" ve başarı şeridi.

## Kapsam (goals / non-goals)

**Goals:**
- `curriculum.js`: SCENES, SHADOWING_ITEMS, ROLEPLAYS'e yeni A0–C1 girdileri (hiçbir şey özetlenmeyecek/kısaltılmayacak).
- `index.html` sınav mantığı: o seviye + alt seviyeler karıştırılmış soru havuzu; zorluk artışı.
- `index.html` Logic Studio: yeni `logicMode: 'builder'` paneli — seviye seçimi, cümle uydurma, doğru cümle karşılaştırması, hata listesi, seviye puanı.
- `index.html` Review: `normalizeText` büyük/küçük duyarsız; İspança aksanları korunuyor.
- Hiçbir mevcut akış (Kartlar/SRS/Roleplay/Sahne/Gölgeleme/Sınav/Podcast) bozulmamalı.

**Non-goals:**
- Supabase şema veya cloud sync değişikliği.
- Yeni dil (TR/EN dışında) ekleme.
- index.html'deki mevcut 6 sekme yapısının değişmesi.

## Değişiklik dosyaları

- `curriculum.js` — yeni SCENES / SHADOWING_ITEMS / ROLEPLAYS girdileri (A0–C1).
- `index.html` — sınav filtresi (seviye+alt seviye karışım), Logic Studio builder paneli, Review normalizasyonu.
- `docs/superpowers/specs/2026-12-06-pwa-speaking-logic-design.md` — bu belge.

## Yaklaşım (seçilen)

Tek bir dosyada toplanan, mevcut veri yapısını koruyan in-place genişleme. `index.html` zaten `C.SCENES`, `C.SHADOWING_ITEMS`, `C.ROLEPLAYS` ve `C.EXAMS`'ten dinamik rendersiz çalıştığı için, sadece data ve birkaç render fonksiyonu ekleniyor. UI tasarımında büyük değişiklik yok (kullanıcı görünüş konusunda tercih belirtmedi).

## Kalanı uygulayıcıya bırakır

- Yeni Scene/Shadowing/Roleplay cümlelerinin tam Türkçe/İspança/İngilizce çevirileri.
- Logic builder'da hangi dil yapılarının hangi seviyede geleceği (A0: present simple, B2: subjunctive/conditional gibi).
- Sınavdaki zorluk artış eşiği (kaç defa yanlıştan sonra zorlaşır).

## Onay

Kullanıcı mesajında ("onaylıyorum ... öyle başlıyalım") bu tasarımla ilgili onay verildi. Sonraki adım: `superpowers:writing-plans` ile uygulama planı.
