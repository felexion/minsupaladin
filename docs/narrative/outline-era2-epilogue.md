# Scene outline: Era 2 (1942–1945) and the present-day epilogue

Writer: Jeorge Elisha Aniel Llovit
Anchors: Edrian T. Yata
Reviewer: Marek John S. Balabat
Research approval: Edrian T. Yata

TODO(research) means Edrian still has to confirm it. The open research needs are tracked in docs/research/sources-needed.md. Specific source leads for each TODO have been sent to Edrian.

## Who the player is in Era 2 (proposal)

- Norhaya's path (lens "moro"): the player plays a young member of Norhaya's family. "The mother" is Norhaya's great-grandmother, who wrote "We will send word when it is safe."
- Ramil's path (lens "manobo"): the player listens to Ramil's recording of an upland elder who was young during the war. The player plays the elder as a young person, inside the memory.

How the switch happens (proposal): up to Scene 2.1 the player is the present-day volunteer reading the archive. After the Sanctuary Map, Norhaya (or Ramil) asks the player to step into the memory, for example: "Read it as if you were there." From Scene 2.2 on, the player chooses as the young family member. The epilogue returns to the present day.

Needs agreement with Marek and Philip.

## Variables

- Shared variables used: current_era, lens, understanding, sanctuary_choice
- New variables proposed (true or false):
  - Norhaya's path: traded_box, sent_word
  - Ramil's path: shared_seed, hosted_guerrillas
  - Need agreement with Marek and Philip before they go into main.ink. Option: use one pair of general names for both paths, since each path only uses its own pair.
- How they fit together:
  - Each new variable would be declared in main.ink with the default false. A path never sets the other path's variables, so they stay false.
  - The epilogue checks lens first, so it only reads the variables of the path the player took.
  - understanding goes up by the same amount on both paths: +1 for sharing (Scene 2.2a or 2.2b).
  - sanctuary_choice is used in Scenes 2.2a and 2.3a on Norhaya's path. On Ramil's path it depends on the map decision in Notes for review.
  - current_era is already set to "japanese" at the start of Era 2 and to "epilogue" at the start of the epilogue in the existing ink files.

## Era 2 (japanese)

### Scene 2.1: Leaving home

- Year: 1942
- Location: the family's house by the river, Cotabato province
- Historical anchor: Japanese forces landed at Cotabato and Parang on April 29, 1942. TODO(research): Edrian to confirm. For the brass betel box: CCP Encyclopedia of Philippine Art (1994), "Maguindanao", and the BARMM Pusaka booklet. TODO(research): consultant to check how the box is shown
- Characters: the player, the mother, Ramil (present day)
- What happens: The occupation reaches Cotabato. In the existing scene, the mother's letter says: "We are leaving the house by the river. We will send word when it is safe." The family leaves. The mother packs the brass betel box the family uses to offer betel to guests. The family's letters are kept inside it. It is one of the few things she takes.
- On Ramil's path: instead of the letter, the elder's recording says: "Families from the lowland came up to us. We had little. We shared it." The family stays in the uplands, and the brass betel box does not appear.
- Player choices: pick a place to hide on the Sanctuary Map (forest, marsh, or relatives in town)
- Mechanic: sanctuary sanctuary_sites_1942
- After the map: Norhaya (or Ramil) asks the player to step into the memory. From here the player is the young family member.
- Ink variables:
  - Reads: lens
  - Writes: sanctuary_choice

### Scene 2.2a: Refuge (Norhaya's path)

- Year: 1942–1943
- Location: the hiding place the player picked
- Historical anchor: Gowing 1980 (GEC110 module p. 117) says the Moro economy ran on barter until after the war. TODO(research): confirm families in Cotabato traded valuables for food
- Characters: the player, the mother, a neighbor family also in hiding
- What happens: Each hiding place has its own hardship (these match the factors in the sanctuary_sites_1942 dossier):
  - Forest: little food, but the trees hide the cooking smoke
  - Town: close to the market, but close to the patrols
  - Marsh: soldiers rarely come, but the family needs a boat and someone who knows the channels, food is mostly fish, and the rains raise the water over the dry ground. TODO(research): whether families hid in the marsh during the war
  Then food runs low, and the neighbor family asks for some rice.
- Player choices:
  1. Share the rice. The family's own rice runs out, so the mother trades the brass betel box for more. (Possible line: "The box once welcomed guests. Now it feeds them.") She keeps the letters, wrapped in cloth. Writes traded_box = true, understanding +1
  2. Keep the rice. Later a patrol is seen nearby and the family must leave that night. The neighbors do not help, so the family leaves on foot and loses some belongings. The mother keeps the brass betel box. Writes traded_box = false
- Ink variables:
  - Reads: sanctuary_choice
  - Writes: traded_box, understanding

### Scene 2.3a: Sending word (Norhaya's path)

- Year: 1943–1944
- Location: the hiding place and the path to the next valley
- Historical anchor: TODO(research): how families in Cotabato sent news to each other during the occupation
- Characters: the player, the mother, relatives in the next valley
- What happens: The relatives do not know if the family is alive. It is not safe yet, but the mother cannot wait. She writes a short note: we are alive. Someone has to carry it at night.
- Player choices:
  1. Carry the note. The relatives get the news, but a patrol is seen near the path on the way back. The family moves to a new place while the player is away. The player does not see them again until the war ends. Writes sent_word = true
  2. Stay with the family. The family stays together, but the relatives believe they all died. Writes sent_word = false
- Ink variables:
  - Reads: sanctuary_choice
  - Writes: sent_word
- Ending: the 1945 ending below.

## Era 2 on Ramil's path

Scene 2.1 is shared by both paths. On Ramil's path, the elder's recording says: "Families from the lowland came up to us. We had little. We shared it." On this path the family does not flee. Others come to them.

Main source for this path: K. A. G. David, Silliman Journal vol. 60 no. 2 (2019), pp. 15–53, on the war in Kidapawan. Page details have been sent to Edrian.

### Scene 2.2b: Guests in the uplands (Ramil's path)

- Year: 1942–1943
- Location: the family's upland home and fields
- Historical anchor: David 2019: evacuees came to Kidapawan (pp. 29, 40); the Japanese reached the uplands rarely (pp. 22–26). CCP Encyclopedia of Philippine Art (1994), "Manobo": lowlanders evacuated to the mountains during the war. TODO(research): Edrian to confirm, and the consultant to check what an upland family would save as seed
- Characters: the young elder (the player), the family, lowland families who arrive in the hills
- What happens: Lowland families arrive with almost nothing. The family shares its food. The choice is how much.
- Player choices:
  1. Share the seed crops too. Everyone eats through the season, but the seed saved for next year is gone, so next year's harvest is small. Writes shared_seed = true, understanding +1
  2. Keep the seed and share only what is left. Next year is safe, but the guests go hungry and some leave to look elsewhere. Writes shared_seed = false
- Ink variables:
  - Reads: lens
  - Writes: shared_seed (proposed), understanding

### Scene 2.3b: The guerrillas (Ramil's path)

- Year: 1943–1944
- Location: the family's upland home and the forest beyond it
- Historical anchor: David 2019, citing Manuel (1976): one upland community hosted guerrillas and soldiers, about a thousand people over three years (p. 28). Many Monuvu fled deeper into the woods to avoid forced labor (p. 26). TODO(research): Edrian to confirm
- Characters: the young elder (the player), the family, the elders, a group of guerrillas
- What happens: A group of guerrillas asks to stay. If shared_seed is true, food is already short, so hosting them costs more.
- Player choices:
  1. Let them stay. They guard the paths, but they eat a large share of the food. Later, soldiers come looking, and the family moves deeper into the forest and leaves its fields behind. Writes hosted_guerrillas = true
  2. Ask them to move deeper into the forest. The family stays hidden and keeps its fields, but some elders say it was wrong to turn them away, and the guerrillas go where food is harder to find. Writes hosted_guerrillas = false
- Ink variables:
  - Reads: shared_seed
  - Writes: hosted_guerrillas (proposed)
- Ending: the 1945 ending below.

## 1945 ending (both paths)

- Year: 1945
- Historical anchor: U.S. forces landed at Parang on April 17, 1945, after guerrillas had cleared the Japanese garrisons. TODO(research): Edrian to confirm
- What happens: The occupation ends. People walk home and count who is missing. On Norhaya's path, if sent_word is true, the mother finds the player again.

## Epilogue (present day)

### Scene E.1: The archive

- Year: present day
- Location: the community archive in Cotabato, same as the prologue
- Historical anchor: the closing note names IPRA (RA 8371, 1997) and the Bangsamoro region (RA 11054, ratified 2019). TODO(research): Edrian to confirm
- Characters: Norhaya, Ramil, the player
- What happens: The work is done. Norhaya and Ramil read the player's notes. Then the player finds what Era 2 left behind:
  - traded_box true: the letters, still wrapped in old cloth. The catalog says: "Brass betel box. Traded for rice, 1943."
  - traded_box false: the brass betel box, with the letters inside. Norhaya says her family still remembers the neighbors they turned away.
  - sent_word true: the relatives' reply to the note. It reached the family after the war.
  - sent_word false: a 1944 letter the relatives wrote to other kin, mourning the family. After the war, when they learned everyone was alive, the relatives gave it to the family.
- On Ramil's path, the player hears the end of the elder's recording instead:
  - shared_seed true: the elder remembers the hungry year that followed, and that no guest died of hunger.
  - shared_seed false: the elder remembers the guests who left and never came back.
  - hosted_guerrillas true: the elder remembers losing the fields, and that some of the guerrillas came back after the war to thank them.
  - hosted_guerrillas false: the elder remembers the argument among the elders, and that the family kept its fields.
- Player choices:
  1. Ask what they hope people will take from the archive. No variable change
  2. Ask what is still missing. No variable change
- Ink variables:
  - Reads: lens, understanding, traded_box, sent_word, shared_seed, hosted_guerrillas
  - Writes: current_era ("epilogue")

## Notes for review

- The brass betel box runs through all of Era 2: packed in 2.1, maybe traded in 2.2a, found or missing in the epilogue. Suggestion for Marek: mention the box in the prologue or Era 1 so it has history before Era 2.
- Ramil's path is planned in Scenes 2.2b and 2.3b, named like Marek's 1.0a and 1.0b. Each path looks back differently in the epilogue: Norhaya's path finds objects (letters, the box), Ramil's path hears a voice (the recording).
- For the consultant: the main source calls the Kidapawan community "Obo Monuvu", not "Manobo". The team should ask which name the game should use. Also check any hospitality details and place names on Ramil's path.
- Flow problem on Ramil's path: in Scene 2.1 the Sanctuary Map asks where "this family will shelter", but on Ramil's path the family stays home and takes in others. Ramil's line "Where would you have gone?" has the same problem on his own path. As written, the player picks a hiding place and then the next scene ignores it. Options: (a) on Ramil's path the map asks where the arriving families should stay, or (b) Ramil's path skips the map in 2.1 and uses it in Scene 2.3b, when the family moves deeper into the forest. Recommended: (a). If (a) is chosen, Ramil's path needs its own map dossier (the current sites are seen from the lowland family's side), and Scene 2.2b must read sanctuary_choice so the guests' location changes what happens. To decide with Philip and the Mechanics Developers.
- Decision (8 Dec, with Dawn): option (a). Ramil's path uses the Sanctuary Map in Scene 2.1 with a new dossier, upland_hosting_1942, and a "confirmLabel" field for "Take them in here". Both are proposed only and need the Lead Developer's approval (see docs/mechanics/sanctuary-map.md). Until they exist, the ink draft has no map on Ramil's path.
- Where Ramil's community lives should stay the same across eras. Era 1's uplands scene and the Era 2 source (Kidapawan, North Cotabato) may describe different groups. To decide with Marek, Edrian, and the consultant.
- For the writing stage: the outline sums up each consequence in one line. When the scenes are written in Ink, show them through a few lines of dialogue and detail, for example the neighbors' reaction when the family keeps the rice, the mother's response, and what the family leaves behind.
- This outline adds two fields to Marek's format: What happens (including the hiding place hardships) and a section on who the player is.

## Mechanic ideas

- Letter-writing in Scene 2.3a: the player helps the mother decide what the note says.
- More ideas are listed in docs/narrative/mechanic-ideas.md.
