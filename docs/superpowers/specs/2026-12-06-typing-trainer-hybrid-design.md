# Design: Espanol B2 — Yazma Antrenmanı + Hibrit Backend (Linux + Cloudflare Tunnel)

## Intent / Why

Espanol B2 PWA'ya bir **yazma (touch-typing) antrenman modu** ekleniyor. Kullanıcı seviyesine (A0–C1) göre `curriculum.js`'den `es` metinleri gelir; ekranda metin görünür, kullanıcı harf harf yazar, doğru harf yeşil / yanlış kırmızı olarak anlık gösterilir, metin bittiğinde otomatik olarak sonraki metine geçilir. WPM, doğruluk ve puan `localStorage`'de `typing_progress` anahtarıyla saklanır.

Aynı zamanda sizin kendi Linux makinenizde çalışan bir **backend sunucu** ile hibrit mimari kuruluyor. NVIDIA NIM API ve Supabase anahtarları **asla frontend'de (`index.html`, `curriculum.js`, `app.css`) bulunmaz**; Linux sunucuda environment variable olarak tutulur. GitHub Pages'teki PWA, Cloudflare Tunnel üzerinden kendi sunucunuzla iletişime geçer. Sunucu otonom olarak yeni kelime/cümle üretir ve PWA `/api/texts` üzerinden çeker.

## Approaches (değerlendirildi)

| Seçenek | Durum | Neden reddedildi / seçildi |
|---|---|---|
| Supabase Edge Function + NVIDIA (cloud) | Reddedildi | İstenildi ki key'ler kendi Linux sunucusunda kalsın |
| Cloudflare Tunnel + Linux backend | ✅ **Seçildi** | Ücretsiz, özel domain/IP gerektirmez, HTTPS otomatik, ev/iş ağı için uygun |

## Constraints

- `index.html` tek dosyalı PWA kalır; CDN yok, offline önce çalışır.
- NVIDIA / Supabase anahtarları `index.html`, `curriculum.js`, `app.css`'ye **asla** yazılmaz.
- `plan-check.js` 14/14 pass kalmalı; `graphify update .` her yapısal değişiklikten sonra çalıştırılmalı.
- PWA-GitHub Pages herkese açık; Linux sunucu ev/iş ağında ise erişim için Cloudflare Tunnel gerekir.

## Decisions (builder calls)

- **Bağlantı:** Cloudflare Tunnel (`cloudflared`). Linux'tan Cloudflare'e güvenli tünel; kalıcı `https://...trycloudflare.com` URL'si.
- **Yazma modu:** Tek kelime + kısa cümle karışımı; seviyeye göre `curriculum.js`'den `es` metin seçimi.
- **localStorage şeması:** `typing_progress` → `{ level, wpm, accuracy, completed_count, last_updated }`.
- **API endpoint'leri (Linux sunucu):** `GET /api/texts` (metin üretimi), `POST /api/correct` (düzeltme önerisi), `POST /api/sync` (ilerleme senkronizasyonu).
- **Otonom AI:** Linux sunucu sürekli yeni metin üretir, PWA `/api/texts` üzerinden çeker.

## What's left to the builder (bu oturumda)

1. `index.html`: yeni "Yazma Antrenmanı" tabı + UI (metin alanı, harf bazlı yeşil/kırmızı, WPM sayacı, puan, seviye seçici)
2. Yazma motoru: harf bazlı karşılaştırma, otomatik sonraki-metin, WPM/doğruluk hesaplama
3. `curriculum.js`: seviyeye göre `es` metin seçimi fonksiyonu
4. `localStorage` şeması ve kayıt mantığı (`typing_progress`)
5. API istemcisi (PWA → Linux sunucu via Cloudflare Tunnel URL'si)
6. Cloudflare Tunnel kurulum talimatları (genel rehber, kullanıcıya yönelik)
7. `plan-check.js` + `graphify update .` + commit

## What's left to you (kullanıcı, Linux tarafı)

1. Linux makinesi hazır ve çalışır durumda
2. `cloudflared` kurulumu ve tunnel açımı → PWA'nın çağıracağı kalıcı `https://...trycloudflare.com` URL'si elde etmek
3. NVIDIA NIM API anahtarını **sunucu tarafında** environment variable olarak ayarlama (bana vermeyin)
4. Supabase key'lerini sunucu tarafında ayarlama
5. Sunucuyu sürekli çalışır hale getirme (systemd veya benzeri)
6. Oluşan Cloudflare URL'sini bana bildirme (bunu PWA'nın API base URL'sine yazacağım)

---

**Onay:** Bu design doc kullanıcı tarafından onaylandı (2026-12-06, sohbet üzerinden "linux sunucusu kuruldu şimdi sıra sıra buraya baglantı yapalım" ile hareket izni verildi). Sonraki adım: `superpowers:writing-plans` ile detaylı plan.
