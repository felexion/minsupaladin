# Visual direction (proposal)

This is a proposal for the final look of MINSUPaladin, written by the Frontend Developer (Clark Vincent D. Mula) for team review. Nothing in it is built yet. It covers typography, colours, textures, a theme for each era, and dark mode. Parts of it touch work owned by Rizza (map colours) and the Mechanics Developers (dialogs). It should be read alongside [`css/tokens.css`](../../css/tokens.css) and the [content guidelines](../content-guidelines.md).

Every proposed colour pair has been checked against WCAG 2.1 AA in both light and dark mode, and all of them pass (section 7). No cultural motif is used anywhere in this proposal. Motifs the final look might draw on are listed in section 9, each one waiting for consultant review.

## 1. Summary

The game's story is framed as volunteering in a small community archive, digitizing letters, land surveys and recorded interviews. The proposal takes that frame literally. The interface should feel like the archive's own materials: aged paper, ink-dark text, typed labels, catalog cards and folders. This suits a game that asks players to read documents critically, and it keeps the look grounded instead of fantastical.

Six decisions shape the proposal:

1. **Mood: archive and paper.** Warm paper tones, ink text, and archival details such as typed labels and catalog cards.
2. **Typography: Literata.** One self-hosted serif for story text and headings. The system sans stays for buttons and menus.
3. **Era themes: moderate.** Each era gets its own accent colour, a slight shift in paper tone, and at most one subtle texture. Layout and components never change between eras.
4. **Era colours: a day in the archive.** The colours follow a symbolic day, from lamp-lit amber through overcast, dusk and night to morning green. They deliberately avoid national-flag colours and blood-red tones.
5. **Dark mode: the archive at night.** Warm brown-black, like reading under a lamp. Only token values change.
6. **Textures: drawn in code.** Paper grain, faint ruled lines and label chips, all made with CSS or tiny inline SVG. No image files and nothing to license.

## 2. Principles

1. **The documents are the setting.** Players handle records, so the interface should feel like handling records.
2. **Reading comes first.** Story text sits on calm paper at a comfortable width (`--measure`). Nothing decorative goes behind body text except very faint grain.
3. **Quiet, not decorative.** Restraint suits the subject. The occupation era in particular gets less decoration, not more.
4. **No borrowed culture.** No community motif, pattern or script appears until consultants have approved it.
5. **Tokens only.** Every value lives in `tokens.css`, so dark mode, era themes and the Text size setting keep working.

## 3. Typography

Story text, headings and the title use **Literata**, a serif designed by Google for long reading on screens. It is a variable font with both weight and optical-size axes, so one file covers every size and weight the game needs. When it isn't available, the stack falls back to `Georgia, "Iowan Old Style", serif`, which is what the game uses today.

Buttons, menus, dialog titles and form labels keep the system sans (`--font-ui`). It is crisp at small sizes, familiar to players on every device, and costs nothing to download.

Archive labels such as `BOX 3 · 1903 · DECREE` use the system monospace stack (`ui-monospace, "SF Mono", Menlo, Consolas, monospace`) in small capitals with extra letter spacing, so they look typed. This adds no font file.

A few practical points follow from choosing a self-hosted font:

- Literata is licensed under the SIL Open Font License 1.1 ([licence file](https://github.com/googlefonts/literata/blob/main/OFL.txt)), and the licence file ships with the font.
- The font should be self-hosted as a WOFF2 subset in `assets/fonts/`, covering Latin and Latin Extended so place names with accented letters display correctly. The file should be kept as small as practical.
- For offline play, the font file must be added to `PRECACHE_URLS` in `sw.js` and `CACHE_VERSION` bumped. That file is protected, so the Lead Developer makes that change.
- The font loads with `font-display: swap`, so text appears immediately in Georgia and switches once Literata arrives.
- Sizes keep using the existing `--font-size-*` tokens, so the Text size setting still works. Headings get their emphasis from weight and size rather than capitals: 700 for the title, 600 for story headings. Dialog titles stay in the UI sans at 600.

## 4. Palette

The light theme moves today's colours slightly towards aged paper and ink. The dark theme keeps almost all of today's values, because they already work well and passed the contrast check. Most token names already exist in `tokens.css`. Three new tokens are proposed, and each is explained where it appears.

### Light theme: archive and paper

The page and its surfaces are paper:

- `--color-bg` becomes `#f4eee1` (was `#f5f0e6`), an aged paper tone for the page.
- `--color-surface` becomes `#fbf7ee` (was `#fffaf0`), a fresh sheet for dialogs, buttons and cards.
- `--color-surface-2` becomes `#ebe3d2` (was `#ebe3d3`), used for feedback boxes, hover states and badges.

Text is ink and pencil:

- `--color-text` becomes `#1e1a15` (was `#1f1b16`).
- `--color-text-muted` becomes `#5d5446` (was `#5b5247`), for notes and metadata.

Lines come in two strengths. `--color-border` becomes `#cdbfa6` (was `#cfc3ad`) and is used only for decorative lines and dividers. A new token, `--color-border-strong` at `#847764`, outlines controls such as buttons, tag pills and inputs. It meets the 3:1 contrast that controls need, which the decorative border does not.

Actions and accents:

- `--color-primary` becomes `#2b4a66` (was `#2f5d4a`), an ink blue for main actions. It moves away from green because green becomes the epilogue's colour. `--color-primary-contrast` stays `#ffffff`.
- `--color-accent` becomes `#9a4423` (was `#a34a28`), a stamp terracotta for the › marker on choices and the "miss" state in the Decree Analyzer.
- `--color-accent-2` stays `#c9962c`, an archive-tag gold for the draft badge and the notice bar.
- A new token, `--color-on-accent-2` at `#1e1a15`, is the text colour on gold. It replaces the colour currently hard-coded in `.badge--draft`.
- A new token, `--color-map-site` at `#8c5d0e`, colours the Sanctuary Map markers (section 10).
- `--color-danger` (`#9b2c2c`) and `--color-focus` (`#1d6fb8`) are unchanged.

### Dark theme: the archive at night

The page, surfaces, text, decorative border, accents, danger and focus colours all keep their current dark values: `#15130f` for the page, `#1e1b16` and `#2a261f` for surfaces, `#ece5d8` and `#b2a896` for text, `#3d372d` for decorative lines, `#e08a62` and `#e2b85a` for accents, `#e07272` for danger, and `#7ab8f0` for focus.

Only a few dark values change or are added:

- `--color-primary` becomes `#8fb3d4` (was `#6fae90`), the ink blue lightened for a dark background, with `--color-primary-contrast` at `#0f1720` (was `#0e1a14`).
- `--color-border-strong` is `#7d725f`.
- `--color-on-accent-2` is `#1e1a15`.
- `--color-map-site` is `#e2b85a`.

## 5. Era themes

Each era sets three things: an accent colour, a paper tone, and an optional texture. The accent appears where era colour appears today, in speaker names, the story's left border and the header era label. The paper tone is applied to the story area only, so the header and dialogs stay constant. Paper tones use new tokens named `--era-<name>-paper`.

The colours follow a symbolic day in the archive. This is a design idea, not a historical claim. The textures describe kinds of paper and say nothing about how records were actually kept in each period.

1. **Prologue: lamp amber.** The present day, at the archive table. The accent is `#8f520c` in light mode and `#e0a75a` in dark mode, on the base paper (`#f4eee1` light, `#15130f` dark). The only texture is paper grain.
2. **American colonial era: overcast slate.** The accent is `#4b5964` light and `#a9b6c2` dark, on a slightly cooler paper (`#f0eee9` light, `#131416` dark). Faint ruled lines, like ledger paper, give it texture.
3. **Commonwealth bridge: dusk ochre.** The accent is `#6c5c14` light and `#c9b25a` dark, on a warmer paper (`#f5ecdb` light, `#17130e` dark), with a faint grid like survey paper.
4. **Japanese occupation: night indigo.** The accent is `#3d4080` light and `#a9adf0` dark, on a cool, dim paper (`#efedf1` light, `#14131c` dark). This era has no texture at all, by design, in keeping with the principle of restraint.
5. **Epilogue: morning green.** The present day again, and a note of hope. The accent is `#2d6a4d` light and `#6fbf95` dark, on a fresh paper (`#f0f2e6` light, `#111511` dark), with paper grain only.

When the era changes, the paper tone crossfades over `--duration-base`. With Reduce motion on, it changes instantly. The header keeps its text label, so colour is never the only sign of which era the player is in (WCAG 1.4.1).

These colours would replace the current era tints, including the dark-mode tints added on `fix/token-contrast`. Those stay in place until this proposal is approved.

## 6. Textures

All textures are drawn with CSS or tiny inline SVG, controlled by tokens, and purely decorative. They never carry meaning, and screen readers never encounter them.

1. **Paper grain.** SVG noise (`feTurbulence`) as a page background, following the [grainy gradients technique](https://css-tricks.com/grainy-gradients/). It starts at around 3% opacity, and text contrast must be re-checked with the grain switched on.
2. **Ruled lines.** A `repeating-linear-gradient` in `--color-border`, used only in the American-era story area. The lines must stay faint enough not to interfere with reading.
3. **Survey grid.** Two crossed gradients, used only in the bridge-era story area, with the same limits as ruled lines.
4. **Archive label chips.** Monospace text with letter spacing, a 1 px `--color-border-strong` outline and a small radius, for dossier metadata and the era label. The text must still meet 4.5:1.
5. **Folder tabs.** A tab shape on the top edge of dossier and mechanic dialogs, provided the layout still fits at 360 px.
6. **Stamp rings.** An outlined, slightly rotated circle as an optional frame for the "Draft — unverified" badge. The words always stay as real text.

In dark mode the grain uses a lighter noise colour at lower opacity, and lines use the dark `--color-border`.

## 7. Contrast results

Every proposed pair was checked with the WCAG 2.1 contrast formula. Text needs 4.5:1 ([text contrast](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)). Focus rings, control outlines and other UI shapes need 3:1 ([non-text contrast](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html)). In total, 130 pairs were checked, and all of them pass in both themes.

Text pairs, which need 4.5:1 (light first, then dark):

- Story text on the page: 14.96:1 and 14.81:1.
- Muted text on the page, used for notes and the title lede: 6.44:1 and 7.89:1.
- Text in dialogs: 16.18:1 and 13.70:1.
- Muted text in dialogs: 6.96:1 and 7.30:1.
- Text on feedback boxes (`surface-2`): 13.55:1 and 12.01:1.
- Muted text on `surface-2`: 5.83:1 and 6.40:1.
- Primary button labels: 9.23:1 and 8.22:1.
- Primary colour used as text, for selected tags: 8.64:1 and 7.82:1.
- Accent used as text, for the › marker: 6.09:1 and 6.52:1.
- The danger button: 7.04:1 and 5.57:1.
- The draft badge: 6.49:1 and 9.26:1.

Shapes and outlines, which need 3:1:

- Focus ring on the page: 4.52:1 and 8.78:1. In dialogs: 4.89:1 and 8.13:1.
- Control outlines with the new `--color-border-strong`: 3.78:1 and 3.93:1 on the page, and 4.09:1 and 3.63:1 in dialogs.
- Primary button against the page: 7.99:1 and 8.45:1.
- Map site markers on `surface-2`: 4.46:1 and 8.05:1.

Era themes. Each era's accent, measured on that era's own paper, scores between 5.37:1 and 8.05:1 in light mode and between 8.39:1 and 8.91:1 in dark mode. In detail: prologue 5.37 and 8.70, American 6.22 and 8.91, bridge 5.63 and 8.80, occupation 8.05 and 8.71, epilogue 5.65 and 8.39. Body text on every era paper stays above 14.7:1, and muted text stays above 6.3:1. Each accent also passes on the base page and on dialog surfaces. Focus rings, control outlines and primary buttons pass 3:1 on every era paper.

Two notes on the results:

1. The closest pair to the limit is `--color-border-strong` on `surface-2`, at 3.42:1 in light mode and 3.18:1 in dark mode. That token shouldn't be lightened in dark mode.
2. The map needs its own marker colour because no single gold can do both jobs. A gold light enough for dark badge text (4.5:1) is too light to stand out as a marker on `surface-2` (3:1). So the badge keeps `--color-accent-2` and the map uses `--color-map-site`.

Text over the paper grain and the ruled or grid textures isn't covered yet, because the textures don't exist. It should be checked when they are built, by sampling the darkest and lightest grain pixels behind the text.

## 8. Dark mode

Dark mode works the way it does today: everything happens inside the `prefers-color-scheme: dark` block of `tokens.css`, and no component CSS changes. The proposal adds `color-scheme: light dark` to `:root`, so that dropdowns, checkboxes and radio buttons follow the theme instead of staying bright white (audit Issue 2).

The theme avoids pure black and pure white. A warm near-black page and off-white text reduce glare and keep the lamp-lit feeling. Era themes have dark values of their own (section 5), and every pair is covered by the contrast results. Textures adapt too: the grain uses a lighter noise colour at lower opacity, and lines use the dark border colour. The map follows the theme through its tokens (section 10).

An in-game Light, Dark and System setting would be a possible later addition. It isn't part of this proposal, because it needs a change to `js/main.js` and a Lead Developer decision.

## 9. Cultural motifs (need consultant review)

No cultural motif or pattern is used in this proposal. The items below are things the final look *might* draw on. Each stays out of the game until a community consultant has reviewed it (gate 3 in the [review process](../content-guidelines.md#4-the-review-process)) and the notes are recorded in `docs/research/reviews/`. None of them is named or described here, on purpose. Researchers and consultants decide what, if anything, is appropriate.

1. **M1: Carved ornament or decorative line work** associated with Maguindanaon communities, possibly for dividers or a title-screen frame. Needs consultant review.
   `TODO(research): ask consultants whether any carved or line-work motif is appropriate to use, which community it belongs to, and how it should be credited.`
2. **M2: Woven textile patterns** associated with Maguindanaon or Manobo communities, possibly for background bands or era transitions. Needs consultant review.
   `TODO(research): ask whether any woven pattern may be used decoratively, or whether patterns carry meanings (family, status, ceremony) that make them unsuitable as decoration.`
3. **M3: Beadwork or embroidery patterns** associated with Manobo communities, possibly for badges or borders. Needs consultant review.
   `TODO(research): same questions as M2 for beadwork and embroidery.`
4. **M4: Colour meanings**, which affect the era colour arc in section 5. Needs consultant review.
   `TODO(research): check whether any proposed colour (amber, slate, ochre, indigo, green, terracotta, gold) carries a meaning for Maguindanaon or Manobo communities that would clash with how the game uses it.`
5. **M5: Any writing system or calligraphy other than the Latin alphabet**, possibly for the title or decorative text. Needs consultant review. No text in Maguindanaon or Manobo languages may be used without a fluent speaker's check (content guidelines, rule 3.3).
   `TODO(research): ask whether any historical script should appear at all, and who may check it.`
6. **M6: Landscape features with cultural or sacred meaning**, such as mountains, rivers or specific places, possibly for title-screen art or map styling. Needs consultant review, given the rule on sacred sites (content guidelines, rule 3.2).
   `TODO(research): ask which places may be shown or named.`

One related clean-up: the comment at the top of `tokens.css` describes the palette as using "woven-textile accents", but no textile motif exists in the CSS. That comment should be reworded when this proposal is implemented, so it doesn't suggest a motif that hasn't been reviewed.

## 10. Map colours (with Rizza)

The [map structure plan](../map/structure.md) already requires map colours to come from `tokens.css` and work in dark mode. This proposal adds one token for the map and suggests names for the rest.

Site markers should use the new `--color-map-site` (`#8c5d0e` in light mode, `#e2b85a` in dark), keeping their current `--color-text` outline. That passes 3:1 on `surface-2` in both themes. A focused site also needs a visible ring in `--color-focus` that looks different from the selected state (audit Issue 6).

For the map itself, `--map-land`, `--map-sea`, `--map-river` and `--map-relief` are suggested names for Rizza to fill in. They should sit in the same warm paper family, so the map looks like one more document in the archive.
`TODO(rizza): propose values and check labels on them at 4.5:1 in both themes.`

## 11. Dialogs (with Mechanics Developers)

Dialogs should look like catalog cards or folders: a `--color-surface` sheet with a `--color-border-strong` outline and, if it fits, a folder tab along the top. The dialog header should stay pinned while only the body scrolls (audit Issue 5), which matters most for the Decree Analyzer and the Dossiers list on phones. Mechanic controls such as tag pills, document buttons and the list of places should use `--color-border-strong`, so they read clearly as things you can press. Everything must fit and stay usable at 360 px.

## 12. Reference images

These links are for inspiration only, and nothing is copied into the repository. They are design references, not historical sources. No historical photographs of people are included, to avoid reproducing how communities were photographed in the colonial period. Files on Wikimedia Commons have individual licences, which vary from file to file.

Typography:

1. [Literata specimen](https://fonts.google.com/specimen/Literata) on Google Fonts shows how the font looks at reading sizes and weights.
2. [The Literata project](https://github.com/googlefonts/literata) on GitHub holds the font files and the SIL OFL 1.1 licence.

Archive materials, all on Wikimedia Commons:

3. [Card catalogs](https://commons.wikimedia.org/wiki/Category:Card_catalogs) shows the layout, typed headings and ruled cards behind the dossier card idea.
4. [Typewritten documents](https://commons.wikimedia.org/wiki/Category:Typewritten_documents) is a reference for margins, spacing, typed labels and paper tone. It is used for layout only, not content.
5. [Ledgers](https://commons.wikimedia.org/wiki/Category:Ledgers) informs the ruled-line texture for the American-era paper.
6. [Archive boxes](https://commons.wikimedia.org/wiki/Category:Archive_boxes) shows box labels and numbering, the model for the `BOX 3 · 1903 · DECREE` chip.
7. [Rubber stamp imprints](https://commons.wikimedia.org/wiki/Category:Rubber_stamp_imprints) is a reference for the stamp ring around the draft badge. Official seals and emblems should be avoided.
8. [Paper textures](https://commons.wikimedia.org/wiki/Category:Paper_textures) shows the grain scale and tone to imitate in CSS.

Games, each linked to its Wikipedia article and used as a reference for interface tone only:

9. [*Her Story* (2015)](https://en.wikipedia.org/wiki/Her_Story_(video_game)) is built entirely around searching an archive.
10. [*Papers, Please* (2013)](https://en.wikipedia.org/wiki/Papers,_Please) makes documents the main material of play. Only its interface is relevant here, not its themes.
11. [*Pentiment* (2022)](https://en.wikipedia.org/wiki/Pentiment_(video_game)) is a historical narrative game in which typography carries period and voice.

## 13. Next steps

1. The whole team reviews this proposal.
2. The Historical Researchers send section 9, including the question about colour meanings, to consultants.
3. Rizza proposes the map tokens.
4. The Frontend Developer implements the palette and era tokens in `tokens.css`, on a branch such as `feature/visual-direction`.
5. The Frontend Developer self-hosts Literata, and the Lead Developer adds it to `PRECACHE_URLS` in `sw.js`.
6. The Frontend Developer and Mechanics Developers build the textures and dialog styling.
7. The Frontend Developer re-runs the contrast checks with textures switched on, at 360, 768 and 1280 px, in both themes.

Steps 2, 3 and 4 can start as soon as the proposal is approved. Step 5 follows step 4, and step 7 comes last.

## 14. Open questions for the team

1. Should the primary button move from forest green to ink blue? The proposal makes this change so that green can belong to the epilogue.
2. Should the paper tone change per era inside dialogs too, or only in the story area? The proposal says the story area only.
3. Is a folder tab on dialogs worth the extra layout work at 360 px?
