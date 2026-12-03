# Decree Analyzer: design note

**Owner:** Charles Godwin P. Caas · **Code:** `js/mechanics/decreeAnalyzer.js` · **Writes to ink:** `decree_insight`

This note describes what the Decree Analyzer does now and what we plan to add in Milestone 2 (hints, original wording, a summary screen). Anything marked **Proposed** is only a proposal. It needs agreement from the Narrative Designers and the Lead Developer before anyone writes code for it.

## 1. Learning goal

After using the analyzer, the player should be able to read an official document clause by clause and ask three questions: **Who gains power? Who carries the burden? What rights are given or left out?**

For Act No. 787 (1903), the player should notice that every office in the new province is appointed, and none is chosen by the people it governs. This supports the content guideline that documents are not neutral and should be read critically, beside community memory.

## 2. Interaction

The story opens the analyzer with the ink tag `# mechanic: decree <dossier_id>`. The story pauses until the player finishes.

**Current steps**

1. A short intro names the decree.
2. Each clause appears as a numbered card with its paraphrase text and four choices (the category labels).
3. The player picks one choice per clause, in any order, and can change their mind.
4. The player presses **Compare with the archive**. The choices lock and feedback appears.
5. The player presses **Continue**. The dialog closes and the story continues.

**Planned (Milestone 2)**

- **Hint button** on each clause. It shows the four category hints (for example "Who governs, who appoints, who decides") as visible text under the choices. Using a hint never lowers the score.
- **Show original wording** toggle on each clause, shown only when a verified original text exists (see **Proposed** field in section 4).
- **Summary screen** after comparing, before Continue (see section 3).
- **Unanswered clauses** are allowed. The player can compare with some clauses blank. Those clauses show "Not answered" with the archive reading, instead of looking like a mistake.

There are **no fail states**. The player can always compare and continue.

## 3. Feedback

- **While choosing:** the selected choice is highlighted and its label turns bold. Nothing says right or wrong before comparing.
- **After comparing, per clause:** "Same reading as the archive." or "Archive reading: *label*.", followed by the clause's `note`, which explains why. The card border also changes color, but the text always carries the meaning.
- **At the end:** "You matched *X* of *Y* archive readings."
- **Tone:** never "wrong", "fail" or "incorrect". A different answer is a different reading, and the note explains the archive's reading.
- **Planned summary screen:** for each category, how many clauses the archive put there and how many the player matched. Categories with zero clauses are shown too (for example, "Grants or recognizes rights: 0 clauses"), so the player notices what the law leaves out. This connects to Norhaya's line that the silences in a law matter. The summary uses only existing data.

## 4. Data

Fields the analyzer reads from `data/dossiers.json`:

| Field | Used for |
| --- | --- |
| `categories[].id` | Value of each choice; compared with the clause's `category` |
| `categories[].label` | Text on each choice, and in "Archive reading: …" |
| `categories[].hint` | Hint text (now only a mouse tooltip; planned for the hint button) |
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

`main.js` then adds the score to the ink variable: `decree_insight = decree_insight + score`. The hint button, original wording and summary screen don't change this result.

**How ink uses it now:** after Act No. 787 (4 clauses), `era1_american.ink` checks `decree_insight >= 3`.

**Notes for the Narrative Designers**

- `decree_insight` adds up across every decree the player analyzes. If a second decree is analyzed before a later check, that check's threshold needs to take both into account.
- **Proposed new ink variable (not added):** `decree_clauses_read` (int), written by the Decree Analyzer as `+ total`. This would let ink compare how many clauses the player matched against how many they read, instead of using a fixed number. It needs agreement from the Narrative Designers (`main.ink`) and the Lead Developer (`main.js`).

## 6. Accessibility

**Already working**

- Each clause is a real `<fieldset>` labelled by the clause text, with real radio buttons inside `<label>`s. Tab moves between clauses and buttons, and the arrow keys move between choices within a clause.
- Feedback is written in text, not shown by color alone.
- After comparing, focus moves to the Continue button.

**To fix in Milestone 2**

- **Results are not announced.** Add an `aria-live="polite"` region for the "You matched…" line and the summary.
- **Hints are only in a `title` tooltip,** which keyboard, touch and most screen reader users can't reach. The hint button fixes this: a real `<button>` with `aria-expanded` and `aria-controls`.
- **Touch targets are too small.** The choice labels are `min-height: 2rem` (about 32 px), and the requirement is at least 44 × 44 px. Update the Decree Analyzer section of `css/components.css`, or ask the Frontend Developer.
- **Original wording toggle:** a real `<button>` with `aria-expanded`. Opening it doesn't move focus.

**How we'll test:** keyboard only, a 360 px-wide screen, and a screen reader (NVDA on Windows), using the `sandbox.html` setup from the mechanics developer guide.
