# Getting Started

Everyone, including writers and researchers, should be able to run the game locally. It takes about five minutes.

## 1. Install

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 20 or newer (only used to serve files and compile ink; the game itself has no build step)
- A code editor. [VS Code](https://code.visualstudio.com/) with the **ink** extension is recommended for writers.
- Writers can also install [Inky](https://github.com/inkle/inky/releases), the official ink editor. It previews and plays scenes as you type.

## 2. Get the code

```bash
git clone https://github.com/felexion/minsupaladin.git
cd minsupaladin
git checkout develop
```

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

## 5. Branch and commit

We use two long-lived branches:

| Branch | Purpose |
| --- | --- |
| `main` | Releases only. Never commit here directly. |
| `develop` | Integration branch. All pull requests go here. |

For each task:

```bash
git checkout develop
git pull
git checkout -b feature/decree-analyzer-hints   # or fix/…, docs/…, content/…, research/…
# …make changes…
git add <files>
git commit -m "Add hint button to Decree Analyzer"
git push -u origin feature/decree-analyzer-hints
```

Then open a pull request on GitHub **into `develop`**.

### Branch prefixes

| Prefix | Use for |
| --- | --- |
| `feature/` | New code or mechanics |
| `fix/` | Bug fixes |
| `content/` | Ink scenes and narrative |
| `research/` | Dossiers, sources, research notes |
| `docs/` | Documentation |

### Commit messages

Write the subject line as an instruction, in the present tense, under about 70 characters: `Add sanctuary site tooltips`, not `added stuff`.

## 6. Pull requests

- Keep each PR to one task. Small PRs get reviewed faster.
- In the description, say **what** changed, **why**, and **how you tested it**.
- **CI must pass.** Click "Details" on a failed check to see the error.
- **Who reviews:**
  - Anything touching core files: the Lead Developer.
  - Historical content: a Historical Researcher.
  - Ink: the other Narrative Designer.
- Don't merge your own PR.

## 7. Before you open a PR

- [ ] The game loads with no console errors.
- [ ] You played through the part you changed.
- [ ] Story compiles (step 4), if you touched `.ink` files.
- [ ] Checked on a narrow screen (DevTools → **Ctrl+Shift+M**), if you touched UI.
- [ ] Followed the [content guidelines](content-guidelines.md), if you touched story or dossier text.
