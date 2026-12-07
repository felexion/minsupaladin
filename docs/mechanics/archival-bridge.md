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

---

## Link audit

Audited every document link in `data/dossiers.json` against `docs/research/sources-needed.md` (with Edrian T. Yata).

- **Audit rule:** No link is marked `confirmed` or treated as historically real until a primary source is verified and recorded in `docs/research/bibliography.md`.
- **Current state:** All four statute dossiers in `data/dossiers.json` currently have `"verified": false` and open `TODO(research)` entries in `docs/research/sources-needed.md`, so all links remain `unconfirmed` pending primary-source verification.

### Links in `data/dossiers.json`

| Pair (Documents Joined) | Direction in `dossiers.json` | Claimed Connection | Status | Source / Verification Notes |
| --- | --- | --- | --- | --- |
| `act_926_1903` (*Act No. 926: Public Land Act*, 1903) ↔ `ca_141_1936` (*Commonwealth Act No. 141: Public Land Act*, 1936) | Listed in both `act_926_1903.links` and `ca_141_1936.links`; active cross-era pair in `bridge_land_1903_1939` (`from` → `to`) | Claims CA No. 141 (1936) continued, replaced, and built on Act No. 926's (1903) framework for classifying and disposing of public land (`bridge_land_1903_1939` prompt and `ca_141_1936.summary`). | `unconfirmed` | `TODO(research)` — Both dossiers have `"verified": false` and open entries in `docs/research/sources-needed.md`. Verify primary texts of Act No. 926 and CA No. 141 (and check any intervening public land statute in the repeal/continuation chain) in `docs/research/bibliography.md` before confirming. |
| `act_926_1903` (*Act No. 926: Public Land Act*, 1903) ↔ `ca_441_1939` (*Commonwealth Act No. 441: National Land Settlement Administration*, 1939) | Listed in both `act_926_1903.links` and `ca_441_1939.links`; active cross-era pair in `bridge_land_1903_1939` (`from` → `to`) | Claims CA No. 441 (1939) continues Act No. 926 (1903) under `bridge_land_1903_1939`'s prompt ("Link each earlier law to the later laws that continue it"), though `ca_441_1939.summary` does not explicitly state how it relates to Act No. 926. | `unconfirmed` | `TODO(research)` — Verify primary text of CA No. 441 to check whether it directly references or continues Act No. 926, or whether the direct 1903 → 1939 link should be reconsidered (`doubtful`) in favor of linking CA No. 441 through CA No. 141. |
| `ca_441_1939` (*Commonwealth Act No. 441: National Land Settlement Administration*, 1939) → `ca_141_1936` (*Commonwealth Act No. 141: Public Land Act*, 1936) | Listed **one-way** in `ca_441_1939.links` only (not listed in `ca_141_1936.links`); both sit in `bridge_land_1903_1939.bridge.to` (Commonwealth era) | Lists a link from CA No. 441 (1939) to CA No. 141 (1936), implying the 1939 settlement agency operates within or builds on the 1936 Public Land Act, though `data/dossiers.json` provides no explicit connection description. | `unconfirmed` | `TODO(research)` — Verify in primary texts whether CA No. 441 cites or operates under CA No. 141. Also flag two data/design issues to resolve after research: (1) `ca_141_1936.links` does not reciprocate `ca_441_1939`, and (2) both documents are in the `to` column of `bridge_land_1903_1939`, so this link is not currently playable as a `from` → `to` match. |

### Unlinked Document in `bridge_land_1903_1939`

| Document | Entry in `dossiers.json` | Claimed Connection | Status | Source / Verification Notes |
| --- | --- | --- | --- | --- |
| `act_787_1903` (*Act No. 787: Organizing the Moro Province*, 1903) | `links: []`; listed in `bridge_land_1903_1939.bridge.from` | Intentionally unlinked ("Not every document has a match" in `bridge_land_1903_1939.bridge.prompt`); treated as a governance decree with no match among the 1936–1939 land/settlement laws. | `unconfirmed` | `TODO(research)` — Confirm with Researchers after checking Act No. 787's full text that it contains no land/settlement continuation link to `ca_141_1936` or `ca_441_1939`. |

### Open Questions for Edrian (and Sam)
1. Should `act_926_1903` ↔ `ca_441_1939` stay `unconfirmed` (`TODO(research)`) until CA No. 441's full text is checked, or be marked `doubtful` if CA No. 441 only builds on CA No. 141 rather than Act No. 926 directly?
2. Should `ca_441_1939` → `ca_141_1936` be made reciprocal in `ca_141_1936.links` (if confirmed) or removed from `data/dossiers.json` if `bridge_land_1903_1939` only evaluates `from` (1903) → `to` (1936–1939) links?
