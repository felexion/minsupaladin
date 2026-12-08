## What changed

<!-- One or two sentences. Link the issue if there is one: "Closes #12" -->

## Why

<!-- The problem this solves or the roadmap task it completes. -->

## How I tested it

<!-- e.g. "Played the 1903 scene on both paths in Chrome desktop and at 360 px width." -->

## Type of change

- [ ] Code (`feature/`, `fix/`)
- [ ] Story / ink (`content/`)
- [ ] Dossiers / research (`research/`)
- [ ] Map / assets
- [ ] Docs (`docs/`)

## AI assistance

- [ ] No AI coding agent was used.
- [ ] An AI coding agent helped. I reviewed every changed line in GitHub Desktop, tested the result myself, and the agent made no commits and didn't open this PR ([AI agent rules](../docs/ai-agents.md)).

## Checklist

- [ ] This PR targets `develop`, not `main`.
- [ ] This branch was created from the latest `develop` for this task only, and is named `<type>/<short-description>` ([branching rules](../docs/branching.md)).
- [ ] The game loads with no console errors.
- [ ] I played through the part I changed.
- [ ] **Ink changed:** `npx --package=inkjs@2.4.0 inkjs-compiler narrative/main.ink` succeeds.
- [ ] **UI changed:** checked at 360 px and desktop widths, in light and dark mode, and with keyboard only.
- [ ] **Story or dossier text changed:** follows [`docs/content-guidelines.md`](../docs/content-guidelines.md). Historical claims are sourced or marked `TODO(research)`.
- [ ] **Contracts changed** (tags, shared ink variables, dossier fields, JS-used ids or classes): `docs/architecture.md` updated, and the affected roles told.
- [ ] **New file the game loads:** added to `PRECACHE_URLS` in `sw.js`.
- [ ] **Save format changed:** `SAVE_VERSION` bumped and `migrate()` updated in `js/state.js`.
