// =============================================================
// Cross-era bridge — Commonwealth period (1934 – 1941)
// Connects American-era land law to Commonwealth settlement
// policy, and sets up the occupation era.
// DRAFT: verify all acts and dates.
//
// The "ballot" stitch and the extra settler lines are DRAFT scenes from the
// GEC110 readings (added 2026-12-08). Sources: Gowing, "Moroland between the
// Jones Law and the Tydings-McDuffie Act" (GEC110 p. 105) and Gowing, "Moros
// under the Commonwealth Government" (GEC110 pp. 106-110). Checks still open:
// docs/research/verification-gec110-2026-12-08.md
// =============================================================

=== bridge_1938 ===
~ current_era = "bridge"
-> bridge_1938.ballot

= ballot
1934 — A first ballot # heading
In 1934, the United States Congress passed a law for Philippine independence. A Commonwealth government would run the country's own affairs until full independence in 1946. # dossier: tydings_mcduffie_1934
That July, voters chose delegates to write a constitution. Historians say it was the first time Moros took part in a nationwide vote. Cotabato elected two datus as delegates. # note
{
- lens == "moro":
    Norhaya finds a copy of a letter in her family's papers.
    More than two hundred leaders in Lanao signed the original. It asks the new constitution to protect their religion and their customs. # speaker: Norhaya
    Did the convention read it? # speaker: {player_name}
    No. It was never read there. # speaker: Norhaya
    Norhaya folds the copy along its old creases.
- else:
    Ramil holds up an old government form. Under "tribe" someone typed: non-Christian.
    That is how the offices saw us. One word for everyone who was not Christian. # speaker: Ramil
    In 1937 the office that handled those forms was closed. # speaker: Ramil
}
* What did people hope the vote would change? # speaker: {player_name}
    ~ understanding += 1
    {
    - lens == "moro":
        Some hoped for a real voice. Others said the vote only decided which outsiders would govern us. # speaker: Norhaya
        Both kinds of people were in my family. # speaker: Norhaya
    - else:
        I do not know yet. The elders I have recorded never talk about voting. # speaker: Ramil
        Ramil writes something in his notebook.
        I should ask them. # speaker: Ramil
    }
* How did the new government respond? # speaker: {player_name}
    {
    - lens == "moro":
        With speeches about equality. Muslims and Christians, one people, one law. # speaker: Norhaya
        It sounded fair. It also meant the special rules that had protected some of our customs were repealed. # speaker: Norhaya
    - else:
        Mostly it was busy with other things. Roads, farms, settlers. # speaker: Ramil
        We were not at the top of the list. # speaker: Ramil
    }
-
You add the 1934 law to the catalog. One line asks what it set up until independence. # mechanic: check tydings_mcduffie_1934
{lens == "moro": -> assembly_1935 | -> settlers}

// DRAFT scene from the GEC110 readings (added 2026-12-08, second pass).
// Source: Gowing, "Moros under the Commonwealth Government" (GEC110 p. 107):
// at the 1934 convention, Tomas Cabili argued against naming particular languages
// in the literacy rule for voting, fearing Arabic (which many Moros could read and
// write) would not count; Moros voted "with more enthusiasm" in the September 1935
// Assembly election; in Cotabato, Datu Sinsuat Balabaran defeated Datu Minandang
// Piang; Gowing suggests Moro voters rejected candidates tied to Christian Filipino
// politicians, and notes that Piang favored abolishing Muslim religious courts.
// Gowing says this only "is possible", so the scene keeps it as one family's view.
// TODO(research): check the 1935 Cotabato result and the literacy debate in the
// convention record or another source. The uncle is a placeholder.
= assembly_1935
1935 — The second vote # heading
Norhaya unfolds a sample ballot. In the margin, someone has practiced writing a name in Arabic script.
My great-grandfather could read and write. In Arabic script, not in English. # speaker: Norhaya
At the convention, one delegate argued that the voting rules should not name particular languages. Then that kind of reading would still count. # speaker: Norhaya
In September 1935, voters chose members of the new National Assembly. In Cotabato, one of the datus who had gone to the convention lost. Historians think many Moro voters turned away from candidates who were close to Christian Filipino politicians. # note
* Who did your family vote for? # speaker: {player_name}
    My great-grandfather's brother explained it at dinner. He said the man who lost wanted to close our religious courts. # speaker: Norhaya
    He said, "The man speaks well in Manila. But who is he speaking for?" # speaker: Norhaya
    Others in the family liked the man who lost. They said he knew how Manila works. # speaker: Norhaya
    They were outvoted. At least at that dinner. # speaker: Norhaya
* Could one vote really change anything? # speaker: {player_name}
    Three men in the Assembly came from the Muslim provinces. Three voices, in a room full of others. # speaker: Norhaya
    The family knew that. They voted anyway. # speaker: Norhaya
-
Placeholder family. The election result and the delegate's argument are recorded by historians and still need to be checked against the originals. # note
-> datu_title

// Source: Gowing, "Moros under the Commonwealth Government" (GEC110 pp. 109-110):
// Quezon's September 1938 memorandum, the end of official recognition of datu
// titles, and Moros who kept showing respect to their traditional leaders.
= datu_title
1938 — A title on paper # heading
Norhaya shows you a government memo copied by hand. # dossier: quezon_memo_1938
Paraphrase: Officials must deal directly with the common people. They should stop treating the datus as if they were part of the government. # note
After this, the papers stopped calling my great-grandfather "Datu." # speaker: Norhaya
Everyone on the river still did. # speaker: Norhaya
So what did the memo tell the officials to do? # speaker: Norhaya # mechanic: check quezon_memo_1938
-> settlers

= settlers
1938 — New settlers in the valley # heading
The Commonwealth government promotes settlement in Mindanao. Trucks and boats bring families from other islands. # dossier: ca_141_1936
Some come under government plans. Many others come on their own and take up land along the new roads, sometimes before the surveyors arrive.
A new agency is set up to organize settlement in the valleys of Cotabato. # dossier: ca_441_1939
{
- lens == "moro":
    Norhaya reads a letter from her great-grandmother.
    Strangers are measuring the fields near the river. Nobody asked the datu. # speaker: Great-grandmother's letter
    My great-grandfather tried to file papers for the family's fields. # speaker: Norhaya
    The office was far away. The forms were strange to him. The answer never came. # speaker: Norhaya
- else:
    Ramil plays another recording.
    The surveyors came with chains and poles. They drew lines where we had none. # speaker: Elder (recording)
}
The new laws did not start from nothing. They grew out of the old ones. # speaker: Norhaya
Can you show the connection? # speaker: Norhaya
You spread documents from both eras across the table. # mechanic: archive bridge_land_1903_1939
{
- archive_links >= 2:
    Ramil nods slowly.
    That is it. The old rules and the new ones, deciding who owns the ground. # speaker: Ramil
    ~ understanding += 1
- archive_links == 1:
    That is part of it. There is more in these boxes. # speaker: Ramil
- else:
    Keep looking. Sometimes you only see the connection when the boxes are side by side. # speaker: Ramil
}
* How did the families and the settlers get along? # speaker: {player_name}
    ~ understanding += 1
    Not as enemies. Not always. # speaker: Norhaya
    Some traded. Some married. Some fought in court over the same field. # speaker: Norhaya
    It depends on whose story you read. # speaker: Ramil
* What happened after that? # speaker: {player_name}
    Ramil turns the page of the catalog.
    Then the war came. # speaker: Ramil
-
By late 1941 the radio carries news of attacks across the Pacific. # divider
-> era2_japanese
