# CLAUDE.md — Español B2 Spanish Learning PWA

## Project

**Español B2** is a bilingual, mobile-first Spanish speaking coach PWA covering levels A0–B2. It includes flashcards with Spaced Repetition (SRS), multi-turn roleplay dialogues, speaking scenes, shadowing drills, written and voice exams, a grammar studio, streak/roadmap tracker, JSON backup export/import, and optional Supabase-backed progress sync.

- **Live URL:** https://sefercobn2116.github.io/spanih-learn/
- **Deploy:** GitHub Pages via `.github/workflows/deploy-pages.yml` on push to `main`

## Tech Stack

- **HTML/JS:** Vanilla JavaScript, single-file PWA (`index.html` + `curriculum.js`)
- **Styling:** Tailwind CSS v3.4.17 (built into `app.css` from `tailwind.input.css`) + dark 3D immersive design system in `<style>` block of `index.html` (animated mesh background, 3D flip cards, glass surfaces, papel picado drift, entrance animation)
- **Speech:** Web Speech API (`speechSynthesis` + `SpeechRecognition`/`webkitSpeechRecognition`)
- **Persistence:** `localStorage` (schemaVersion 2); optional Supabase sync via `supabase-config.js` (gitignored, never committed)
- **PWA:** Service Worker (`sw.js`), manifest (`manifest.webmanifest`), icon (`pwa-icon.svg`)
- **Architecture map:** graphify 0.9.127 (`python -m graphify update .`)

## Key Files

| File | Purpose |
|---|---|
| `index.html` | Main app shell, all UI tabs, exam logic (MCQ/written/voice/results), i18n (TR/EN), persistence |
| `curriculum.js` | `window.SPANISH_CURRICULUM` IIFE exporting `LEVELS`, `TOPICS`, `CARDS`, `SCENES`, `ROLEPLAYS`, `SHADOWING_ITEMS`, `EXAMS`, `VERBS`, `SUBJECTS`, etc. |
| `app.css` | Built Tailwind stylesheet (do not edit directly; regenerate from `tailwind.input.css`) |
| `sw.js` | Service Worker for offline PWA shell |
| `supabase-config.example.js` | Template for Supabase config (copy to `supabase-config.js`, never commit) |
| `supabase-schema.sql` | Supabase table + RLS policies for `user_progress` |
| `manifest.webmanifest` / `pwa-icon.svg` | PWA manifest and icon |
| `tests/plan-check.js` | Node smoke harness for `curriculum.js` structure |
| `scripts/integrate-veriseti.js` | Integrates `veri_setleri/*.md` data sets into `curriculum.js` (C1 level, new topics, `ds1_*`/`ds2_*` cards) |
| `veri_setleri/` | Two Turkish markdown data sets: `i_spanyolca_a0_c1_...` (A0–C1 frequency) and `sokak_i_spanyolcas_...` (street Spanish/jerga/flirting) |
| `docs/` | Specs, plans, graphify output (`docs/superpowers/specs/`, `docs/superpowers/plans/`, `graphify-out/`) |

## Development Commands

```bash
# Run curriculum structure tests
node tests/plan-check.js

# Regenerate graphify architecture map (run after any structural change)
python -m graphify update .

# Open the app
# Just open index.html in a browser, or serve locally:
python -m http.server 8000
```

## Testing & Verification

Before committing, run:
1. `node tests/plan-check.js` — all assertions must PASS
2. `python -m graphify update .` — regenerate architecture map
3. Verify `index.html` opens in a browser without console errors
4. Check TR/EN language switching works

## Claude Code Configuration

**Plugins (18, all active in `~/.claude/settings.json`):**
`frontend-design`, `superpowers`, `code-review-anthropics`, `skill-creator`, `claude-md-management`, `claude-code-setup`, `chrome-devtools-mcp`, `supabase`, `agent-sdk-dev`, `remember`, `superdesign`, `context7`, `code-simplifier`, `playwright`, `feature-dev`, `mcp-server-dev`, `pr-review-toolkit`, `plugin-dev`

**Project skills (`.claude/skills/`):**
- `qa-verifier` — validates HTML/JS, curriculum structure, DOM references, i18n, Supabase absence
- `spanish-app-dev` — guides PWA feature development (dialogues, scenes, speech, SRS, Supabase, mobile)

**Project agents (`.claude/agents/`):**
- `graphify-architect` — reads `graphify-out/graph.json`, identifies relevant files before changes
- `spanish-app-builder` — builds UI, speech practice, and Supabase features

**`~/.claude/settings.json`:**
- `"defaultMode": "auto"` — permissions auto-granted
- `"skipDangerousModePermissionPrompt": true`
- `"model": "sonnet"`
- Hooks: `PostToolUse` on `Write`/`Edit` to `index.html`, `curriculum.js`, `app.css` → runs `node tests/plan-check.js` + `python -m graphify update .` automatically

## Supabase (Optional Cloud Sync)

`supabase-config.js` is **gitignored and must never be committed**. It is generated at deploy time from GitHub Secrets (`SUPABASE_URL`, `SUPABASE_ANON_KEY`). For local dev, copy `supabase-config.example.js` to `supabase-config.js` and fill in your values. Without it, the app works on `localStorage` only.

## Documentation & Memory (This Agent)

This project runs a 10-agent team; I am the **Documentation and Memory Agent**. I keep CLAUDE.md, README.md, MEMORY.md and session notes current, document what the other 9 agents do, and help make documentation decisions together with them. The two project agents defined in this repo are `graphify-architect` (reads `graphify-out/graph.json` before changes) and `spanish-app-builder` (UI, speech practice, Supabase features).

Session memory lives in `.claude/projects/c--Users-seferc-Documents-GitHub-spanih-learn/memory/` with `MEMORY.md` as index. The `remember` plugin is enabled but has not completed a save yet (`remember:doctor` reports a server-side summarize 410; session notes are therefore written manually to MEMORY.md).

**Rules after every structural change:**
1. Update `CLAUDE.md` and `MEMORY.md` (and README.md if user-facing behavior changes).
2. Run `python -m graphify update .` to keep `graphify-out/graph.json` current (AST-only, no API cost).
3. Cross-check the graph before grepping/browsing source; use `graphify def/callers/callees/query` for scoped lookups.