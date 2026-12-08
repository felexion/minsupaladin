# Story check against the GEC110 readings (2026-12-08)

This file checks the current story text against five readings from the GEC110 course module, and lists the new draft scenes built from them. It does **not** complete Gate 2 (source check) or Gate 3 (cultural review). These readings are secondary sources reproduced in a course module, so every fact used from them keeps a `TODO(research)` until a researcher confirms it in the original publication or a primary source. `"verified"` stays `false`.

Page numbers below are the module's printed page numbers.

## The five readings

| ID (see `bibliography.md`) | Reading | Module pages | Module's stated source |
| --- | --- | --- | --- |
| `gec110_gowing_relations` | Gowing, "Muslim–American Relations in the Philippines, 1899–1920" | 83–92 | `gowing_1977` (*Mandate in Moroland*) |
| `gec110_rodil_pagtutol` | Rodil, "Kabuuang Larawan ng Pagtutol sa Mindanaw at Sulu, 1903–1935" | 93–102 | Not stated. `TODO(research)` |
| `gec110_gowing_jones` | Gowing, "Moroland between the Jones Law and the Tydings-McDuffie Act" | 103–105 | `gowing_1977` (but see Conflicts) |
| `gec110_gowing_commonwealth` | Gowing, "Moros under the Commonwealth Government" | 106–110 | `gowing_1977` (but see Conflicts) |
| `gec110_gowing_japanese` and `gec110_jamboy_lanao` | Gowing, "The Japanese Occupation and Its After-Effects"; Jamboy, "The Resistance Movement and Unification" | 114–119 | Gowing, *Muslim Filipinos: Heritage and Horizon*; Jamboy in Lacar and Puno, eds. (1985) |

## 1. Current story: claim by claim

**Verdicts:** *Supported* = the readings say this. *Partly* = the readings support the general point but not the detail. *Not covered* = the readings don't address it (not an error, just still unsourced). *Problem* = the readings contradict it or the wording needs a change.

| Where | Claim in the story | Verdict | Evidence |
| --- | --- | --- | --- |
| `era1_american.ink` `pulangi` | 1899: Spanish garrisons leave, American soldiers replace them | Partly | Gowing: American military occupation of Moroland began May 1899 (p. 83). Nothing on Cotabato specifically. The existing `TODO(research)` for the Cotabato date stays. |
| `era1_american.ink` `pulangi` | Elders weigh what the newcomers want; "We will not rush" | Supported (as fiction) | Gowing: Muslim leaders believed their diplomacy kept the Americans out of their internal affairs (p. 84). Fits. |
| `era1_american.ink` `pulangi` | Rumor: Americans will "count every household" | Supported | The 1903 Census was begun during the military occupation, and Muslims saw it as unsettling (p. 84). |
| `era1_american.ink` `moro_province` | Moro Province (1903) governed by officials appointed from far away | Supported | Moro Province inaugurated July 1903; governor in Zamboanga down to datu headmen of tribal wards; higher offices held mostly by army officers; supervised from Manila (pp. 83, 86). |
| `era1_american.ink` `moro_province` | Norhaya: "Every office is appointed. None is chosen by the people it governs." | Supported | Selected Moro leaders were *given* limited authority as tribal-ward headmen under American supervision (p. 86), so even local offices were appointed. |
| `dossiers.json` `act_787_1903` c4 | Province raises revenue through taxes and fees (note asks which ones) | Supported | Cedula (head tax), later the road tax, vessel registration fees, import and export duties, property taxes in organized municipalities (p. 87). Can answer the clause note once checked in the act. |
| `era1_american.ink` `land` | Families did not file claims; land use did not fit title registration | Supported | Muslims resented the parceling out of land they had occupied but not tilled to outsiders (p. 87). Under the Commonwealth, Moros found land registration strange to communal ownership, and their papers met delay (p. 108). |
| `era1_american.ink` `land` (Manobo) | Gardens moved from slope to slope; hard to put on a survey map | Partly | Rodil: in Davao in 1906, Governor Bolton urged Tagakaolo, Manobo, Blaan and others to move to permanent coastal settlements and stop shifting cultivation (p. 94). That is Davao, not Cotabato. Fine as general context. Don't cite it for Cotabato. |
| `bridge_1938.ink` | Commonwealth promotes settlement in Mindanao; families come by truck and boat | Supported | Migration accelerated from 1936. It was partly government-planned, and many homesteaders came at their own expense along new roads, sometimes ahead of the surveyors. Lanao and Cotabato were affected most (p. 108). Quezon's June 16, 1936 address to the National Assembly (p. 108). |
| `bridge_1938.ink` (Moro) | Strangers measure the fields "and nobody asked the datu" | Supported | Quezon's September 1938 memo told officials to deal directly with ordinary people rather than through datus (p. 109). |
| `bridge_1938.ink` | "Some traded. Some married. Some fought in court…" | Not covered | Plausible framing. Gowing only says contact increased (p. 110). Keep it as dialogue. |
| `dossiers.json` `ca_441_1939` | Settlement in the Koronadal and Allah valleys | Supported (indirectly) | In the war, the Japanese held the agricultural colonies around Koronadal and Allah Valley (p. 116), so the settlements existed by 1942. |
| `era2_japanese.ink` | Occupying troops reach Cotabato in 1942 | Supported, with a typo in the source | Gowing prints "April 1941" (p. 115). That is a typo. The team already confirmed April 29, 1942 (see `sources-needed.md`, Scene 2.1). |
| `era2_japanese.ink` | In the towns, people keep their heads down | Supported | The Japanese occupation was limited to coastal towns and garrisons along main roads. Moros in occupied towns gave only "guarded, unenthusiastic obedience" (pp. 115–116). |
| `era2_japanese.ink` / `sanctuary_sites_1942` | Families take refuge inland; few patrols come far | Supported | Guerrilla forces of Muslims and Christians under Datu Salipada Pendatun and Datu Udtog Matalam controlled the vast interior of Cotabato (p. 116). Jamboy: the Japanese held only a few coastal towns and left about 95% of Mindanao's hinterland free (p. 119). |
| `era2_japanese.ink` "town_kin" | Town: close to the market and to the patrols | Supported | Same as above (p. 116). |
| `era2_japanese.ink` | 1945: the occupation ends | Not covered | No 1945 detail for Cotabato in the readings. The outline's Parang landing `TODO(research)` stays. |
| `epilogue.ink` | IPRA 1997; Bangsamoro region 2019 | Not covered | Outside these readings. The existing `TODO(research)` stays. |

**Problems found in the current story:** none. No statement in the current story is contradicted by the readings. The main gap is that almost nothing in the readings is specific to the **Cotabato Manobo** before 1926. Rodil counts 11 recorded clashes involving Manobo groups (p. 94), but details only the 1926–1927 Cotabato events.

## 2. Conflicts and errors inside the readings

Log these. Don't pick a side until the originals are checked.

1. **Wrong year (Gowing, p. 115):** "Cotabato and Lanao were invaded in April 1941." This should be 1942. Already handled.
2. **Missing digit (Gowing, p. 108):** "the existence (since 194) of a colony of Japanese agriculturists … in Davao." The year is cut off. `TODO(research)`
3. **Source label (pp. 103–110):** The module credits the Jones Law and Commonwealth readings to *Mandate in Moroland* (1977), which covers only 1899–1920. These readings cover 1916–1941 and cite Ralph Thomas. They probably come from a different Gowing work, possibly *Muslim Filipinos: Heritage and Horizon*. `TODO(research)`: confirm before citing page numbers.
4. **Elarth vs. Pershing (Rodil, p. 100):** On the Subanon events of 1909–1914, Elarth says Timuay leaders took part; Pershing says none did. Rodil leaves it open. Not used in the game.
5. **Quotations are not checked:** The module's quotations (McKinley, Pershing, Gumbay Piang, the 1934 Maranao letter, Quezon's speeches and memo, Alonto, the 1944 Japanese report) are second-hand and contain typing errors. **Paraphrase only.** Quote nothing until it is checked against the original.

## 3. New draft scenes (added to the ink)

All new text is labeled as draft. Placeholder characters and letters carry a `# note` that says so. Ink comments name the source for each scene.

| Scene | File and stitch | Lens | Built on | Dossier |
| --- | --- | --- | --- | --- |
| **1923, the schoolhouse roof.** A note about unpaid repairs to the school; a school report that leaves this out; fear that schools would teach another religion. The Parang conflict of 1923–24 is mentioned off-screen, in one factual note. | `era1_american` `school_river` | Moro | Gowing pp. 87, 90, 104–105 | — |
| **1926, a speech in the newspaper.** The Jones Law and Filipinization; Gumbay Piang's 1926 speech, paraphrased; datus split between cooperating and petitioning to stay under U.S. rule. | `era1_american` `petition` | Moro | Gowing pp. 103–104 | `jones_law_1916` (new) |
| **1920, the village school.** Compulsory schooling up to age 20, threat of jail for parents, young people hiding in the forest, a leader and followers going into the hills. | `era1_american` `school_uplands` | Manobo | Rodil pp. 101–102 | — |
| **1934, a first ballot.** Tydings-McDuffie; the July 1934 delegate election; the Lanao letter that was never read to the convention (Moro); "non-Christian" as an office label, and the bureau closed in 1937 (Manobo). | `bridge_1938` `ballot` | Both | Gowing pp. 105–109 | `tydings_mcduffie_1934` (new) |
| **1938, a title on paper.** Quezon's memo; the government stops recognizing datu titles while people on the river keep using them. | `bridge_1938` `datu_title` | Moro | Gowing pp. 109–110 | `quezon_memo_1938` (new) |
| Settler lines added: homesteaders ahead of surveyors; a land claim filed and never answered. | `bridge_1938` `settlers` | Both / Moro | Gowing p. 108 | — |
| **1942, two answers.** Two elders: one stays in town and works with the occupiers to protect people; one goes inland to the guerrillas. Both choices count as listening. | `era2_japanese` `two_answers` | Moro | Gowing pp. 115–116 | — |
| Context lines: the occupiers hold the town and the farm settlements, and mixed Muslim–Christian guerrilla forces hold the interior. After the war, Pendatun becomes governor and back pay funds the Hajj and mosques. | `era2_japanese` | Both | Gowing pp. 116–117 | — |

The Era 2 additions don't change Jeorge's outline (scenes 2.1–2.3 in `docs/narrative/outline-era2-epilogue.md`). The family letter line moved into `two_answers`, with the same wording.

### Gameplay impact

- The highest possible `understanding` rises from about 6 to 9 (Moro path) or 8 (Manobo path). The epilogue thresholds (5 and 3) are now easier to reach. Marek and Philip may want to raise them.
- Story checked by script: all 12 test paths (2 lenses × 2 choice patterns × 3 refuge sites) reach the end.

## 4. Decisions needed before these scenes leave draft

- **Consultant (Gate 3):** The Manobo school scene is drawn from Rodil's account, which rests on the testimony of a named Manobo witness. Until consultants decide, the scene leaves out the leader's name, the movement's name, its beliefs and practices, and the witness's name. Ask whether the community wants this story told at all, and how.
- **Place consistency:** Rodil's school village is in today's Pikit, Cotabato. Ramil's community is placed near Kidapawan in Era 2. Decide with Marek, Edrian, and the consultant whether one community covers both.
- **Naming real people:** The new text names public figures from scholarship only (Datu Piang, Gumbay Piang, Datu Salipada Pendatun) and only in archive commentary, never as speaking characters.
- **Loaded words:** "Rebellion" and "uprising" appear only as the colonial records' words, and a character questions them.

## 5. Second pass: the remaining leads, now drafted (2026-12-08)

All five leads from the first pass are now draft scenes. Same rules as section 3: placeholder people and letters carry a `# note`, ink comments name the source and page, and every fact keeps a `TODO(research)` until it is checked in the original. No dossiers were added, because Sam is the only one editing `data/dossiers.json` today. Proposed dossiers are listed below.

| Scene | File and stitch | Lens | Built on | Open checks |
| --- | --- | --- | --- | --- |
| **1914 to 1920, a new kind of government.** One shared note: the civilian Department of Mindanao and Sulu replaces the Moro Province; the "policy of attraction". | `era1_american` `attraction` | Both | Gowing pp. 88–90 | Check the phrase "policy of attraction" in the original. |
| **The colony fields and the pensionado.** A great-uncle farms in a government colony next to Christian families; his son goes to Manila on a scholarship. The family is proud and afraid. The report says the colonies worked "for a few years" and doesn't say why they stopped. | `era1_american` `colony` | Moro | Gowing p. 90 | Where and when the Cotabato colonies were set up and why they ended (`gowing_1977` p. 289?). |
| **The new trail.** A government trail brings traders, officials and teachers upriver. Cotabato's 18 tribal wards. The player checks a report's claim that clinics were "within reach of nearly all" against an elder's memory (two days' walk). | `era1_american` `trail` | Manobo | Gowing pp. 88, 90; Rodil p. 94 | Whether a road or trail reached Ramil's community's area. No place is named. |
| **1935, the second vote.** A sample ballot with Arabic-script practice; Tomas Cabili's argument at the convention that the literacy rule should not name languages; the September 1935 Assembly vote, in which Datu Minandang Piang lost in Cotabato. A family argues over why. | `bridge_1938` `assembly_1935` | Moro | Gowing p. 107 | Check the 1935 Cotabato result and the literacy debate in the convention record. Gowing only says his reading of the vote "is possible", so the scene presents it as one family's view. |
| **1942, the open door.** In the first lawless weeks, the family hides a settler family from raiders. A cousin still remembers the unanswered land claim from 1938. Violence stays off-screen. | `era2_japanese` `neighbors` | Moro | Gowing p. 116 | None beyond the reading itself. The letter is fiction. |
| **1945, emergency money.** A paper note printed for the resistance and brought in by submarine is found in the papers. | `era2_japanese` `ending_1945` | Both | Gowing p. 116 | Which emergency notes circulated in Cotabato. Find a catalogued example before describing the note's design, issuer or value. |

Real people are named only in ink comments, not in the player-facing text. The 1935 scene says "one of the datus who had gone to the convention" instead of naming Piang.

### Proposed dossiers (for Sam or the next PR into `dossiers.json`)

- `colonies_cotabato_1910s` (type `report`, era `american`): the government agricultural colonies in Cotabato. Source: Gowing p. 90, then `gowing_1977`.
- `emergency_currency_1942` (type `object`, era `japanese`): emergency paper money for the guerrillas. Source: Gowing p. 116. It needs a catalogued note first.
- **Type field:** neither `report` nor `object` is in the documented list (`decree`, `bridge`, `map`, `oral_history`, `photo`, `letter`…, in `docs/architecture.md`). Choose a type with the Lead Developer before adding either one, or use `photo` if a photograph of the item is used.

### Gameplay impact (second pass)

- Four of the new choices add `understanding` (colony, trail, neighbors, emergency money). Counting the Decree Analyzer and Archival Bridge bonuses, the highest possible score is now 13 on the Moro path and 10 on the Manobo path. The epilogue thresholds are still 5 and 3, so almost every player now gets the top ending. **Decided (Philip, 2026-12-08):** the thresholds in `epilogue.ink` are raised to 8 (top ending) and 5 (middle ending).
- The Moro path is longer than the Manobo path again. The readings have little that is specific to the Cotabato Manobo, so the Manobo path needs other sources (for example David 2019 for Era 2) more than it needs these readings.
- Story checked by script: every reachable ending for both lenses and all three refuge sites reaches the end of the story, with no ink runtime errors.
