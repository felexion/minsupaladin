// =============================================================
// Era 1 — American colonial period (1899 – 1930s)
// DRAFT: verify all dates and acts against primary sources.
// =============================================================

=== era1_american ===
~ current_era = "american"
1899 — News on the river # heading
{
- lens == "moro":
    -> era1_american.pulangi
- else:
    -> era1_american.uplands
}

= pulangi
The Spanish garrisons are leaving. Traders coming up the Pulangi say new soldiers will take their place. They speak a different language and fly a different flag.
In the house of a local datu, the elders argue late into the night about what these strangers will want.
* [Listen to the elders' counsel]
    ~ understanding += 1
    They remember every power that came before: some wanted trade, some wanted souls, all wanted obedience. "We will see what this one wants," an elder says. "We will not rush."
* [Ask what the traders have heard]
    The traders bring rumors, not facts. One says the Americans will buy rice. Another says they will count every household.
- -> era1_american.moro_province

= uplands
The elder's voice on the recording is slow and careful.
"In my grandfather's time, the lowland people sent word that the Kastila were leaving and new foreigners were coming. Up here the swidden still had to be cleared, and the rice still had to be planted."
* [Ask how the upland families heard the news]
    ~ understanding += 1
    "Through trade," Ramil translates. "Forest goods went down to the river. Salt, cloth, and news came back up."
* [Ask whether anyone expected the change to reach the hills]
    "Not at first," Ramil says. "They thought the foreigners would stay by the sea."
- -> era1_american.moro_province

= moro_province
1903 — The province on paper # heading
A typed copy of a law arrives in the archive box, its edges spotted with mold. # dossier: act_787_1903
It organizes a "Moro Province" governed by officials appointed from far away. # note
Norhaya taps the page. "Read it carefully. Look at who it gives power to, and what it asks of the people." # speaker: Norhaya
You unfold the copy and read it clause by clause. # mechanic: decree act_787_1903
{
- decree_insight >= 3:
    "You see it," Norhaya says. "Every office is appointed. None is chosen by the people it governs."
    ~ understanding += 1
- else:
    "Read it again later," Norhaya says gently. "The silences in a law matter as much as its words."
}
-> era1_american.land

= land
That same year another act sets out how public land will be classified, sold, and titled. # dossier: act_926_1903
{
- lens == "moro":
    Norhaya's great-grandfather never filed a claim. Everyone already knew which fields his family worked. Why would anyone need a paper for that?
- else:
    Ramil is quiet for a moment. "Our gardens moved with the seasons, from slope to slope. How do you put that on a survey map?"
}
* [Write down the question for the archive notes]
    ~ understanding += 1
    You add a note to the catalog: Customary land use versus title registration. Find the sources.
* [Move on to the next box]
    You close the folder. The question stays with you anyway.
-
The years pass in the documents. Offices change names, and new laws pile on top of old ones. # divider
-> bridge_1938
