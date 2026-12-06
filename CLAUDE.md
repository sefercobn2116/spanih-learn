# CLAUDE.md — Español B2 Spanish Learning PWA

## Project

**Español B2** is a bilingual, mobile-first Spanish speaking coach PWA covering levels A0–B2. It includes flashcards with Spaced Repetition (SRS), multi-turn roleplay dialogues, speaking scenes, shadowing drills, written and voice exams, a grammar studio, streak/roadmap tracker, JSON backup export/import, and optional Supabase-backed progress sync.

- **Live URL:** https://sefercobn2116.github.io/spanih-learn/
- **Deploy:** GitHub Pages via `.github/workflows/deploy-pages.yml` on push to `main`

## Tech Stack

- **HTML/JS:** Vanilla JavaScript, single-file PWA (`index.html` + `curriculum.js`)
- **Styling:** Tailwind CSS v3.4.17 (built into `app.css` from `tailwind.input.css`)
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
| `docs/` | Specs, plans, graphify output |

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
- No hooks currently defined

## Supabase (Optional Cloud Sync)

`supabase-config.js` is **gitignored and must never be committed**. It is generated at deploy time from GitHub Secrets (`SUPABASE_URL`, `SUPABASE_ANON_KEY`). For local dev, copy `supabase-config.example.js` to `supabase-config.js` and fill in your values. Without it, the app works on `localStorage` only.

## Memory

Session memory lives in `.claude/projects/c--Users-seferc-Documents-GitHub-spanih-learn/memory/` with `MEMORY.md` as index. The `remember` plugin is enabled but has not completed a save yet (see `remember:doctor` output).