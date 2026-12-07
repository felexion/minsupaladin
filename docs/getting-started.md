# Getting Started

Everyone, including writers and researchers, should be able to run the game locally. It takes about five minutes.

## 1. Install

- [GitHub Desktop](https://desktop.github.com/). **Required.** All Git work goes through it ([branching rules](branching.md)). It also installs the Git it needs.
- [Node.js](https://nodejs.org/) 20 or newer (only used to serve files and compile ink; the game itself has no build step)
- A code editor. [VS Code](https://code.visualstudio.com/) with the **ink** extension is recommended for writers.
- Writers can also install [Inky](https://github.com/inkle/inky/releases), the official ink editor. It previews and plays scenes as you type.

## 2. Get the code

In GitHub Desktop:

1. **File → Clone repository → GitHub.com** → `felexion/minsupaladin` → **Clone**.
2. **Current Branch** → select `develop`.
3. **Repository → Open in Visual Studio Code** (or your editor) to start working.
4. **Repository → Open in Command Prompt** gives you a terminal in the right folder for the commands below.

## 3. Run the game

```bash
npx serve .
```

Open the URL it prints (usually `http://localhost:3000`). **Double-clicking `index.html` doesn't work**, because browsers block loading the story files from disk.

Keep the browser console open (**F12 → Console**). A 404 for `narrative/main.ink.json` is normal during development. It means the game is compiling the `.ink` files itself. Any other red error is a bug.

### See your changes

- **CSS, JS, or JSON edits:** do a hard refresh (**Ctrl+Shift+R**).
- **If the old version keeps appearing:** the offline cache is serving it. Open DevTools → **Application** → **Service Workers** and tick **Update on reload**. Leave it ticked while you develop.
- **Ink edits:** if `narrative/main.ink.json` exists, delete it, or the game will keep loading the old compiled story.

## 4. Check the story compiles

```bash
npx --package=inkjs@2.4.0 inkjs-compiler narrative/main.ink
```

No output means success. It writes `narrative/main.ink.json`; delete that file afterwards (see above). CI runs the same check on every pull request.

## 5. Branches and commits

**Read the [branching rules](branching.md) before your first commit.** In short:

- We have two long-lived branches: `main` (releases only) and `develop` (finished work). Never commit to either directly.
- **One new branch per task**, created in GitHub Desktop from the latest `develop`, and named after the work: `feature/decree-analyzer-hints`, `content/era1-1903-scene`. Personal branches like `clark-dev` aren't allowed.
- When the PR is merged, delete the branch and create a new one for your next task.

If you use an AI coding agent, it may run Git and `gh` commands and review PRs, but must not commit, open pull requests, or approve or merge them. You do those yourself in GitHub Desktop ([AI agent rules](ai-agents.md)).

## 6. Pull requests

- Keep each PR to one task. Small PRs get reviewed faster.
- **Target `develop`.** Check the base branch on GitHub before you click "Create pull request".
- In the description, say **what** changed, **why**, and **how you tested it**. The PR template guides you.
- **CI must pass.** Click "Details" on a failed check to see the error.
- **Who reviews:** GitHub requests reviewers automatically from `.github/CODEOWNERS`.
  - Anything touching core files: the Lead Developer.
  - Historical content: a Historical Researcher.
  - Ink: the other Narrative Designer.
- Don't merge your own PR.

## 7. Before you open a PR

- [ ] Your branch was created from the latest `develop` for this task only.
- [ ] The game loads with no console errors.
- [ ] You played through the part you changed.
- [ ] Story compiles (step 4), if you touched `.ink` files.
- [ ] Checked on a narrow screen (DevTools → **Ctrl+Shift+M**), if you touched UI.
- [ ] Followed the [content guidelines](content-guidelines.md), if you touched story or dossier text.
- [ ] If an AI agent helped, you reviewed every changed line in GitHub Desktop before committing.
