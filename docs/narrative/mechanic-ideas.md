# Mechanic ideas from the Era 2 and epilogue outline

Writer: Jeorge Elisha Aniel Llovit
Reviewer: Marek John S. Balabat
Buildability check: Charles Godwin P. Caas (Decree Analyzer), Aernel Asa E. Gloria (Archival Bridge), Dawn Justine P. Remiscal (Sanctuary Map)
Read first: docs/mechanics/decree-analyzer.md, docs/mechanics/sanctuary-map.md, docs/mechanics/archival-bridge.md

Every idea comes from a scene in docs/narrative/outline-era2-epilogue.md. These are proposals only. No new ink variables or dossier fields are added here; anything new is marked "proposed". Anything without a source is marked TODO(research).

## Summary

| Idea | Scene | Mechanic | Ink variable | Priority |
|---|---|---|---|---|
| 1. Where the guests stay | 2.1 (Ramil's path) | Existing: Sanctuary Map | sanctuary_choice | High |
| 2. Sharing the food | 2.2a and 2.2b | New: Rationing | understanding, plus proposed traded_box and shared_seed | High |
| 3. The note | 2.3a | New: Letter-writing | proposed sent_word | Low |
| 4. The land laws, then and now | Epilogue | Existing: Archival Bridge (multi-era chain) | archive_links, plus proposed archive_chain_found | High |
| 5. Reading IPRA | Epilogue | Existing: Decree Analyzer | decree_insight | Medium |
| 6. The elder's recording | Epilogue (Ramil's path) | New: Recording | understanding | Medium |

Priority shows which ideas the writer cares about most. It is not a build order; the Mechanics Developers and the Lead Developer decide what is buildable.

## 1. Where the guests stay

- Priority: High. Fixes the Sanctuary Map problem on Ramil's path (outline, Notes for review) with an existing mechanic.
- Scene: 2.1, Ramil's path (option (a) in the outline's Notes for review)
- Fits: existing Sanctuary Map
- What the player does: lowland families arrive in the uplands. The map shows places near the family's home where the guests could stay. The player compares the trade-offs and picks one.
- What it teaches: taking people in had costs too. This matches the Sanctuary Map's learning goal that ties between families shaped "who would take them in".
- Trade-off: a place close to the family's home is safer for the guests but strains the family's own food and space. A place farther away spares the family but leaves the guests more exposed.
- Ink variable: sanctuary_choice (existing). Scene 2.2b would read it so the guests' location changes what happens.
- Data needed: a new dossier, for example upland_hosting_1942 (proposed), type "map", with its own sites and factors (for example Space, Food nearby, Cover, Distance). Sites must stay general. TODO(research): sources for how upland families housed evacuees; consultant review before any site is named.
- For Dawn: the button label "Shelter here" would need a second wording for this dossier, for example "Take them in here". For Rizza: marker positions for the new sites.
- Alternative (option (b)): use the Sanctuary Map in Scene 2.3b instead, when the family moves deeper into the forest. Same dossier needs.

## 2. Sharing the food

- Priority: High. Sharing when there is not enough is the core trade-off of Era 2.
- Scene: 2.2a (Norhaya's path, rice) and 2.2b (Ramil's path, seed crops)
- Fits: new mechanic, Rationing. One mechanic could serve both paths.
- What the player does: the player has a small number of portions (for example 6) and divides them between "our family", "the guests" (or the neighbors), and on Ramil's path "save as seed". The story then shows the result.
- What it teaches: sharing in a shortage always took something from someone. There is no split that keeps everyone full.
- Trade-off: every portion given to the guests is one less for the family or for next year's planting.
- Ink variables:
  - understanding (existing): +1 if the player shares at least half with the guests, matching the outline
  - traded_box (proposed, Norhaya's path): true if the family's own share runs out
  - shared_seed (proposed, Ramil's path): true if any seed portion is given away
- Data needed: a new dossier per path, for example rationing_rice_1942 and rationing_seed_1942 (proposed), with the number of portions and the labels. TODO(research): Gowing 1980 (GEC110 p. 117) supports a barter economy, but how much a family had and what an upland family saved as seed need sources and consultant review.
- Question for the Mechanics Developers: is one new mechanic with two dossiers easier to build than two separate ones?

## 3. The note

- Priority: Low. A good story fit, but it needs the Lead Developer to allow a mechanic that runs without a dossier.
- Scene: 2.3a, Norhaya's path
- Fits: new mechanic, Letter-writing (this was the example in the Narrative Designer role guide)
- What the player does: the mother's note must be small enough to hide. The player picks 2 or 3 lines from about 6. Some lines comfort the relatives ("we are alive", "the children are well"). Some give useful news but would put the family in danger if the note were found ("we are by the river", "we need rice").
- What it teaches: wartime messages were short and risky, so much was never written down. This links to the epilogue line "The stories that were never written down".
- Trade-off: a safer note says less. A more useful note is more dangerous.
- Ink variable: sent_word (proposed) stays the player's choice to carry the note. A second proposed variable, for example note_risk (int), could count the risky lines and make the patrol on the way back more likely. Only if the team agrees.
- Data needed: the note lines are fiction, so they belong in the ink file, not in a dossier (dossiers are for real documents). This mechanic would need to run without a dossier id, which differs from the current interface. Question for the Lead Developer.
- TODO(research): how families in Cotabato sent news to each other during the occupation.

## 4. The land laws, then and now

- Priority: High. Uses an existing mechanic and connects the epilogue to Era 1.
- Scene: Epilogue
- Fits: existing Archival Bridge, using the "multi-era chain" feature in Aernel's design note (docs/mechanics/archival-bridge.md, section 2, step 4).
- What the player does: the player links the 1903 Public Land Act to Commonwealth Act 141 (1936), then extends the chain to IPRA (1997), and answers why the documents connect.
- What it teaches: the 1997 law did not appear from nothing. IPRA Section 12 names Commonwealth Act 141, which goes back to the 1903 land law the player read in Era 1. This matches the Archival Bridge's learning goal of seeing how policies connect across eras.
- Ink variables:
  - archive_links (existing): +1 for the bridge and +1 for extending it into a 3-era chain, as described in the design note
  - archive_chain_found (proposed in Aernel's design note, not added): the epilogue could react if the player completes the land-law chain, for example a line from Norhaya or Ramil
- Data needed, using the fields in Aernel's design note (all written and checked by the Historical Researchers):
  - a new document dossier for IPRA, for example ra_8371_1997 (proposed), with an excerpt from Section 12 that has been checked word for word
  - a chain entry with doc_ids in order: act_926_1903, ca_141_1936, ra_8371_1997, a link_type (for example "precedent"), a rationale_prompt with rationales, a synthesis_text, and a chain_synthesis_text
- Depends on: the first row of Aernel's link audit (act_926_1903 to ca_141_1936), which is still unconfirmed. If that link is not confirmed, this chain cannot be used.
- Sources: IPRA Section 12 names "Commonwealth Act 141, as amended" (checked against the text on Lawphil). TODO(research): Edrian to confirm the Act 926 to CA 141 link, including the Act 2874 (1919) step between them. This is part of Edrian's "Document link verification" item in sources-needed.md.
- If the team keeps the current two-column bridge instead: the same idea works with from: act_926_1903, ca_141_1936 and to: ra_8371_1997.

## 5. Reading IPRA

- Priority: Medium. Uses an existing mechanic, but the epilogue would then have two mechanics (with idea 4).
- Scene: Epilogue
- Fits: existing Decree Analyzer
- What the player does: the player reads a few paraphrased clauses of IPRA and sorts them into the four categories, the same way as Act No. 787 in Era 1.
- What it teaches: Act No. 787 (1903) had no clauses in "Grants or recognizes rights". IPRA (1997) does. The player sees the change for themselves.
- Ink variable: decree_insight (existing)
- Data needed: clauses for the ra_8371_1997 dossier (proposed), each starting with "Paraphrase:" and with a category and note. Only a Historical Researcher writes and checks them.
- Note from the Decree Analyzer design note: decree_insight adds up across every decree. If IPRA is analyzed, any later check needs a new threshold, or the proposed decree_clauses_read variable.

## 6. The elder's recording

- Priority: Medium. Gives Ramil's path its own moment, but ordinary ink choices could also do it.
- Scene: Epilogue, Ramil's path
- Fits: new mechanic, Recording
- What the player does: Ramil plays the end of the elder's recording. The player chooses which follow-up question Ramil asks and translates, and hears that part.
- What it teaches: an oral history is shaped by the questions asked and by translation. Listening carefully is a skill.
- Ink variable: understanding (existing), +1 for a question that asks about other people rather than about events
- Data needed: none if the lines stay in the ink file. The elder is fictional, so the recording must not be presented as a real oral history.
- Content rules: no Manobo language text, and no real recordings or names without documented consent (content guidelines, section 3).

## Notes for the team

- Ideas 1, 4 and 5 reuse existing mechanics. Ideas 2, 3 and 6 would be new.
- Ideas 2 and 3 need new ink variables, the same ones already proposed in the outline. Idea 4 uses archive_chain_found, which Aernel already proposed in his design note.
- Ideas 4 and 5 need the same new dossier (ra_8371_1997), so they could be planned together.
