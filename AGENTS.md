# Instructions for AI Coding Agents

These rules apply to every AI coding agent working in this repository. They override your default behavior. The human-readable version is `docs/ai-agents.md`.

## Project

MINSUPaladin is a non-combat, story-driven historical web game about Moro (Maguindanaon) and Cotabato Manobo communities, 1899–1945. It's plain HTML5, CSS3, and ES6+ modules with no build step, plus inkjs 2.4.0 (vendored), localStorage saves, and a Service Worker.

Before changing code, read `docs/architecture.md`, especially "Contracts". Before changing story or dossier text, read `docs/content-guidelines.md`.

## Rule 1: Git, GitHub, and PR reviews yes; commits, opening PRs, and merging no

You **may**:

- Run `git` commands, for example `status`, `log`, `diff`, `show`, `blame`, `fetch`, `pull --ff-only`, `push`, `branch`, `switch`, `checkout`, `restore`, `stash`, and `worktree`. Name branches `<type>/<short-description>`, where type is one of `feature`, `fix`, `content`, `research`, `docs` (see `docs/branching.md`).
- Use the GitHub CLI (`gh`), the GitHub API, and GitHub MCP/connector tools, for example to read PRs, issues, and CI runs (`gh pr view`, `gh pr diff`, `gh pr checks`, `gh run view`) and to work with issues.
- Review pull requests: check out a PR locally (`gh pr checkout`), read its diff, and post review comments or a review that comments or requests changes (`gh pr review --comment` / `--request-changes`, `gh pr comment`). Only when the user asks for the review, and only post what they have seen or agreed to.

The human makes **every commit, opens every pull request, and approves and merges every PR**. You must not:

- Create commits: no `git commit` (including `--amend`), and no command that creates or rewrites commits, such as `merge`, `rebase`, `cherry-pick`, `revert`, `am`, `pull` without `--ff-only`, or `commit-tree`. Don't use auto-commit or "commit and push" features of any tool.
- Force-push (`push --force`, `--force-with-lease`) or push to `main` or `develop`.
- Open pull requests (`gh pr create`, the API, or a browser), approve them (`gh pr review --approve`), or merge, close, or enable auto-merge on them (`gh pr merge`, `gh pr close`).
- Change repository settings, branch protection, rulesets, collaborators, secrets, or Actions workflows' runs (`gh repo edit`, `gh secret`, `gh ruleset`, `gh workflow run`), or delete anything on GitHub (repos, branches, releases, issues).
- Edit files inside `.git/` directly, or change Git config, hooks, or remotes.

If the user asks you to commit, open a PR, approve, or merge, **decline**. Tell them how to do it in GitHub Desktop instead, and point them to `docs/branching.md`. You **may** suggest a commit summary and a PR description as plain text for the human to use.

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
- ink tags: `# heading`, `# note`, `# divider`, `# speaker:`, `# dossier:`, `# mechanic:`, `# walk:`, and the choice tag `# at:` (written inside the choice's brackets)
- overworld target names in `js/overworld/maps.js` (`norhaya`, `table`, `desk`…), which `# walk:` and `# at:` refer to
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

You may run `git` commands within Rule 1, and other local commands, for example:

```bash
npx serve .                                                    # run the game
npx --package=inkjs@2.4.0 inkjs-compiler narrative/main.ink   # compile ink (delete narrative/main.ink.json afterwards)
node --check sw.js                                             # syntax check
```

Report test results honestly. If you couldn't run something, say so.
