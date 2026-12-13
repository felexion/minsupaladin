# Asset requirements: visual direction handoff

**For:** Glennice Barbara Villena Saladaga, Audio & Visual Assets Lead
**From:** Frontend (prepared on branch `feature/story-screen-style`, 8 December 2026)
**Status:** Draft for review. This document has not been sent yet; the team reviews it first, then hands it over.

This lists the visual assets and references needed to support the look described in [`visual-direction.md`](visual-direction.md). It is based on **section 6 (Textures)** and **section 12 (Reference images)** of that document. Nothing here adds a design requirement that isn't already in it. Where the 8-bit direction (now built) changes how an item would be made, that is marked as needing a decision, not decided here.

## 1. What already exists (no action needed except checks)

| Asset | Where | Size | Notes |
| --- | --- | --- | --- |
| Press Start 2P, Latin + Latin Extended (WOFF2) | `assets/fonts/press-start-2p-*.woff2` | 4.7 KB + 3.7 KB | Display font. SIL OFL 1.1, licence in `PressStart2P-OFL.txt`. |
| Pixelify Sans, variable 400–700, Latin + Latin Extended (WOFF2) | `assets/fonts/pixelify-sans-*-wght.woff2` | 12.0 KB + 8.2 KB | Body and UI font. SIL OFL 1.1, licence in `PixelifySans-OFL.txt`. |
| Literata, variable, Latin + Latin Extended (WOFF2) | `assets/fonts/literata-*-wght.woff2` | 52.5 KB + 42.7 KB | **Removed for 1.0.0-rc.1** (never loaded). Add back if Read mode switches to Literata (visual-direction §14, question 1). |
| Overworld pixel art (people, tiles, furniture, windows) | Drawn in code: `js/overworld/sprites.js`, `effects.js` | — | Placeholder art, no image files. Not part of sections 6 or 12 (see §5 below). |
| Mindanao map | `assets/maps/mindanao.svg` | — | Owned by Rizza. Not part of this handoff. |

**Checks requested (essential):**

1. Confirm the three OFL licence files match the shipped fonts, and that the Latin Extended subsets render the place names used in the story and dossiers.
2. Confirm the font files are as small as practical. They are already subset; flag anything that could be trimmed further.

## 2. Global constraints for every new asset

These come from visual-direction §2, §6, §9 and §12, and from the frontend definition of done.

- **Drawn in code first.** Section 6 says textures are drawn with CSS or tiny inline SVG, controlled by tokens, with *no image files and nothing to license*. The default deliverable is therefore a **specification and reference**, which the Frontend Developer turns into CSS. A small image file is a fallback only if a texture can't be drawn in code, and it needs the team's agreement.
- **Purely decorative.** Textures never carry meaning, and screen readers never encounter them. Any words (for example "Draft — unverified") stay as real text.
- **Pixel grid.** The interface uses a 4 px "pixel" (`--pixel`): 4 px borders, square corners (radius 0), hard offset shadows. The overworld is 256 × 176 native pixels on a 16 px tile grid, scaled up with nearest-neighbour. Anything meant to sit with the 8-bit look should snap to that grid.
- **Palette.** Use the colours already in [`css/tokens.css`](../../css/tokens.css): ink `#1b1612`, paper `#fbf6e9`, parchment `#e6d9bc`, the five era accents and papers (visual-direction §5), and their dark-theme values. Don't introduce new colours without a contrast check.
- **Both themes.** Every texture needs a dark-theme version (§6: lighter noise at lower opacity; lines in the dark `--color-border`).
- **Readability.** Text over any texture must still reach 4.5:1. The Frontend Developer re-runs the section 7 contrast audit with textures switched on, sampling the darkest and lightest texture pixels behind text.
- **Restraint.** The occupation era gets *no* texture at all, by design (§5, §6).
- **No cultural motifs.** No community motif, pattern, script or sacred place, until consultants approve it (visual-direction §9, items M1–M6).
- **No historical photographs of people,** and no official seals or emblems (§12).
- **Performance and offline play.** Keep any file tiny (aim for under 2 KB per texture). Every new file the game loads must be added to `PRECACHE_URLS` in `sw.js` by the Lead Developer, because `sw.js` is protected.
- **Licensing.** Reference images are for inspiration only and are not copied into the repository (§12). Anything that ships must be original work or carry a compatible licence, with the licence file committed next to it.

## 3. Asset requirements

Priorities: **Essential** (needed for the direction as documented), **Recommended** (documented, improves the look), **Optional** (documented as optional or pending a decision).

### A1. Paper grain

| | |
| --- | --- |
| Purpose and placement | Background texture for the page and the Read-mode story window (§6.1). Used in the prologue and epilogue eras. |
| Visual description | Very faint paper grain, about 3% opacity. In the 8-bit direction it would likely be a hard-edged dither (2–3 tones, 4 px steps) rather than soft noise. **That translation needs a team decision** (visual-direction §14, question 3). |
| Dimensions | Seamless tile. On the 4 px grid, for example 16 × 16 or 32 × 32 CSS px (4 × 4 or 8 × 8 "pixels"). |
| Format | Preferred: CSS or inline SVG (`feTurbulence`, per the [grainy gradients technique](https://css-tricks.com/grainy-gradients/)). Deliver: a reference sample, a tile size and an opacity for light and dark. Fallback only: transparent PNG-8, under 2 KB. |
| References | §12: [Paper textures](https://commons.wikimedia.org/wiki/Category:Paper_textures) (grain scale and tone). |
| Priority | Recommended |
| Dependencies | Question 3 in visual-direction §14. Contrast re-check of all text on paper. |

### A2. Ruled lines (American colonial era)

| | |
| --- | --- |
| Purpose and placement | Faint ledger lines in the Read-mode story area, American era only (§6.2). |
| Visual description | Horizontal lines in `--color-border`, faint enough not to interfere with reading. A pixel version would use 1-"pixel" (4 px) or thinner lines. |
| Dimensions | Line spacing should match the story line height (20 px text × 1.5 = 30 px at default Text size). Propose a spacing; the Frontend Developer ties it to the type tokens so it scales with Text size. |
| Format | CSS `repeating-linear-gradient`. Deliver: line spacing, thickness and opacity for light and dark. |
| References | §12: [Ledgers](https://commons.wikimedia.org/wiki/Category:Ledgers). |
| Priority | Optional |
| Dependencies | Question 3 in visual-direction §14. Contrast re-check on the American-era paper (`#e9dbbd` light, `#13110f` dark). |

### A3. Survey grid (Commonwealth bridge era)

| | |
| --- | --- |
| Purpose and placement | Faint grid like survey paper in the Read-mode story area, bridge era only (§6.3). |
| Visual description | Two crossed sets of faint lines, with the same limits as the ruled lines. |
| Dimensions | Square cells. Propose a cell size on the 4 px grid. |
| Format | CSS (two crossed gradients). Deliver: cell size, line thickness and opacity for light and dark. |
| References | None listed in §12 for this texture. If one is wanted, propose a generic graph-paper reference for review. |
| Priority | Optional |
| Dependencies | Question 3 in visual-direction §14. Contrast re-check on the bridge-era paper (`#e4dbc3` light, `#17130e` dark). |

### A4. Archive label chips

| | |
| --- | --- |
| Purpose and placement | Typed-looking labels such as `BOX 3 · 1903 · DECREE` for dossier metadata and the era label (§6.4). |
| Visual description | Monospace or pixel text with letter spacing, inside an outline. §6 describes a 1 px outline and small radius; under the 8-bit look that becomes a 4 px ink outline with square corners. Text must still meet 4.5:1. |
| Dimensions | Height follows the text; must fit dossier cards and the header at 360 px wide. |
| Format | CSS only. Deliver: a short reference board of label layouts (numbering, separators, spacing). |
| References | §12: [Archive boxes](https://commons.wikimedia.org/wiki/Category:Archive_boxes), [Typewritten documents](https://commons.wikimedia.org/wiki/Category:Typewritten_documents) (layout only, not content). |
| Priority | Recommended |
| Dependencies | The label wording comes from dossier data (Historical Researchers); no new text is written for it. |

### A5. Folder tabs on dialogs

| | |
| --- | --- |
| Purpose and placement | A tab shape on the top edge of the dossier and mechanic dialogs (§6.5, §11). |
| Visual description | A folder or catalog-card tab, drawn in the dialog's ink border. |
| Dimensions | Must still fit at 360 px wide. |
| Format | CSS. Deliver: shape and proportion references. |
| References | §12: [Card catalogs](https://commons.wikimedia.org/wiki/Category:Card_catalogs). |
| Priority | Optional |
| Dependencies | Visual-direction §14, question 4 (is it worth the layout work at 360 px?). |

### A6. Stamp ring for the draft badge

| | |
| --- | --- |
| Purpose and placement | An outlined, slightly rotated circle framing the "Draft — unverified" badge (§6.6). |
| Visual description | A rubber-stamp ring. The words stay as real text. No official seals or emblems. In the 8-bit look it would be a stepped (pixel) circle. |
| Dimensions | Sized to the badge at every Text size. |
| Format | CSS or inline SVG. Deliver: a reference and a proposed ring thickness. |
| References | §12: [Rubber stamp imprints](https://commons.wikimedia.org/wiki/Category:Rubber_stamp_imprints). |
| Priority | Optional |
| Dependencies | None beyond the global constraints. |

### A7. Reference board

| | |
| --- | --- |
| Purpose and placement | One shared board collecting every §12 reference, so the team designs from the same material. Kept outside the repository (§12: nothing is copied in). |
| Visual description | Sections for typography (Press Start 2P, Pixelify Sans, and Literata for comparison), archive materials (card catalogs, typewritten documents, ledgers, archive boxes, rubber stamps, paper textures) and interface tone (*Her Story*, *Papers, Please*, *Pentiment*: interface only, not their themes). |
| Format | Any shared board or folder. Note the licence of each Wikimedia Commons file, because they vary file by file. |
| References | All of §12. |
| Priority | Essential (the textures and chips above depend on it) |
| Dependencies | No historical photographs of people. No cultural motifs. |

## 4. Suggested delivery

- For CSS-drawn items (A1–A6): a short note per item with the values asked for above (sizes, spacing, opacity, light and dark), plus one or two reference images on the board.
- If an image file is agreed for any item, deliver it with its licence (or a note that it is original work) and a light and dark version. The Frontend Developer integrates it and asks the Lead Developer to add it to `sw.js`.

## 5. Outside sections 6 and 12 (for awareness, no requirement here)

These relate to Glennice's role but are not covered by the sections this handoff is based on, so no requirements are set for them:

- **Overworld art** in `js/overworld/sprites.js` and `effects.js` is placeholder art drawn in code. Any replacement, and any recognisable landscape in the window views, needs consultant review first (content guidelines).
- **Logo.** Done: Danielle Santiago's icon and wordmark are in `assets/logos/`. The README uses `assets/logos/README_BANNER.svg`, the wordmark on a dark background. The temporary PNG logo was removed for v1.0.0.
- **Audio.** `assets/audio/` is empty. The visual direction has no audio section.

## 6. Open decisions that affect this list

From [`visual-direction.md` §14](visual-direction.md#14-open-questions-for-the-team):

1. Read-mode typography: pixel fonts or Literata (affects the font checks in §1).
2. Whether the textures are built, and whether as pixel-style versions (affects A1–A3, A6).
3. Whether folder tabs are worth it at 360 px (affects A5).
