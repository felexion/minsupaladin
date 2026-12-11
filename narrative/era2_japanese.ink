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
// Source: Gowing, "The Japanese Occupation and Its After-Effects" (GEC110 pp. 115-116).
// Gowing prints "April 1941" for the Cotabato landing; that is a typo for 1942
// (see docs/research/sources-needed.md, Scene 2.1).
The occupiers hold Cotabato town and the new farm settlements in the south. Most of the interior is beyond their reach. There, guerrilla forces of both Muslims and Christians keep their own order.
{
- lens == "moro":
    -> era2_japanese.letters
- else:
    -> era2_japanese.recording
}

// Scene 2.1, Norhaya's path
= letters
Norhaya opens a folder of letters on the long table. # walk: table
My great-grandmother kept these in a small brass box. # speaker: Norhaya
// TODO(research): consultant review of the brass box (outline suggests a brass betel box). Marek has been asked to mention the box earlier in the story.
-> era2_japanese.two_answers

// DRAFT scene from the GEC110 readings (added 2026-12-08). Source: Gowing, "The
// Japanese Occupation and Its After-Effects" (GEC110 pp. 115-116): some Moro leaders
// cooperated with the occupiers, saying it was to ease their people's suffering, and
// voters later elected some of them anyway; most Moros supported the resistance.
// Placeholder elders. This does not change the outline's scenes 2.1-2.3
// (docs/narrative/outline-era2-epilogue.md).
= two_answers
Norhaya finds a page in her great-grandmother's hand, dated 1942. The elders of the family have met. They do not agree.
One elder will stay in town and work with the new officials.
If I refuse, they will burn houses. If I stay, I can protect some of us. # speaker: Elder who stays
Another will take her household inland, where the guerrillas are.
If we stay, we feed the occupiers. Inland, we feed our own. # speaker: Elder who goes inland
* [(Read what the elder who stays wrote)]
    ~ understanding += 1
    You read his words twice.
    He did not want the occupiers. He wanted his people to come through it alive. # speaker: Norhaya
* [(Read what the elder who goes inland wrote)]
    ~ understanding += 1
    You read her words twice.
    She was not looking for a fight. She was deciding whom her rice would feed. # speaker: Norhaya
-
People in my family still argue about this page. # speaker: Norhaya
Norhaya does not say which side she is on.
After the war, people still voted for some of the leaders who stayed. They understood why. # speaker: Norhaya
Placeholder elders, written for the game. The two choices follow patterns historians describe across Moro communities. # note
-> era2_japanese.neighbors

// DRAFT scene from the GEC110 readings (added 2026-12-08, second pass).
// Source: Gowing, "The Japanese Occupation and Its After-Effects" (GEC110 p. 116):
// in the first months, before guerrilla commands were organized, law and order
// collapsed; there were attacks on isolated Christian settlers and revenge on
// innocent Moros, and also "instances of Moros protecting Christian Filipinos
// from marauders" and Muslim-Christian cooperation "in the face of common suffering".
// Violence stays off-screen. The settler family and the letter are placeholders.
// It ties back to the settler and land-claim lines in bridge_1938.ink.
= neighbors
Under the elders' page is a second sheet, in the same hand.
In the first weeks, there was no law at all. Armed men raided the lonely farms. # speaker: Great-grandmother's letter
The settler family from the homestead by the road came to our house at night, with their children. We hid them in the rice store until the men had gone. # speaker: Great-grandmother's letter
Settlers? The same people who took up land near the river? # speaker: {player_name}
Maybe the same family. Maybe the ones on the next plot. She does not say. # speaker: Norhaya
* Did everyone in the house agree? # speaker: {player_name}
    ~ understanding += 1
    Norhaya reads on.
    My great-grandfather's cousin was angry. He still remembered the land claim that was never answered. # speaker: Norhaya
    But the children were frightened, and my great-grandmother opened the door. # speaker: Norhaya
    Norhaya puts the page down and is quiet for a while.
* What happened to the settler family? # speaker: {player_name}
    They stayed two days. Then they went back to their farm. # speaker: Norhaya
    After the war, one of their sons came to visit every year at harvest. # speaker: Norhaya
    That is all the letters say. # speaker: Norhaya
-
Historians record both sides of those first months. There were raids on isolated settlers and revenge on innocent people. There were also Moros who protected Christian settlers, and many cases of Muslims and Christians helping each other in the shared hardship. # note
Placeholder letter, written for the game. # note
Norhaya's great-grandmother wrote only a few lines more that year.
We are leaving the house by the river. We will send word when it is safe. # speaker: Great-grandmother's letter
-> era2_japanese.map

= map
Ramil leans over the folder.
Where would you have gone? Every place had its own risks. # speaker: Ramil
A hand-drawn map is tucked in the folder. Small marks show places where families took refuge. # dossier: sanctuary_sites_1942
You trace the marks with your finger and think about each one. # mechanic: sanctuary sanctuary_sites_1942
* [(Read the letters as if you were there) #at: table]
    -> era2_japanese.refuge

// Scene 2.1, Ramil's path
// Sanctuary Map: option (a), agreed with Dawn on 8 Dec. It needs a new dossier
// (upland_hosting_1942) and a confirmLabel field, both proposed only. Until they
// exist, this path has no map. See docs/mechanics/sanctuary-map.md.
= recording
Ramil puts a tape into the old recorder. # walk: recorder
I recorded this with an elder in the uplands. I will translate as she speaks. # speaker: Ramil
The elder speaks more slowly here.
Families from the lowland came up to us. We had little. We shared it. # speaker: Elder (recording)
Where would they all stay? Every house had its limits. # speaker: Ramil
* [(Listen as if you were there) #at: recorder]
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
* [(Share the rice with them)]
    ~ understanding += 1
    // PROPOSED, not added: ~ traded_box = true
    You divide the rice into smaller portions, and it runs out weeks early. Your mother takes the letters out of the brass box and trades the box to a farmer for rice. The letters stay with you.
* [(Keep the rice for the family)]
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
* [(Share the seed so the guests can eat now)]
    ~ understanding += 1
    // PROPOSED, not added: ~ shared_seed = true
    Everyone eats tonight. When the rains come there is less to plant, and the next harvest will be smaller for everyone in the house.
* [(Keep the seed and share what is left)]
    // PROPOSED, not added: shared_seed stays false
    You keep the seed and share the rest of the harvest. The meals get thinner for everyone. The fields are planted on time, but some of the guests leave to look for food farther away.
- -> era2_japanese.ending_1945

// Scenes 2.3a (Sending word) and 2.3b (The guerrillas) go here in the next draft.
= ending_1945
1945 # heading
// TODO(research): US landing at Parang, April 1945. Sources listed in docs/research/sources-needed.md. Not verified yet.
News comes up the river and down from the hills: the occupation is ending. People begin the slow walk home and count who is missing.
// DRAFT archive object from the GEC110 readings (added 2026-12-08, second pass).
// Source: Gowing, "The Japanese Occupation and Its After-Effects" (GEC110 p. 116):
// American submarines based in Australia supplied the guerrillas with emergency
// paper money ("emergency script") and arms.
// TODO(research): find which emergency notes circulated in Cotabato, and a
// catalogued example, before describing the note's design, issuer, or value.
{
- lens == "moro":
    Tucked between the last letters is a small, soft paper note. It is money, but not money from any bank your family used.
- else:
    In Ramil's folder of wartime papers is a small, soft paper note, kept flat inside a schoolbook.
}
Emergency money. Printed for the resistance during the war. # speaker: {lens == "moro": Norhaya|Ramil}
It came in by submarine, with other supplies. The guerrillas paid for what they needed with it. # speaker: {lens == "moro": Norhaya|Ramil}
Draft archive object. Guerrilla forces in Mindanao received emergency paper money by submarine. Which notes were used in Cotabato still needs a source. # note
* Why would someone keep this? # speaker: {player_name}
    ~ understanding += 1
    {lens == "moro": Norhaya|Ramil} turns the note over.
    After the war it was worth almost nothing. But someone kept it for eighty years. # speaker: {lens == "moro": Norhaya|Ramil}
    Maybe it was the wages for a season of carrying rice. Maybe it was proof they had been part of it. # speaker: {lens == "moro": Norhaya|Ramil}
* [(Add it to the catalog)]
    You write a label: Emergency paper money, wartime. Owner unknown. Find the source.
-
// Source: Gowing, "The Japanese Occupation and Its After-Effects" (GEC110 pp. 116-117).
After the war, Datu Salipada Pendatun, who had organized guerrilla forces in Cotabato, was appointed governor of the province. Back pay for recognized guerrillas brought cash to many families. Some used it for the pilgrimage to Mecca, and to build mosques and religious schools. # note
Before the last boxes go back on the shelves, you check what you remember from the Commonwealth and war years. # mechanic: review japanese
-> epilogue
