# SVG Map & Spatial UI Developer

**Team member:** Rizza Mae Wagas Colis

> A specialist developer focused on vector cartography and interactive spatial state representation for Mindanao's historical regions and wartime sanctuaries.

## You own

| Area | Files |
| --- | --- |
| Base map and historical layers | `assets/maps/*.svg` |
| How map sites are drawn and selected | Map rendering parts of `js/mechanics/sanctuaryMap.js` (shared with the Mechanics Developer) |
| Map styles | `.sanctuary__*` rules in `css/components.css` |
| Site coordinates | `x` / `y` in the `sites` of map dossiers in `data/dossiers.json` |

## The current map

`assets/maps/mindanao.svg` is a **rough placeholder** (labeled "Schematic — not to scale"). Replacing it is your main Milestone 2 task.

How it works today:
1. `sanctuaryMap.js` fetches the SVG and inserts it into the page **inline**, so CSS and JS can reach its elements.
2. It adds a `<g id="sanctuary-sites">` layer, and draws one `<circle>` per site at the site's `x, y`.
3. Those coordinates use the SVG's `viewBox="0 0 600 480"`. **If you change the viewBox, update every site's `x`/`y`.**

## Rules for map SVGs

1. **Keep a `viewBox`** and remove fixed pixel sizes, or keep them but let CSS scale the map (it does today).
2. **Give every meaningful shape an `id`**, for example `id="pulangi"`, `id="region-cotabato"`, `id="layer-1903"`. Code and CSS find shapes by id. Don't rename existing ids without checking `sanctuaryMap.js`.
3. **Put each layer in its own `<g>`:** sea, land, rivers, regions, labels, and one layer per era. This is what will let us show the map at different points in time.
4. **Keep files small.** Simplify paths (Inkscape → *Path → Simplify*, or [SVGOMG](https://jakearchibald.github.io/svgomg/)), and remove editor metadata (`inkscape:*`, `sodipodi:*`). Aim for under ~150 KB.
5. **Use text labels, not outlined text**, so screen readers and translations work. Keep the `<title>` and `<desc>`.
6. **Use colors from `css/tokens.css`** where possible. Map colors must also work in dark mode.
7. **Check accuracy.** Every boundary, river, and place name needs a source from the Historical Researchers. Historical boundaries changed between 1903 and 1945, so make sure each layer matches its year.
8. **Licensing:** only trace or derive from base maps whose license allows it, such as public-domain historical maps or OpenStreetMap data with attribution. Record the source in `assets/maps/SOURCES.md`.
9. **Sensitive places:** don't mark real family refuge locations or sacred sites without consent ([content guidelines](../content-guidelines.md#3-cultural-respect-rules)).

## Spatial UI requirements

- **Works with touch, mouse, and keyboard.** Sites are focusable (`tabindex="0"`), with `role="radio"` and an `aria-label`.
- Selection is shown by **more than color**: also a size change, an outline, or a label.
- Readable on a 360 px wide phone. Consider pinch-zoom or a zoomed inset for dense areas.
- Respect reduced motion (`--duration-*` tokens).

## First tasks (Milestone 1)

- [ ] With the Historical Researchers, list what the map must show: coastline, the Pulangi / Rio Grande de Mindanao, Liguasan Marsh, Cotabato town, upland areas, and province or district boundaries per era. Get a source for each.
- [ ] Find a base map with a usable license. Record it in `assets/maps/SOURCES.md`.
- [ ] Plan the layer structure (`<g>` groups and ids) and document it in `docs/map/structure.md`.
- [ ] Prototype a better site marker: icon, label, and selected state.

## Definition of done (for your PRs)

- [ ] The SVG is valid. CI checks that it is well-formed XML.
- [ ] Opens and scales correctly on desktop and a narrow mobile viewport, in light and dark mode.
- [ ] Sites still land in the right places, and can be selected with the keyboard.
- [ ] Sources are recorded in `assets/maps/SOURCES.md`.
- [ ] File size is reasonable (check before and after optimizing).
