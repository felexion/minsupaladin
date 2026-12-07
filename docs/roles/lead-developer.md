# Lead Developer

**Team member:** Luis Philip Denis D. Bentoso

> The technical authority responsible for overall software architecture, core state integrity, build integration, and code quality across the web application.

## You own

| Area | Files |
| --- | --- |
| App entry point, story loop, mechanic registry | `js/main.js` |
| Save/load, settings, save migrations | `js/state.js` |
| Ink loading, compiling, tag parsing | `js/inkBridge.js` |
| Offline caching | `sw.js` |
| CI and repository settings | `.github/`, branch protection |
| Architecture docs and contracts | `docs/architecture.md` |

## Responsibilities

1. **Keep the contracts stable.** The [contracts](../architecture.md#contracts) are the tags, shared variables, mechanic interface, dossier schema, and CSS/id hooks. Approve any change to them, and make sure the docs are updated in the same PR.
2. **Review pull requests.** Review every PR that touches the core files or CI. Check other developers' PRs for code quality.
3. **Protect save integrity.** Any change to the save shape bumps `SAVE_VERSION` and adds a `migrate()` step. Test that loading an old save still works.
4. **Own the build.** CI must stay green on `develop`. If it breaks, fixing it comes first.
5. **Run releases.** Bump `CACHE_VERSION`, merge `develop` → `main`, tag versions, and deploy.
6. **Unblock the team.** Integrate new mechanics into `MECHANICS`. Help writers with ink/JS issues.

## Don't

- Merge your own PRs into `main` without a second reviewer.
- Let `develop` stay red.
- Change a shared variable name or tag format without telling the Narrative Designers and Mechanics Developers.

## First tasks (Milestone 1)

- [x] **Fix the offline bug in `sw.js`.**
  - Problem: `serve` redirects `/index.html` → `/`, so `./index.html` is cached as a redirect, and offline navigation fails.
  - Fix: precache only `./`, use `caches.match('./')` as the offline fallback, and bump `CACHE_VERSION`.
- [ ] **Turn on branch protection** for `main` and `develop`: require a PR, one approval, and the CI check.
- [x] **Add `.github/pull_request_template.md`** with the checklist from [getting started](../getting-started.md#7-before-you-open-a-pr).
- [x] **Add `CODEOWNERS`** so the right reviewers are requested automatically. Example: core JS → you, `narrative/` → narrative designers, `data/` → researchers.
- [ ] **Change the repository's default branch to `develop`** (GitHub → Settings → General → Default branch). GitHub Desktop and new PRs then target `develop` automatically, instead of `main`.
- [ ] **Run a 30-minute onboarding session.** Everyone installs GitHub Desktop, clones the repo, runs the game, and opens a practice PR from a properly named branch ([branching rules](../branching.md)). Go through the [AI agent rules](../ai-agents.md) together.
- [ ] **Enforce the branching rules** in reviews. Ask for a fresh branch when a PR comes from a reused, personal, or badly named branch.
- [x] **Vendor inkjs** into `js/vendor/` rather than loading it from unpkg. Done: version 2.4.0, hash checked by CI. See `js/vendor/README.md`.

## Definition of done (for your PRs)

- [ ] CI passes.
- [ ] Played start to finish with no console errors.
- [ ] Save → reload → Continue works, and so does loading a save made before your change.
- [ ] Contract changes are reflected in `docs/architecture.md`.
