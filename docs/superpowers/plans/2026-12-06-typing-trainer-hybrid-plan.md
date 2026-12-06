# Yazma Antrenmanı + Hibrit Backend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Espanol B2 PWA'ya bir yazma (touch-typing) antrenman modu eklemek ve PWA'yı kendi Linux sunucusu ile Cloudflare Tunnel üzerinden bağlamak; NVIDIA NIM ve Supabase anahtarları asla frontend'de tutulmaz.

**Architecture:** `index.html`'de yeni bir `typing` tabı (nav button + `tab-typing` panel + `renderTyping()`), `curriculum.js`'de seviyeye göre `es` metin seçimi (`getTypingTexts(level)`), harf bazlı yeşil/kırmızı yazma motoru, WPM/doğruluk/puan ve `localStorage`'de `typing_progress` şeması. API istemcisi PWA'dan Linux sunucusuna (`API_BASE_URL` = Cloudflare Tunnel URL) `GET /api/texts`, `POST /api/correct`, `POST /api/sync` istekleri atar. Backend (Linux + cloudflared + NVIDIA/Supabase env var'ları) kullanıcı tarafından kurularak tunnel URL'si sağlanır.

**Tech Stack:** Vanilla JS, HTML, Tailwind (app.css), localStorage, Web Speech API (opsiyonel ses), Cloudflare Tunnel, NVIDIA NIM (sunucu tarafında).

**Spec:** `docs/superpowers/specs/2026-12-06-typing-trainer-hybrid-design.md`

## Global Constraints

- `index.html` tek dosyalı PWA kalır; CDN yok; offline önce çalışır.
- NVIDIA / Supabase anahtarları `index.html`, `curriculum.js`, `app.css`'ye **asla** yazılmaz.
- `plan-check.js` tüm assertions PASS olmalı (mevcut 14 + yeni eklenenler).
- `graphify update .` her yapısal değişiklikten sonra çalıştırılmalı.
- `curriculum.js` IIFE kalıbı korunur (`window.SPANISH_CURRICULUM` nesnesine yeni fonksiyon eklenir).
- Tab kalıbı: `data-tab="X"`, `tab-X` paneli, `switchTab()` dizisine ekleme, `renderAll()`'a `renderTyping()` ekleme.

## Review Focus

1. **Cloudflare Tunnel URL değişimi:** PWA bağlanamıyor → `API_BASE_URL` tek bir yapılandırma noktasında tutulur, değiştirilmesi kolaydır. (Sahip: Task 4)
2. **localStorage `typing_progress` bozuk/eksik JSON:** `JSON.parse` hata vermeden boş durumla devam eder. (Sahip: Task 4)
3. **`speechSynthesis` yok / ses izin reddedildi:** Yazma motoru çökmeden çalışır; ses opsiyonel ve yumuşak başarısız olur. (Sahip: Task 3)
4. **İspanyolca özel karakterler (ñ, á, é, í, ó, ú, ü, ç):** Karşılaştırma `normalizeText` ile yapılır, harf-başharf eşleşme bozulmaz. (Sahip: Task 3)
5. **Seviyede typing metin yok:** Boş durum ekranı gösterilir, "metin yok" mesajı, çökme yok. (Sahip: Task 1)

---

### Task 1: curriculum.js — seviyeye göre es metin seçimi

**Files:**
- Modify: `curriculum.js` — `getTypingTexts(level)` fonksiyonu ekle
- Modify: `tests/plan-check.js` — `getTypingTexts` assertion'ları ekle

**Interfaces:**
- Consumes: `window.SPANISH_CURRICULUM.CARDS` (dizi, her eleman `{id, level, es, tr, en, keywords}`)
- Produces: `window.SPANISH_CURRICULUM.getTypingTexts(level: string): Array<{id: string, es: string, level: string}>` — verilen `level`'e sahip ve `es` içeren benzersiz metinler

- [ ] **Step 1: Write the failing test**

```js
// In tests/plan-check.js, add after existing assertions
PASS: getTypingTexts returns non-empty array for A0
PASS: getTypingTexts returns non-empty array for B2
PASS: getTypingTexts items have id, es, level
```

Run: `node tests/plan-check.js`
Expected: FAIL — `getTypingTexts is not a function` / assertion errors

- [ ] **Step 2: Implement `getTypingTexts(level)` in `curriculum.js`**

Filter `CARDS` where `card.level === level && card.es`, dedupe by `es`, map to `{id, es, level}`. Add to the IIFE return object.

- [ ] **Step 3: Run test to verify it passes**

Run: `node tests/plan-check.js`
Expected: all assertions PASS (14 + new ones)

- [ ] **Step 4: Commit**

```bash
git add curriculum.js tests/plan-check.js
git commit -m "feat: add getTypingTexts level-based text selection"
```

---

### Task 2: index.html — Yazma Antrenmanı tabı UI (HTML)

**Files:**
- Modify: `index.html` — nav button + `tab-typing` panel HTML

**Interfaces:**
- Consumes: none (standalone HTML structure)
- Produces: DOM elements:
  - `<button data-tab="typing" ...>` in the nav (after podcasts button)
  - `<section id="tab-typing" class="hidden" ...>` typing panel with:
    - seviye seçici (A0–C1 chips)
    - metin alanı (display + input)
    - WPM / doğruluk / puan göstergeleri
    - başlat / durdur butonu

- [ ] **Step 1: Add nav button and panel HTML**

Nav button after podcasts (`data-tab="typing"`). Panel `id="tab-typing"` with level chips, source-text display, user input, stats, start/stop button. Follow existing tab HTML classes (`glass`, `surface-solid`, etc.).

- [ ] **Step 2: Register tab in JS wiring**

Add `'typing'` to the `switchTab` tab-name array. Add `renderTyping()` call to `renderAll()`. Verify generic nav listener (`data-tab`) covers typing button.

- [ ] **Step 3: Verify tab switching works**

Open `index.html` in browser. Click typing tab → panel shows, other tabs hide. Click back → typing hides. No console errors.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add typing trainer tab UI scaffold"
```

---

### Task 3: index.html — Yazma motoru JS (harf karşılaştırma, WPM, otomatik geçiş)

**Files:**
- Modify: `index.html` — `renderTyping()`, typing engine, state fields

**Interfaces:**
- Consumes: `window.SPANISH_CURRICULUM.getTypingTexts(level)` (Task 1)
- Produces:
  - `state.typing = { level, texts, idx, pos, wpm, accuracy, score, startedAt, active }`
  - `renderTyping(): void` — renders current text + input + stats
  - `handleTypingInput(e): void` — harf bazlı yeşil/kırmızı, `pos` ilerleme, otomatik sonraki-metin
  - WPM = (doğru karakter / 5) / (geçen dakika); doğruluk = doğru / toplam

- [ ] **Step 1: Add typing state fields**

Add `typing` to `state` object (level, texts, idx, pos, wpm, accuracy, score, startedAt, active). Initialize in app init.

- [ ] **Step 2: Implement `renderTyping()`**

Show source text with upcoming char highlighted; empty input when starting new text; stats row (WPM, accuracy, score, level). Empty-state when no texts for level.

- [ ] **Step 3: Implement `handleTypingInput()`**

Compare user input to source char-by-char using `normalizeText` for ñ/á/é/í/ó/ú/ü/ç. Green correct / red wrong. When `pos === source.length`: save progress, advance to next text, reset input. `speechSynthesis` opsiyonel: metin başında espanolca okunur (try/catch, sessiz başarısız).

- [ ] **Step 4: Verify typing engine**

Open `index.html`, typing tab, select A0, type. Correct letter green, wrong red, full text → auto next. WPM/accuracy update. Console errors: none.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: typing engine with char-level feedback and WPM"
```

---

### Task 4: index.html — API istemcisi + localStorage typing_progress

**Files:**
- Modify: `index.html` — API client functions + `saveTypingProgress`/`loadTypingProgress`

**Interfaces:**
- Consumes: `API_BASE_URL` (const, default `https://YOUR_TUNNEL_URL.trycloudflare.com`, değiştirilebilir tek nokta)
- Produces:
  - `fetchTypingTexts(): Promise<Array<{id, es, level}>>` → `GET ${API_BASE_URL}/api/texts?level=X`
  - `postTypingCorrect(payload): Promise` → `POST ${API_BASE_URL}/api/correct`
  - `syncTypingProgress(): Promise` → `POST ${API_BASE_URL}/api/sync`
  - `saveTypingProgress(progress): void` → `localStorage.setItem('typing_progress', JSON.stringify(...))`
  - `loadTypingProgress(): TypingProgress | null` → safe `JSON.parse`, bozuksa `null`

- [ ] **Step 1: Add localStorage typing_progress schema**

`typing_progress` = `{ level, wpm, accuracy, completed_count, last_updated }`. Safe load/save with try/catch; load on init, save on text complete.

- [ ] **Step 2: Add API client functions**

`fetchTypingTexts(level)`, `postTypingCorrect({level, textId, wpm, accuracy})`, `syncTypingProgress(progress)`. Use `fetch` with `API_BASE_URL`. Network error → yumuşak başarısız (console uyarısı, UI kısmen çalışır, localStorage devam eder).

- [ ] **Step 3: Wire API into typing flow**

Text complete → `saveTypingProgress`, `syncTypingProgress`. Level change → `fetchTypingTexts` ile sunucudan yeni metin çekilmeye çalışılır (yoksa local curriculum kullanılır).

- [ ] **Step 4: Verify API + persistence**

Open `index.html`, typing tab, complete a text → `localStorage` has `typing_progress`. Network offline → app still works with local curriculum. Console: no uncaught errors.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: typing progress persistence and Linux-server API client"
```

---

### Task 5: Doğrulama, graphify, commit ve push

**Files:**
- Modify: none (verification)
- Test: `tests/plan-check.js`, browser (`index.html`)

**Interfaces:**
- Consumes: all previous tasks' output
- Produces: verified working branch, graph updated, pushed to `main`

- [ ] **Step 1: Run plan-check**

Run: `node tests/plan-check.js`
Expected: all assertions PASS

- [ ] **Step 2: Verify browser**

Open `index.html` in browser. Typing tab loads, no console errors, TR/EN switch still works, tab switching works, typing gives green/red feedback and auto-advances.

- [ ] **Step 3: Regenerate graphify**

Run: `python -m graphify update .`
Expected: code graph updated, exit 0

- [ ] **Step 4: Commit + push**

```bash
git add .
git commit -m "feat: yazma antrenmani modu ve hibrit backend bağlantısı"
git push origin main
```

Expected: push succeeds, GitHub Pages deploy triggered

---

## Self-Review

1. **Spec coverage:** Yazma antrenmanı (Task 2,3), curriculum entegrasyonu (Task 1), localStorage şeması (Task 4), API istemcisi (Task 4), Cloudflare Tunnel talimatı (design doc'ta kullanıcıya ait), graphify + plan-check (Task 5) — tüm gereksinimler karşılanıyor.
2. **Step scan:** Her adım tek checkable eylem; "TBD", "handle edge cases" yok. Fonksiyon gövdeleri sadece Task 3'de (harf karşılaştırma algoritması) varsa da o, imza ve testler tarafından belirlenmez.
3. **Type consistency:** `getTypingTexts(level)` imzası Task 1'de, `renderTyping()` Task 2'de, `fetchTypingTexts(level)` Task 4'de; isimler tekrarlanmıyor, çakışma yok.
4. **Review Focus:** Her risk için bir task sahibi atanmış: URL değişimi (T4), bozuk localStorage (T4), speechSynthesis yok (T3), özel karakterler (T3), metin yok (T1).
5. **Proportion:** Plan, spec'den yaklaşık 3-4 kat uzun; kod gövdesi yok, imza/test/doğrulama odaklı. Kabul edilebilir.

---

**Plan complete and saved to `docs/superpowers/plans/2026-12-06-typing-trainer-hybrid-plan.md`.**

Lütfen planı inceleyin. Aşağıdaki iki yürütme yönteminden hangisini tercih edersiniz?

- **Subagent-driven** — Her görevi yeni bir subagent uygular, bir sonraki görevden önce yeni bir reviewer denetler, son olarak bütün branch'te inceleme yapılır. En kapsamlı; görev ve inceleme başına yeni bir konteks maliyeti vardır.
- **Native** — Ben her görevi bu oturumda kendim uygulayım, ardından en yetenekli modelde yeni bir reviewer bütün branch'i denetler. En ucuz ve hızlı; sona kadar bağımsız inceleme yok.

Bu plan için **Native** öneririm, çünkü görevler tek bir dosya (`index.html`) ve `curriculum.js` üzerine yoğunlaşmış, arayüzlerin zaten plan'da kilitlenmiş ve hataların maliyeti düşük (yerel PWA, canlı siteye anında geri dönülür).

Planda eksik veya değişmesi gereken bir şey var mı? Onay verirsen Native yöntemle Task 1'den başlarız.
