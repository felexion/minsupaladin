# Archival Bridge — Mechanic Design Note

- **Owner:** Aernel Asa E. Gloria
- **File:** `docs/mechanics/archival-bridge.md`
- **Branch:** `docs/archival-bridge-design`
- **Collaborators:** Researchers (verifying which document links are historically real), Narrative Designers (Ink state handoff)
- **Scope:** Design note only — no code changes committed (local tests stay in an uncommitted `sandbox.html`)

---

## 1. Learning Goal

Help players build **historical continuity and causation** skills by seeing how policies, events, and primary sources connect across different time periods instead of reading each document in isolation.

Through the Archival Bridge, players practice:
- Identifying verified historical links between documents across **two or more eras**.
- Explaining **why** those documents connect (such as legal precedent, cause and effect, recurring policy, or community response) rather than guessing by matching keywords.
- Reading connected records chronologically to understand how long-term patterns unfold over time.

---

## 2. Interaction

### Core Player Flow
1. **Read & Inspect:** Players browse unlocked document cards loaded from `dossiers.json`. Selecting any card displays its title, era, date, and archival excerpt.
2. **Select & Link Documents:** Players select a first document, activate **Connect**, and choose a second document from a different era.
3. **Answer "Why They Connect":** Before confirming the bridge, a prompt asks the player *why* the two documents relate, presenting 2–4 concise rationale choices pulled from `dossiers.json` (one Researcher-verified rationale and plausible distractors).
4. **Build Multi-Era Chains (3+ Eras):** After confirming a valid 2-era link, players can attach an additional document from a third (or later) era to extend the bridge into a multi-era chain.
5. **Toggle Timeline View:** Players can switch between **Board View** (side-by-side reading and linking) and **Timeline View** (a chronological track ordered by year that displays discovered bridges and multi-era chains across time).

### Interaction Rules
- **Click/Tap & Keyboard First:** Connecting documents never requires drag-and-drop.
- **No Fail States or Timers:** Players can test pairs, revise their rationale, or deselect cards freely without penalty.
- **No Duplicate Scoring:** Re-opening an already confirmed bridge highlights it on the Timeline View instead of re-counting it.

---

## 3. Feedback

All historical text, hints, and explanations come from `dossiers.json` (never hard-coded in HTML, CSS, or JavaScript).

| Player Action | UI Response | Dynamic Text (from `dossiers.json`) |
| --- | --- | --- |
| **Valid Pair + Correct Rationale** | Cards lock into a linked bridge with a solid connector and checkmark; Timeline View plots the span. | Displays `synthesis_text` explaining the verified historical connection. |
| **Valid Pair + Wrong Rationale** | Neutral highlight pulse (no harsh error buzzer); selection stays open so the player can retry. | Displays the choice's `hint_text` pointing the player back to a relevant detail in the excerpts. |
| **Unrelated Pair (No Real Link)** | Dashed line clears cleanly; both cards remain readable. | Displays pair-specific `mismatch_hint` (or a generic UI nudge if none is authored) encouraging comparison of dates, actors, or themes. |
| **3+ Era Chain Completed** | Distinct "Multi-Era Chain" badge connects all linked nodes in chronological order on the Timeline View. | Displays `chain_synthesis_text` summarizing how the historical thread evolved across eras. |

---

## 4. Data Fields (`dossiers.json`)

> **Rule:** Every piece of historical text (titles, eras, dates, excerpts, rationale choices, hints, and synthesis text) is loaded strictly from `dossiers.json`. Nothing historical is hard-coded. All real document links and chains are confirmed with the **Researchers**.

### Document Fields (read from `dossiers.json`)
- `id` *(string)* — Unique document ID (e.g., `"doc_01"`).
- `title` *(string)* — Document title shown on cards and timeline nodes.
- `era_id` *(string)* — Era key used to enforce cross-era linking.
- `era_label` *(string)* — Display label for the historical era.
- `year` *(number)* — Numeric sort key used to position items chronologically in Timeline View.
- `date_display` *(string)* — Human-readable date string (supports approximate dates like `"c. 1898"`).
- `excerpt` *(string)* — Primary-source passage shown during inspection.

### Bridge & Chain Fields (read from `dossiers.json`, verified with Researchers)
- `bridge_id` *(string)* — Unique ID for each verified 2-era bridge or 3+ era chain.
- `doc_ids` *(string[])* — Ordered list of 2 or more document IDs spanning at least 2 distinct `era_id` values.
- `link_type` *(string)* — Relationship category (e.g., `"precedent"`, `"cause_effect"`, `"recurring_policy"`).
- `rationale_prompt` *(string)* — Question asking the player why the selected documents connect.
- `rationales` *(object[])* — Selectable answers, each containing `id`, `label`, `is_correct` *(boolean)*, and `hint_text`.
- `synthesis_text` *(string)* — Historical explanation displayed when the bridge is confirmed.
- `chain_synthesis_text` *(string, optional)* — Extended summary shown when a bridge spans 3 or more eras.
- `mismatch_hints` *(object[], optional)* — Common false pairs (`pair_ids`, `hint_text`) flagged by Researchers.

---

## 5. Result & Ink Variable (`archive_links`)

- **Ink Variable Updated:** `archive_links` *(integer, starts at `0` in Ink)*
- **How It Changes:** Increments by `+1` each time the player confirms a **unique** Researcher-verified bridge (and `+1` when extending a bridge into a verified 3+ era chain).
- **Idempotency:** Confirmed `bridge_id` entries are stored in session state so revisiting a solved bridge never increments `archive_links` twice.
- **Exiting the Mechanic:** Players can click **Return to Story** at any time or after finding all bridges for the current chapter. A brief **Archive Summary** shows discovered bridges (`X / Y found`), writes the final `archive_links` value to Ink, and returns control to the narrative so later scenes can branch on `archive_links`.
- **Proposed Future Variable *(Proposal Only — Not Added Without Narrative Sign-Off)*:** `archive_chain_found` *(boolean)* to track whether the player completed at least one 3+ era chain.

---

## 6. Accessibility

- **Full Keyboard Access:** All document cards, Connect controls, rationale radio buttons, and Timeline View nodes work with `Tab`, `Shift+Tab`, arrow keys, `Enter`, and `Space`. No drag-only interactions.
- **Screen Reader Support:** Uses semantic HTML (`<button>`, `<fieldset>`, `<legend>`, and an ordered `<ol>` for the Timeline View), descriptive `aria-label`s containing era/date/title, and an `aria-live="polite"` region so validation feedback and hints are announced automatically.
- **Visual Clarity & Color Independence:** Meets WCAG 2.1 AA contrast (`>= 4.5:1` for text, `>= 3:1` for UI graphics). Era tags and bridge states use **color + icon/line style + text label** so nothing depends on color alone. Timeline View stacks vertically on narrow screens or at 200% zoom.
- **Reduced Motion & Cognitive Comfort:** Honors `prefers-reduced-motion: reduce` (no animated line sweeps), avoids timers or fail states, and visually separates primary-source excerpts from plain-language UI controls.