# Sanctuary Map: Decision Logic & Consequences

**Owner:** Dawn Justine P. Remiscal (Interactive Mechanics Developer)
**Shared with:** Rizza Mae Wagas Colis (SVG Map & Spatial UI Developer)
**Files:** `js/mechanics/sanctuaryMap.js`, `data/dossiers.json` (`sanctuary_sites_1942`), `narrative/era2_japanese.ink`
**Status:** Draft design note, Milestone 1

## 1. Learning Goal

In 1942, the player helps a family choose where to shelter. Afterwards the player should understand that:

- Every place of refuge had trade-offs (distance, cover, food, kin ties). No choice is "correct".
- Ties between families and communities shaped where people could go and who would take them in.
- Different families had different experiences, depending on where they sheltered.

There are no fail states. The mechanic reflects the player's reasoning; it never blocks the story.

## 2. Interaction

1. The story reaches `# mechanic: sanctuary sanctuary_sites_1942` and the mechanic opens in the dialog.
2. The player sees the dossier summary and the map with one marker per site.
3. The player selects a site (click, tap, or Tab + Enter/Space). The details panel shows its name, summary, and trade-offs.
4. The player can inspect and change sites as many times as they want before deciding.
5. The player presses **Shelter here** to confirm. The choice is final for this playthrough.

## 3. Feedback

- **After each selection:** the details panel lists the site's factors as text (for example "Cover: Dense forest"), so the player compares trade-offs, not "right or wrong".
- **Before confirming:** **Shelter here** stays disabled until a site is selected.
- **At the end (proposed, not built yet):** a short confirmation line naming the chosen site, then a Continue button that resolves the mechanic.
- **In the story:** the `= refuge` stitch in `era2_japanese.ink` shows a different scene for each site.

## 4. Data Fields

From the `sanctuary_sites_1942` dossier in `data/dossiers.json`:

| Field | Type | Used for | Owner |
| --- | --- | --- | --- |
| `summary` | string | Intro text above the map | Dawn |
| `sites[].id` | string | Value written to `sanctuary_choice` | Dawn |
| `sites[].name` | string | Marker label and details heading | Dawn |
| `sites[].summary` | string | Details panel text | Dawn |
| `sites[].factors` | `{ label: value }` | Trade-off list in the details panel | Dawn |
| `sites[].x`, `sites[].y` | number | Marker position (SVG `viewBox` coordinates) | Rizza |

Current site ids: `upland_forest`, `marsh`, `town_kin`. The dossier is `"verified": false`.
TODO(research): site descriptions and factors need sources from oral histories collected with community consent.

## 5. Result & Ink Variable

- `run()` resolves once with `{ siteId: string }`.
- In `js/main.js`, `MECHANICS.sanctuary.apply` runs `ink.setVar('sanctuary_choice', r.siteId)`.
- `sanctuary_choice` is declared in `narrative/main.ink` as `""` and read in `era2_japanese.ink`:
  - `"upland_forest"`, `"marsh"`, `"town_kin"`: a scene for each site.
  - `""` (no choice): the fallback scene ("The family keeps moving…").
- **Later consequences** (other scenes, or resources like food and trust per site) are written by the Narrative Designers. Any new ink variable must be agreed with them and the Lead Developer first.

## 6. Accessibility

Already in the code:

- Sites are focusable markers with `role="radio"`, `aria-checked`, and an `aria-label`.
- Enter or Space selects a site. The details panel uses `aria-live="polite"`.
- Trade-offs are shown as text, never by color alone. **Shelter here** is a real `<button>`.

Still to do:

- [ ] Arrow keys move between sites, as expected for a radio group. (Rizza: marker selection)
- [ ] Move focus to the Continue button when the mechanic finishes. (Dawn)
- [ ] If the map fails to load, show the sites as a plain list of buttons so the story can continue. (Dawn: logic; Rizza: layout)
- [ ] Touch targets of at least 44×44 px; current markers have `r="12"`. (Rizza)

## Ownership Split (PROPOSED: waiting for Rizza's confirmation)

Based on `docs/roles/mechanics-developer.md` and `docs/roles/map-developer.md`. The Lead Developer confirms the split.

| Part | Owner |
| --- | --- |
| Map SVG, loading and drawing the map, site markers, selected-state visuals | Rizza |
| `.sanctuary__*` styles in `css/components.css` | Rizza |
| Site `x` / `y` coordinates | Rizza |
| What happens after a site is selected: details panel, confirm logic, result | Dawn |
| Site `id`, `name`, `summary`, `factors`, and writing `sanctuary_choice` | Dawn |
| Story scenes that react to `sanctuary_choice` | Narrative Designers |

**Handoff point:** Rizza's marker calls `selectSite(site)` when the player selects it. From there, Dawn's logic takes over.
