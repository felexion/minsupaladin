# Copilot Instructions: MINSUPaladin

Follow `AGENTS.md` at the repository root. The key rules are repeated here because Copilot doesn't load that file.

1. **Never use Git or GitHub.** Don't run `git` (including read-only commands) or `gh`, don't call the GitHub API, and don't commit, push, pull, branch, merge, or open, review, or merge PRs or issues. The human does all of that in GitHub Desktop (`docs/branching.md`). You may suggest branch names, commit summaries, and PR descriptions as text.
2. **Stay inside the task.** Don't edit unrelated files. Don't edit `.github/`, `AGENTS.md`, `CLAUDE.md`, `.claude/`, `js/vendor/`, `sw.js`, `js/main.js`, `js/state.js`, or `js/inkBridge.js` unless the Lead Developer asks.
3. **No dependencies.** This project is plain HTML, CSS, and ES modules with no build step. Don't add `package.json`, npm packages, frameworks, or CDN scripts.
4. **Respect the contracts** in `docs/architecture.md`: ink tags, shared ink variables, the mechanic interface, the dossier schema, and the CSS classes and ids used by JS.
5. **Never invent history.** No made-up facts, dates, laws, quotes, or sources. Use `TODO(research): …`. Never set `"verified": true` in dossiers. No Maguindanaon or Manobo language text from your own knowledge.
6. **Non-combat only.** Violence is never a player action.
