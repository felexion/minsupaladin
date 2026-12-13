# Visual direction

This document describes the look of MINSUPaladin. It started as a proposal by the Frontend Developer (Clark Vincent D. Mula) for an "archive and paper" look with the Literata typeface. It should be read alongside [`css/tokens.css`](../../css/tokens.css) and the [content guidelines](../content-guidelines.md). Parts of it touch work owned by Rizza (map colours), the Mechanics Developers (dialogs) and Glennice (assets, see [`asset-requirements-glennice.md`](asset-requirements-glennice.md)).

**Status (branch `feature/story-screen-style`).** The interface is now built in an **8-bit, handheld-RPG style** that uses the same palette as the pixel overworld. This was requested explicitly during this branch's work and replaced the proposal's typography (Literata and the system sans) and its light-theme colour values. The proposal's frame, principles, era colour arc, dark-mode approach, motif rules and texture ideas still apply. Sections 3, 4, 5 and 8 now describe what is built, and each one says what changed from the proposal and why. Whether Read mode should go back to Literata is an open decision (section 14, question 1).

No cultural motif is used anywhere in the interface. Motifs the final look might draw on are listed in section 9, each one waiting for consultant review.

**Title screen and in-game menu (December 2026).** The page no longer has a website-style header bar.

- **Title screen** (`#screen-title`): a full-screen start screen. Behind it, `js/titleScreen.js` draws a pixel scene in code on `#title-bg`: a river valley under the uplands at dusk, with palm silhouettes and a few fireflies. It is a generic landscape with no buildings, people or cultural motifs, and makes no historical claim. The scene is drawn at low resolution and scaled by a whole number (2–6 CSS px per art pixel), so it stays sharp and is never stretched; it is redrawn for the window's shape on resize. Motion is deliberately calm, so it never competes with the logo and menu: the dithered sky slowly shifts between two close dusk palettes over 48 seconds (only the colours change, the dither pattern stays still), soft ripple lines slide along the river, and six to nine fireflies wander and fade in and out through four dim steps. The sky is deliberately empty: no moon, clouds or stars, and no flashes or other particles. Every effect is periodic in time, so the loop has no seam. It runs at 12 frames a second, stops while hidden or in a background tab, and is a still picture with Reduce motion. On top sit the team's logos from `assets/logos/` (the dark-mode icon and wordmark, because the scene is a night sky in both themes), the subtitle, and an NES-style menu window: Start game, Continue (only when a save exists), Settings and Credits. One option is always selected (gold text and a nudging pixel cursor); hover, focus and the arrow keys move it, and Enter picks it. Credits lists the team from `collaborators/` and the font and inkjs licences.
- **During a game**, a ☰ button in the top-right corner opens a pause menu (`#game-menu`, `js/gameMenu.js`) with Resume, Save, Load, Dossiers, Settings and Save and quit (`data-action="save-quit"`: saves to the manual slot and returns to the title screen, where Continue resumes at the same line). Escape also opens it, unless a Read-mode passage is rolling (there Escape still skips). The menu holds the era label (`#era-label`, era-tinted with the on-dark tokens). Its buttons use the same `data-action` values as before, so `js/main.js` is unchanged. While it is open, the overworld and the Read-mode roll pause, because both ignore input while a dialog is open. In Explore the scene now fills the whole window; the area banner and dossier toast keep clear of the ☰ button.
- **Logo motifs.** The logo artwork (the icon and the ornaments around the wordmark) is the team's own asset and is used unchanged. Whether it draws on a community motif is for the consultants to confirm (section 9).
- Sections 5, 7 and 8 below still mention the header; their contrast figures were measured with it on 8 December 2026. The title screen and pause menu use fixed colours on ink `#1b1612`: paper text 16.6:1, gold 9.6:1, muted 9.0:1, disabled 4.6:1, focus ring `#7ab8f0` 8.9:1 (calculated from the colour values, not yet measured on the rendered page).

## 1. Summary

The game's story is framed as volunteering in a small community archive, digitizing letters, land surveys and recorded interviews. The interface presents that archive as a handheld game. Players explore a pixel-art reading room, and the menus, dialogs and story text use the same palette as that room: ink outlines, cartridge paper, wood, cursor red, teal and lamp gold.

Six decisions shape the look:

1. **Mood: an archive, seen through a handheld game.** Ink-outlined windows on paper, hard offset shadows and stepped motion. Archival materials (letters, ledgers, labels) remain the subject; the 8-bit style is the frame.
2. **Typography: two pixel fonts.** Press Start 2P for short display text, Pixelify Sans for reading and controls (section 3). This replaces the proposed Literata.
3. **Era themes: moderate.** Each era gets its own accent colour and a slight shift in paper tone. Layout and components never change between eras. Textures are not built yet (section 6).
4. **Era colours: a day in the archive.** The colours follow a symbolic day, from lamp-lit amber through overcast, dusk and night to morning green. They deliberately avoid national-flag colours and blood-red tones. This arc is unchanged from the proposal.
5. **Dark mode: the archive at night.** Warm brown-black, like reading under a lamp. Only token values change.
6. **Everything drawn in code.** Pixel art, frames and decoration are drawn with Canvas, CSS or inline SVG. The only binary assets are the two self-hosted fonts (and the map SVG).

## 2. Principles

1. **The documents are the setting.** Players handle records, so the interface should feel like handling records, even in the 8-bit style.
2. **Reading comes first.** Story text uses the more readable pixel face (Pixelify Sans) at 20 px, on calm paper at a comfortable width (`--measure`). The wide, dense Press Start 2P is kept to short labels and headings. Nothing decorative goes behind body text.
3. **Quiet, not decorative.** Restraint suits the subject. The occupation era in particular gets less decoration, not more.
4. **No borrowed culture.** No community motif, pattern or script appears until consultants have approved it.
5. **Tokens only.** Every interface value lives in `tokens.css`, so dark mode, era themes and the Text size setting keep working. The one exception is the Explore window in `css/overworld.css`: its scene colours (`--ow-ink`, `--ow-paper`, `--ow-gold` and a few others) are fixed, because the pixel scene looks the same in both themes.

## 3. Typography

**Built:**

- **Press Start 2P** (`--font-display`) for the game title, the era label, panel titles, story headings and speaker names. It is wide and dense, so it runs at its own smaller sizes: `--font-size-display-sm` (10 px), `--font-size-display-md` (14 px) and `--font-size-display-lg` (20 px).
- **Pixelify Sans** (`--font-body`, `--font-ui`), a variable font with weights 400–700, for story text, choices, buttons and forms. Sizes use the existing `--font-size-*` tokens (16–40 px).
- Both are licensed under the SIL Open Font License 1.1. The licence files ship next to the fonts in `assets/fonts/` (`PressStart2P-OFL.txt`, `PixelifySans-OFL.txt`).
- Both are self-hosted as WOFF2 files split into Latin and Latin Extended, so place names with accented letters display correctly. They load with `font-display: swap`. The fallback stack is the system monospace (`ui-monospace, "SF Mono", Menlo, Consolas, monospace`).
- All sizes multiply by `--text-scale`, so the Text size setting (Small to Extra large) scales every font, the pixel faces included.
- Headings get no text shadow. Coloured shadows made the pixel headings hard to read and were removed on request.

**Changed from the proposal.** The proposal used Literata for story text and headings and the system sans for controls. The 8-bit request replaced both with the pixel fonts above, so the whole interface matches the pixel overworld. Literata's font files and licence (`literata-latin-wght.woff2`, `literata-latin-ext-wght.woff2`, `Literata-OFL.txt`) were deleted for 1.0.0-rc.1 because nothing loaded them. If section 14, question 1 is answered "yes", add them back from the Literata project (reference 4 below).

**Offline play.** The four pixel font files are not yet in `PRECACHE_URLS` in `sw.js`, so the first offline visit falls back to the system monospace. `sw.js` is protected; the Lead Developer adds the files and bumps `CACHE_VERSION` (section 13).

## 4. Palette

**Built** (values from `tokens.css`; the dark theme is the `prefers-color-scheme: dark` block):

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `--color-bg` | `#e6d9bc` | `#15110e` | Page ("parchment floor") |
| `--color-surface` | `#fbf6e9` | `#231c17` | Windows, buttons, dialogs ("cartridge paper") |
| `--color-surface-2` | `#efe6cf` | `#33291f` | Hover, feedback boxes, badges |
| `--color-text` | `#1b1612` | `#fbf6e9` | Text ("sprite outline ink") |
| `--color-text-muted` | `#5a4632` | `#c9b89a` | Notes, metadata, title lede |
| `--color-border`, `--color-border-strong`, `--color-shadow` | `#1b1612` | `#e6d9bc` (shadow `#000000`) | Every frame and hard shadow |
| `--color-primary` / `--color-primary-contrast` | `#2a5f73` / `#fbf6e9` | `#7cc4d4` / `#15110e` | Main actions (deep teal) |
| `--color-accent` | `#a5341b` | `#f0805f` | Choice cursor, "miss" states (cursor red) |
| `--color-accent-2` / `--color-on-accent-2` | `#c9a35a` / `#1b1612` | `#e2b85a` / `#15110e` | Draft badge, header rule, selection (lamp gold) |
| `--color-danger` | `#9b2c2c` | `#f07272` | Delete actions |
| `--color-focus` | `#1d6fb8` | `#7ab8f0` | Focus rings |
| `--color-header` / `--color-on-header` / `--color-header-muted` | `#1b1612` / `#fbf6e9` / `#c9b89a` | `#0b0907` / `#fbf6e9` / `#c9b89a` | The HUD header, dark in both themes |

Shape tokens: one "pixel" is `--pixel: 4px`; borders are 4 px; every radius is 0; shadows are hard offsets (`--shadow-1` 4 px, `--shadow-2` 8 px); motion is stepped (`--ease: steps(4, end)`).

Button tokens (December 2026): one size per role, so equivalent buttons always match. Action buttons (`.btn`: Done, Close, Continue, Skip, Return to title) use `--btn-height` (44 px), `--btn-padding-x/-y` and `--btn-font`; in a dialog header or footer, in mechanic actions and for Skip / Return to title they also share `--btn-min-width` (9 rem), and a dialog footer's buttons split its width evenly and share one height. Menu options (title menu, pause menu) use `--menu-item-height` (3 rem) and `--menu-item-font` at full width. Icon buttons (☰, ✕) are `--icon-btn-size` squares. The dossier and credits Close buttons are now framed like every other dialog button instead of borderless ghost buttons, which settles section 7.5 question 3 for dialogs (the Archival Bridge "Remove" link is still a ghost button). Explore's Go there and touch-pad buttons are unchanged, to keep the mobile layout as it is.

**Changed from the proposal.** The proposal moved the existing colours towards aged paper (`--color-bg` `#f4eee1`, `--color-surface` `#fbf7ee`), used an ink-blue primary (`#2b4a66`), a decorative border `#cdbfa6` and a separate control outline `--color-border-strong` `#847764`. The 8-bit look draws every frame in ink instead, so `--color-border` and `--color-border-strong` are both ink and every control outline passes 3:1 by a wide margin (section 7). The primary moved to the overworld's teal rather than ink blue. Green is still kept for the epilogue only, as the proposal intended. `--color-on-accent-2` was adopted as proposed. `--color-map-site` was not added (section 10).

## 5. Era themes

The active era comes from the ink `# era` tag. `js/main.js` writes it to `#story[data-era]`, and `js/overworld/world.js` writes it to `.ow[data-era]`. All era styling hangs off those two existing attributes. No other mechanism is used.

Each era sets an accent colour and a paper tone. The colours follow a symbolic day in the archive. This is a design idea, not a historical claim.

| Era | Idea | Accent, light / dark (`--era-<name>`) | Paper, light / dark (`--era-<name>-paper`) | On the dark HUD (`--era-<name>-on-dark`) | On Explore paper (`--era-<name>-on-paper`) |
| --- | --- | --- | --- | --- | --- |
| Prologue | Lamp amber | `#8a4e0b` / `#e0a75a` | `#e6d9bc` / `#15110e` | `#e0a75a` | `#8a4e0b` |
| American colonial era | Overcast slate | `#465462` / `#a9b6c2` | `#e9dbbd` / `#13110f` | `#a9b6c2` | `#465462` |
| Commonwealth bridge | Dusk ochre | `#645512` / `#c9b25a` | `#e4dbc3` / `#17130e` | `#c9b25a` | `#645512` |
| Japanese occupation | Night indigo | `#3d4080` / `#a9adf0` | `#dcd8e3` / `#121220` | `#a9adf0` | `#3d4080` |
| Epilogue | Morning green | `#2b6549` / `#6fbf95` | `#dde3c9` / `#0f150f` | `#6fbf95` | `#2b6549` |

Where each era tint appears:

- **Read mode** (`#story[data-era]`): the story's left rule and speaker names use the accent; the story window uses the paper tone.
- **Header** (`#screen-story:not([hidden]) > #story[data-era]`): the era label uses the on-dark accent while a game is open, in both play modes. It shows the default muted colour on the title screen.
- **Explore** (`.ow[data-era]`): speaker names and the dialogue box's inner rule use the on-paper accent. The scene itself is lit per era by `js/overworld/effects.js`.

The on-dark and on-paper tokens exist because the header is dark and the Explore box is paper in *both* themes. The theme-switching accents would score only 1.92–2.71:1 there (section 7).

The header keeps its text label, so colour is never the only sign of the era (WCAG 1.4.1). Era changes are instant: the stepped style has no crossfade.

**Changed from the proposal.** The accent arc and the dark values are the proposal's. The light accents and papers were adjusted to the 8-bit palette (for example prologue `#8f520c` → `#8a4e0b`, base paper `#f4eee1` → `#e6d9bc`). The per-era textures (paper grain, ruled lines, survey grid) are not built (section 6).

**Explore layout.** The same on every screen, like a classic handheld RPG: the scene on top and one dialogue window at the bottom. **Both keep one fixed size for the whole story**; nothing resizes them from line to line, menu to menu or era to era. The window's height (`--ow-panel`) fits the longest dialogue and menu in the story, measured by playing it through at 360 px; it scales with Text size and never takes more than 57% of the height (40% on screens 60 rem and wider), and only content beyond that (for example Extra large text on a small phone) scrolls inside it. While walking, the window shows the current goal with the "Go to" buttons (and, on touch screens held upright, the movement pad) inside it; while someone talks, the dialogue uses the whole window and those controls are hidden, because the game only moves the player when no one is talking. On touch screens held sideways the pad sits on both sides of the scene. To keep the scene's area constant, the status line floats over the top of the scene instead of adding a row. There is no header: the scene fills the whole window, and the menu is behind the ☰ button in the corner. A side-by-side layout and a content-sized window were both tried on this branch and dropped on request.

**Fixed camera (December 2026, on request).** The Explore view is the whole room, 24 × 11 tiles (384 × 176 art pixels), on every screen, and the camera never moves, like a classic RPG room. Before this, the view was narrower than the room (256 px on phones) and the camera followed the player, so the scene slid sideways as they walked. The room's outer walls are solid, so the existing collision stops the player at the edges; they never leave the visible area. Verified on PC, phone and tablet emulation: the canvas's top wall stayed pixel-identical while the player walked from the door to the far wall, pushing right against the wall left them at the last floor tile, and click-to-walk landed on the clicked tile. Trade-off: on a phone held upright the whole room is about 1 CSS px per art pixel (390 × 179 on a 390 px phone), much smaller than the old scrolling view (section 14).

**Screen flip on upright phones (12 December 2026, on request).** The trade-off above made the room too small to read on phones held upright (characters about 10 px tall), so those phones now show half the room at a time: 13 × 11 tiles (208 × 176 art pixels), about 1.8× on a 375 px phone and 2× on a 414 px phone. The view **jumps** to the other half when the player crosses the middle, like a classic RPG screen transition; it never slides while they walk. The halves overlap by two columns (left: columns 0–12, the reading room plus the doorway; right: columns 11–23, the whole stacks room), and the flip has a little hysteresis, so it never flips back and forth on the boundary. When the story's goal is in the other half, a "!" and a pixel arrow show at that edge of the view. `world.js` (`#fitView`) picks the half view only when the whole room would be drawn under 1.5× and half the room would be at least 1.5× larger than that, so tablets (768 px wide: whole room at 2×), PCs and phones held sideways keep the fixed whole-room camera above unchanged. It re-checks on every resize, so rotating the phone switches views live. In the half view the room sits directly on top of the dialogue window (`.ow[data-view="half"]`); spare height used to collect above it, which left a dark band of up to about 200 px on tall phones (fixed on 13 December, below). Checked at 320 × 568, 360 × 740, 375 × 812 and 414 × 896 (half view), and at 740 × 360, 768 × 1024 and 1280 × 800 (whole room). Tap-to-walk landed on the tapped tile in the right half, and "Go there" walked back through the doorway and flipped to the left half.

**Phones held sideways (12 December 2026).** The dialogue window is limited to 50% of the height (it was 57%), because the window is about twice as wide as upright, so lines need fewer rows. Choices sit in two columns, and the A button moved to the pad's bottom row because it overlapped the ☰ button. Measured at 740 × 360: the story's longest line (279 characters) and a two-line prompt over four choices both fit without scrolling, and the room grew from about 143 to 172 px tall.

**Mobile pass (13 December 2026, on request: "the current one is unsatisfactory").** Tested in Chrome device emulation at 360 × 640, 375 × 812, 390 × 664, 412 × 780, 412 × 915, 760 × 1024, 740 × 360, 667 × 320 and 1280 × 800. Problems found and what changed (`css/overworld.css`, `js/overworld/world.js`, `css/components.css`):

- **Touch screens held upright: no dark band.** The scene now sits at the top: its row is as tall as the room drawn at the full width plus a 52 px strip for the music and ☰ buttons, and only gives that up (then shrinks) when the screen is too short for the full window. Everything under it is one bottom area (`.ow__bottom`, a new wrapper in `world.js`; it is `display: contents` everywhere else, so PC and sideways layouts are unchanged). Tablets held upright (36 rem and wider) use the same layout with the whole room, which removes the two dark bands they had (about 190 px each at 768 × 1024).
- **A controller row when there is room.** If the bottom area fits the full window and the D-pad (an `@container` query on `.ow__bottom`: 18 rem × Text size + 148 px, e.g. 375 × 812, 412 × 915, tablets), the controls get their own row under the window and stay visible the whole time, like a handheld console; the window takes any height the controls don't need, up to 20 rem. Otherwise (most phones in a browser, with its toolbars, e.g. 390 × 664) the window fills the area and the controls sit inside it while walking, as before. The window still has one fixed size for the whole story on each screen.
- **A real D-pad.** The four buttons became one cross (`.ow__dpad`, one ink outline, the pressed arm turns gold). The direction comes from where the thumb is on the cross, so sliding from ▲ to ▶ turns without lifting; before, a slide kept walking the first way. The whole cross is one touch target, so its arms are 40 px when held sideways, which keeps the room at 1× or more even at 667 px wide.
- **D-pad and A in menus.** On touch screens the menu opens with the first choice selected (inverted, with the gold cursor); the D-pad moves the selection and A picks it. Tapping a choice still picks it directly. Choices also have a light frame on touch screens, since there is no hover to show they are buttons.
- **Phones held sideways: the room is never drawn under 1×.** It was 0.98× at 740 × 360 and about 0.86× at 667 × 320, which drops rows of pixels. The window now gives up height first (down to 40% of the screen): the room is 1.05× at 740 × 360 and 1.01× at 667 × 320.
- **Text still fits.** On touch screens the ▼ no longer reserves a 44 px row, since tapping the window or A continues too. Measured with the story's longest line (278 characters) and its two largest menus (every menu in the story has one or two choices): no scrolling at 360 × 640, 375 × 812, 412 × 780, 412 × 915, 760 × 1024 and 740 × 360. At 375 px the longest line used to scroll by 22 px. At 667 × 320 the longest line still scrolls a little, as it did before.
- **Dialogs on narrow phones.** A footer's two buttons (Sign in: Skip / Sign in; Settings: Delete all saves / Done) have a 9 rem minimum each, which didn't fit under about 400 px: the second button stuck out of the dialog. In the Decree Analyzer the Back / Next row wrapped, and the hidden Back button's empty row (sticky) covered the last answer card. Footer buttons no longer have the minimum, and under 30 rem a mechanic's buttons share their row.
- **Signs over the scene.** The area banner and the "New dossier" toast left room for the ☰ button only, so the toast ran under the music button added in December. They now keep clear of both.
- **Touch behaviour.** No double-tap zoom on the scene or the window (`touch-action: manipulation`), no grey tap flash, no long-press callout on the controls, and no pull-to-refresh while exploring (`overscroll-behavior: none` on the page), so a swipe down on the scene can't reload the game.

Not done: real-phone testing (still emulation only), and Safari's support for `calc()` in the `@container` condition is unverified; if Safari ignores it, those phones simply keep the shared window layout.

**Explore on PC (December 2026, on request).** On screens at least 60 rem wide with a mouse or trackpad (`(hover: hover) and (pointer: fine)`), Explore uses a full-screen layout instead: the scene sits at the top of the window, scaled as large as fits, never cropped or stretched, and the dialogue window floats over the lower-right corner, 16 px from the edges. On most screens the room is wider than the window's shape, so a strip is left below it; the walking window (goal text and Go there) sits in that strip instead of over the room. That window is as tall as what it shows (line, then choices); it takes the whole line's height as soon as a line starts, so it does not grow while the letters type out (`data-full` on `.ow-box`, set by `world.js`). While walking, the "Go there" buttons sit in a strip attached under it. Phones and tablets (touch screens) never match this query and keep the stacked layout above unchanged. Checked by playing the story to the end at 1280×720, 1366×768, 1440×900, 1920×1080 and 2560×1080: no page scrolling, no clipped text or choices, the canvas always fully on screen and undistorted. The window was at most 372 px tall.

## 6. Textures

All textures are meant to be drawn with CSS or tiny inline SVG, controlled by tokens, and purely decorative. They never carry meaning, and screen readers never encounter them. **None of them is built yet.** Under the 8-bit direction each one would need a pixel version (hard-edged dither or 4 px steps instead of soft noise); that translation is listed as an open question (section 14) and in the asset handoff.

1. **Paper grain.** SVG noise (`feTurbulence`) as a page background, following the [grainy gradients technique](https://css-tricks.com/grainy-gradients/). It starts at around 3% opacity, and text contrast must be re-checked with the grain switched on.
2. **Ruled lines.** A `repeating-linear-gradient` in `--color-border`, used only in the American-era story area. The lines must stay faint enough not to interfere with reading.
3. **Survey grid.** Two crossed gradients, used only in the bridge-era story area, with the same limits as ruled lines.
4. **Archive label chips.** Monospace text with letter spacing, a 1 px outline and a small radius, for dossier metadata and the era label. The text must still meet 4.5:1. (In the 8-bit style the outline would be 4 px ink and the radius 0.)
5. **Folder tabs.** A tab shape on the top edge of dossier and mechanic dialogs, provided the layout still fits at 360 px.
6. **Stamp rings.** An outlined, slightly rotated circle as an optional frame for the "Draft — unverified" badge. The words always stay as real text.

In dark mode the grain uses a lighter noise colour at lower opacity, and lines use the dark `--color-border`. The occupation era has no texture at all, by design.

## 7. Contrast results

These results were **measured on the rendered page**, not calculated from the token list. A script ran in Chrome (via Playwright, service worker blocked so the current files load) and, in every state below, read the computed text colour of each visible text element and the effective background behind it (every background layer composited from the page down, including transparency and opacity). It did the same for control borders and focus rings. It ran once with the light theme and once with the dark theme, at 1280 × 800 and 360 × 640, on 8 December 2026.

States covered (42 per theme): title screen; header; settings dialog; Read-mode story in all five eras; Read-mode choices; the credits roll with its Skip button; the Decree Analyzer, Archival Bridge and Sanctuary Map before answering, after answering and on the feedback screen; the dossiers dialog; the status message after saving; Explore at 1280 and 360 px with heading, dialogue, goal buttons and touch controls; and the Explore choice menu with speaker name in all five eras, including its hover state. In total 1,798 measurements per theme, covering 89 distinct element and colour combinations.

Thresholds: text needs 4.5:1, or 3:1 at 24 px and above ([text contrast](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)). Focus rings, control boundaries and meaningful graphics need 3:1 ([non-text contrast](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html)). Disabled controls are exempt under WCAG, but are listed. Each figure below is the **lowest** value measured for that element across all states.

### 7.1 Text

| Element | Light | Dark | Result |
| --- | --- | --- | --- |
| Story text and headings on era paper | 12.80:1 (`#1b1612` on `#dcd8e3`) | 17.13:1 | Pass |
| Story notes (muted) on era paper | 6.35:1 | 9.51:1 | Pass |
| Speaker names (era accent on era paper) | 5.20:1 (epilogue, `#2b6549` on `#dde3c9`) | 8.43:1 (epilogue) | Pass |
| Read-mode choices | 16.63:1 | 15.57:1 | Pass |
| Title heading / title lede (24 px) | 12.83:1 / 6.37:1 | 17.40:1 / 9.66:1 | Pass |
| Header: game title | 16.63:1 | 18.42:1 | Pass |
| Header: era label (on-dark era accents, 10 px) | 8.17:1 (epilogue) | 9.05:1 (epilogue) | Pass |
| Header menu buttons, including hover | 11.76:1 | 13.88:1 | Pass |
| Primary button label | 6.52:1 (`#fbf6e9` on `#2a5f73`) | 9.57:1 | Pass |
| Danger button label | 6.97:1 | 5.88:1 | Pass |
| Dialog text and panel titles | 16.63:1 | 15.57:1 | Pass |
| Dialog muted text (mechanic intros, Bridge column headings) | 8.26:1 | 8.65:1 | Pass |
| Mechanic feedback boxes (`surface-2`) | 14.43:1 | 13.17:1 | Pass |
| Primary colour used as text (Decree tags) | 6.52:1 | 8.56:1 | Pass |
| Draft badge (`on-accent-2` on gold) | 7.58:1 | 10.05:1 | Pass |
| Dossier metadata and sources | 6.37:1 | 9.66:1 | Pass |
| Sanctuary Map SVG labels | 14.43:1 | 13.17:1 | Pass |
| Settings selects and labels, status message, Skip button, skip link | 16.63:1 | 15.57:1 | Pass |
| Explore dialogue text (ink on paper; hint lines `#5b5247`) | 7.10:1 | 7.10:1 | Pass |
| Explore speaker name (on-paper era accents, 10 px) | 6.13:1 (prologue) | 6.13:1 | Pass |
| Explore menu option / selected option (paper on ink) | 7.10:1 / 16.63:1 | same | Pass |
| Explore "▼" continue arrow (`#c4402c` on paper) | 4.73:1 | 4.73:1 | Pass (closest to the limit) |
| Explore area banner, goal buttons, arrow pad | 16.63:1 | 15.57–16.63:1 | Pass |
| Explore "A" button (white on `#c4402c`) | 5.10:1 | 5.10:1 | Pass |
| Text selection (`::selection`) | 7.58:1 | 9.60:1 | Pass |
| *Disabled* primary button | 2.89:1 | 2.97:1 | Exempt |
| *Disabled* Bridge documents and Sanctuary places (after answering) | 3.35:1 | 4.85:1 | Exempt |

### 7.2 Focus, controls and graphics

| Element | Light | Dark | Result |
| --- | --- | --- | --- |
| Focus ring on the page (title, choices, Skip) | 3.74:1 (`#1d6fb8` on `#e6d9bc`) | 8.89:1 | Pass |
| Focus ring in dialogs (selects, checkboxes) | 4.84:1 | 7.95:1 | Pass |
| Focus ring on the dark header and Explore background (goal buttons) | 3.43:1 (`#1d6fb8` on `#1b1612`) | 8.50–9.41:1 | Pass (thin margin in light) |
| Explore scene focus ring (ink-edged, see 7.4) | 3.43:1 against its ink edge | 8.50:1 | Pass |
| Control borders: buttons, choices, selects, checkboxes, dialogs, cards, pad | 12.01–16.63:1 | 12.01–13.43:1 | Pass |
| Decree clause borders | 6.26:1 | 6.37:1 | Pass |
| Read-mode story rule (era accent) | 4.73:1 (prologue) | 8.43:1 | Pass |
| Read-mode choice cursor (accent, also on hover fill) | 5.44:1 | 5.39:1 | Pass |
| Explore menu cursor (gold on ink) | 9.60:1 | 9.60:1 | Pass |
| Explore box inner rule (on-paper era accent on paper) | 6.13:1 (prologue) | same | Pass |
| "A" button fill against the pad background | 3.52:1 | 3.52:1 | Pass |
| Scene "!" marker: red on cream / cream against its ink outline | 4.81:1 / 16.94:1 | same | Pass |
| Ghost buttons (header menu, dialog close): border vs surroundings | 1:1 | 1:1 | Not required (see 7.3) |
| Header's gold bottom rule against the page | 1.69:1 | — | Decorative (see 7.3) |

### 7.3 Lighting, overlays and concerns

- **Era lighting in Explore.** `effects.js` lights and colour-grades the scene inside the canvas only. No CSS filter or overlay sits on top of the dialogue box, the goal buttons or the header. The canvas contains no text. The "!" markers are drawn *after* the grading, with their own ink outline and cream fill, so they keep the same 4.81:1 and 16.94:1 in every era. Loading a save from each of the five eras (light and dark theme) confirmed that characters stay visible under the darkest lighting (the occupation's night scene).
- **Banner and dossier toast over the scene** have opaque paper or gold fills, so the lighting under them does not change their contrast.
- **Credits roll.** While a passage rolls, its top and bottom edges fade through a mask. This is a transition: once in the reading area the text is fully opaque, and Reduce motion turns the roll off.
- **Ghost buttons** have no visible border by design. WCAG 1.4.11 does not require one, because the button's text identifies it. They do get a visible hover fill and the focus ring.
- **Disabled controls** are exempt, but the disabled primary button (2.89–2.97:1) is hard to read. See 7.5.
- **Small pixel text.** Speaker names and the era label are 10 px Press Start 2P at default Text size. They pass contrast, but the size is small for a dense face. The Text size setting scales them.
- **Hover states** were rendered for the header menu and the Explore menu. Other hover fills (`surface-2`) were calculated from tokens: 14.43:1 light and 13.17:1 dark.

### 7.4 Corrections made in this pass

1. **Explore scene focus ring.** It used to be a plain `--color-focus` outline drawn over the pixel art, so its contrast depended on whatever was underneath. It is now a ring edged in ink on both sides (`.ow:focus-visible .ow__frame::after`), so it always has at least 3.43:1 (light) or 8.50:1 (dark) against its edge.
2. **Era tints on fixed surfaces.** The header and the Explore box look the same in both themes, so the theme-switching era accents would have scored 1.92–2.71:1 on them. Separate `--era-<name>-on-dark` and `--era-<name>-on-paper` tokens were added instead (8.17:1 and 6.13:1 at the lowest).
3. Earlier on this branch, `--color-accent` was darkened to `#a5341b` because the first 8-bit red scored 4.35:1 on the page.

### 7.5 Remaining decisions

1. **Disabled-state legibility.** Raise disabled controls to at least 3:1 (for example a muted text colour instead of 50% opacity), even though WCAG exempts them?
2. **Light focus ring on dark surfaces** passes at 3.43:1. A lighter focus colour scoped to the header and the Explore background would give more margin.
3. **Ghost button borders.** Keep them invisible, or show a 4 px ink border like other buttons?
4. **Not yet checked:** forced-colours / Windows High Contrast mode, real phones (all testing used Chrome device emulation), and textures (not built).

## 8. Dark mode

Dark mode works the way the proposal described: everything happens inside the `prefers-color-scheme: dark` block of `tokens.css`, and no component CSS changes. `:root` sets `color-scheme: light`, and the dark block sets `color-scheme: dark`, so dropdowns, checkboxes and scrollbars follow the theme.

The theme avoids pure black and pure white. A warm near-black page and off-white text reduce glare and keep the lamp-lit feeling. Era themes have dark values of their own (section 5).

Two surfaces deliberately look the same in both themes:

- **The header** is a dark HUD bar in both (`#1b1612` light, `#0b0907` dark).
- **The Explore window** (scene, dialogue box and pad) keeps its pixel palette in both, because the pixel art itself has no dark variant. Its era tints use the fixed on-paper tokens.

An in-game Light, Dark and System setting would be a possible later addition. It needs a change to `js/main.js` and a Lead Developer decision.

## 9. Cultural motifs (need consultant review)

No cultural motif or pattern is used in the interface. The items below are things the final look *might* draw on. Each stays out of the game until a community consultant has reviewed it (gate 3 in the [review process](../content-guidelines.md#4-the-review-process)) and the notes are recorded in `docs/research/reviews/`. None of them is named or described here, on purpose. Researchers and consultants decide what, if anything, is appropriate.

1. **M1: Carved ornament or decorative line work** associated with Maguindanaon communities, possibly for dividers or a title-screen frame. Needs consultant review.
   `TODO(research): ask consultants whether any carved or line-work motif is appropriate to use, which community it belongs to, and how it should be credited.`
2. **M2: Woven textile patterns** associated with Maguindanaon or Manobo communities, possibly for background bands or era transitions. Needs consultant review.
   `TODO(research): ask whether any woven pattern may be used decoratively, or whether patterns carry meanings (family, status, ceremony) that make them unsuitable as decoration.`
3. **M3: Beadwork or embroidery patterns** associated with Manobo communities, possibly for badges or borders. Needs consultant review.
   `TODO(research): same questions as M2 for beadwork and embroidery.`
4. **M4: Colour meanings**, which affect the era colour arc in section 5. Needs consultant review.
   `TODO(research): check whether any colour in use (amber, slate, ochre, indigo, green, teal, cursor red, gold) carries a meaning for Maguindanaon or Manobo communities that would clash with how the game uses it.`
5. **M5: Any writing system or calligraphy other than the Latin alphabet**, possibly for the title or decorative text. Needs consultant review. No text in Maguindanaon or Manobo languages may be used without a fluent speaker's check (content guidelines, rule 3.3).
   `TODO(research): ask whether any historical script should appear at all, and who may check it.`
6. **M6: Landscape features with cultural or sacred meaning**, such as mountains, rivers or specific places, possibly for title-screen art, map styling or the view through the overworld windows. Needs consultant review, given the rule on sacred sites (content guidelines, rule 3.2).
   `TODO(research): ask which places may be shown or named.`

The earlier `tokens.css` comment about "woven-textile accents" has been removed; nothing in the CSS suggests a motif.

## 10. Map colours (with Rizza)

The [map structure plan](../map/structure.md) requires map colours to come from `tokens.css` and work in dark mode. The tokens in use are `--color-map-land`, `--color-map-sea`, `--color-map-water` and `--color-map-upland`, with light and dark values in `tokens.css`. Map labels pass 4.5:1 in both themes (section 7.1).

The proposal's separate site-marker token (`--color-map-site`, `#8c5d0e` light, `#e2b85a` dark) has not been added. A focused site still needs a visible ring in `--color-focus` that looks different from the selected state.
`TODO(rizza): decide whether site markers need --color-map-site, and check markers at 3:1 on the map in both themes.`

## 11. Dialogs (with Mechanics Developers)

Dialogs are built as 8-bit windows: a `--color-surface` sheet with a 4 px ink border, an inner double line, a hard 8 px shadow and a dithered backdrop. Mechanic controls (tags, document buttons, places) use the same ink-bordered buttons as the rest of the interface, so they read clearly as things you can press. All three mechanics were played through at 360 px and 1280 px with no horizontal overflow. The folder tab from the proposal is not built.

## 12. Reference images

These links are for inspiration only, and nothing is copied into the repository. They are design references, not historical sources. No historical photographs of people are included, to avoid reproducing how communities were photographed in the colonial period. Files on Wikimedia Commons have individual licences, which vary from file to file.

Typography in use:

1. [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) on Google Fonts (SIL OFL 1.1).
2. [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) on Google Fonts (SIL OFL 1.1).

Typography from the original proposal (only relevant if section 14, question 1 brings Literata back):

3. [Literata specimen](https://fonts.google.com/specimen/Literata) on Google Fonts shows how the font looks at reading sizes and weights.
4. [The Literata project](https://github.com/googlefonts/literata) on GitHub holds the font files and the SIL OFL 1.1 licence.

Archive materials, all on Wikimedia Commons:

5. [Card catalogs](https://commons.wikimedia.org/wiki/Category:Card_catalogs) shows the layout, typed headings and ruled cards behind the dossier card idea.
6. [Typewritten documents](https://commons.wikimedia.org/wiki/Category:Typewritten_documents) is a reference for margins, spacing, typed labels and paper tone. It is used for layout only, not content.
7. [Ledgers](https://commons.wikimedia.org/wiki/Category:Ledgers) informs the ruled-line texture for the American-era paper.
8. [Archive boxes](https://commons.wikimedia.org/wiki/Category:Archive_boxes) shows box labels and numbering, the model for the `BOX 3 · 1903 · DECREE` chip.
9. [Rubber stamp imprints](https://commons.wikimedia.org/wiki/Category:Rubber_stamp_imprints) is a reference for the stamp ring around the draft badge. Official seals and emblems should be avoided.
10. [Paper textures](https://commons.wikimedia.org/wiki/Category:Paper_textures) shows the grain scale and tone to imitate in CSS.

Games, each linked to its Wikipedia article and used as a reference for interface tone only:

11. [*Her Story* (2015)](https://en.wikipedia.org/wiki/Her_Story_(video_game)) is built entirely around searching an archive.
12. [*Papers, Please* (2013)](https://en.wikipedia.org/wiki/Papers,_Please) makes documents the main material of play. Only its interface is relevant here, not its themes.
13. [*Pentiment* (2022)](https://en.wikipedia.org/wiki/Pentiment_(video_game)) is a historical narrative game in which typography carries period and voice.

## 13. Next steps

1. The team answers the open questions in section 14, starting with question 1.
2. The Lead Developer updates `sw.js`: adds `./js/creditsRoll.js`, `./js/overworld/effects.js`, `./js/titleScreen.js`, `./js/gameMenu.js`, the two logos the title screen loads (`./assets/logos/ICON_MINSU_DARK%20MODE.svg`, `./assets/logos/TYPOG_MINSU_DARK%20MODE.svg`) and the four pixel font files in `assets/fonts/` to `PRECACHE_URLS`, and bumps `CACHE_VERSION` (currently `'v4'`). Until then, returning players can be served stale files by the cache-first service worker.
3. The Historical Researchers send section 9, including the question about colour meanings, to consultants.
4. Rizza decides on the map site-marker token (section 10).
5. Glennice reviews the [asset requirements](asset-requirements-glennice.md).
6. Once question 3 is answered, the Frontend Developer builds the textures and re-runs the contrast checks in section 7 with them switched on, at 360, 768 and 1280 px, in both themes.

## 14. Open questions for the team

1. **Read-mode typography.** Should Read mode keep the pixel fonts, or switch story text back to Literata (the proposal) while the rest of the interface stays 8-bit? Literata's files were removed for 1.0.0-rc.1 and would need to be added back.
2. Should the paper tone change per era inside dialogs too, or only in the story area? Currently it is the story area only.
3. Should the textures in section 6 be built, and if so as pixel-style versions (hard dither, 4 px steps) to match the 8-bit look?
4. Is a folder tab on dialogs worth the extra layout work at 360 px?
5. The decisions in section 7.5: disabled-state legibility, a lighter focus ring on dark surfaces, and ghost-button borders.
6. The Explore arrow pad uses 36–40 px buttons (smaller on request), below the 44 px `--tap-target`. They pass WCAG 2.5.8 (24 px) and keyboard and "Go to" buttons cover the same actions. Keep, or return to 44 px?
