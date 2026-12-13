# Map layer structure: `assets/maps/mindanao.svg`

This is the plan for the SVG's `<g>` layers and their ids, written before the map is redrawn from the sources in [`assets/maps/SOURCES.md`](../../assets/maps/SOURCES.md).

- Owner: Rizza Mae Wagas Colis (SVG Map & Spatial UI Developer)
- Branch: `docs/map-sources-and-layers`
- Status: Draft. Items marked `TODO(...)` are waiting on the person named.
- Last updated: 2026-12-03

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
10. **Colors come from `css/tokens.css`** and must work in dark mode (role guide, rule 6). The SVG is inserted inline, so fills can use CSS variables with a fallback for viewing the file on its own, for example `fill="var(--token-name, #hex)"`. `TODO(rizza): map each layer to a token after reading tokens.css.`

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
- `TODO(rizza): record the final map extent (lon/lat bounds) and projection here once it is set in QGIS. Planned CRS: EPSG:32651 (WGS 84 / UTM 51N).`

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
  <g id="map_land">                   <!-- coastlines (OSM) -->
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
    <g id="era_epilogue_regions"/>          <!-- provinces, BARMM (OSM) -->
    <g id="era_epilogue_labels"/>
  </g>

  <g id="map_labels"/>                <!-- sea, island and gulf names; above the era groups -->
  <text id="map_attribution"/>        <!-- OSM credit (SOURCES.md §1.1); replaces "Schematic — not to scale" -->

  <!-- sanctuary-sites: appended here at runtime by sanctuaryMap.js. Not in the file. -->
</svg>
```

**Where this differs from the task card:**

- **`regions` is split.** Boundaries change by era (1903 districts vs. present-day provinces and BARMM), so era-specific boundaries live inside each era group. `map_regions` keeps only the ones that never change.
- **`labels` comes last among the shared layers.** If it came before the era groups, labels would be drawn underneath era routes and places.

---

## 6. Showing the right era

- **Today:** `sanctuaryMap.js` shows the whole SVG and hides nothing. The only map dossier is in the `japanese` era. So the file ships with `era_japanese` visible and every other era group set to `display="none"`. This works with **no JS change**.
- **Later:** the mechanic already receives the map dossier as `ctx.dossier`, and every dossier has an `era` field (Dossier schema). So `sanctuaryMap.js` can show `#era_${dossier.era}` and hide the other era groups, with **no change to `js/main.js` or the mechanic interface**. The map-rendering part of `sanctuaryMap.js` is shared between Rizza and the Mechanics Developer (role guide, "You own"). `TODO(rizza + mechanics dev): agree before implementing.`

---

## 7. What changes, and who must act

| Change | Effect | Owner |
| --- | --- | --- |
| Map redrawn from SOURCES.md | All geography moves inside the viewBox | Rizza |
| `viewBox` | **Kept**: `0 0 600 480` | n/a |
| Ids `sea`, `mindanao`, `uplands`, `marsh`, `pulangi`, `hills` | **Kept**, nested inside the new `map_*` groups. Their shapes are redrawn from real geometry. | Rizza |
| Ids `map-title`, `map-desc` | **Renamed** to `map_title` and `map_desc` (team snake_case rule). Safe: no JS uses them. | Rizza |
| Root `role="img"` and `aria-labelledby` | **Removed.** The JS overrides `role`, and `aria-labelledby` would hide the JS's `aria-label` (§2, rule 2a). | Rizza |
| Footer "Schematic — not to scale" | **Replaced** by the OSM attribution text (`map_attribution`) | Rizza |
| `<ellipse id="marsh">` | Becomes a `<path>` with the same id, because it is traced from OSM | Rizza |
| Site `x`/`y` in `sanctuary_sites_1942` | **Must be recalculated** against the new map. Site **ids stay the same** (`upland_forest`, `marsh`, `town_kin`), because `sanctuary_choice` and existing saves store them. | Rizza (the role guide assigns site coordinates to the map developer) |
| `sw.js` `CACHE_VERSION` | Must be bumped for release so returning players get the new map. `sw.js` is protected. | `TODO(lead dev)` |
| JS or CSS contracts | **No change** for the baseline in §6 | n/a |

---

## 8. Accessibility check (do this after the redraw)

WCAG 2.2 SC 2.5.8 (Target Size, Minimum) requires pointer targets of at least 24 × 24 CSS px. Smaller targets pass only if 24 px circles centred on them don't overlap.

- On a 360 px-wide phone, the 600-unit map scales by 0.6. Each dot is then about 14 px across, below 24 px.
- So the dots pass only through the spacing exception: site centres must be **at least 40 viewBox units apart** (24 px ÷ 0.6).
- Re-check this once the new site coordinates are set. If sites end up closer than that, use the role guide's options: pinch-zoom, or a zoomed inset for dense areas. The dot size is set in the shared map-rendering code of `sanctuaryMap.js`.
- **The team target is stricter: 44 × 44 px** (Sanctuary Map design note, Dawn, Accessibility section). That is WCAG SC 2.5.5, level AAA, which has no spacing exception. On a phone, a 44 px target needs a hit radius of about 37 viewBox units. `town_kin` and `marsh` are only about 58 units apart, so their targets would overlap.
- **Proposed solution:** always show the sites as a list of buttons, each at least 44 × 44 px, next to the map, reusing Dawn's map-failure fallback list. SC 2.5.5 accepts an equivalent control on the same page that meets the size, so the map dots can stay small. `TODO(rizza + dawn): agree.`
- Selected sites must be shown by more than color (role guide). This is part of the Milestone 1 "better site marker" task, not this plan.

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
