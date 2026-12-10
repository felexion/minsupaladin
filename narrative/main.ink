// =============================================================
// MINSUPaladin — main story entry point
// -------------------------------------------------------------
// DRAFT NARRATIVE. Every historical statement must be checked
// against primary sources. Every portrayal of Maguindanaon and
// Cotabato Manobo life must be reviewed with community cultural
// consultants before release. Names below are placeholders.
//
// Tag conventions (see js/inkBridge.js):
//   # heading | # note | # divider
//   # speaker: Name                 the line is spoken: write only the words,
//                                   no quotation marks and no "says"
//   (no tag)                        an action or narration line
//   # dossier: <id>                 unlock a dossier
//   # mechanic: <name> <dossier_id> open decree | archive | sanctuary | check
//   # mechanic: review <era>        end-of-era review (american | japanese)
//   # walk: <target>                Explore mode: wait until the player walks to <target>
//   * [Choice text #at: <target>]    Explore mode: make this choice by walking to <target>
//                                   (only when every choice in the set has one)
//   Targets are listed in js/overworld/maps.js (norhaya, ramil, table, desk, ...).
// =============================================================

INCLUDE era1_american.ink
INCLUDE bridge_1938.ink
INCLUDE era2_japanese.ink
INCLUDE epilogue.ink

// ---- Shared state (js/main.js reads and writes these) ----
VAR current_era = "prologue"   // prologue | american | bridge | japanese | epilogue
VAR lens = ""                  // "moro" | "manobo": whose memories the player follows first
VAR understanding = 0          // goes up when the player listens instead of assuming
VAR decree_insight = 0         // Decree Analyzer score
VAR archive_links = 0          // Archival Bridge links supported by the archive
VAR sanctuary_choice = ""      // Sanctuary Map site id
VAR review_score = 0           // end-of-era review answers that matched the archive, both eras added up
VAR player_name = "You"        // the volunteer's name, from the sign-in sheet; "You" if skipped

// Dialogue style: a spoken line holds only the words and carries # speaker.
// Actions go on their own line with no tag, and use the character's name
// rather than "he" or "she". The player's own lines use # speaker: {player_name}.
// To address the player by name only when they gave one:
//   Take your time{player_name != "You":, {player_name}}.
// Keep that rare. Never use the name in the scenes where the player takes
// the place of a family member in the past (era 2, "You are the eldest child").

-> prologue

=== prologue ===
~ current_era = "prologue"
Prologue # heading
Cotabato, present day. It has been raining since morning. The community archive is one room, with a long table and too many boxes.
You signed up to help digitize the collection: letters, land surveys, photographs, and recorded interviews. Two people are already at the long table. # walk: table
Norhaya keeps a Maguindanaon family archive, passed down from her great-grandparents along the Pulangi river.
Ramil records the stories of Manobo elders in the uplands, so the young people will know them.
Norhaya looks up from a folder.
You're the volunteer{player_name != "You":, {player_name}}? Good. We need the help. # speaker: Norhaya
Our families lived beside each other for a long time. # speaker: Ramil
You'll find a lot of papers about us in these boxes. Not many written by us. # speaker: Ramil
So we start with the people. The documents can wait. # speaker: Norhaya
Placeholder characters. Final names and backstories will be set with community consultants. # note

* [(Begin with Norhaya's family on the Pulangi) #at: norhaya]
    ~ lens = "moro"
    Norhaya slides a folder of brittle papers across the table.
    Careful with the edges. They break easily. # speaker: Norhaya
* [(Begin with Ramil's recordings from the uplands) #at: ramil]
    ~ lens = "manobo"
    Ramil puts a tape in an old recorder and turns the volume up.
    She speaks quietly at the start. Wait a moment. # speaker: Ramil
- -> era1_american
