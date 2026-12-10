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
//   # speaker: Name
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

-> prologue

=== prologue ===
~ current_era = "prologue"
Prologue # heading
Cotabato, present day. Rain drums on the roof of a small community archive.
You volunteered to help digitize a collection of letters, land surveys, photographs, and recorded interviews. Two people are waiting for you at the long table. # walk: table
Norhaya keeps a Maguindanaon family archive passed down from her great-grandparents along the Pulangi river.
Ramil records the stories of Manobo elders in the uplands, so the young people will know them.
"Our families lived beside each other for a long time," Ramil says. "The documents say a lot about us. They rarely let us speak."
"So we start with the people," Norhaya says. "Then we read the documents."
Placeholder characters. Final names and backstories will be set with community consultants. # note

* [Begin with Norhaya's family on the Pulangi #at: norhaya]
    ~ lens = "moro"
    Norhaya slides a folder of brittle papers toward you.
* [Begin with Ramil's recordings from the uplands #at: ramil]
    ~ lens = "manobo"
    Ramil turns on an old recorder. An elder's voice fills the room.
- -> era1_american
