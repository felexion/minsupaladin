// =============================================================
// Era 2 — Japanese occupation (1942 – 1945)
// Non-combat: the player helps families shelter, share food,
// and carry messages. Violence stays off-screen and is
// referenced with care.
// DRAFT: verify events and places; review with consultants.
// =============================================================

=== era2_japanese ===
~ current_era = "japanese"
1942 — Leaving home # heading
Occupying troops reach Cotabato in 1942. In the towns, people learn to keep their heads down and their voices low.
// Source: Gowing, "The Japanese Occupation and Its After-Effects" (GEC110 pp. 115-116).
// Gowing prints "April 1941" for the Cotabato landing; that is a typo for 1942
// (see docs/research/sources-needed.md, Scene 2.1).
The occupiers hold Cotabato town and the new farm settlements in the south. Most of the interior is beyond their reach. There, guerrilla forces of both Muslims and Christians keep their own order.
{
- lens == "moro":
    -> era2_japanese.two_answers
- else:
    The elder's recording slows down. "Families from the lowland came up to us. We had little. We shared it."
}
-> era2_japanese.map

// DRAFT scene from the GEC110 readings (added 2026-12-08). Source: Gowing, "The
// Japanese Occupation and Its After-Effects" (GEC110 pp. 115-116): some Moro leaders
// cooperated with the occupiers, saying it was to ease their people's suffering, and
// voters later elected some of them anyway; most Moros supported the resistance.
// Placeholder elders. This does not change the outline's scenes 2.1-2.3
// (docs/narrative/outline-era2-epilogue.md).
= two_answers
Norhaya finds a page in her great-grandmother's hand, dated 1942. The elders of the family have met. They do not agree. # speaker: Norhaya
One elder will stay in town and work with the new officials. "If I refuse, they will burn houses," he says. "If I stay, I can protect some of us."
Another will take her household inland, where the guerrillas are. "If we stay, we feed the occupiers," she says. "Inland, we feed our own."
* [Listen to the elder who stays in town]
    ~ understanding += 1
    You read his words twice. He is not choosing the occupiers. He is choosing which risk his people can survive.
* [Listen to the elder who goes inland]
    ~ understanding += 1
    You read her words twice. She is not choosing a fight. She is choosing whom her rice will feed.
-
"After the war, people still voted for some of the leaders who stayed," Norhaya says. "They understood why. That is not the story people expect."
Placeholder elders, written for the game. The two choices follow patterns historians describe across Moro communities. # note
Norhaya's great-grandmother wrote only a few lines more that year. "We are leaving the house by the river. We will send word when it is safe."
-> era2_japanese.map

= map
"Where would you have gone?" Ramil asks. "Every place had its own risks." # speaker: Ramil
A hand-drawn map is tucked in the folder. Small marks show places where families took refuge. # dossier: sanctuary_sites_1942
You trace the marks with your finger and think about each one. # mechanic: sanctuary sanctuary_sites_1942
-> era2_japanese.refuge

= refuge
{
- sanctuary_choice == "upland_forest":
    In the hills, Manobo kin make room in their houses. Food is scarce, but the forest hides the cooking smoke.
- sanctuary_choice == "marsh":
    In the marshland, families move by boat between floating gardens. Soldiers rarely come this far into the reeds.
- sanctuary_choice == "town_kin":
    In town, a cousin hides the family in a storeroom. They are close to the market, and close to the patrols.
- else:
    The family keeps moving and never stays anywhere for long.
}
* [Help share the rice stores between households]
    ~ understanding += 1
    The rice runs low for everyone at once. Sharing it is the only way anyone gets through the season.
* [Carry a message to relatives in the next valley]
    You walk at night on paths the elders taught you. The message is short: we are alive.
-
1945 # heading
News comes up the river and down from the hills: the occupation is ending. People begin the slow walk home and count who is missing.
// Source: Gowing, "The Japanese Occupation and Its After-Effects" (GEC110 pp. 116-117).
After the war, Datu Salipada Pendatun, who had organized guerrilla forces in Cotabato, was appointed governor of the province. Back pay for recognized guerrillas brought cash to many families. Some used it for the pilgrimage to Mecca, and to build mosques and religious schools. # note
-> epilogue
