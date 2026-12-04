# Decree Analyzer: design note

**Owner:** Charles Godwin P. Caas · **Code:** `js/mechanics/decreeAnalyzer.js` · **Writes to ink:** `decree_insight`

This note describes what the Decree Analyzer does now and what we plan to add in Milestone 2 (hints, original wording, a summary screen). Anything marked **Proposed** is only a proposal. It needs agreement from the Narrative Designers and the Lead Developer before anyone writes code for it.

## 1. Learning goal

After using the analyzer, the player should be able to read an official document clause by clause and ask three questions: **Who gains power? Who carries the burden? What rights are given or left out?**

For Act No. 787 (1903), the player should notice who holds each office and how they got it. TODO(research): confirm from the full text whether any provincial or district office was elective.

This supports the content guideline that documents are not neutral and should be read critically, beside community memory.

## 2. Interaction

The story opens the analyzer with the ink tag `# mechanic: decree <dossier_id>`. The story pauses until the player finishes.

**Current steps**

1. A short intro names the decree.
2. Each clause appears as a numbered card with its paraphrase text and four choices (the category labels).
3. The player picks one choice per clause, in any order, and can change their mind.
4. The player presses **Compare with the archive**. The choices lock and feedback appears.
5. The player presses **Continue**. The dialog closes and the story continues.

**Planned (Milestone 2)**

- **"What do the categories mean?" toggle**, once, above the clauses. It shows the four category hints (for example "Who governs, who appoints, who decides") as visible text. The hints belong to the categories, not the clauses, so one toggle avoids repeating the same four hints on every clause. Opening it never lowers the score.
- **Show original wording** toggle on each clause, shown only when a verified original text exists (see **Proposed** field in section 4).
- **Summary screen** after comparing, before Continue (see section 3).
- **Unanswered clauses:** comparing with blanks already works (answers are `null`). Planned: show "Not answered" with the archive reading, and a neutral border, instead of the miss style.

There are **no fail states**. The player can always compare and continue.

## 3. Feedback

- **While choosing:** the selected choice's label turns bold and changes color. Nothing says right or wrong before comparing.
- **After comparing, per clause:** "Same reading as the archive." or "Archive reading: *label*.", followed by the clause's `note`, which explains why. The card border also changes color, but the text always carries the meaning.
- **At the end:** "You matched *X* of *Y* archive readings."
- **Tone:** never "wrong", "fail" or "incorrect". A different answer is a different reading, and the note explains the archive's reading.
- **Planned summary screen:** for each category, how many clauses the archive put there and how many the player matched. Categories with zero clauses are shown too, labelled "of the clauses shown" (for example, "Grants or recognizes rights: 0 of the clauses shown"), so the player notices what is absent without the game overstating it. Dropping that qualifier needs a Historical Researcher's sign-off on the full text. The summary uses only existing data.

## 4. Data

Fields the analyzer reads from `data/dossiers.json`:

| Field | Used for |
| --- | --- |
| `categories[].id` | Value of each choice; compared with the clause's `category` |
| `categories[].label` | Text on each choice, and in "Archive reading: …" |
| `categories[].hint` | Hint text (now only a mouse tooltip; planned for the categories toggle) |
| `dossier.title` | Intro line |
| `clauses[].id` | Groups the four choices for one clause; key in `answers` |
| `clauses[].text` | Clause shown to the player. Must start with "Paraphrase:" unless checked word for word |
| `clauses[].category` | The archive's reading. Must be one of the `categories` ids |
| `clauses[].note` | Explanation shown after comparing |

The analyzer does not read `summary`, `sources`, `era`, `year`, `links` or `verified`.

**Proposed new field (not added):** `clauses[].original`, an optional string with the exact wording of the clause. Only a Historical Researcher fills it in, after checking it word for word against the primary source (content guidelines, accuracy rule 4). If it is missing, the "Show original wording" toggle doesn't appear. This changes the dossier schema, so it needs Lead Developer approval and an update to `docs/architecture.md`.

## 5. Result

`run()` resolves once, when the player presses Continue, with:

```js
{ score, total, answers }
// score:   number of clauses where the player's reading matched the archive
// total:   number of clauses in the dossier
// answers: { clauseId: chosenCategoryId }  (null if the clause was left blank)
```

`main.js` then adds the score to the ink variable: `decree_insight = decree_insight + score`. The categories toggle, original wording and summary screen don't change this result.

**How ink uses it now:** after Act No. 787 (4 clauses), `era1_american.ink` checks `decree_insight >= 3`.

**Notes for the Narrative Designers**

- `decree_insight` adds up across every decree the player analyzes. If a second decree is analyzed before a later check, that check's threshold needs to take both into account.
- **Proposed new ink variable (not added):** `decree_clauses_read` (int), written by the Decree Analyzer as `+ total`. This would let ink compare how many clauses the player matched against how many they read, instead of using a fixed number. It needs agreement from the Narrative Designers (`main.ink`) and the Lead Developer (`main.js`).

## 6. Accessibility

**Already working**

- Each clause's choices are in a real `<fieldset>`, named by the clause text through `aria-labelledby` pointing to a `<p>` (there is no `<legend>`). The radio buttons are real, inside `<label>`s. Tab moves between clauses and buttons, and the arrow keys move between choices within a clause.
- Feedback is written in text, not shown by color alone.
- After comparing, focus moves to the Continue button.

**To fix in Milestone 2**

- **Results are not announced.** Add an `aria-live="polite"` region for the "You matched…" line and the summary. The live region is rendered empty with the form and filled on compare. (The current code creates the results paragraph at the moment of comparing, and a live region added that way often isn't announced.)
- **Use a real `<legend>`** for the clause text, instead of `aria-labelledby` pointing to a `<p>`.
- **Hints are only in a `title` tooltip,** which keyboard, touch and most screen reader users can't reach. The categories toggle fixes this: a real `<button>` with `aria-expanded` and `aria-controls`.
- **Touch targets are too small.** The choice labels are `min-height: 2rem` (about 32 px). Change them to `min-height: var(--tap-target)`. That token is already 44 px in `css/tokens.css`, and `.btn` already uses it. Don't hard-code 44 px.
- **Original wording toggle:** a real `<button>` with `aria-expanded`. Opening it doesn't move focus.

**How we'll test:** keyboard only, a 360 px-wide screen, and a screen reader (NVDA on Windows), using the `sandbox.html` setup from the mechanics developer guide.
