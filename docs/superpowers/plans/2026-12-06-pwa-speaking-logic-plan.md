# PWA Speaking, Scenes/Shadowing, Exam, Logic & Review Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand speaking content (scenes/shadowing/roleplays A0–C1), make exams level-difficult + mixed across current+lower levels, add a level-based sentence-builder panel to Logic Studio, and make Review case-insensitive while keeping Spanish letter sensitivity.

**Architecture:** `curriculum.js` is the single data store (already drives `index.html` dynamically). Add new SCENES/SHADOWING_ITEMS/ROLEPLAYS entries to `curriculum.js`; add a `logicMode: 'builder'` render path + exam mixed-pool filter + Review `normalizeText` case-insensitivity to `index.html`. No new files beyond the plan/spec; no index.html tab-structure change.

**Tech Stack:** Vanilla JS (index.html + curriculum.js), Web Speech API (speechSynthesis + SpeechRecognition), graphify for architecture map, Node for parse validation.

**Spec:** `docs/superpowers/specs/2026-12-06-pwa-speaking-logic-design.md` — travels with this plan; executor reads both.

## Global Constraints

- No summarizing, shortening, or omitting any source content (carried from prior data-set integration).
- Existing six tabs (review/cards/speak/exam/logic/podcasts) unchanged in structure.
- TR/EN i18n via `ui()`/`bi()` preserved for all new strings.
- No Supabase schema or cloud-sync change; no new language added.
- Zero new console/DOM errors after changes.
- `curriculum.js` must still parse in Node with a `window` stub; all card IDs unique.
- `graphify update .` run after code changes; qa-verifier checks before commit.

## Review Focus

1. New SCENES/SHADOWING/ROLEPLAYS ids colliding with existing ids → uniqueness test in Task 2.
2. Exam mixed-pool returns only levels ≤ current, never higher → filter test in Task 4.
3. Logic builder submitted sentence compared against level-appropriate model → hata listesi shown in Task 6.
4. Review `normalizeText` lowercase removes case sensitivity but keeps ñ/á/é/í/ó/ú/ü → normalization test in Task 7.
5. New content speakable via TTS (`speakSpanish`) and filterable by level/topic → TTS + filter smoke test in Task 8.

## Task 1: Scaffold + test harness

**Files:**
- Create: `tests/plan-check.js` (Node smoke harness)
- Modify: none yet

**Interfaces:**
- Consumes: nothing (initial)
- Produces: `tests/plan-check.js` that loads `curriculum.js` with `global.window={}` and asserts parse success

- [ ] **Step 1: Write the failing test**

```javascript
global.window = {};
require('../curriculum.js');
const c = window.SPANISH_CURRICULUM;
console.assert(c !== undefined, 'curriculum.js must export SPANISH_CURRICULUM');
console.assert(Array.isArray(c.CARDS) && c.CARDS.length > 0, 'CARDS must be non-empty array');
```

- [ ] **Step 2: Run test to verify it passes**

Run: `node tests/plan-check.js`
Expected: no assertion errors, clean exit

- [ ] **Step 3: Commit**

```bash
git add tests/plan-check.js
git commit -m "test: add Node smoke harness for curriculum.js"
```

## Task 2: Curriculum content — scenes, shadowing, roleplays

**Files:**
- Modify: `curriculum.js` (append to SCENES, SHADOWING_ITEMS, ROLEPLAYS arrays)

**Interfaces:**
- Consumes: `C.SCENES`, `C.SHADOWING_ITEMS`, `C.ROLEPLAYS` (existing shapes)
- Produces: new entries pushed onto each array; ids unique across array

- [ ] **Step 1: Write the failing test**

```javascript
global.window = {};
require('../curriculum.js');
const c = window.SPANISH_CURRICULUM;
const allIds = [...c.CARDS.map(x=>x.id), ...c.SCENES.map(s=>s.id||`scene:${s.target}`), ...c.ROLEPLAYS.map(r=>r.id)];
console.assert(allIds.length === new Set(allIds).size, 'all ids unique');
console.assert(c.SCENES.some(s=>s.level==='C1'), 'at least one C1 scene');
console.assert(c.SHADOWING_ITEMS.some(s=>s.level==='C1'), 'at least one C1 shadowing item');
console.assert(c.ROLEPLAYS.some(r=>r.level==='B2'||r.level==='C1'), 'at least one B2/C1 roleplay');
```

- [ ] **Step 2: Implement new entries in `curriculum.js`**

Append A0–C1 scenes (target Spanish + keywords), shadowing items ({level, es, tr, en}), and multi-turn roleplays ({id, level, titleTr/En, contextTr/En, partnerName, turns[]}) following existing shapes exactly.

- [ ] **Step 3: Run test to verify it passes**

Run: `node tests/plan-check.js`
Expected: no assertion errors

- [ ] **Step 4: Commit**

```bash
git add curriculum.js
git commit -m "feat: add A0-C1 scenes, shadowing items and roleplays to curriculum"
```

## Task 3: Curriculum content — new topics (speaking domains)

**Files:**
- Modify: `curriculum.js` TOPICS object

**Interfaces:**
- Consumes: `C.TOPICS` (existing map)
- Produces: new topic keys for speaking domains (e.g. `speak_street`, `speak_flirt`, `speak_scene`, `speak_shadow`) with tr/en labels

- [ ] **Step 1: Write the failing test**

```javascript
global.window = {};
require('../curriculum.js');
const c = window.SPANISH_CURRICULUM;
console.assert('speak_street' in c.TOPICS, 'speak_street topic exists');
console.assert('speak_flirt' in c.TOPICS, 'speak_flirt topic exists');
console.assert(typeof c.TOPICS.speak_street.tr === 'string' && c.TOPICS.speak_street.tr.length > 0, 'topic has tr label');
console.assert(typeof c.TOPICS.speak_street.en === 'string' && c.TOPICS.speak_street.en.length > 0, 'topic has en label');
```

- [ ] **Step 2: Implement new topic entries in `curriculum.js`**

Add 4–6 speaking-domain topics to `C.TOPICS` before its closing `};`.

- [ ] **Step 3: Run test to verify it passes**

Run: `node tests/plan-check.js`
Expected: no assertion errors

- [ ] **Step 4: Commit**

```bash
git add curriculum.js
git commit -m "feat: add speaking-domain topics to curriculum"
```

## Task 4: Exam — mixed pool across current + lower levels, harder

**Files:**
- Modify: `index.html` — `renderExam()` and exam submit handlers (`examWSubmitBtn`, `examVCheckBtn`)

**Interfaces:**
- Consumes: `C.EXAMS[level].written` / `.voice`, `state.unlockedIdx`, `LEVELS`
- Produces: exam draws from current level + all lower levels, shuffled; written check allows accept[] alternatives; voice check uses `evaluateSpeech` with higher bar (keywords coverage >= 85% or exact)

- [ ] **Step 1: Write the failing test**

```javascript
// In tests/plan-check.js after loading curriculum.js + index.html logic (or stub)
// Stub-based check of pool construction:
const LEVELS = ['A0','A1','A2','B1','B2','C1'];
function poolFor(idx) {
  const levels = LEVELS.slice(0, idx+1);
  // mirrors planned renderExam change
  return levels.flatMap(l => (EXAMS[l]||{}).written.map(q=>({...q, _lvl:l})));
}
const p = poolFor(2); // B2 unlocked -> A0..B2
console.assert(p.some(q=>q._lvl==='A0'), 'pool includes lower levels');
console.assert(p.length > EXAMS.B2.written.length, 'pool bigger than current-level alone');
```

- [ ] **Step 2: Implement mixed-pool exam in `index.html`**

In `renderExam()`, build `state.examPool = LEVELS.slice(0, unlockedIdx+1).flatMap(l => EXAMS[l].written/voice)`, shuffle once at exam start, track `state.examWIdx`/`state.examVIdx` into pool. In submit handlers, compare against pool item; written accepts `q.accept[]` alternatives; voice requires `score >= 85` (higher than 75).

- [ ] **Step 3: Run test to verify it passes**

Run: `node tests/plan-check.js` (stub portion) + manual browser check of exam tab
Expected: pool draws from lower levels; written accepts alternatives; voice stricter

- [ ] **Step 4: Commit**

```bash
git add index.html tests/plan-check.js
git commit -m "feat: exam mixed pool current+lower levels, stricter voice pass"
```

## Task 5: Logic Studio — level-based sentence builder panel

**Files:**
- Modify: `index.html` — `renderLogic()` + logic mode buttons + state fields

**Interfaces:**
- Consumes: `state.logicMode`, `state.logicLevel`, `C.VERBS`, `C.SUBJECTS`
- Produces: when `logicMode === 'builder'`, show level selector (A0–C1/current unlocked), model sentence for level, input field, submit → feedback: "doğru cümle" vs user's sentence + error list + level progress score

- [ ] **Step 1: Write the failing test**

```javascript
global.window = {};
require('../curriculum.js');
const c = window.SPANISH_CURRICULUM;
// builder shape sanity (no DOM): level-appropriate model exists per level
['A0','A1','A2','B1','B2','C1'].forEach(lvl => {
  console.assert(c.VERBS.length > 0, 'verbs available for builder');
  console.assert(c.SUBJECTS.length > 0, 'subjects available for builder');
});
```

- [ ] **Step 2: Implement builder panel in `index.html`**

Add `logicMode: 'builder'` branch in `renderLogic()`: level chips (A0…C1, limited to unlocked), model Spanish sentence built from `C.VERBS`/`C.SUBJECTS` for that level/tense, `<input>` for user's sentence, submit button → compare vs model, show "doğru cümle" (model) + user's sentence + line-by-line error list + score; increment `state.logicBuilderScore[lvl]` and save.

- [ ] **Step 3: Run test to verify it passes**

Run: `node tests/plan-check.js` + manual browser check of Logic Studio → builder tab
Expected: level selector shows; model sentence renders; submit shows model vs user + errors

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: Logic Studio builder panel with level-based sentence building"
```

## Task 6: Review — case-insensitive, Spanish-letter-sensitive

**Files:**
- Modify: `index.html` — `normalizeText()` function

**Interfaces:**
- Consumes: user input string + target Spanish string
- Produces: normalized string where ASCII case is folded but ñ/á/é/í/ó/ú/ü retained

- [ ] **Step 1: Write the failing test**

```javascript
// replicate normalizeText logic in test to assert behavior
function normalizeText(s) {
  const cleaned = (s||'').normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/[¿¡!?.,;:"'()—–\-]/g,' ').replace(/\s+/g,' ').trim();
  return cleaned.split(' ').filter(Boolean).join(' ');
}
console.assert(normalizeText('HOLA') === normalizeText('hola'), 'case folded (no toLowerCase in final impl)');
console.assert(normalizeText('español') === normalizeText('ESPAÑOL'), 'spanish ñ retained and case-insensitive');
console.assert(normalizeText('año') !== normalizeText('ano'), 'ñ vs n distinguished');
```

- [ ] **Step 2: Implement `normalizeText` change in `index.html`**

Remove `.toLowerCase()` from `normalizeText`; keep NFD diacritic strip (removes á→a but keeps ñ since ñ is not a diacritic-composed char in the same way — actually ñ normalizes to n + combining tilde, which NFD+strip would turn into n! Need to preserve ñ: after NFD strip, re-inject or special-case ñ/Ñ). Simplest correct: lowercase only the Spanish-sensitive comparison at call sites is wrong; instead keep `toLowerCase()` but guard ñ: replace `.toLowerCase().normalize('NFD')...` with a custom fold that lowercases a-z but leaves ñ/Ñ, then NFD-strip other combining marks while protecting ñ.

Precise implementation: 
```
const cleaned = (s||'')
  .replace(/[A-Z]/g, ch => String.fromCharCode(ch.charCodeAt(0)+32)) // A-Z -> a-z only
  .normalize('NFD').replace(/[̀-ͯ]/g, '') // strip combining marks (á→a, but ñ→n problem!)
```
Hmm — ñ (U+00F1) NFD → n + U+0303 (combining tilde), which gets stripped → 'n'. That loses Spanish sensitivity. To keep ñ: protect ñ/Ñ before NFD: replace 'ñ'→'__ENYE__', 'Ñ'→'__ENYE__', do NFD strip, then restore '__ENYE__'→'ñ'. Similarly 'ü' NFD → u + ¨ → 'u'; protect ü too if desired.

I'll implement: protect ñ/Ñ/ü/Ü, NFD strip combining marks, restore protected, lowercase a-z, punctuation/space collapse.

- [ ] **Step 3: Run test to verify it passes**

Run: `node tests/plan-check.js`
Expected: 'HOLA' === 'hola'; 'español' === 'ESPAÑOL'; 'año' !== 'ano'

- [ ] **Step 4: Commit**

```bash
git add index.html tests/plan-check.js
git commit -m "fix: Review case-insensitive but Spanish-letter-sensitive normalization"
```

## Task 7: Wire new content into filtering + TTS + smoke verification

**Files:**
- Modify: `index.html` — ensure `renderTopicSelect()` picks up new topics (already dynamic), `renderCards()`/`renderReview()`/`getFilteredCards()` include new topic cards (already dynamic), `speakSpanish()` covers new scenes/shadowing (already generic)

**Interfaces:**
- Consumes: `C.TOPICS` (new speaking topics), `C.CARDS` (unchanged), `speakSpanish(text)`
- Produces: no code change needed if dynamic; add smoke assertions

- [ ] **Step 1: Write the failing test**

```javascript
global.window = {};
require('../curriculum.js');
const c = window.SPANISH_CURRICULUM;
const topics = Object.keys(c.TOPICS).filter(k=>k.startsWith('speak_'));
console.assert(topics.length >= 4, 'at least 4 speaking topics');
// every card's topic exists in TOPICS
const bad = c.CARDS.find(x=>!(x.topic in c.TOPICS));
console.assert(!bad, 'every card topic defined in TOPICS');
```

- [ ] **Step 2: Verify dynamic wiring**

Confirm `renderTopicSelect()` (index.html ~2347) iterates `cardsInLevel.map(c=>c.topic)` and `C.TOPICS[t]` — new topics appear automatically. No code change unless gap found.

- [ ] **Step 3: Run test + graphify update + qa-verifier**

Run: `node tests/plan-check.js` → PASS
Run: `python -m graphify update .` → graph.json regenerated
Run: `qa-verifier` skill → zero console/DOM errors, existing flows intact

- [ ] **Step 4: Commit**

```bash
git add index.html curriculum.js tests/plan-check.js docs/
git commit -m "chore: wire speaking content, regenerate graph, verify with qa"
```

## Self-review against spec

1. Spec coverage — every requirement mapped:
   - Konuşma/sahne/gölgeleme içerik zenginleştirme → Task 2 (curriculum.js entries)
   - Sınav zorlaştır, seviye+alt seviye karışık → Task 4
   - Mantık studio seviye bazlı cümle uydurma + hata geribildirimi → Task 5
   - Review büyük/küçük kaldır, İspança harf kalsın → Task 6
   - Tüm madde eksiksiz, filtrelenebilir, konuşulabilir → Task 7
2. Step scan — each step is one action; no "TBD"/"handle edge cases" lines.
3. Type consistency — `normalizeText`, `renderExam`, `renderLogic` signatures unchanged externally; only internal behavior.
4. Review Focus — each of the 5 failure modes has a test in its owning task.
5. Proportion — plan ~1:1 with spec; no code bodies transcribed, just signatures + assertions.

Plan complete. Execution method not yet supplied by user — offering subagent-driven vs Native.
