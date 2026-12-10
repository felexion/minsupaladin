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
{lens == "moro": Norhaya|Ramil} taps the folder. "Before it goes back in the box, what did this act set rules for?" # mechanic: check act_926_1903
The years pass in the documents. Offices change names, and new laws pile on top of old ones. # divider
-> era1_american.attraction

// -------------------------------------------------------------
// DRAFT scenes from the GEC110 readings (added 2026-12-08, second pass).
// Source: Gowing, "Muslim-American Relations in the Philippines, 1899-1920"
// (GEC110 pp. 88-90): Carpenter appointed civilian governor in December 1913;
// the Moro Province reorganized as the Department of Mindanao and Sulu; the
// "policy of attraction": compulsory schools, pensionados sent to Manila and
// America, clinics, hundreds of kilometers of new roads and trails, and the
// Cotabato "agricultural colonies" where Muslim and Christian families farmed
// together "at least for a few years".
// TODO(research): confirm in gowing_1977 (the verification doc suggests p. 289
// for the colonies), and find when and where the Cotabato colonies were set up
// and why they ended. The reading does not say.
// TODO(research): check the phrase "policy of attraction" in the original.
// -------------------------------------------------------------

= attraction
1914 to 1920 — A new kind of government # heading
After 1913, a civilian governor replaced the army officers. The Moro Province became the Department of Mindanao and Sulu. The government called its new approach a "policy of attraction": more schools, roads, clinics, and farm programs. # note
{
- lens == "moro":
    -> era1_american.colony
- else:
    -> era1_american.trail
}

// Moro lens. The great-uncle, the neighbors, and the cousin are placeholders.
= colony
Norhaya lays out two photographs. One shows a row of small houses beside new rice fields. The other shows a young man in a borrowed suit. # speaker: Norhaya
"My great-grandfather's brother joined a government farm colony," she says. "Muslim and Christian families got plots side by side. They worked the same canal."
"And the young man?"
"His son. The government chose him as a pensionado, a student on a scholarship. He went to Manila to study."
Placeholder family, written for the game. The colonies and the scholarships are recorded for these years. # note
* [Ask how the families in the colony got along]
    ~ understanding += 1
    "Well enough, for a while," Norhaya says. "They shared tools at planting time. They argued about the water. Then they went home to different prayers and different food, and next morning they met at the canal again."
    "A report says Muslim and Christian families took part successfully, at least for a few years," she adds. "Only a few years. It does not say why it stopped. That is a question for the archive."
* [Ask what the family thought about the scholarship]
    "They were proud," Norhaya says. "And afraid. Some of the elders said he would come back a stranger. He came back speaking English, and he still knew every prayer his mother taught him."
    "The officials who sent him hoped he would change. The family hoped he would not change too much. Both got a little of what they wanted."
-
-> era1_american.schoolhouse

// Manobo lens. Gowing p. 90 says the new roads and trails "ended the isolation"
// of thousands of people, and that clinics brought medical care "within reach of
// nearly all the inhabitants". The scene asks the player to test that claim
// against memory. The elder's words are a placeholder.
// Tribal wards: Cotabato had 18 under the Moro Province (Gowing p. 88, Table 1;
// Rodil p. 94).
// TODO(research): find whether a road or trail reached the area where Ramil's
// community lives in these years. Do not name a place until it is sourced.
= trail
Ramil plays a short recording. The elder laughs before she speaks. # speaker: Ramil
"One year the government cut a trail along the river. Before that, we went down to the traders. After that, they came up to us. So did the officials, and then the teachers."
Under the Moro Province, Cotabato had been divided into eighteen tribal wards, each with a headman the government named. The new trails carried those offices farther into the hills. # note
Ramil opens a printed report from the same years. "Listen to this. It says the new clinics brought medical care within reach of nearly all the people."
Paraphrase of a government claim from these years, as reported by a historian. # note
* [Ask the elder how far the nearest clinic was]
    ~ understanding += 1
    Ramil asks her, and she answers at length. "Two days' walk," he translates. "If the river was low. Her mother went once, when her brother was sick. Most families used the medicines they already knew."
    "So 'within reach' depends on whose legs are walking," Ramil says.
* [Ask what the trail changed]
    "Salt got cheaper," Ramil translates. "Strangers got closer. Some families moved their houses away from the trail. Others moved closer to it, to trade."
    "Both are true," Ramil says. "That is why I record more than one elder."
-
-> era1_american.schoolhouse

// -------------------------------------------------------------
// DRAFT scenes from the GEC110 readings (added 2026-12-08).
// Sources and open checks: docs/research/verification-gec110-2026-12-08.md
// Page numbers are the GEC110 module's page numbers.
// -------------------------------------------------------------

= schoolhouse
{
- lens == "moro":
    -> era1_american.school_river
- else:
    -> era1_american.school_uplands
}

// Moro lens. Sources: Gowing, "Muslim-American Relations" (GEC110 pp. 87, 90):
// compulsory public schools under the Department of Mindanao and Sulu, and the
// fear that schools would teach Christian values. Gowing, "Moroland between the
// Jones Law and the Tydings-McDuffie Act" (GEC110 p. 104): complaints near Parang,
// 1923-24, including unpaid repair of school buildings.
= school_river
1923 — The schoolhouse roof # heading
Norhaya opens a thin bundle tied with string. On top is a note in her great-grandfather's hand. # speaker: Norhaya
"The school official came again. He says the men must repair the schoolhouse roof. He did not say who will pay us."
Placeholder letter, written for the game. It is based on complaints recorded near Parang in 1923 and 1924. # note
Under the note is a printed school report. It counts new schools and new pupils, and it says attendance is required.
* [Ask why the family kept the children home]
    ~ understanding += 1
    "They were afraid," Norhaya says. "Many families believed the school would teach the children a religion that was not ours. My great-grandfather wanted them to read. He did not want them taken away from who they were."
* [Read the school report first]
    The report is proud of its numbers. It does not mention the roof, or the men who fixed it without pay.
    "Documents are not neutral," Norhaya says. "Read who is counting, and what they leave out."
-
Near Parang, complaints like these piled up: the head tax, unpaid work on school buildings, and abuse by the Constabulary. In 1923 they became a year of armed conflict. Government forces ended it. The records say more than a hundred people died. # note
-> era1_american.petition

// Sources: Gowing, "Moroland between the Jones Law and the Tydings-McDuffie Act"
// (GEC110 pp. 103-104). Gumbay Piang's 1926 speech is PARAPHRASED from Gowing's
// quotation. TODO(research): check the speech against an original record
// before quoting any of it word for word.
= petition
1926 — A speech in the newspaper # heading
In 1916, a new American law promised that the Philippines would become independent once a stable government was in place. In the years after, more and more of the officials sent to Mindanao were Christian Filipinos. # dossier: jones_law_1916
Norhaya smooths out a newspaper clipping. "Gumbay Piang. The son of Datu Piang. He gave a speech in 1926."
Paraphrase: Piang warned that many Christian Filipino officials wanted to erase Moro ways, and that they wanted Mindanao's land for their own growth. # note
"Did everyone agree with him?" you ask.
* [Ask how the family saw the American officials]
    "They had fought the Americans, and lost," Norhaya says. "Some came to trust American promises more than they trusted the new officials from the north. That is a strange thing to feel about the people who defeated you."
* [Ask whether the datus spoke with one voice]
    ~ understanding += 1
    "Never," Norhaya says. "Some datus worked with the new officials and won offices. Many signed petitions asking to stay under American rule, or to be governed separately. Families argued about it at dinner."
-
Before you put the American-era folders back on the shelves, you check what you remember from them. # mechanic: review american
The years pass in the documents. The talk turns to independence, and to who will govern the south when it comes. # divider
-> bridge_1938

// Manobo lens. Source: Rodil, "Kabuuang Larawan ng Pagtutol sa Mindanaw at Sulu,
// 1903-1935" (GEC110 pp. 101-102), section on Cotabato, 1926-1927. Rodil says this
// is the only case in his survey with an Indigenous account: the testimony of a
// Manobo witness. The story below keeps only the school, the fear of jail, and the
// flight to the hills.
// Kept out until a consultant reviews them: the leader's name, the movement's name,
// its religious beliefs and practices, and the witness's name. TODO(research)
// TODO(research): The village in the source is in today's Pikit, Cotabato. Check
// that this fits where Ramil's community lives in the other eras.
= school_uplands
1920 — The village school # heading
Ramil finds a recording he labeled years ago: "School." He presses play. # speaker: Ramil
"An American school official started a new village near us," the elder says. "He built a school there. Every child had to go. Even young people of twenty had to start in the first grade."
"Some children stayed away. The official sent a policeman for one of our leaders and asked him why."
* [Ask why the children stayed away]
    ~ understanding += 1
    "They were afraid of the school," Ramil translates. "And then the parents were afraid too. The official said that if the children did not come, the parents would go to jail."
* [Ask what the official records say]
    Ramil opens a folder of copies. "The colonial report gives a leader's name, a number of followers, and the word 'uprising.' It does not say why the young people were hiding in the forest."
-
"So the young men hid in the forest," the elder goes on. "Close by. They came home at night to eat. Everyone knew where they were."
"Then a leader went up into the hills with his family, and many people followed him there. The villages with schools emptied out. Up in the hills there were too many people and too little food."
Ramil stops the tape. "The government called it a rebellion. Our elders also remember a cruel government that forced the children into school, jailed the parents, and made everyone pay the head tax." # speaker: Ramil
This scene follows Rodil's account of the 1926–1927 events in Cotabato. How the community remembers the leader and his teachings is left out until community consultants review it. # note
Before you put the American-era folders back on the shelves, you check what you remember from them. # mechanic: review american
The years pass in the documents. The talk turns to independence, and to who will govern the south when it comes. # divider
-> bridge_1938
