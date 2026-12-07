# The two guides: Norhaya and Ramil (draft backstories)

**Status:** Draft proposal for team and consultant review. Nothing here is final.

Norhaya and Ramil are **fictional placeholder characters**. The prologue says so: their final names and backstories will be set with community consultants. This page gives writers something consistent to work from until then. It follows [`docs/content-guidelines.md`](../content-guidelines.md):

- Everything below is invented, and none of it is presented as documented fact.
- It describes only present-day, everyday details: jobs, personalities, how the two work. It does **not** describe Maguindanaon or Manobo customs, beliefs, ceremonies, kinship terms or language. Where a backstory would need those, it says `TODO(consultant)` instead.
- No historical claim is added. Where one would be needed, it says `TODO(research)`.

If Marek's cast doc (`docs/narrative/cast.md`) lands, this page should be merged into it or linked from it.

## 1. What the story already says

These details are already in the ink, so any backstory has to fit them.

| Detail | Where |
| --- | --- |
| Norhaya keeps a Maguindanaon family archive passed down from her great-grandparents along the Pulangi river. | `main.ink` prologue |
| Ramil records the stories of Manobo elders in the uplands, so young people will know them. | `main.ink` prologue |
| Ramil speaks of "our families" and "our gardens", so he is Manobo himself. | `main.ink`, `era1_american.ink` (`land`) |
| Ramil translates the elders' recordings for the player. | `era1_american.ink` (`uplands`) |
| Norhaya's great-grandfather never filed a land claim. Everyone knew which fields his family worked. | `era1_american.ink` (`land`) |
| Norhaya has a letter from her great-grandmother about surveyors measuring fields near the river. | `bridge_1938.ink` |
| Norhaya's great-grandmother wrote only a few lines in 1942: the family was leaving the house by the river. | `era2_japanese.ink` |
| Norhaya reads documents closely and teaches by asking questions. Ramil connects the pieces and encourages. | All eras |
| At the end, Norhaya says the next project is "the stories that were never written down". | `epilogue.ink` |

## 2. Norhaya

**One line:** She knows her family through paper, and is learning what the paper leaves out.

### Present day (invented)
- In her mid-30s. *Fits a great-grandmother who was an adult around 1938–1942.*
- Teaches history at a public high school in Cotabato. She volunteers at the archive on weekends. *Proposal; a teacher fits how she guides the player with questions.*
- She inherited the family papers from an aunt who kept them in a locked trunk. Until recently she had read only a few of them.
- She is organized, precise and patient. She labels everything, and she hates seeing a document lifted out of its context.

### Her connection to the documents
- The family papers are personal to her. Letters from her great-grandmother are not "sources" to her. They are a relative's voice.
- Her great-grandfather never filed a land claim. She grew up hearing that as a story of confidence ("everyone knew the fields were ours"). Reading the land laws in the archive, she starts to see it as a story of loss too.
- `TODO(consultant):` the family's standing in the community, whether it is connected to the datu household mentioned in Era 1, and how the papers were kept and passed down. None of these should be decided without consultants.

### What she wants, and her conflict
- **Wants:** to prove her family was here, with the archive's own documents.
- **Conflict:** her family's papers are private memory. Putting them in a public archive means strangers will read her great-grandmother's words. She keeps asking herself who has the right to decide that.
- **Arc:** at first she trusts documents because they are evidence. Over the story she learns that the documents' silences matter too, which is the line she already says to the player. By the epilogue, she turns toward the stories that were never written down. That makes her and Ramil's work one project.

### How she talks
- Short, careful sentences. She asks the player to read a document again rather than telling them the answer.
- She is warm, but gets sharp when a document is misread.
- Lines already in the game that set her voice: "The silences in a law matter as much as its words." "So we start with the people. Then we read the documents."

## 3. Ramil

**One line:** He knows his community through voices, and is afraid the voices will go quiet.

### Present day (invented)
- In his mid-20s. *Fits an elder whose grandfather heard the 1899 news.*
- Studies development communication at a college in the region. He records interviews on his phone, and plays older tapes on the recorder in the archive. *Proposal.*
- He grew up in the uplands and moved to the lowlands for school. He goes home whenever he can to record.
- He is quiet, observant and funny once he trusts someone. He listens far more than he talks.

### His connection to the recordings
- He translates the elders for the player. He knows translation loses things, and he says so.
- `TODO(consultant):` which elders he records, his relationship to them, the language he translates from, the protocols for recording elders, and what may or may not be shared. None of this should be written without consultants, and real recordings need documented consent (content guidelines, rule 4).

### What he wants, and his conflict
- **Wants:** to save the elders' stories before they are lost, so young people will know them.
- **Conflict:** a recording freezes a story that used to change with each telling and each listener. He worries that "saving" the stories also changes them. He also worries about who will listen to them, and who will own them.
- **Arc:** at first he is focused on urgency: record everything, now. Over the story, working beside Norhaya's documents, he sees that the recordings and the papers answer each other. The epilogue line "That we decided things for ourselves, even when the papers said otherwise" is the point he reaches.

### How he talks
- Few words, often a quiet observation that ties things together.
- He uses "we" and "our" when he speaks for his community, and stops to let the elder's words land.
- Lines already in the game that set his voice: "That's the thread." "The documents say a lot about us. They rarely let us speak."

## 4. The two together

- **How they met (invented):** both started volunteering at the archive in the same year, on the same project to digitize donated collections. *Proposal.*
- **Why they work well:** she brings paper and he brings voices. Each fills the other's gaps, and the player watches that happen.
- **Where they differ:** what counts as proof. She trusts what is written down. He trusts what is remembered. The bridge-era line "It depends on whose story you read" is where that tension surfaces.
- **Rule for writers:** they disagree respectfully and never compete over whose community suffered more. Neither one speaks for the other's community.

## 5. Ideas for using this in the game

These are proposals. Anything that adds an ink tag, variable or file needs Lead Developer approval and a [contracts](../architecture.md#contracts) update.

1. **Talking between scenes (Explore mode).** In the overworld, talking to a guide outside a story beat now gives one fixed placeholder line (`js/overworld/maps.js`). That could become a short ink knot per guide, with a few lines per era drawn from this page. *Needs a small hook in `main.js`/`world.js`.*
2. **Personal objects in the archive.** Norhaya's folder on the long table, or Ramil's box of tapes by the recorder, could show a short personal memory when the player inspects them. These would be fictional, and not dossiers.
3. **A consent choice near the end.** Norhaya decides whether her family's letters go into the public collection. The player helps her think it through, and there's no right answer. This fits the game's theme of listening, and the guidelines' rule on consent.
4. **What the guides say back to you.** The epilogue already reacts to `understanding`. Each guide could also remember one choice the player made in "their" path, for example whether you asked about the traders or listened to the elders.

## 6. Open questions

- `TODO(consultant):` Are a Maguindanaon teacher and a Manobo communication student fair, non-stereotyped choices? Would consultants prefer different jobs or ages?
- `TODO(consultant):` Final names. "Norhaya" and "Ramil" are placeholders.
- `TODO(consultant):` How Ramil records elders, and what may be shared in a game.
- `TODO(research):` Whether surveys in the 1930s around the Pulangi area recorded customary land use at all. That affects how Norhaya's great-grandfather's story is framed.
- `TODO(lead dev):` Which of the ideas in section 5, if any, go on the roadmap.
