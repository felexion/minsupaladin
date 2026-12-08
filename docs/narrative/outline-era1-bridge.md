# Scene outline: Era 1 (1899–1930s) and the 1938–1941 bridge

Writer: Marek John S. Balabat
Anchors: Sam Vincent N. Crisostomo
Reviewer: Jeorge Elisha Aniel Llovit

Scenes marked "existing" are already written in `narrative/era1_american.ink`. Anything without a source from Sam is marked `TODO(research): …`.

## Shared variables used

`current_era`, `lens`, `understanding`, `decree_insight`, `archive_links`

## Era 1 (american)

### Scene 1.0a: News on the river (existing, knot: pulangi)

- Year: 1899 (from the draft heading). TODO(research): verify the year
- Location: the Pulangi river, the house of a local datu
- Historical anchor: TODO(research): Spanish garrisons leave and news of the Americans reaches the Pulangi
- Characters: the elders, traders, Norhaya (narrating)
- Player choices:
  1. Listen to the elders' counsel. Writes `understanding` +1
  2. Ask what the traders have heard. No variable change
- Ink variables:
  - Reads: `lens` (plays only when `lens` is "moro")
  - Writes: `understanding`

### Scene 1.0b: The elder's recording (existing, knot: uplands)

- Year: 1899 (from the draft heading). TODO(research): verify the year
- Location: the uplands
- Historical anchor: TODO(research): how upland Manobo communities heard about the change in rule
- Characters: an upland elder (recorded voice), Ramil (translating)
- Player choices:
  1. Ask how the upland families heard the news. Writes `understanding` +1
  2. Ask whether anyone expected the change to reach the hills. No variable change
- Ink variables:
  - Reads: `lens` (plays only when `lens` is "manobo")
  - Writes: `understanding`

### Scene 1.1: The province on paper (existing, knot: moro_province)

- Year: 1903
- Location: the archive (present-day frame)
- Historical anchor: Act No. 787 (1903), which organized the Moro Province. Dossier: `act_787_1903`
- Characters: Norhaya, the player
- Player choices: the Decree Analyzer
- Mechanic: `decree act_787_1903`
- Ink variables:
  - Reads: `decree_insight`
  - Writes: `decree_insight` (through the mechanic), `understanding` +1 if `decree_insight` is 3 or more

### Scene 1.2: The land act (existing, knot: land)

- Year: 1903
- Location: the archive (present-day frame)
- Historical anchor: Act No. 926 (1903), on how public land is classified, sold, and titled. Dossier: `act_926_1903`
- Characters: Norhaya (when `lens` is "moro") or Ramil (when `lens` is "manobo")
- Player choices:
  1. Write down the question for the archive notes. Writes `understanding` +1
  2. Move on to the next box. No variable change
- Ink variables:
  - Reads: `lens`
  - Writes: `understanding`

### Scene 1.3: (new scene, title to come)

- Year:
- Location:
- Historical anchor: TODO(research):
- Characters:
- Player choices:
  1.
  2.
- Ink variables:
  - Reads:
  - Writes:

## Bridge (1938–1941)

### Scene B.1: New settlers in the valley (existing, knot: bridge_1938)

- Year: 1938 (from the draft heading). TODO(research): the heading says 1938 but the dossier id says 1939, confirm which is right
- Location: the valleys of Cotabato, seen through the archive
- Historical anchor: dossier `ca_441_1939` (by its id, Commonwealth Act No. 441 of 1939). TODO(research): confirm what the act did and that it set up the settlement agency in the scene
- Characters: Norhaya (when `lens` is "moro") or Ramil (when `lens` is "manobo"); Norhaya speaks to both paths
- Player choices:
  1. The Archival Bridge links the 1903 land act to the 1939 act
  2. Ask how the families met the new settlers. Writes `understanding` +1
  3. Ask what happened next. No variable change
- Mechanic: `archive bridge_land_1903_1939`
- Ink variables:
  - Reads: `lens`, `archive_links`
  - Writes: `archive_links` (through the mechanic), `understanding` +1 if `archive_links` is 2 or more, and +1 for choice 2

## Notes for review

- In Scenes 1.0a, 1.0b, and 1.2, the second choice changes no variable. The role guide asks that each choice change a variable or what the player sees later.
- Scene B.1 has the same pattern: "Ask what happened next" changes no variable.
- Scene B.1 heading says 1938, but the dossier is `ca_441_1939`. Sam to confirm the year.

## Mechanic ideas

-
