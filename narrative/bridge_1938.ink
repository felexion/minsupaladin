// =============================================================
// Cross-era bridge — Commonwealth period (1938 – 1941)
// Connects American-era land law to Commonwealth settlement
// policy, and sets up the occupation era.
// DRAFT: verify all acts and dates.
// =============================================================

=== bridge_1938 ===
~ current_era = "bridge"
1938 — New settlers in the valley # heading
The Commonwealth government promotes settlement in Mindanao. Trucks and boats bring families from other islands. # dossier: ca_141_1936
A new agency is set up to organize settlement in the valleys of Cotabato. # dossier: ca_441_1939
{
- lens == "moro":
    Norhaya reads a letter from her great-grandmother. Strangers are measuring the fields near the river, and nobody asked the datu.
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
