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
{
- lens == "moro":
    Norhaya's great-grandmother wrote only a few lines that year. "We are leaving the house by the river. We will send word when it is safe."
- else:
    The elder's recording slows down. "Families from the lowland came up to us. We had little. We shared it."
}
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
-> epilogue
