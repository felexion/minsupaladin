// =============================================================
// Era 2 — Japanese occupation (1942 – 1945)
// Non-combat: the player helps families shelter, share food,
// and carry messages. Violence stays off-screen and is
// referenced with care.
// DRAFT: verify events and places; review with consultants.
// Scenes follow docs/narrative/outline-era2-epilogue.md.
// The proposed variables in the outline (traded_box, shared_seed,
// sent_word, hosted_guerrillas) are NOT added. Comments marked
// PROPOSED show where a scene would set one.
// =============================================================

=== era2_japanese ===
~ current_era = "japanese"
1942 — Leaving home # heading
// TODO(research): Japanese landing at Parang and Cotabato, April 1942. Sources listed in docs/research/sources-needed.md. Not verified yet.
In April 1942, Japanese troops land at Parang and Cotabato. In the towns, people learn to keep their heads down and their voices low.
{
- lens == "moro":
    -> era2_japanese.letters
- else:
    -> era2_japanese.recording
}

// Scene 2.1, Norhaya's path
= letters
Norhaya opens a folder of letters on the long table. # walk: table
"My great-grandmother kept these in a small brass box," Norhaya says. # speaker: Norhaya
// TODO(research): consultant review of the brass box (outline suggests a brass betel box). Marek has been asked to mention the box earlier in the story.
The first letter has only a few lines. "We are leaving the house by the river. We will send word when it is safe."
"Where would you have gone?" Ramil asks. "Every place had its own risks." # speaker: Ramil
A hand-drawn map is tucked in the folder. Small marks show places where families took refuge. # dossier: sanctuary_sites_1942
You trace the marks with your finger and think about each one. # mechanic: sanctuary sanctuary_sites_1942
* [Read the letters as if you were there #at: table]
    -> era2_japanese.refuge

// Scene 2.1, Ramil's path
// Sanctuary Map: option (a), agreed with Dawn on 8 Dec. It needs a new dossier
// (upland_hosting_1942) and a confirmLabel field, both proposed only. Until they
// exist, this path has no map. See docs/mechanics/sanctuary-map.md.
= recording
Ramil puts a tape into the old recorder. # walk: recorder
"I recorded this with an elder in the uplands," Ramil says. "I translate as she speaks." # speaker: Ramil
The elder's recording slows down. "Families from the lowland came up to us. We had little. We shared it."
"Where would they all stay?" Ramil asks. "Every house had its limits." # speaker: Ramil
* [Listen as if you were there #at: recorder]
    -> era2_japanese.guests

// Scene 2.2a, Norhaya's path
= refuge
1942 to 1943 — Refuge # heading
You are the eldest child. Your mother wrote the letters, and she carries the brass box wrapped in cloth.
{
- sanctuary_choice == "upland_forest":
    // TODO(research): kin ties between lowland families and upland Manobo through trade and marriage. Needs a source and consultant review.
    You go up into the hills, where Manobo kin make room in their houses. Food is shared and scarce, but the forest hides the cooking smoke.
- sanctuary_choice == "marsh":
    // TODO(research): marsh refuge details (boats, guides, fish, rising water). Sources are partial.
    You go by boat into the marsh, behind someone who knows the way through the channels. There is fish to eat, but the water rises with every rain.
- sanctuary_choice == "town_kin":
    You stay in town with a cousin, hidden in a storeroom behind the house. There is food at the market, but the garrison is close and patrols pass every day.
- else:
    The family keeps moving and never stays anywhere for long.
}
// TODO(research): food shortage and barter in Cotabato, 1942 to 1943. Gowing 1980 (GEC110 module p. 117) supports a barter economy; details need sources.
By the second month the rice is almost gone. Then a family from your old street arrives with a sleeping child and a cooking pot, and nothing else.
Your mother looks at the sack, then at you.
* [Share the rice with them]
    ~ understanding += 1
    // PROPOSED, not added: ~ traded_box = true
    You divide the rice into smaller portions, and it runs out weeks early. Your mother takes the letters out of the brass box and trades the box to a farmer for rice. The letters stay with you.
* [Keep the rice for the family]
    // PROPOSED, not added: traded_box stays false
    You keep the rice, and the other family moves on the next morning. Weeks later, when a patrol comes near, no one sends word ahead. You leave at night with only what you can carry, and most of your things stay behind. Your mother keeps the brass box tucked inside her clothes.
- -> era2_japanese.ending_1945

// Scene 2.2b, Ramil's path
= guests
1942 to 1943 — Guests in the uplands # heading
// TODO(research): David 2019 (Silliman Journal 60:2, pp. 29 and 40) on evacuees reaching the Obo Monuvu uplands. Consultant review before any detail of upland life is added.
You are the eldest child in an upland family. Families from the lowland arrive in small groups, tired and carrying very little. Your family makes room.
// TODO(research): what upland families saved as seed. Do not name crops until sourced.
The harvest was small this year. In the corner of the house is the seed saved for the next planting.
Your father counts the guests, then the sacks.
* [Share the seed so the guests can eat now]
    ~ understanding += 1
    // PROPOSED, not added: ~ shared_seed = true
    Everyone eats tonight. When the rains come there is less to plant, and the next harvest will be smaller for everyone in the house.
* [Keep the seed and share what is left]
    // PROPOSED, not added: shared_seed stays false
    You keep the seed and share the rest of the harvest. The meals get thinner for everyone. The fields are planted on time, but some of the guests leave to look for food farther away.
- -> era2_japanese.ending_1945

// Scenes 2.3a (Sending word) and 2.3b (The guerrillas) go here in the next draft.
= ending_1945
1945 # heading
// TODO(research): US landing at Parang, April 1945. Sources listed in docs/research/sources-needed.md. Not verified yet.
News comes up the river and down from the hills: the occupation is ending. People begin the slow walk home and count who is missing.
-> epilogue