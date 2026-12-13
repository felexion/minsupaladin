# Map layer structure: `assets/maps/mindanao.svg`

This is the plan for the SVG's `<g>` layers and their ids, written before the map is redrawn from the sources in [`assets/maps/SOURCES.md`](../../assets/maps/SOURCES.md).

- Owner: Rizza Mae Wagas Colis (SVG Map & Spatial UI Developer)
- Branch: `docs/map-tokens-and-extent` (first version: `docs/map-sources-and-layers`, merged)
- Status: Draft. Items marked `TODO(...)` are waiting on the person named.
- Last updated: 2026-12-13

---

## 1. Baseline: what exists now

| Item | Current state | Source |
| --- | --- | --- |
| `assets/maps/mindanao.svg` | Placeholder made by AI ("Schematic — not to scale"). It will be **redrawn**. | `develop` branch, checked 2026-12-03 |
| Root attributes | `viewBox="0 0 600 480"`, `width="600"`, `height="480"`, `role="img"`, `aria-labelledby="map-title map-desc"` | Same |
| Existing ids | `map-title` (`<title>`), `map-desc` (`<desc>`), `hills` (pattern in `<defs>`), `sea` (`<rect>`), `mindanao` (`<path>`), `uplands` (`<path>`), `marsh` (`<ellipse>`), `pulangi` (`<path>`). The labels `<g>` has no id. | Same |
| JS that uses these ids | **None.** `sanctuaryMap.js` doesn't look up any id in the file, so no id here is a JS contract. | `js/mechanics/sanctuaryMap.js` |
| Code that reads the map | Only the Sanctuary Map mechanic, used by `sanctuary_sites_1942` (era `japanese`) | `docs/architecture.md`, `data/dossiers.json` |

---

## 2. Rules the SVG must follow

These come from how `sanctuaryMap.js` loads the file and from `docs/architecture.md`. Breaking any of them breaks the mechanic.

1. **The root element is `<svg xmlns="http://www.w3.org/2000/svg" viewBox="…">`.** The JS parses the file as `image/svg+xml` and inserts it into the page. Without the SVG namespace, the shapes don't render.
2. **Keep `width="600" height="480"` on the root.** The map-developer role guide (`map-developer.md`, "Rules for map SVGs", rule 1) allows keeping them because CSS already scales the map.
2a. **Don't put `aria-labelledby` on the root.** The JS sets `role="radiogroup"` and `aria-label="Possible places of refuge"`. An `aria-labelledby` takes precedence over `aria-label`, so screen readers would read the map's title instead of the radiogroup label. Keep `<title>` and `<desc>` as plain child elements.
3. **Don't use the id `sanctuary-sites`.** The JS appends `<g id="sanctuary-sites">` as the **last child** of the root and draws the site dots in it. This id is the only exception to the snake_case rule, because the JS owns it.
4. **Site dots are drawn by the JS, not in the file.** They are `<circle class="sanctuary__site" r="12">` placed at each site's `x`/`y`. Both `r` and `x`/`y` are in **`viewBox` units**, so the viewBox scale decides how big the dots look and where they land.
5. **The site layer draws over everything**, labels included, because the JS appends it last.
6. **Ids share the page's namespace.** The SVG is inserted inline next to the app's own element ids (`#story`, `#choices`, …). Every map id therefore starts with `map_` or `era_` so it can't collide with one of them.
7. **Nothing loaded from outside the file:** no `<script>`, no external images, no web fonts. The game makes no requests to outside servers, and the Service Worker caches the SVG for offline play.
8. **Labels stay real `<text>`, not outlines.** Real text is smaller and screen-readable. In QGIS's SVG export options, choose to always export text as text objects. The default turns text into outlines.
9. **File size under ~150 KB** (role guide, rule 4). Simplify paths, and strip editor metadata (`inkscape:*`, `sodipodi:*`). **When you optimize with SVGOMG or SVGO, turn off the option that cleans up or minifies ids.** It would rename or delete the ids in §5.
10. **Colors come from `css/tokens.css`** and must work in dark mode (role guide, rule 6). Each shape keeps a plain hex `fill`/`stroke` in the file, so it still looks right when opened on its own. Because the SVG is inserted inline, `.sanctuary__*` rules in `css/components.css` override those values with tokens, and the colors switch with `prefers-color-scheme`. Keep the hex in the file rather than `fill="var(…)"`. Sandbox test (2026-12-13, Chrome 158): `var()` inside a presentation attribute does work in Chrome, but Firefox and Safari were not tested, and plain hex keeps the file readable in any viewer, so hex + CSS stays the rule. The token for each layer is in §2.1.

---

### 2.1 Layer colors (rule 10)

The CSS that applies these tokens (rule 10) is not part of this card.

Tokens: `css/tokens.css` on `develop` as of 2026-12-08, after Clark's map tokens (commit `f728851`, 2026-12-07) and the 8-bit restyle (commit `49c046d`, 2026-12-08). Contrast was computed with the WCAG 2.x relative-luminance formula and truncated to two decimals, as the WebAIM Contrast Checker does (so a value is never rounded up past a threshold). Thresholds: text ≥ 4.5:1 (SC 1.4.3); boundaries, markers and other meaningful graphics ≥ 3:1 against what is behind them (SC 1.4.11). Inactive (locked, non-chosen) markers are exempt under SC 1.4.11.

Spot-checked 2026-12-13 in the WebAIM Contrast Checker: label on land (light) 16.36:1, Pulangi on land (light) 4.34:1, uplands on land (dark) 5.28:1. All match the table.

**Highlight (lead dev, 2026-12-08):** the Pulangi and the uplands are highlighted, as in the sample map: the Pulangi as a wider water line, the uplands as a caret pattern on land. Both therefore count as meaningful graphics (≥ 3:1).

**Map backgrounds are not only land and sea.** Markers, labels, routes and the Pulangi also sit on the uplands pattern and on water. Since the redraw (commit `e8b9ae5`), all three sites sit in the Cotabato inset (`map_inset`, enlarged 2.57×): `upland_forest` (466, 48) is inside `#uplands`, `marsh` (382, 130) is on `#marsh`, and `town_kin` (331, 100) is on land beside the inset's "Cotabato" label. Measured against the upland and water colors, several pairs fail (rows below), so those elements get a halo or casing in `--color-map-land`.

| Layer / id | Token | Light | Dark | Contrast (light / dark) | Status |
| --- | --- | --- | --- | --- | --- |
| Sea: `map_sea`, `#sea` | `--color-map-sea` | `#b8d1d8` | `#0f171b` | Background layer | Done (Clark) |
| Land fill: `map_land_*`, `#mindanao` | `--color-map-land` | `#faf4e6` | `#3a342b` | vs sea: 1.45 / 1.47. Land and sea differ by hue, so the coastline carries the edge | Done (Clark) |
| Coastline stroke (on `map_land_*`) | `--color-text-muted` | `#5a4632` | `#c9b89a` | vs land: 8.12 / 6.33; vs sea: 5.57 / 9.32 | Passes |
| Water: `#pulangi`, rivers and lakes in `map_rivers` | `--color-map-water` | `#3d7c82` | `#58a29e` | vs land: 4.34 / 4.14. **vs upland: 1.14 / 1.27** | Passes on land. **The Pulangi is highlighted:** wider than other rivers, drawn above the uplands, with a 1–2 unit casing in `--color-map-land` so it stays visible where it crosses the upland pattern |
| Marsh: `#marsh` | `--color-map-water` (35% fill + outline) | `#3d7c82` | `#58a29e` | Outline vs land: 4.34 / 4.14. Tint vs land: 1.55 / 1.66 (fill only). Label on the tint: 10.48 / 6.86 | Decided 2026-12-13: the outline carries the shape, so no new token is needed. Replaces the sample map's green fill (`#9fb98f`), which is not a token |
| Uplands pattern: `#uplands`, `#hills` | `--color-map-upland` | `#5f6f45` | `#a0b080` | vs land: 4.97 / 5.28 | Passes. **Meaningful, not decorative** (lead dev, 2026-12-08). Keep it a caret pattern on land, as in the sample, not a solid fill, so land stays the main background behind markers and labels |
| Region boundaries: `map_regions`, `era_*_regions` | `--color-text-muted` (dashed) | `#5a4632` | `#c9b89a` | vs land: 8.12 / 6.33; vs sea: 5.57 / 9.32 | Passes |
| Era routes and shelters: `era_<era>_routes`, `era_<era>_shelters` | `--era-<current_era>` (e.g. `--era-japanese`) | japanese `#3d4080` | japanese `#a9adf0` | vs land: all five era colors ≥ 6.03 light, ≥ 5.60 dark. **vs upland (japanese): 1.71 / 1.10** | Passes on land. Where a route crosses the uplands, add a `--color-map-land` casing. Open / strained / closed must differ by more than color (solid, dashed, crossed) |
| Labels: `map_labels`, `era_*_labels` | `--color-text` | `#1b1612` | `#fbf6e9` | vs land: 16.36 / 11.40; vs sea: 11.23 / 16.79. **vs upland: 3.28 / 2.15; vs water: 3.76 / 2.74** | Passes on land and sea. Labels inside the uplands or on water (e.g. "Uplands", "Pulangi") get a halo: `paint-order: stroke`, stroke `--color-map-land` |
| Attribution (OSM, COD-AB credit) | `--color-text-muted` | `#5a4632` | `#c9b89a` | vs sea: 5.57 / 9.32; vs land: 8.12 / 6.33 | Passes |
| Site marker, default: fill | `--color-accent-2` | `#c9a35a` | `#e2b85a` | vs land: 2.15 / 6.58; vs sea: 1.48 / 9.69; vs upland: 2.30 / 1.24 | Fill alone fails in light mode; the rings below carry the marker |
| Site marker, default: two-tone ring | inner `--color-text`, outer `--color-map-land` | `#1b1612` / `#faf4e6` | `#fbf6e9` / `#3a342b` | Inner ring vs land 16.36 / 11.40, vs sea 11.23 / 16.79. Outer ring vs upland 4.97 / 5.28 | Passes on every map background: at least one ring is ≥ 3:1 against whatever is behind it. The inner ring alone fails on uplands in dark mode (2.15) |
| Decision: `--color-map-site` | not needed | — | — | The proposed `#8c5d0e` / `#e2b85a` reaches 5.19 / 6.58 on land but **1.04 / 1.24 on uplands**, where `upland_forest` sits | Answers the open map-site question in `docs/design/visual-direction.md` §10: no new token; markers use the two-tone ring. Clark to update §10 |
| Site marker, focused: separate ring | `--color-focus`, edged in `--color-map-land` | `#1d6fb8` | `#7ab8f0` | vs land: 4.76 / 5.82; vs sea: 3.27 / 8.58. **vs upland: 1.04 / 1.10**; vs marker fills: 1.24–2.20 | Passes only with a `--color-map-land` edge between ring, marker and background, the same idea as the ink-edged Explore focus ring (`visual-direction.md` §7.4, item 1) |
| Site marker, selected: fill | `--color-accent` | `#a5341b` | `#f0805f` | vs land: 6.16 / 4.66; vs sea: 4.23 / 6.86; vs upland: 1.23 / 1.13 | Passes on land and sea. Also shown by larger radius, thick ring, check mark and bold label, not color alone |
| Site marker, selected: check mark | `--color-surface` | `#fbf6e9` | `#231c17` | vs accent fill: 6.26 / 6.36 | Passes. Don't use `--color-text` for the check: 2.65 / 2.44 on accent fails |
| Site marker, locked (after **Shelter here**) | chosen: selected tokens + lock icon in `--color-surface`; others: unchanged, reduced emphasis | — | — | Chosen: as selected. Others: exempt (inactive) | Passes. Styled by `[aria-disabled="true"]`, which `finish()` already sets: no JS change |

**SVG fallback colors.** The current file's hex values (`#bcd3d8` sea, `#d9cfae` land, `#4f7f99` Pulangi, `#6b7f5a` hills) predate Clark's tokens. In the redraw, each fallback hex is the token's light value.

---

## 3. Id naming

The team-wide rule is the dossier id style: **`snake_case`**, unique (`docs/architecture.md`, Dossier schema).

- Shared layers start with `map_`.
- **Existing ids are kept** wherever their feature survives the redraw, because they are already valid snake_case: `sea`, `mindanao`, `uplands`, `marsh`, `pulangi`, `hills`. They sit on the shapes inside the new `map_*` groups (§5).
- The only existing ids that break the rule are `map-title` and `map-desc`. They become `map_title` and `map_desc` (see §7).
- Era groups are named `era_<current_era>`, using the exact `current_era` values: `prologue`, `american`, `bridge`, `japanese`, `epilogue`. Code can then find the active group with a single lookup: `#era_${current_era}`.
- The one exception is `sanctuary-sites` (rule 3).
- The role guide's examples (`region-cotabato`, `layer-1903`) use kebab-case and year-named layers. They are examples, not a rule. This plan follows the team-wide snake_case rule, and names layers by `current_era` instead of by year, so code can switch them without a lookup table. `TODO(lead dev): update the guide's examples to match, or say so if kebab-case should win.`

---

## 4. Proposed `viewBox`: `0 0 600 480`

- Keeping a width of 600 means `r="12"` dots look the same size as before, with no JS change.
- A 5:4 frame fits one wide frame covering Mindanao, the Sulu Archipelago and Palawan. In QGIS, set the print layout page to a 5:4 ratio and fit the extent inside it with sea padding.
- **The current viewBox is `0 0 600 480`, so it is kept unchanged.** Only the geography inside it moves.
- **CRS:** EPSG:32651 (WGS 84 / UTM zone 51N).
- **Layout:** `minsupala-5x4`, page 600 × 480 px (5:4); map item at 0, 0, 600 × 480 px.
- **Extent (EPSG:32651, m):** x min −233495, y min 464065, x max 958960, y max 1418029 (≈ 1987 m per px).
- **Corners (EPSG:4326):** SW 116.405°E 4.171°N, NW 116.257°E 12.741°N, NE 127.225°E 12.793°N, SE 127.132°E 4.188°N.
- **Covers:** Mindanao, the Sulu Archipelago down to Tawi-Tawi, and Palawan. Excludes the Kalayaan Island Group and the Visayas (team decision, 2026-12-07).
- **Land groups:** `#mindanao` (mainland, Camiguin, Siargao, Dinagat, Basilan, Isabela City), `#map_land_sulu` (Sulu, Tawi-Tawi), `#map_land_palawan` (team decision, 2026-12-08).
- **Processing:** faeldon/philippines-json-maps medres (PSGC 3Q 2026), clipped to the extent, simplified at 500 m (≈ ¼ px), islands under 1 km² dropped, slivers filled; mapshaper 0.8.21. Water from OSM (`assets/maps/SOURCES.md` §1.1).
- **Distortion:** western Palawan lies outside UTM zone 51N (120–126°E). Scale error is at most about 0.5% (scale factor 1.0050 at 117°E), acceptable for a schematic map.
- **QGIS version:** 4.4.0.
- **Project file:** `minsupaladin_maps.qgz`, kept outside the repo. `TODO(lead dev): commit it or not.`

---

## 5. Layer tree

Order matters: in SVG, later elements draw on top.

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 480" width="600" height="480">
  <title id="map_title">Mindanao, Sulu and Palawan</title>
  <desc id="map_desc">…</desc>
  <defs>
    <pattern id="hills">…</pattern>   <!-- kept -->
  </defs>

  <g id="map_sea">
    <rect id="sea"/>                   <!-- kept -->
  </g>
  <g id="map_land">                   <!-- land and coast (COD-AB via faeldon, SOURCES.md §1.6) -->
    <path id="mindanao"/>              <!-- kept -->
    <g id="map_land_sulu"/>
    <g id="map_land_palawan"/>
    <path id="uplands"/>               <!-- kept, if terrain shading is redrawn -->
  </g>
  <g id="map_rivers">                 <!-- inland water (OSM) -->
    <path id="pulangi"/>               <!-- kept -->
    <path id="marsh"/>                 <!-- kept; ellipse becomes a traced outline -->
  </g>
  <g id="map_regions"/>               <!-- only boundaries that don't change across eras -->

  <!-- One group per current_era value. Only one is visible at a time. -->
  <g id="era_prologue"   display="none"/>  <!-- empty slot, present day -->
  <g id="era_american"   display="none">   <!-- 1899–1941 -->
    <g id="era_american_regions"/>          <!-- Moro Province districts (1903) -->
    <g id="era_american_places"/>           <!-- Zamboanga, renamed Mt. Kitubod refuge -->
    <g id="era_american_labels"/>
  </g>
  <g id="era_bridge"     display="none">   <!-- 1938–1941 -->
    <g id="era_bridge_places"/>
    <g id="era_bridge_labels"/>
  </g>
  <g id="era_japanese">                    <!-- visible by default (see §6) -->
    <g id="era_japanese_routes"/>           <!-- Basak barter routes -->
    <g id="era_japanese_shelters"/>         <!-- upland shelters -->
    <g id="era_japanese_labels"/>
  </g>
  <g id="era_epilogue"   display="none">   <!-- present day -->
    <g id="era_epilogue_regions"/>          <!-- provinces, BARMM (COD-AB via faeldon) -->
    <g id="era_epilogue_labels"/>
  </g>

  <g id="map_labels"/>                <!-- sea, island and gulf names; above the era groups -->
  <text id="map_attribution"/>        <!-- OSM and COD-AB credits (SOURCES.md §1.1, §1.6); replaces "Schematic — not to scale" -->

  <!-- sanctuary-sites: appended here at runtime by sanctuaryMap.js. Not in the file. -->
</svg>
```

**Where this differs from the task card:**

- **`regions` is split.** Boundaries change by era (1903 districts vs. present-day provinces and BARMM), so era-specific boundaries live inside each era group. `map_regions` keeps only the ones that never change.
- **`labels` comes last among the shared layers.** If it came before the era groups, labels would be drawn underneath era routes and places.

---

## 6. Showing the right era

- **Today:** `sanctuaryMap.js` shows the whole SVG and hides nothing. The only map dossier is in the `japanese` era. So the file ships with `era_japanese` visible and every other era group set to `display="none"`. This works with **no JS change**.
- **Later:** the mechanic already receives the map dossier as `ctx.dossier`, and every dossier has an `era` field (Dossier schema). So `sanctuaryMap.js` can show `#era_${dossier.era}` and hide the other era groups, with **no change to `js/main.js` or the mechanic interface**. The map-rendering part of `sanctuaryMap.js` is shared between Rizza and the Mechanics Developer (role guide, "You own"). `TODO(rizza + dawn): agree before implementing.` Status 2026-12-08: era switching isn't covered in `docs/mechanics/sanctuary-map.md` yet. Dawn's `sanctuaryMap.js` work is done (last change 2026-12-05, commit `9cc8aa9`), so raise it with her now.

---

## 7. What changes, and who must act

| Change | Effect | Owner |
| --- | --- | --- |
| Map redrawn from SOURCES.md | All geography moves inside the viewBox | Rizza |
| `viewBox` | **Kept**: `0 0 600 480` | n/a |
| Ids `sea`, `mindanao`, `uplands`, `marsh`, `pulangi`, `hills` | **Kept**, nested inside the new `map_*` groups. Their shapes are redrawn from real geometry. | Rizza |
| Ids `map-title`, `map-desc` | **Renamed** to `map_title` and `map_desc` (team snake_case rule). Safe: no JS uses them. | Rizza |
| Root `role="img"` and `aria-labelledby` | **Removed.** The JS overrides `role`, and `aria-labelledby` would hide the JS's `aria-label` (§2, rule 2a). | Rizza |
| Footer "Schematic — not to scale" | **Replaced** by the OSM and COD-AB attribution text (`map_attribution`) | Rizza |
| `<ellipse id="marsh">` | Becomes a `<path>` with the same id, because it comes from OSM (Liguasan Marsh, relation 12230886) | Rizza |
| Site `x`/`y` in `sanctuary_sites_1942` | **Recalculated** in commit `e8b9ae5`: `upland_forest` (466, 48), `marsh` (382, 130), `town_kin` (331, 100), all in the Cotabato inset. Site **ids stay the same** (`upland_forest`, `marsh`, `town_kin`), because `sanctuary_choice` and existing saves store them. | Rizza (the role guide assigns site coordinates to the map developer) |
| `sw.js` `CACHE_VERSION` | Must be bumped for release so returning players get the new map. `sw.js` is protected. | `TODO(lead dev)` |
| JS or CSS contracts | **No change** for the baseline in §6 | n/a |

---

## 8. Accessibility check (do this after the redraw)

WCAG 2.2 SC 2.5.8 (Target Size, Minimum) requires pointer targets of at least 24 × 24 CSS px. Smaller targets pass only if 24 px circles centred on them don't overlap.

- On a 360 px-wide phone, the 600-unit map scales by 0.6. Each dot is then about 14 px across, below 24 px.
- So the dots pass only through the spacing exception: site centres must be **at least 40 viewBox units apart** (24 px ÷ 0.6).
- Checked against the new coordinates: the closest pair, `marsh` and `town_kin`, is about 59 units apart (`upland_forest` is about 117 units from `marsh` and 145 from `town_kin`), so the dots pass. If sites are moved closer than 40 units later, use the role guide's options: pinch-zoom, or a zoomed inset for dense areas. The dot size is set in the shared map-rendering code of `sanctuaryMap.js`.
- **The team target is stricter: 44 × 44 px** (Sanctuary Map design note, Dawn, Accessibility section). That is WCAG SC 2.5.5, level AAA, which has no spacing exception. On a phone, a 44 px target needs a hit radius of about 37 viewBox units. `town_kin` and `marsh` are only about 59 units apart, so their targets would overlap.
- **Decision (agreed with Dawn, December 2026):** the site list is always shown next to the map, not only when the map fails. SC 2.5.5 accepts an equivalent control on the same page that meets the size, so the map dots can stay small. Recorded in `docs/mechanics/sanctuary-map.md` ("Site list beside the map"). In code: `ALWAYS_SHOW_LIST = true` in `sanctuaryMap.js`.
  - List buttons use `.btn`, which has `min-height: var(--tap-target)`.
  - Rizza owns the layout and styles of `.sanctuary__list` and `.sanctuary__option`. `.sanctuary__option` has no `[aria-pressed="true"]` style yet. `TODO(rizza): add one in a later card; not part of this one.`
- **Still to do (Rizza):** arrow-key movement between markers, as expected for a radio group (`docs/mechanics/sanctuary-map.md` §6). Not part of this card.
- **Marker states:** default, focused, selected, and **locked** after **Shelter here** (the design note locks the map and list). Selected and locked must each be shown by more than color (role guide). They are prototyped in `sandbox.html` (not committed); screenshots are in the PR. Colors: §2.1.
- **Proposed marker markup (needs Dawn's agreement):** a `<g class="sanctuary__site" role="radio" …>` placed with `transform="translate(x y)"`, holding the circle, an icon (`aria-hidden="true"`) and a visible `<text>` label, instead of a bare `<circle>`. This lets the label and icon share the marker's states and click target. Dawn's work in `sanctuaryMap.js` is done (2026-12-08 task card: ask before editing it). `TODO(rizza + dawn): agree on the proposal, prototyped in sandbox.html.`

---

## 9. Features to layers

| Feature (SOURCES.md §3) | Layer |
| --- | --- |
| Mindanao, Sulu, Palawan coast | `map_land_*` |
| Lake Lanao, major rivers | `map_rivers` |
| Moro Province districts (1903) | `era_american_regions` |
| Zamboanga; renamed Mt. Kitubod refuge | `era_american_places` |
| Basak barter routes | `era_japanese_routes` |
| Upland shelters | `era_japanese_shelters` |
| Provinces, BARMM | `era_epilogue_regions` |
| Sanctuary sites | Runtime only (`sanctuary-sites`), from `data/dossiers.json` |

`TODO(narrative): confirm whether the prologue needs any map content. The slot exists either way.`


