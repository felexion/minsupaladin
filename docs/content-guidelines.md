# Content Guidelines

MINSUPaladin tells the history of real communities whose descendants are alive today. Getting it wrong can cause real harm. These rules apply to **everyone** who writes anything players will see: story text, dossiers, UI labels, map labels, even placeholder text.

## 1. Core principles

- **Listening, not conquering.** This is a non-combat game. The player listens, reads, connects, and helps. Never make violence a player action or a reward.
- **Communities are agents, not backdrops.** Maguindanaon and Manobo people make decisions, argue, negotiate, and adapt. Avoid portraying them only as victims or only as resisters.
- **Documents are not neutral.** Colonial and Commonwealth records reflect the people who wrote them. The game asks the player to read them critically, beside community memory.
- **No single story.** Show different views within a community. Make clear that experiences varied by place, family, and time.

## 2. Accuracy rules

1. **Every factual claim needs a source.** Dates, laws, places, events, numbers: a researcher must be able to point to where it comes from.
2. **Separate fact from fiction.** Invented characters and scenes are fine and expected, but they must be plausible within verified history and must not be presented as documented fact.
3. **Prefer primary sources, then reputable scholarship.** Primary sources include the text of acts, government reports, letters, photographs, and recorded testimony. Reputable scholarship means books and peer-reviewed work. Wikipedia can help you find sources, but it is never the source itself.
4. **Paraphrase clearly.** If dossier text paraphrases a law, label it "Paraphrase". Only quote text you have checked word for word against the original.
5. **When unsure, flag it.** Add `TODO(research): …` in a comment, or a `"note"` in the dossier, rather than guessing.

## 3. Cultural respect rules

1. **Use the names communities use for themselves**, and get spelling and usage checked: Maguindanaon, Manobo, Pulangi, and so on. "Moro" was a colonial label that many communities later reclaimed. Use it the way the project framing does, and explain it where it matters.
2. **No sacred or restricted knowledge** in the game without explicit permission from the community. That includes rituals, sacred sites, and genealogies.
3. **No words in Maguindanaon or Manobo languages** unless a fluent speaker or consultant has checked them.
4. **Oral histories need consent.** Don't use real people's names, real family locations, or recorded voices without documented consent. Placeholder characters stay clearly fictional until consultants approve real ones.
5. **No stereotypes**, in either text or art: "savage", "warlike", "primitive", "loyal native", "noble savage", and so on. Look at visual depictions of clothing and objects especially carefully.
6. **Handle violence and loss with care.** Keep atrocities off-screen. Refer to them factually and without spectacle. Show what they meant for people, never how they happened in graphic detail.

## 4. The review process

Every piece of historical content passes these gates before release:

| Gate | Who | What they check | How it's recorded |
| --- | --- | --- | --- |
| 1. Draft | Narrative Designer or Researcher | Writes the content with `TODO(research)` flags | PR into `develop` |
| 2. Source check | Historical Researcher | Every claim has a source; paraphrases match the originals | Approves the PR and adds the sources to the dossier |
| 3. Cultural review | Community consultant (arranged by the team) | Representation, names, language, consent | Notes in `docs/research/reviews/` |
| 4. Sign-off | Historical Researcher | Gates 2 and 3 are done | Sets `"verified": true` in the dossier |

**Rule: nothing is released publicly while it still has `"verified": false` or an open `TODO(research)`**, unless the screen clearly marks it as a draft.

## 5. Writing style

- **Plain, clear English.** Many players will be reading in their second or third language. Use short sentences and avoid idioms.
- **Present tense for scenes** ("The trucks arrive"). **Past tense for archive commentary** ("The act created…").
- **Give dates as years** ("1903") unless the exact day matters.
- **Avoid loaded words in narration** ("pacification", "rebels", "bandits"). If a source uses them, quote the source and frame it.

### Dialogue format

The game shows the speaker's name above each spoken line, like a script:

```ink
Norhaya slides a folder across the table.
Careful with the edges. They break easily. # speaker: Norhaya
```

- **Spoken lines** hold only the words, with no quotation marks and no "says". They carry `# speaker:`.
- **Action lines** go on their own line with no speaker tag. Use the character's name, not "he" or "she", because each line appears on its own.
- **Recordings and documents** get their own label: `Elder (recording)`, `Great-grandmother's letter`.
- **The player's own lines** use `# speaker: {player_name}`. Address the player by name rarely, and only through `{player_name != "You":, {player_name}}`, so the line still reads well when the player skipped the sign-in. Never use the name in scenes where the player takes the place of a family member in the past.
- **Choices are what the player says.** Write a spoken choice without brackets and tag it, so it shows as the player's line once picked: `* Did the families get along? # speaker: {player_name}`. Choices that are actions keep their brackets and go in parentheses: `* [(Move on to the next box)]`. Questions about a recording are asked of Ramil, not of the tape.
- **Sound like people, not a narrator.** Let characters react, hesitate and disagree. Don't end a beat on a moral or a neat summary; let the player draw the conclusion. Keep sentences short and plain.

## 6. Placeholder text

Placeholder content is allowed during development, but it must be marked:

- **In ink:** add a `# note` line saying it's a placeholder, or a `// PLACEHOLDER` comment.
- **In dossiers:** set `"verified": false` until the entry has been checked. The game no longer shows this to players.
