// =============================================================
// Epilogue — present day
// Reflects the player's choices back to them. Ends the story.
// =============================================================

=== epilogue ===
~ current_era = "epilogue"
Epilogue # heading
The rain has stopped. The archive boxes are scanned, labeled, and stacked by the door.
Norhaya and Ramil read your catalog notes. # walk: table
{
// Thresholds raised from 5 and 3 on 2026-12-08 (Lead Developer), after the
// GEC110 scenes raised the highest score to 13 (Moro) and 10 (Manobo).
- understanding >= 8:
    You let them talk. # speaker: Ramil
    Ramil is already rewinding a tape.
    Most volunteers skip straight to the documents. # speaker: Ramil
- understanding >= 5:
    You are starting to hear the people behind the paperwork. # speaker: Norhaya
- else:
    There is more to hear. Come back. The boxes are not going anywhere. # speaker: Norhaya
}
Today, the 1997 Indigenous Peoples' Rights Act recognizes ancestral domain, and the Bangsamoro Autonomous Region was established in 2019. Both are part of a much longer story. # note
* What do you hope people take from all this? # speaker: {player_name}
    That we were here. That we decided things for ourselves, even when the papers said otherwise. # speaker: Ramil
* What is still missing? # speaker: {player_name}
    Norhaya points at the empty shelves.
    Most of it. The stories that were never written down. That is the next project. # speaker: Norhaya
-
Norhaya picks up her bag and stops at the door.
Same time next week{player_name != "You":, {player_name}}? # speaker: Norhaya
Thank you for playing this early prototype of MINSUPaladin. # note
-> END
