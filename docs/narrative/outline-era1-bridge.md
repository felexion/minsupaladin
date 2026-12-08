# Scene outline: Era 1 (1899–1926) and the 1934–1941 bridge

Writer: Marek John S. Balabat
Anchors: Sam Vincent N. Crisostomo
Reviewer: Jeorge Elisha Aniel Llovit

Scenes marked "existing" are already written in `narrative/era1_american.ink` or `narrative/bridge_1938.ink`. The scenes marked "draft, 8 Dec" were added by the Lead Developer from the GEC110 readings (see `docs/research/handoff-gec110-2026-12-08.md` and `docs/research/verification-gec110-2026-12-08.md`). Page numbers are the GEC110 module's page numbers. Anything without a source from Sam is marked `TODO(research): …`.

## Shared variables used

`current_era`, `lens`, `understanding`, `decree_insight`, `archive_links`

Proposed variables: none.

## Era 1 (american)

### Scene 1.0a: News on the river (existing, stitch: pulangi)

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
- Explore: `# walk: norhaya`

### Scene 1.0b: The elder's recording (existing, stitch: uplands)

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
- Cultural review: the elder's lines use "Kastila" and mention swidden farming. Consultant review before this is final.
- Explore: `# walk: recorder`

### Scene 1.1: The province on paper (existing, stitch: moro_province)

- Year: 1903
- Location: the archive (present-day frame)
- Historical anchor: Act No. 787 (1 June 1903), which organized the Moro Province. Dossier: `act_787_1903`. TODO(research): Sam's clause check
- Characters: Norhaya, the player
- Player choices: the Decree Analyzer
- Mechanic: `decree act_787_1903`
- Ink variables:
  - Reads: `decree_insight`
  - Writes: `decree_insight` (through the mechanic), `understanding` +1 if `decree_insight` is 3 or more
- Explore: none needed. The Decree Analyzer walks the player to the desk.

### Scene 1.2: The land act (existing, stitch: land)

- Year: 1903
- Location: the archive (present-day frame)
- Historical anchor: Act No. 926 (7 October 1903), on how public land is classified, sold, and titled. Dossier: `act_926_1903`. TODO(research): Sam's clause check
- Characters: Norhaya (when `lens` is "moro") or Ramil (when `lens` is "manobo")
- Player choices:
  1. Write down the question for the archive notes. Writes `understanding` +1
  2. Move on to the next box. No variable change
- Ink variables:
  - Reads: `lens`
  - Writes: `understanding`
- Explore: `# walk: shelves`

### Scene 1.3: A new kind of government (draft, 8 Dec, stitch: attraction)

- Year: 1914 to 1920
- Location: the archive (present-day frame)
- Historical anchor: Gowing, "Muslim-American Relations" (GEC110 pp. 88–90): a civilian governor from December 1913, the Moro Province reorganized as the Department of Mindanao and Sulu, and the "policy of attraction" (schools, roads, clinics, farm programs). TODO(research): check the phrase "policy of attraction" in the original
- Characters: none (a note), then splits by `lens`
- Player choices: none
- Ink variables:
  - Reads: `lens` (Norhaya's path goes to 1.3a, Ramil's to 1.3b)
- Explore: none

### Scene 1.3a: The farm colony (draft, 8 Dec, stitch: colony)

- Year: 1914 to 1920
- Location: the archive; two photographs of a government farm colony and a pensionado
- Historical anchor: Gowing (GEC110 pp. 88–90): Cotabato "agricultural colonies" where Muslim and Christian families farmed together for a few years, and pensionados sent to study in Manila and America. TODO(research): when and where the colonies were set up and why they ended (the reading does not say)
- Characters: Norhaya; placeholders: her great-grandfather's brother, his son (the pensionado)
- Player choices:
  1. Ask how the families in the colony got along. Writes `understanding` +1
  2. Ask what the family thought about the scholarship. No variable change
- Ink variables:
  - Reads: `lens` (plays only when `lens` is "moro")
  - Writes: `understanding`
- Explore: `# walk: table`

### Scene 1.3b: The trail (draft, 8 Dec, stitch: trail)

- Year: 1914 to 1920
- Location: the uplands, through a recording and a printed report
- Historical anchor: Gowing (GEC110 p. 90) on new roads and trails and the claim that clinics reached nearly everyone; eighteen tribal wards in Cotabato under the Moro Province (Gowing p. 88, Table 1; Rodil p. 94). TODO(research): whether a road or trail reached the area where Ramil's community lives. Don't name a place until it is sourced
- Characters: the elder (recorded voice), Ramil (translating)
- Player choices:
  1. Ask the elder how far the nearest clinic was. Writes `understanding` +1
  2. Ask what the trail changed. No variable change
- Ink variables:
  - Reads: `lens` (plays only when `lens` is "manobo")
  - Writes: `understanding`
- Explore: `# walk: recorder`

### Scene 1.4a: The schoolhouse roof (draft, 8 Dec, stitch: school_river)

- Year: 1923
- Location: the archive; a note from Norhaya's great-grandfather and a printed school report
- Historical anchor: Gowing, "Muslim-American Relations" (GEC110 pp. 87, 90) on compulsory schools and the fear that schools would teach Christian values; Gowing, "Moroland between the Jones Law and the Tydings-McDuffie Act" (GEC110 pp. 104–105) on the unrest near Parang in 1923–24, including unpaid repair of school buildings, the cedula and Constabulary abuse, with 102 followers killed. TODO(research): check the figures in a second source
- Characters: Norhaya; placeholder: her great-grandfather (the note)
- Player choices:
  1. Ask why the family kept the children home. Writes `understanding` +1
  2. Read the school report first. No variable change
- Ink variables:
  - Reads: `lens` (plays only when `lens` is "moro")
  - Writes: `understanding`
- Explore: `# walk: boxes`

### Scene 1.4b: The village school (draft, 8 Dec, stitch: school_uplands)

- Year: 1920 (heading). See the notes: the source describes 1926–1927
- Location: the uplands, through a recording and a folder of copies
- Historical anchor: Rodil, "Kabuuang Larawan ng Pagtutol sa Mindanaw at Sulu, 1903–1935" (GEC110 pp. 101–102), section on Cotabato, 1926–1927
- Characters: the elder (recorded voice), Ramil (translating)
- Player choices:
  1. Ask why the children stayed away. Writes `understanding` +1
  2. Ask what the official records say. No variable change
- Ink variables:
  - Reads: `lens` (plays only when `lens` is "manobo")
  - Writes: `understanding`
- Cultural review: the leader's name, the movement's name, its beliefs and the witness's name are left out until a consultant reviews them. The village in the source is in today's Pikit. TODO(research): check that this fits where Ramil's community lives in the other eras
- Explore: `# walk: recorder`

### Scene 1.5: A speech in the newspaper (draft, 8 Dec, stitch: petition)

- Year: 1926
- Location: the archive; a newspaper clipping
- Historical anchor: the Jones Law (1916), dossier `jones_law_1916`; Gumbay Piang, younger son of Datu Piang, and his 1926 speech; Moro petitions to be governed separately or kept under American rule (Gowing, GEC110 pp. 103–104). The speech is paraphrased. TODO(research): exact date of the Jones Law from the act itself, and any record of the speech outside the module
- Characters: Norhaya, the player
- Player choices:
  1. Ask how the family saw the American officials. No variable change
  2. Ask whether the datus spoke with one voice. Writes `understanding` +1
- Ink variables:
  - Reads: `lens` (plays only when `lens` is "moro")
  - Writes: `understanding`
- Explore: `# walk: table`

## Bridge (Commonwealth, 1934–1941)

### Scene B.1: A first ballot (draft, 8 Dec, stitch: ballot)

- Year: 1934
- Location: the archive
- Historical anchor: the Tydings-McDuffie Act, dossier `tydings_mcduffie_1934`. GEC110 p. 105 says Congress passed it in May 1934. TODO(research): check the exact date against the act itself. The July 1934 delegate election was the first nationwide vote Moros took part in, and Cotabato elected Datu Minandang Piang and Datu Blah Sinsuat (Gowing, "Moros under the Commonwealth Government", GEC110 p. 106)
- Norhaya's path: a copy of the Lanao letter. In the reading it is dated 13 July 1934, signed by 200 Maranao leaders, sent to the Governor-General to pass on to the convention, and not read there (GEC110 pp. 106–107)
- Ramil's path: an old form marked "non-Christian". The Bureau of Non-Christian Tribes was gone by January 1937 (GEC110 p. 108)
- Characters: Norhaya or Ramil, the player
- Player choices:
  1. Ask what the families hoped the vote would bring. Writes `understanding` +1
  2. Ask how the new government answered. No variable change
- Ink variables:
  - Reads: `lens` (Norhaya's path goes on to B.2, Ramil's to B.4)
  - Writes: `understanding`
- Explore: `# walk: shelves`

### Scene B.2: The second vote (draft, 8 Dec, stitch: assembly_1935)

- Year: 1935
- Location: the archive; a sample ballot with Arabic script in the margin
- Historical anchor: Gowing (GEC110 p. 107): Tomas Cabili argued at the convention against naming particular languages in the literacy rule, fearing Arabic would not count; Moros voted with more enthusiasm in the September 1935 Assembly election; in Cotabato, Datu Sinsuat Balabaran defeated Datu Minandang Piang; three assemblymen came from the Moro provinces. TODO(research): check the result and the literacy debate in the convention record or another source
- Characters: Norhaya; placeholder: her great-grandfather's brother
- Player choices:
  1. Ask who the family voted for. No variable change
  2. Ask whether one vote could change anything. No variable change
- Ink variables:
  - Reads: `lens` (plays only when `lens` is "moro")
  - Writes: none
- Explore: `# walk: table`

### Scene B.3: A title on paper (draft, 8 Dec, stitch: datu_title)

- Year: 1938
- Location: the archive; a hand copy of a government memo
- Historical anchor: Quezon's memorandum to the Secretary of the Interior, September 1938, which ended official recognition of datu titles. Dossier `quezon_memo_1938` (Gowing, GEC110 pp. 109–110). The memo is paraphrased. TODO(research): find the original
- Characters: Norhaya
- Player choices: none
- Ink variables:
  - Reads: none (reached only from B.2, Norhaya's path)
- Explore: `# walk: desk`

### Scene B.4: New settlers in the valley (existing, stitch: settlers)

- Year: 1938 (from the draft heading). TODO(research): the heading says 1938 but the dossier id says 1939, confirm which is right
- Location: the valleys of Cotabato, seen through the archive
- Historical anchor: dossiers `ca_141_1936` and `ca_441_1939` (Commonwealth Act No. 441, 3 June 1939, which created the National Land Settlement Administration). TODO(research): confirm that this is the settlement agency in the scene
- Characters: Norhaya (when `lens` is "moro") or Ramil (when `lens` is "manobo"); Norhaya asks for the bridge on both paths, Ramil reacts to the result
- Player choices:
  1. The Archival Bridge links the 1903 land act to the 1936 and 1939 acts
  2. Ask how the families met the new settlers. Writes `understanding` +1
  3. Ask what happened next. No variable change
- Mechanic: `archive bridge_land_1903_1939`
- Ink variables:
  - Reads: `lens`, `archive_links`
  - Writes: `archive_links` (through the mechanic), `understanding` +1 if `archive_links` is 2 or more, and +1 for choice 2
- Link audit: Edrian's check (PR #42) found that Act 926 and CA 441 have no direct link, and that Act 926 reaches CA 141 only through Act 2874 (1919). The links in the bridge dossier may change (see `docs/mechanics/archival-bridge.md`)
- Hand-off to Era 2: the great-grandmother's letter here could come out of the small brass box that Era 2 introduces, so the player sees the box before 1942 (Jeorge's suggestion)
- Explore: none needed. The Archival Bridge walks the player to the table.

## Proposed targets

None. Every scene uses existing targets.

## Notes for review

- In Scenes 1.0a, 1.0b, 1.2, 1.3a, 1.3b, 1.4a, 1.4b, 1.5 and B.1, one choice changes no variable. In B.2 neither choice does. The role guide asks that each choice change a variable or what the player sees later.
- Scene B.4 has the same pattern: "Ask what happened next" changes no variable.
- Scene B.4 heading says 1938, but the dossier is `ca_441_1939`. Sam to confirm the year.
- Scene 1.4b heading says 1920, but its note says the scene follows Rodil's account of 1926–1927. Either change the heading or the note.
- Scene B.1: the game says "more than two hundred leaders" signed the Lanao letter. The reading says 200. Suggest "two hundred".
- Path order. Norhaya: 1899, 1903, 1914–1920, 1923, 1926, 1934, 1935, 1938 (title), 1938 (settlers). Ramil: 1899, 1903, 1914–1920, 1920, 1934, 1938 (settlers). Ramil's path has no 1935 or datu scene.
- Epilogue thresholds: the new scenes raise the highest possible `understanding` (the handoff says from about 6 to 8–9). The epilogue checks 5 and 3. To decide with Jeorge whether to raise them.
- The new stitches have no `# walk:` tags yet. The Explore lines above are suggestions. Nobody has checked the new scenes in Explore mode.
- Era 1 elder and Era 2 elder: Jeorge asks whether the elder on Ramil's recordings is the same person in both eras. If yes, she could be the child in scene 2.2b.
- Characters use role labels. The cast list (`docs/narrative/cast.md`) will link each role to a scene here.

## Mechanic ideas

- None new. Era 1 uses the Decree Analyzer (1.1) and the bridge uses the Archival Bridge (B.4).
