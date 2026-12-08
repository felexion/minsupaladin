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
    "You listened first," Ramil says. "That is rarer than you think."
- understanding >= 5:
    "You're starting to hear the voices under the paperwork," Norhaya says.
- else:
    "There's more to hear," Norhaya says. "Come back. The boxes aren't going anywhere."
}
Today, the 1997 Indigenous Peoples' Rights Act recognizes ancestral domain, and the Bangsamoro Autonomous Region was established in 2019. Both are part of a much longer story. # note
* [Ask what they hope people will take from the archive]
    "That we were here," Ramil says. "That we decided things for ourselves, even when the papers said otherwise."
* [Ask what is still missing]
    Norhaya gestures at the empty shelves. "Most of it. The stories that were never written down. That's the next project."
-
Thank you for playing this early prototype of MINSUPaladin. # note
-> END
