# Decree Analyzer: design note

**Owner:** Charles Godwin P. Caas · **Code:** `js/mechanics/decreeAnalyzer.js` · **Writes to ink:** `decree_insight`

This note describes what the Decree Analyzer does now. The Milestone 2 hints, clause notes and summary screen are built. Showing the original wording still waits for a schema change. Anything marked **Proposed** is only a proposal. It needs agreement from the Narrative Designers and the Lead Developer before anyone writes code for it.

## 1. Learning goal

After using the analyzer, the player should be able to read an official document clause by clause and ask three questions: **Who gains power? Who carries the burden? What rights are given or left out?**

For Act No. 787 (1903), the player should notice who holds each office and how they got it. TODO(research): confirm from the full text whether any provincial or district office was elective.

This supports the content guideline that documents are not neutral and should be read critically, beside community memory.

## 2. Interaction

The story opens the analyzer with the ink tag `# mechanic: decree <dossier_id>`. The story pauses until the player finishes.

**Steps**

1. A short intro names the decree.
2. **One clause at a time.** A progress row shows "Clause 2 of 4" and one square per clause. A filled square means that clause has an answer. The squares are buttons, so the player can jump back to any clause.
3. The clause's paraphrase text is shown with four choice tiles. Each tile shows the category label and, under it, the category hint (for example "Who governs, who appoints, who decides"). The hints are always visible, so there is no separate hints button.
4. **Back** and **Next clause** move between clauses. The player can change any answer and leave clauses blank. On the last clause, Next becomes **Compare with the archive**. If a clause is taller than the screen, the button row stays pinned to the bottom of the dialog.
5. After **Compare with the archive**, a results view replaces the clauses. The summary comes first (see section 3), then one card per clause with a short verdict ("Same reading", "Different reading", "Not answered"), the player's reading, and the clause's `note`.
6. The player presses **Continue**. The dialog closes and the story continues.

Redesigned on 2026-12-10. The old layout showed every clause at once, each with the same four choices, in a long scroll.

**Still waiting**

- **Show original wording** toggle on each clause, shown only when a verified original text exists. It needs the **Proposed** field in section 4, so it is not built.

There are **no fail states**. The player can always compare and continue.

## 3. Feedback

- **While choosing:** the selected tile gets a thick teal border and its label changes color, and the clause's square in the progress row fills in. Nothing says right or wrong before comparing.
- **After comparing, per clause:** the player's reading next to the archive's, then the clause's `note`, which explains why:
  - same reading: "Your reading: *label*. Same as the archive."
  - different reading: "Your reading: *label*. Archive reading: *label*."
  - left blank: "Not answered. Archive reading: *label*."

  The card border also changes color (a neutral border for a blank clause), but the text always carries the meaning.
- **Summary, after comparing:** "You matched *X* of *Y* archive readings.", then for each category how many clauses the archive put there and how many the player matched. The clause cards below it show which clauses matched, which had a different reading and which were not answered. Categories with zero clauses are shown too, labelled "of the clauses shown" (for example, "Grants or recognizes rights: 0 of the clauses shown"), so the player notices what is absent without the game overstating it. Dropping that qualifier needs a Historical Researcher's sign-off on the full text. The summary uses only existing data.
- **Tone:** never "wrong", "fail" or "incorrect". A different answer is a different reading, and the note explains the archive's reading.

## 4. Data

Fields the analyzer reads from `data/dossiers.json`:

| Field | Used for |
| --- | --- |
| `categories[].id` | Value of each choice; compared with the clause's `category` |
| `categories[].label` | Text on each choice, in the per-clause feedback and in the summary |
| `categories[].hint` | Text shown by the "What do the categories mean?" button |
| `dossier.title` | Intro line |
| `clauses[].id` | Groups the four choices for one clause; key in `answers` |
| `clauses[].text` | Clause shown to the player. Must start with "Paraphrase:" unless checked word for word |
| `clauses[].category` | The archive's reading. Must be one of the `categories` ids |
| `clauses[].note` | Explanation shown under the readings after comparing |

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

**Answer to idea 5 in `docs/narrative/mechanic-ideas.md` (Reading IPRA)**

The analyzer itself needs no change for a second decree. `run()` works with any dossier that has `clauses`, so an IPRA dossier would open with `# mechanic: decree ra_8371_1997` once a Historical Researcher has written and checked its clauses.

What changes is the meaning of `decree_insight`:

- Act No. 787 is on both paths, so before the epilogue `decree_insight` is 0 to 4. The Era 1 check (`>= 3`) runs before IPRA, so it is not affected.
- After IPRA, `decree_insight` is the Act No. 787 score plus the IPRA score, so it runs from 0 to 4 + *n*, where *n* is the number of IPRA clauses. A player who matched 3 clauses in 1903 and none in IPRA has the same total as one who matched none in 1903 and 3 in IPRA.
- So any epilogue check on `decree_insight` has to be set once *n* is known, and it measures both decrees together. If the epilogue should react to IPRA alone, that needs either the proposed `decree_clauses_read` or a separate variable for IPRA. Either one would be a new ink variable, so it stays a proposal until the Narrative Designers and the Lead Developer agree.
- The summary will count IPRA's clauses "of the clauses shown", the same as for Act No. 787. Comparing the two summaries compares the clauses that were chosen for each dossier, not the full laws. Idea 5 says Act No. 787 had no "Grants or recognizes rights" clauses and IPRA does. The game can only show that as "of the clauses shown" until a researcher checks it against the full texts. TODO(research): confirm against the full text of Act No. 787.

## 6. Accessibility

**Working now**

- Each clause's choices are in a real `<fieldset>` with the clause text as its `<legend>`. The radio buttons are real, inside `<label>`s, and none is marked `required`, because blanks are allowed. Tab moves between clauses and buttons, and the arrow keys move between choices within a clause.
- The category hints are part of each choice's label, so screen readers read them with the choice, and keyboard and touch users see them without opening anything.
- The progress squares are real `<button>`s. Each has a label such as "Clause 2, answered", and the current one has `aria-current="step"`. When the clause changes, focus moves to the "Clause N of M" line, so screen readers announce where the player is.
- The summary goes into an `aria-live="polite"` region that is rendered empty with the form and filled on compare, so screen readers read it out.
- Feedback is written in text, not shown by color alone.
- Every choice and button is at least 44 px tall (`min-height: var(--tap-target)`).
- After comparing, focus moves to the summary title at the top of the results, so the player reads from the start. Continue comes after the clause cards.

**Still to do:** the original wording toggle, when it is built, should be a real `<button>` with `aria-expanded`, and opening it shouldn't move focus.

**How we test:** keyboard only, touch, a 360 px-wide screen, light and dark themes, Read and Explore play modes, and a screen reader (NVDA on Windows).
