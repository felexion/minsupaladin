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
    Norhaya finds a copy of a letter in her family's papers. More than two hundred leaders in Lanao signed the original. It asks that the new constitution protect their religion and their customs.
    "Did the convention read it?" you ask.
    "No," Norhaya says. "It was never read there."
- else:
    Ramil holds up an old government form. Under "tribe" someone typed: non-Christian.
    "That's how the offices saw us," he says. "One word for everyone who was not Christian. In 1937 the office that handled those forms was closed."
}
* [Ask what the families hoped the vote would bring]
    ~ understanding += 1
    {
    - lens == "moro":
        "Some hoped for a real voice," Norhaya says. "Others said the vote only decided which outsiders would govern us. Both were in my family."
    - else:
        "I don't know yet," Ramil says. "The elders I have recorded never talk about voting. That is something to ask them." # speaker: Ramil
    }
* [Ask how the new government answered]
    {
    - lens == "moro":
        "With speeches about equality," Norhaya says. "Muslims and Christians, one people, one law. It sounded fair. It also meant the special rules that had protected some of our customs were repealed."
    - else:
        "Mostly it was busy with other things," Ramil says. "Roads, farms, settlers. We were not at the top of the list."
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
Norhaya unfolds a sample ballot. In the margin, someone has practiced writing a name in Arabic script. # speaker: Norhaya
"My great-grandfather could read and write," she says. "In Arabic script, not in English. At the convention, one delegate argued that the voting rules should not name particular languages, so that kind of reading would still count."
In September 1935, voters chose members of the new National Assembly. In Cotabato, one of the datus who had gone to the convention lost. Historians think many Moro voters turned away from candidates who were close to Christian Filipino politicians. # note
* [Ask who the family voted for]
    "My great-grandfather's brother explained it at dinner," Norhaya says. "He said the man who lost wanted to close our religious courts. 'He speaks well in Manila,' he said. 'But who is he speaking for?'"
    "Others in the family liked the man who lost. They said he knew how Manila works. They were outvoted, at least at that dinner."
* [Ask whether one vote could change anything]
    "Three men in the Assembly came from the Muslim provinces," Norhaya says. "Three voices, in a room full of others. The family knew that. They voted anyway."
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
"After this, the papers stopped calling my great-grandfather 'Datu,'" Norhaya says. "Everyone on the river still did."
"So what did the memo tell the officials to do?" Norhaya asks. # mechanic: check quezon_memo_1938
-> settlers

= settlers
1938 — New settlers in the valley # heading
The Commonwealth government promotes settlement in Mindanao. Trucks and boats bring families from other islands. # dossier: ca_141_1936
Some come under government plans. Many others come on their own and take up land along the new roads, sometimes before the surveyors arrive.
A new agency is set up to organize settlement in the valleys of Cotabato. # dossier: ca_441_1939
{
- lens == "moro":
    Norhaya reads a letter from her great-grandmother. Strangers are measuring the fields near the river, and nobody asked the datu.
    Her great-grandfather tried to file papers for the family's fields. The office was far away, the forms were strange, and the answer never came.
- else:
    Ramil plays another recording. "The surveyors came with chains and poles," the elder says. "They drew lines where we had none."
}
"The new laws did not start from nothing," Norhaya says. "They grew out of the old ones. Can you show the connection?" # speaker: Norhaya
You spread documents from both eras across the table. # mechanic: archive bridge_land_1903_1939
{
- archive_links >= 2:
    Ramil nods slowly. "That's the thread. The same rules, older and newer, deciding who owns the ground."
    ~ understanding += 1
- archive_links == 1:
    "That's part of it," Ramil says. "There's more in these boxes."
- else:
    "Keep looking," Ramil says. "Sometimes the connection only shows when you read the boxes side by side."
}
* [Ask how the families met the new settlers]
    ~ understanding += 1
    "Not as enemies, not always," Norhaya says. "Some traded. Some married. Some fought in court over the same field. It depends on whose story you read."
* [Ask what happened next]
    Ramil turns the page of the catalog. "Then the war came. It changed everything at once."
-
By late 1941 the radio carries news of attacks across the Pacific. # divider
-> era2_japanese
