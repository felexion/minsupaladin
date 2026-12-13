<!-- Logo by Danielle Santiago. The banner is the wordmark on a dark background (assets/logos/README_BANNER.svg). -->
<h1 align="center">
  <img src="assets/logos/README_BANNER.svg" alt="MINSUPaladin" width="100%">
</h1>

<p align="center">
  <a href="https://felexion.github.io/minsupaladin/"><img src="https://img.shields.io/badge/play-in_your_browser-e89b34" alt="Play in your browser"></a>
  <a href="https://github.com/felexion/minsupaladin/releases"><img src="https://img.shields.io/badge/version-1.0.0-984d27" alt="Version 1.0.0"></a>
  <a href="https://github.com/felexion/minsupaladin/actions/workflows/ci.yml"><img src="https://github.com/felexion/minsupaladin/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-829032" alt="MIT License"></a>
  <br>
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&amp;logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css&amp;logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B_modules-F7DF1E?logo=javascript&amp;logoColor=black" alt="JavaScript ES6+ modules">
  <img src="https://img.shields.io/badge/inkjs-2.4.0-4b4b4b" alt="inkjs 2.4.0">
  <img src="https://img.shields.io/badge/GEC110-student_project-1b1612" alt="GEC110 student project">
</p>

MINSUPaladin is a non-combat, story-driven web game set among Moro (Maguindanaon) and Cotabato Manobo communities in Mindanao from 1899 to 1945. A bridge section covers 1938 to 1941, and an epilogue takes place in the present day.

The player is a volunteer at a community archive. They listen to family records and recorded interviews, then read colonial and Commonwealth documents and compare them with what the people in those documents remember.

> **Student project.** MINSUPaladin is a class submission for GEC110. The families and places in the story are fictional composites based on published sources. It hasn't been reviewed by the Manobo or Maguindanaon communities it depicts, and it isn't an authority on their history or culture. To report an error or ask for something to be removed, [open an issue](https://github.com/felexion/minsupaladin/issues).

> **Draft content.** All narrative and dossier text is placeholder material for prototyping. Every historical claim must be checked against primary sources, and every portrayal of Maguindanaon and Manobo life must be reviewed with community cultural consultants before release. Each dossier has `"verified": false` until that review is done.

If you are new to the team, start with [`docs/`](docs/README.md). It covers setup, architecture, content rules, and a guide for each role.

## Tech stack

| Concern | Choice |
| --- | --- |
| Markup / style / logic | Plain HTML5, CSS3, ES6+ modules (no build step) |
| Narrative | [ink](https://www.inklestudios.com/ink/) run with [inkjs](https://github.com/y-lohse/inkjs) 2.4.0, vendored in `js/vendor/` |
| Save / load | `localStorage` (autosave + manual slot, versioned payloads) |
| Offline | Service Worker (`sw.js`) precaching the app shell, inkjs, story, data, and map. No requests to outside servers. |
| Targets | Current desktop and mobile browsers |

## Running locally

Service Workers and `fetch()` need HTTP, so opening `index.html` from disk (`file://`) does not work. Serve the folder over HTTP instead:

```bash
# any one of these, from the repository root
npx serve .
python -m http.server 8080
```

Then open the printed URL (for example `http://localhost:8080`).

During development, the browser compiles the `.ink` sources at load time using the compiler bundled in `ink-full.js`. Your browser console shows a 404 for `narrative/main.ink.json`. This is expected. No precompiled story exists yet, so the game compiles the sources itself.

To precompile the story, which makes startup faster and matches what CI builds:

```bash
npx --package=inkjs@2.4.0 inkjs-compiler narrative/main.ink   # writes narrative/main.ink.json
```

The compiled JSON is git-ignored. Delete it after editing `.ink` files, or the game will keep loading the stale version.

## Project structure

```text
.github/workflows/ci.yml   CI: compile ink, syntax-check JS, validate data and cross-references
index.html                 App shell: title screen, story view, dialogs
sw.js                      Service Worker: offline caching
css/
  tokens.css               Design tokens (color, type, spacing, motion, dark mode)
  layout.css               Page shell and responsive layout
  components.css           Buttons, story text, choices, panels, mechanic UIs
js/
  main.js                  Entry point: boot, story loop, rendering, menus
  state.js                 Game state + localStorage save/load/settings
  inkBridge.js             Loads/compiles ink, steps the story, parses tags
  vendor/ink-full.js       inkjs 2.4.0 (do not edit; see js/vendor/README.md)
  mechanics/
    decreeAnalyzer.js      Tag decree clauses by what they do → decree_insight
    archivalBridge.js      Link documents across eras → archive_links
    sanctuaryMap.js        Choose a refuge on the map → sanctuary_choice
narrative/
  main.ink                 Entry point, shared VARs, prologue
  era1_american.ink        1899 – 1930s
  bridge_1938.ink          1938 – 1941
  era2_japanese.ink        1942 – 1945
  epilogue.ink             Present day
data/dossiers.json         Documents, decree clauses, bridge puzzles, map sites
assets/maps/mindanao.svg   Schematic map (placeholder art)
assets/logos/              Icon, wordmark and README banner by Danielle Santiago
assets/audio/              Ambient audio and narration (empty for now)
```

## Writing narrative

Ink tags connect the story to the game. Write them as `# key: value` at the end of a line:

| Tag | Effect |
| --- | --- |
| `# heading` | Renders the line as a scene heading |
| `# note` | Renders the line as an aside or source note |
| `# divider` | Draws a section break |
| `# speaker: Name` | Shows who is speaking |
| `# dossier: <id>` | Unlocks a dossier from `data/dossiers.json` |
| `# mechanic: <name> <dossier_id>` | Pauses the story and opens a mechanic (`decree`, `archive`, `sanctuary`) |

The game writes mechanic results back into ink variables declared in `main.ink`, so later scenes can branch on them:

```ink
You unfold the copy and read it clause by clause. # mechanic: decree act_787_1903
{
- decree_insight >= 3: "You see it," Norhaya says.
- else: "Read it again later," Norhaya says.
}
```

Set `current_era` (`prologue`, `american`, `bridge`, `japanese`, `epilogue`) at the start of each era. It drives the header label and the color theme.

When you add a new `.ink` file, also add it to `NARRATIVE_FILES` in `js/inkBridge.js`, to `PRECACHE_URLS` in `sw.js`, and to the `inkFiles` list in CI.

## Adding a dossier

Add an entry to `data/dossiers.json`. Depending on its use it needs `clauses` (Decree Analyzer), a `bridge` block (Archival Bridge), or `sites` (Sanctuary Map). Use `links` to declare which documents the archive treats as connected. CI fails if a tag or link refers to an id that doesn't exist.

## Saves and updates

- Saves live in `localStorage` under `minsupaladin:save:<slot>` and carry a `version`. When the save shape changes, bump `SAVE_VERSION` in `js/state.js` and add a step to `migrate()`.
- When any cached file changes, bump `CACHE_VERSION` in `sw.js` so returning players get the update.

## Contributing

1. Use GitHub Desktop for all Git work. Create one branch per task from the latest `develop`, named `<type>/<short-description>` (see [`docs/branching.md`](docs/branching.md)).
2. Open a pull request into `develop`. CI must pass.
3. `develop` is merged into `main` for releases.

AI coding agents may edit files, run Git and GitHub CLI commands, and review pull requests, but they must not commit, open pull requests, or approve or merge them. See [`docs/ai-agents.md`](docs/ai-agents.md) and [`AGENTS.md`](AGENTS.md).

Team roles are listed in [`collaborators/`](collaborators/).

## License

[MIT](LICENSE)
