# Narrative Designer / Ink Scripter

**Team members:** Marek John S. Balabat, Jeorge Elisha Aniel Llovit

> Storytellers and interactive scriptwriters who translate historical research into branching non-combat scenarios, character dialogue, and consequential trade-offs.

## You own

| Area | Files |
| --- | --- |
| Prologue, shared variables | `narrative/main.ink` |
| American colonial era (1899 – 1930s) | `narrative/era1_american.ink` |
| Commonwealth bridge (1938 – 1941) | `narrative/bridge_1938.ink` |
| Japanese occupation (1942 – 1945) | `narrative/era2_japanese.ink` |
| Present-day epilogue | `narrative/epilogue.ink` |

**Suggested split** (the Lead Developer confirms):

| Writer | Files | Research partner |
| --- | --- | --- |
| Marek John S. Balabat | Era 1 + bridge | Sam Vincent N. Crisostomo |
| Jeorge Elisha Aniel Llovit | Era 2 + epilogue | Edrian T. Yata |

Write `main.ink` (the prologue and variables) together. Each writer reviews the other's PRs.

## Learn ink

- [Writing with Ink](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md), the official guide. Read sections 1–3 first: content, choices, knots, diverts, variables, conditionals.
- Use [Inky](https://github.com/inkle/inky/releases) to write and play scenes instantly. Open `narrative/main.ink`; it follows the `INCLUDE`s.

## How a scene connects to the game

```ink
=== era1_american ===
~ current_era = "american"                       // sets the header and colors
1903 — The province on paper # heading            // scene heading
A typed copy of a law arrives. # dossier: act_787_1903   // unlocks a dossier
"Read it carefully." # speaker: Norhaya           // speaker label
You read it clause by clause. # mechanic: decree act_787_1903   // opens a mechanic
{
- decree_insight >= 3:                            // react to the mechanic's result
    "You see it," Norhaya says.
- else:
    "Read it again later," Norhaya says.
}
```

The full tag list and shared variables are in [Architecture → Contracts](../architecture.md#contracts).

## Rules

1. **Research first.** Every scene starts from a historical anchor a researcher has provided: an event, document, or testimony. Write the anchor in a comment above the knot:
   ```ink
   // ANCHOR: Act No. 787 (1903), organized the Moro Province. Source: dossier act_787_1903
   ```
2. **Non-combat only.** The player listens, reads, decides, helps, carries, shares, and hides. They never fight. Violence stays off-screen ([content guidelines](../content-guidelines.md#3-cultural-respect-rules)).
3. **Choices must matter.** Each choice should reveal character, change a variable, or change what the player sees later. Avoid choices that only change one line of text.
4. **Trade-offs, not right answers.** Especially in Era 2, every option should cost something.
5. **Don't rename shared variables.** If you need a new one, declare it in `main.ink`. If JavaScript needs to read it, tell the Lead Developer.
6. **New mechanic uses need a dossier.** A `# mechanic:` or `# dossier:` tag must point to an id in `data/dossiers.json`. Coordinate with the researchers; CI fails otherwise.
7. **New `.ink` files** must be added in three places: `NARRATIVE_FILES` in `js/inkBridge.js`, `PRECACHE_URLS` in `sw.js`, and `inkFiles` in CI. Ask the Lead Developer.
8. **Don't use `#` in story text.** Ink reads it as a tag. Also avoid `{ }`, `|`, and `->` in story text.

## Style

- Short lines. Each line of ink becomes one paragraph on screen. A phone screen fits about 3–4 sentences comfortably.
- One idea per line.
- Present tense in historical scenes.
- Characters speak like people, not like textbooks. Let the dossiers carry the dry facts.
- See [content guidelines → writing style](../content-guidelines.md#5-writing-style).

## First tasks (Milestone 1)

- [ ] Read the [content guidelines](../content-guidelines.md) and play the current placeholder story twice, once on each starting path.
- [ ] **Write a scene outline per era** in `docs/narrative/outline.md`. For each scene list the year, location, historical anchor, characters, player choices, and which variables it reads or writes.
- [ ] Agree on the cast with the researchers. Characters stay clearly fictional until consultants approve them.
- [ ] List any mechanic ideas for the Mechanics Developers (for example, "letter-writing in Era 2").

## Definition of done (for your PRs)

- [ ] The story compiles: `npx --package=inkjs@2.4.0 inkjs-compiler narrative/main.ink`
- [ ] Played every new branch in the browser or Inky.
- [ ] Every historical claim has an `// ANCHOR:` comment or a `TODO(research)`.
- [ ] A Historical Researcher has approved the PR.
