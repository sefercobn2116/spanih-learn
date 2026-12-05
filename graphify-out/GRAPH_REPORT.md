# Graph Report - spanih-learn  (2026-12-05)

## Corpus Check
- 16 files · ~68,681 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .webmanifest 1)

## Summary
- 158 nodes · 163 edges · 25 communities (13 shown, 12 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 57,217 input · 21,432 output

## Graph Freshness
- Built from commit: `07e72fdc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- deploy-pages.yml
- rateCurrentCard
- steps
- renderAll
- saveState
- loadProgressForUser
- Español B2 App
- Español B2 App
- public.user_progress
- graphify-out/graph.json
- graphify-architect
- sw.js
- qa-verifier/SKILL.md
- spanish-app-dev/SKILL.md
- integrate-veriseti.js
- ISPANYOLCA A0-C1 VERI SETI (KOK | TR | CEKIM/DONUSUM | BAGLAM)
- SOKAK ISPANYOLCASI (JERGA), TANISMA VE FLORT VERI SETI (IFADE | TR | KOK/CEKIM | BAGLAM)

## God Nodes (most connected - your core abstractions)
1. `renderAll()` - 13 edges
2. `ISPANYOLCA A0-C1 VERI SETI (KOK | TR | CEKIM/DONUSUM | BAGLAM)` - 9 edges
3. `Español B2 App` - 8 edges
4. `saveState()` - 8 edges
5. `steps` - 7 edges
6. `rateCurrentCard()` - 7 edges
7. `renderCoachAndHeader()` - 7 edges
8. `checkReviewSentence()` - 7 edges
9. `SOKAK ISPANYOLCASI (JERGA), TANISMA VE FLORT VERI SETI (IFADE | TR | KOK/CEKIM | BAGLAM)` - 6 edges
10. `renderCards()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `spanish-app-builder` --references--> `graphify-architect`  [EXTRACTED]
  .claude/agents/spanish-app-builder.md → .claude/agents/graphify-architect.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cloud Sync System** — index_initialize_cloud_auth, index_load_progress_for_user, index_save_state, index_schedule_cloud_save, index_apply_progress_data [EXTRACTED 0.90]
- **Rendering System** — index_render_all, index_render_cards, index_render_review, index_render_speak, index_render_exam, index_render_logic, index_render_podcasts, index_render_roadmap_modal, index_render_coach_and_header, index_render_level_chips, index_render_topic_select [EXTRACTED 0.90]
- **SRS Engine** — index_rate_current_card, index_is_card_due, index_get_card_state, index_get_filtered_cards, index_compute_streak, index_get_current_day_number, index_log_daily_action [EXTRACTED 0.90]
- **Architect-Builder workflow** — claude_agents_graphify_architect_graphify_architect, claude_agents_spanish_app_builder_spanish_app_builder [INFERRED 0.75]

## Communities (25 total, 12 thin omitted)

### Community 0 - "deploy-pages.yml"
Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, name, on, push, workflow_dispatch, permissions (+4 more)

### Community 1 - "rateCurrentCard"
Cohesion: 0.36
Nodes (5): getCardState(), getFilteredCards(), rateCurrentCard(), renderCards(), speakSpanish()

### Community 2 - "steps"
Cohesion: 0.11
Nodes (18): environment, runs-on, steps, SUPABASE_ANON_KEY, SUPABASE_URL, name, url, jobs (+10 more)

### Community 3 - "renderAll"
Cohesion: 0.17
Nodes (6): checkLevelUnlock(), renderAll(), renderExam(), renderLogic(), renderRoleplay(), renderSpeak()

### Community 4 - "saveState"
Cohesion: 0.17
Nodes (14): checkReviewSentence(), checkReviewTranslation(), checkRoleplayReply(), evaluateSpeech(), getProgressData(), logDailyAction(), normalizeText(), renderCoachAndHeader() (+6 more)

### Community 5 - "loadProgressForUser"
Cohesion: 0.22
Nodes (5): applyLanguageUI(), applyProgressData(), initializeCloudAuth(), loadProgressForUser(), selectLanguagePair()

### Community 6 - "Español B2 App"
Cohesion: 0.22
Nodes (8): Spanish Curriculum (C / window.SPANISH_CURRICULUM), ./curriculum.js, Español B2 App, ./manifest.webmanifest, App State (state), ./supabase-config.js, @supabase/supabase-js@2.120.0, ./sw.js

### Community 7 - "Español B2 App"
Cohesion: 0.50
Nodes (4): Español B2 App, GitHub Pages, supabase-config.js, ./supabase-schema.sql

### Community 19 - "qa-verifier/SKILL.md"
Cohesion: 0.40
Nodes (4): Doğrulama adımları, Geçiş kriterleri, Ne zaman çağrılır, Çıktı

### Community 20 - "spanish-app-dev/SKILL.md"
Cohesion: 0.40
Nodes (4): Checklist, Gerekli eklentiler / ortam, Ne zaman çağrılır, Çalışma kuralı

### Community 21 - "integrate-veriseti.js"
Cohesion: 0.10
Nodes (18): allEntries, CURR, DS1, ds1Levels, ds1TE, ds1Topics, DS2, ds2Levels (+10 more)

### Community 23 - "ISPANYOLCA A0-C1 VERI SETI (KOK | TR | CEKIM/DONUSUM | BAGLAM)"
Cohesion: 0.20
Nodes (9): 1. ZAMIRLER, EDATLAR, BAGLACLAR (A0-A1), 2. TEMEL FIILLER VE CEKIMLERI (A1-B1), 3. INSAN, AILE, VUCUT, SAGLIK (A1-A2), 4. EV, ESYA, GIYIM, RENKLER (A1-A2), 5. YIYECEK, ICECEK, RESTORAN (A1-A2), 6. SEHIR, ULASIM, SEYAHAT, DOGA (A2-B1), 7. EGITIM, IS, EKONOMI, TEKNOLOJI (B1-B2), 8. SOYUT KAVRAMLAR, TOPLUM, AKADEMIK VE ILERI FIIL/SIFAT (B2-C1) (+1 more)

### Community 24 - "SOKAK ISPANYOLCASI (JERGA), TANISMA VE FLORT VERI SETI (IFADE | TR | KOK/CEKIM | BAGLAM)"
Cohesion: 0.29
Nodes (6): 1. SOKAK AGZI SELAMLAŞMA VE GUNLUK TEPKILER, 2. KAFE, BAR VE MASADAN MASAYA TANISMA (ROMPEHIELOS), 3. FLORT, ILTIFAT VE ETKILEME CUMLERI (LIGAR Y PIROPOS), 4. ILETISIM BILGISI ISTEME VE BULUSMA TEKLIFI (QUEDAR), 5. SOKAK DILI ARGO SOZLUGU VE KOK/CEKIMLERI, SOKAK ISPANYOLCASI (JERGA), TANISMA VE FLORT VERI SETI (IFADE | TR | KOK/CEKIM | BAGLAM)

## Knowledge Gaps
- **14 isolated node(s):** `graphify-architect`, `spanish-app-builder`, `App State (state)`, `Spanish Curriculum (C / window.SPANISH_CURRICULUM)`, `./curriculum.js` (+9 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 107 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `renderAll()` connect `renderAll` to `rateCurrentCard`, `saveState`, `loadProgressForUser`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **What connects `graphify-architect`, `spanish-app-builder`, `App State (state)` to the rest of the system?**
  _14 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `loadProgressForUser()` connect `loadProgressForUser` to `renderAll`, `saveState`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `integrate-veriseti.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._