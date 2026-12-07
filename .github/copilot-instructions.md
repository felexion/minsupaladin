# Copilot Instructions: MINSUPaladin

Follow `AGENTS.md` at the repository root. The key rules are repeated here because Copilot doesn't load that file.

1. **Git, GitHub, and PR reviews yes; commits, opening PRs, and merging no.** You may run `git` commands (status, diff, log, fetch, `pull --ff-only`, push, branch, switch, stash, and so on), use `gh` and the GitHub API, and review PRs with comments or change requests when the user asks. Don't commit (including `--amend` and auto-commit features), don't run commands that create or rewrite commits (`merge`, `rebase`, `cherry-pick`, `revert`), don't force-push or push to `main` or `develop`, and don't open, approve, merge, or close PRs. Don't change repository settings, branch protection, or secrets. The human commits, opens PRs, approves, and merges (`docs/branching.md`). You may suggest commit summaries and PR descriptions as text.
2. **Stay inside the task.** Don't edit unrelated files. Don't edit `.github/`, `AGENTS.md`, `CLAUDE.md`, `.claude/`, `js/vendor/`, `sw.js`, `js/main.js`, `js/state.js`, or `js/inkBridge.js` unless the Lead Developer asks.
3. **No dependencies.** This project is plain HTML, CSS, and ES modules with no build step. Don't add `package.json`, npm packages, frameworks, or CDN scripts.
4. **Respect the contracts** in `docs/architecture.md`: ink tags, shared ink variables, the mechanic interface, the dossier schema, and the CSS classes and ids used by JS.
5. **Never invent history.** No made-up facts, dates, laws, quotes, or sources. Use `TODO(research): …`. Never set `"verified": true` in dossiers. No Maguindanaon or Manobo language text from your own knowledge.
6. **Non-combat only.** Violence is never a player action.
