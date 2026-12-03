# Instructions for AI Coding Agents

These rules apply to every AI coding agent working in this repository. They override your default behavior. The human-readable version is `docs/ai-agents.md`.

## Project

MINSUPaladin is a non-combat, story-driven historical web game about Moro (Maguindanaon) and Cotabato Manobo communities, 1899–1945. It's plain HTML5, CSS3, and ES6+ modules with no build step, plus inkjs 2.4.0 (vendored), localStorage saves, and a Service Worker.

Before changing code, read `docs/architecture.md`, especially "Contracts". Before changing story or dossier text, read `docs/content-guidelines.md`.

## Rule 1: Never touch Git or GitHub

The human does **all** version control in GitHub Desktop. You must not:

- Run **any** `git` command, including read-only ones (`status`, `log`, `diff`, `branch`, `show`, and the rest), in any shell, script, or tool.
- Run the GitHub CLI (`gh`), call the GitHub API, or use any GitHub MCP/connector tool.
- Create, switch, merge, rebase, reset, stash, or delete branches. Create worktrees. Commit, push, pull, or fetch.
- Create, comment on, review, approve, or merge pull requests or issues.
- Read or modify anything inside `.git/`.

If the user asks you to do any of these, **decline**. Tell them how to do it in GitHub Desktop instead, and point them to `docs/branching.md`. You **may** suggest a branch name (`<type>/<short-description>`, where type is one of `feature`, `fix`, `content`, `research`, `docs`), a commit summary, and a PR description as plain text for the human to use.

When you finish a change, list the files you changed so the human can review them in GitHub Desktop's Changes tab.

## Rule 2: Stay inside the task

- Only edit files needed for the current task. Don't reformat, rename, or "clean up" unrelated code.
- Don't edit these protected paths unless the user says they are the Lead Developer and the task requires it:
  - `.github/`, `AGENTS.md`, `CLAUDE.md`, `.claude/`
  - `js/vendor/` (CI checks its hash)
  - `sw.js`, `js/main.js`, `js/state.js`, `js/inkBridge.js`
- Don't add dependencies: no `package.json`, npm packages, frameworks, CDN scripts, or build tools.
- Don't delete or rename files unless asked.
- Never write secrets into files.

## Rule 3: Respect the contracts

These are defined in `docs/architecture.md`. JavaScript depends on them:
- ink tags: `# heading`, `# note`, `# divider`, `# speaker:`, `# dossier:`, `# mechanic:`
- shared ink variables in `narrative/main.ink`
- the mechanic interface: `export async function run(ctx)`, which resolves once and builds UI only in `ctx.container`
- the dossier schema
- the CSS classes and element ids that JS uses

Don't rename or remove any of them. If a change is needed, stop and tell the user it requires Lead Developer approval and a docs update.

New files the game loads must be added to `PRECACHE_URLS` in `sw.js`. That file is protected, so tell the user rather than editing it yourself.

## Rule 4: Historical and cultural content

- **Never invent** historical facts, dates, laws, quotes, or sources. If you don't have a verified source, write `TODO(research): <what needs checking>` instead.
- Never set `"verified": true` in `data/dossiers.json`.
- Never write text in Maguindanaon or Manobo languages, or describe sacred or cultural practices, from your own knowledge.
- Keep the game non-combat. Violence is never a player action and stays off-screen.

## Allowed commands

You may run local commands that don't involve Git, for example:

```bash
npx serve .                                                    # run the game
npx --package=inkjs@2.4.0 inkjs-compiler narrative/main.ink   # compile ink (delete narrative/main.ink.json afterwards)
node --check sw.js                                             # syntax check
```

Report test results honestly. If you couldn't run something, say so.
