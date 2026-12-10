# Archive Quiz: design note

- **Code:** `js/mechanics/archiveQuiz.js`
- **Data:** the `questions` field on each dossier in `data/dossiers.json`
- **Writes to ink:** `review_score` (end-of-era reviews only)

## 1. Learning goal

Players stop and check what they took from the documents: who holds power, who carries the burden, and what a law actually set out. The quiz also practises reading habits, such as telling a paraphrase from a quotation.

It comes in two parts:

| Part | Tag | When | Size |
| --- | --- | --- | --- |
| **Check** ("Archive notes") | `# mechanic: check <dossier_id>` | Right after a key dossier unlocks | 1 question |
| **Era review** ("Archive review") | `# mechanic: review <era>` | At the end of each era | Up to 8 questions |

## 2. Interaction

- One question at a time. The player picks an answer and clicks **Check answer**. They then see the archive's answer and an explanation.
- The player can check without choosing anything. There is no fail state and no penalty.
- **Check:** one question, then **Continue**. It opens in place, and in Explore mode the player doesn't walk anywhere.
- **Review:** shows "Question 1 of N". Each explanation names the dossier it comes from, with a draft badge if that dossier is unverified. A summary line at the end says how many answers matched the archive. In Explore mode the player first walks to the `shelves`.

## 3. Which questions a player gets

Each dossier has its own small pool of questions:

- `"stage": "check"`: at most one per dossier, asked by `# mechanic: check`.
- `"stage": "review"`: one or more, used by the era reviews. A check question is never repeated in the review.

An era review is built from the dossiers **this player unlocked** in that era (`REVIEW_ERAS` in `archiveQuiz.js`):

| Review | Covers dossiers with `era` |
| --- | --- |
| `review american` | `american` |
| `review japanese` | `bridge`, `japanese` (the 1934–1939 bridge years are reviewed with Era 2) |

Different lenses unlock different dossiers, so **each lens gets different questions without anyone writing separate quizzes**. For example, only the Moro lens unlocks the Jones Law (1916) and the 1938 memorandum on the datus.

How the questions are chosen:

1. Dossiers whose check the player missed or skipped come first.
2. Questions are taken one per dossier, then a second per dossier, and so on, up to 8.
3. They are shown in the order the player met the dossiers.

## 4. Content rules

The quiz must never add a historical claim of its own.

- **Every answer and explanation comes from text already in that dossier** (its summary, clauses, or notes). If the dossier is wrong, the question is wrong, so questions are reviewed together with their dossier's sources. When a dossier's text changes, check its questions.
- Wrong options must be clearly wrong from the dossier's text. They are not claims, but they should not be misleading or loaded.
- Explanations may point back to the story ("In the story, Norhaya's family…"), but must not add new facts.
- Questions about lens-specific impact (how a law affected Maguindanaon versus Manobo communities) need a source first. Until then, write `TODO(research)`.
- Questions inherit their dossier's `verified` status. The review shows the draft badge.

## 5. Data shape

```json
"questions": [
  {
    "id": "c1",
    "stage": "check",
    "prompt": "What did Act No. 926, the Public Land Act, set rules for?",
    "options": [
      { "id": "a", "text": "Electing provincial officials" },
      { "id": "b", "text": "Classifying, selling, leasing, and homesteading public land, and registering land claims" }
    ],
    "answer": "b",
    "explain": "The act set rules for classifying, selling, leasing, and homesteading public land, and for registering land claims."
  }
]
```

CI checks the following:

- Question ids are unique within a dossier.
- `stage` is `check` or `review`, and a dossier has at most one check question.
- `answer` is one of the options.
- Every `# mechanic: check` dossier has a check question.
- Every `# mechanic: review` names a known era.

## 6. Where it is triggered now

| Tag | Scene | Lens |
| --- | --- | --- |
| `check act_926_1903` | `era1_american.land` | both |
| `review american` | end of `era1_american.petition` / `school_uplands` | Moro / Manobo |
| `check tydings_mcduffie_1934` | `bridge_1938.ballot` | both |
| `check quezon_memo_1938` | `bridge_1938.datu_title` | Moro |
| `review japanese` | `era2_japanese.ending_1945` | both |

Some dossiers have no check, on purpose:

- **Act No. 787:** the Decree Analyzer already serves as its check.
- **The Jones Law:** it unlocks just before the Era 1 review.
- **CA 141 and CA 441:** a check would give away the Archival Bridge that follows.

## 7. Known gaps

- On the Manobo lens, Era 1 unlocks only Act 787 and Act 926, so its review is short (4 questions, against 6 on the Moro lens). More Manobo-path dossiers need sources first.
- Era 2 itself has no questions yet. `sanctuary_sites_1942` is a placeholder map, so the Era 2 review covers the bridge-years documents.
- No ink line reads `review_score` yet.

## 8. Adding questions

Add questions to a dossier's `questions` field, and a `# mechanic: check <id>` line where the Narrative Designers want a check. No code changes are needed.
