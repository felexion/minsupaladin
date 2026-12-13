# Architecture

MINSUPaladin is a static web app with no server and no build step. The browser loads HTML, CSS, and ES modules directly.

## The big picture

```text
                 ┌──────────────────────────── index.html ────────────────────────────┐
                 │  loads css/*.css, js/vendor/ink-full.js, js/main.js                  │
                 └──────────────────────────────────────────────────────────────────────┘
                                                │
                                           js/main.js  ── boot, story loop, rendering, menus
                     ┌──────────────────────────┼──────────────────────────┐
                     ▼                          ▼                          ▼
              js/inkBridge.js              js/state.js            js/mechanics/*.js
         loads/compiles narrative/     game state + saves        decree / archive / sanctuary / quiz
         steps the story, parses tags     (localStorage)          (read data/dossiers.json)
                     │                                                      │
              narrative/*.ink                                   assets/maps/mindanao.svg

  sw.js caches all of the above so the game works offline.
```

## The story loop

1. `main.js` calls `ink.step()`, which runs the story until it reaches choices, a mechanic tag, or the end.
2. `main.js` renders the lines and handles their tags:
   - `# era` changes the theme.
   - `# dossier` unlocks a dossier.
   - `# speaker`, `# heading`, `# note`, and `# divider` change how the line is displayed.
3. **If a line has a `# mechanic` tag:**
   1. The story pauses.
   2. The mechanic opens in a dialog.
   3. When the player finishes, its result is written into an ink variable.
   4. The story continues, so the next lines can react to the result.
4. **Otherwise:** choices are rendered. The game autosaves, and the player chooses.

## Contracts

These are the agreements between roles. **Changing any of them affects other people.** Discuss the change first and update this page in the same pull request.

### Ink tags

| Tag | Example | Handled in |
| --- | --- | --- |
| `# heading` | `1903 — The province on paper # heading` | `main.js` `renderLines()` |
| `# note` | `Placeholder text. # note` | `main.js` |
| `# divider` | `# divider` | `main.js` |
| `# speaker: Name` | `You let them talk. # speaker: Ramil` | `main.js`. The line is spoken: write only the words, with no quotation marks and no "says". A line with no speaker tag is an action or narration line. The name may be an ink expression, such as `# speaker: {player_name}`. See [Dialogue format](content-guidelines.md#dialogue-format). |
| `# dossier: <id>` | `# dossier: act_787_1903` | `main.js` `unlock()` |
| `# mechanic: <name> <dossier_id>` | `# mechanic: decree act_787_1903` | `main.js` `MECHANICS`. Names: `decree`, `archive`, `sanctuary`, `check`. |
| `# mechanic: review <era>` | `# mechanic: review american` | `main.js` `MECHANICS`. End-of-era review; takes an era (`american`, `japanese`) instead of a dossier id. See [Archive Quiz](mechanics/archive-quiz.md). |
| `# walk: <target>` | `…at the long table. # walk: table` | `overworld/world.js` `present()`. Explore mode only: the story waits until the player walks to the target. Read mode ignores it. |
| `# at: <target>` (inside a choice's brackets) | `* [Begin with Norhaya's family #at: norhaya]` | `overworld/world.js` `pick()`. Explore mode only: when **every** choice in the set has one, the player chooses by walking to that target. Otherwise the choices show as a menu. |

Overworld targets are defined in `js/overworld/maps.js`: `norhaya`, `ramil`, `table`, `desk`, `recorder`, `maptable`, `shelves`, `boxes`, `plant`, `door`. Write the tag inside the brackets of a choice (`[text #at: x]`). A tag after the closing bracket attaches to the line after the choice, not to the choice.

### Shared ink variables

Declared in `narrative/main.ink`. JavaScript reads and writes them by name, so **renaming one breaks the game**.

| Variable | Type | Written by | Meaning |
| --- | --- | --- | --- |
| `current_era` | string | ink | `prologue`, `american`, `bridge`, `japanese`, or `epilogue`. Drives the header label and colors. |
| `lens` | string | ink | `moro` or `manobo`: whose memories the player follows first |
| `understanding` | int | ink | Goes up when the player listens rather than assumes |
| `decree_insight` | int | Decree Analyzer | Clauses the player read the same way as the archive |
| `archive_links` | int | Archival Bridge | Links supported by the archive |
| `sanctuary_choice` | string | Sanctuary Map | Chosen site id |
| `review_score` | int | Archive Quiz (era review) | Review answers that matched the archive, added up across both eras |
| `player_name` | string | `main.js` `newGame()` (volunteer sign-in) | The player's name, or `"You"` if they skipped. Up to 20 letters, spaces, hyphens and apostrophes. Saved with the ink state. |

### Mechanic interface

Every mechanic module exports one function:

```js
export async function run(ctx) { /* build UI inside ctx.container */ return result; }
```

- `ctx.container` is the dialog body. Build all UI inside it and nowhere else.
- `ctx` also receives what the mechanic needs, such as `dossier`, `dossiers`, or `categories`.
- Return a Promise that resolves **once**, when the player clicks Continue.
- No fail states. Mechanics measure understanding; they never block progress.

Each mechanic is registered in `MECHANICS` in `js/main.js`:

```js
decree: {
  title: 'Decree Analyzer',
  run: (id) => runDecreeAnalyzer({ container: ui.mechanicBody, dossier: requireDossier(id), categories }),
  apply: (r) => ink.setVar('decree_insight', Number(ink.getVar('decree_insight')) + r.score),
},
```

### Dossier schema (`data/dossiers.json`)

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | `snake_case`, unique. Referenced from ink and other dossiers. |
| `title`, `summary` | yes | Shown to players |
| `era` | yes | Same values as `current_era` |
| `year` | yes | Number |
| `type` | yes | `decree`, `bridge`, `map`, `oral_history`, `photo`, `letter`… |
| `verified` | yes | `false` until a researcher signs off ([content guidelines](content-guidelines.md)) |
| `sources` | yes | `[{ citation, note }]` |
| `clauses` | for decree | `[{ id, text, category, note }]`. `category` must be one of `categories`. |
| `links` | optional | Ids of related dossiers (used by the Archival Bridge) |
| `bridge` | for bridge | `{ prompt, fromLabel, toLabel, from: [ids], to: [ids] }` |
| `sites` | for map | `[{ id, name, x, y, summary, factors: { label: value } }]`. `x`/`y` use the SVG's `viewBox` coordinates. |
| `questions` | optional | `[{ id, stage, prompt, options: [{ id, text }], answer, explain }]`. `stage` is `check` (at most one) or `review`. `answer` is an option id. Every answer comes from this dossier's own text; see [Archive Quiz](mechanics/archive-quiz.md). |

CI fails if a tag, link, or bridge points to an id that doesn't exist, if a question's `answer` isn't one of its options, or if a `check` tag names a dossier with no check question.

### CSS classes used by JavaScript

`main.js` and the mechanics create elements with these classes. Restyle them freely, but don't rename them without updating the JS:

`story__line`, `story__speaker`, `story__heading`, `story__note`, `story__divider`, `choice`, `panel`, `dossier-card*`, `badge`, `mechanic__intro`, `mechanic__actions`, `mechanic__feedback`, `clause*`, `bridge*`, `sanctuary*`, `quiz*`, `ow*` and `ow-box*` (overworld), `visually-hidden`.

`main.js` sets `data-mode="explore"` or `data-mode="read"` on `#screen-story`. `css/overworld.css` uses it to hide the text log in Explore mode.

### Element ids used by JavaScript

`#story`, `#choices`, `#status`, `#era-label`, `#screen-title`, `#screen-story`, `#overworld`, `#mechanic-dialog`, `#mechanic-title`, `#mechanic-body`, `#dossier-dialog`, `#dossier-body`, `#settings-dialog`, `#settings-form`, `#signin-dialog`, `#signin-form`, `#signin-error`. Buttons are wired by `data-action` attributes, except the sign-in sheet's Skip button, which uses `data-signin="skip"`. The sign-in form's name field is `name="playerName"`.

## Overworld (Explore mode)

Explore is the default play mode. It is a top-down pixel map of the present-day community archive, in the style of handheld RPGs. Players can switch to Read mode, the original text-only view, in Settings. The change applies at the next Begin or Load, and Read mode stays the accessible fallback.

- **The story still drives everything.** `main.js` runs the same loop. In Explore mode, `advance()` gives each rendered line to `world.present()`, which shows it in the dialogue box, and gives choices to `world.pick()`. Before each mechanic, `runMechanic()` calls `world.goTo()` with the station from `MECHANIC_STATIONS` (decree → `desk`, archive → `table`, sanctuary → `maptable`, review → `shelves`). A `check` has no station and opens in place.
- **Non-combat.** Documents and mechanics take the place of encounters. Nothing on the map can be fought.
- **The archive and memory scenes.** The story is framed in the present-day archive. When a scene heading listed in `js/overworld/scenes.js` is shown, the map fades into a memory scene of that moment (for example the 1899 river landing or the 1934 polling place), and the player walks to its point of interest before the scene's lines continue. The map fades back to the archive at a heading with no scene, or when the story needs an archive target (a mechanic station, `# walk: table`, `# at: norhaya`). A scene's `headings` must match the ink heading text exactly, and its targets must not reuse archive target names. Saves store the current map as `overworld.map`. In the archive, era themes change the light: rain, amber, overcast, night with lamps, and morning (`ERA_LIGHT` in `sprites.js`). Scenes are lit with a softened era tint.
- **Scene art is generic.** Scene buildings, people and objects are generic placeholders with no Maguindanaon or Manobo house style, dress or motif. Historical figures are named only on notices, newspapers and signs, never as walking characters. Scene text follows the GEC110 readings listed in `docs/research/bibliography.md`; each scene's ink comments name its source.
- **Art is placeholder and drawn in code** (`js/overworld/sprites.js`). There are no image files. Cultural detail needs consultant review before anyone adds it.
- **Controls.** Arrow keys or WASD walk, and Space, Enter or Z talks or continues. Players can also click or tap a spot to walk there, or use the "Go there" buttons, which walk automatically. Touch screens get a D-pad and an A button (talk, continue, pick); sliding the thumb across the D-pad changes direction, and in a choice menu the D-pad moves the selection. The dialogue box reads each line to screen readers once (`aria-live`), and Reduce motion turns off the typewriter, the bobbing marker and the rain.
- **Dialogue sounds.** While the typewriter runs, each letter plays a short retro blip made with the Web Audio API (`js/audio/blip.js`, no audio files). Each speaker name gets its own voice, and lines with no speaker use a soft narrator voice. Audio starts on the player's first click or key press. Settings → "Sound effects and dialogue sounds" (`dialogueSound`, on by default) turns it off, along with the click, pop-up and footstep effects (Music has its own setting), and Reduce motion has no typewriter, so no blips. `tools/blip-demo.html` is a developer page for trying voices.

## Audio

`js/audio/engine.js` owns the one Web Audio context. It unlocks on the player's first click or key press (browsers block sound before that) and suspends while the tab is hidden. `js/audio/blip.js` (dialogue blips, above) and `js/audio/music.js` both play through it.

- **Music.** `music.js` loops tracks listed in its `TRACKS` table. `main.js` calls `playMusic('title')` on the title screen and `stopMusic()` when a game starts. Music fades in and out over about a second. Settings → "Music" (`musicVolume`: 0, 0.25, 0.5, 0.75 or 1; default 0.5) sets the volume, and Off stops playback. Each setting plays at `MUSIC_LEVEL` (0.6) of full scale so music sits under the dialogue. While dialogue blips sound, `blip.js` calls `duckMusic()`, which lowers the music to 40% and brings it back about 0.3 s after the last blip.
- **Files.** Each track is stored in `assets/audio/music/` twice, as `.ogg` and `.mp3`, and the browser plays the one it supports. Music isn't in `PRECACHE_URLS`, because caching both formats would double the download. The service worker caches the played file on first play. Replacing a music file still needs a `CACHE_VERSION` bump, or returning players keep the old one.
- **Credits.** Every audio file needs an entry in `assets/audio/CREDITS.md` (title, author, license, source) before it ships.
- **Files.** `world.js` has the engine, input, dialogue box and path finding. `maps.js` has the archive's tile grid, people, targets and examine text. `scenes.js` has the memory scenes. `sprites.js` has the pixel art and era light.

## Saves

- **Where:** `localStorage`, under keys `minsupaladin:save:auto`, `minsupaladin:save:manual`, and `minsupaladin:settings`.
- **What:** each save stores the ink state, unlocked dossiers, mechanic results, a mechanic that was open (so it reopens after loading), and the last 30 lines of text. In Explore mode it also stores two optional fields: `overworld` (`{ x, y, dir, map }`, the player's position and the archive or memory scene they are in) and `overworldQueue` (lines not yet shown in the dialogue box, which replay after loading). Saves without these fields still load, so `SAVE_VERSION` stays at 1.
- **When the shape changes:** bump `SAVE_VERSION` in `js/state.js` and add a step to `migrate()`.
- **When the story changes:** old saves may not load. The game says so instead of crashing.

## Offline

`sw.js` precaches the files listed in `PRECACHE_URLS`, including the vendored inkjs (`js/vendor/ink-full.js`). The game makes no requests to other servers, so it works on filtered networks and fully offline after the first visit. To update inkjs, follow `js/vendor/README.md`.

- **When you add a file the game needs:** add it to `PRECACHE_URLS`. CI checks that every listed file exists.
- **When any cached file changes, for a release:** bump `CACHE_VERSION`.
