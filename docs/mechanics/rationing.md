# Rationing: design note

**Owner:** Dawn Justine P. Remiscal (Interactive Mechanics Developer)
**Works with:** Jeorge Elisha Aniel Llovit (Narrative Designer, idea 2 in `docs/narrative/mechanic-ideas.md`), Rizza Mae Wagas Colis (styles), Lead Developer (approves new mechanics)
**Scenes:** 2.2a (Norhaya's path, rice) and 2.2b (Ramil's path, seed crops) in `docs/narrative/outline-era2-epilogue.md`
**Status:** Draft. **The whole mechanic is proposed.** Nothing here exists in the code, `data/dossiers.json` or `narrative/main.ink` yet. Every new file, field, tag and variable below is marked **Proposed** and needs agreement from the Narrative Designers and the Lead Developer before anyone writes code.

## 1. Learning goal

After the mechanic, the player should understand that:

- Sharing food in a shortage always took something from someone. There is no split that keeps everyone full.
- A family that shared was choosing between people it loved, its guests, and its own future (next year's seed).
- Different choices led to different hardships, not to a "right" answer.

This matches the outline's core trade-off for Era 2 and the content principle "Listening, not conquering": the player helps and weighs costs. Nothing is fought or won.

There are no fail states. Every split is accepted, and the story continues.

## 2. Interaction

The story opens the mechanic with an ink tag (**Proposed** mechanic name `ration`):

```ink
# mechanic: ration rationing_rice_1942     // Scene 2.2a, Norhaya's path
# mechanic: ration rationing_seed_1942     // Scene 2.2b, Ramil's path
```

Steps:

1. An intro line from the dossier explains the situation (for example: the neighbors ask for some rice).
2. The player sees a number of portions to share (for example **6**) and one row per **share**: "Our family" and "The neighbors" on Norhaya's path; "Our family", "The guests" and "Save as seed" on Ramil's path.
3. Each row shows the share's label, a short description, how many portions it needs to get by (for example "Needs about 4"), and how many it has now. All shares start at 0.
4. The player presses **+** or **−** on a row to give it one more or one less portion. A line above the rows always says how many portions are left: "2 portions left to share."
5. The player can change the split as often as they want. A **Start again** button sets every share back to 0.
6. The confirm button (dossier text, default **"Share it out"**) is enabled only when every portion has been given out. Food is never thrown away, so "left to share" must reach 0.
7. After confirming, the split locks, the feedback appears (section 3), and focus moves to **Continue**. `run()` resolves only when the player presses Continue.

**Why the needs add up to more than the portions:** the dossier's `need` values are chosen so their total is larger than `portions` (for example needs 4 + 3 = 7 for 6 portions). The player can see this before deciding. Every possible split leaves at least one share short, which is the point of the learning goal.

**Explore mode:** like the other mechanics, it opens in the dialog after the player walks to a station. **Proposed:** add `ration` to `MECHANIC_STATIONS` in `js/main.js`, for example at `table`. `main.js` is protected, so this is the Lead Developer's change.

## 3. Feedback

- **While splitting:** each row shows its count as a number and as small portion icons (the number is always there, so nothing depends on the icons). The "left to share" line updates after every press.
- **Before confirming:** the confirm button stays disabled, and the "left to share" line explains why.
- **After confirming, per share:** "Enough" or "Not enough" as text with an icon, for example "The guests: 3 of about 3 — Enough" and "Our family: 3 of about 4 — Not enough". Never color alone.
- **After confirming, one closing line** from the dossier's `reflection`, for example "No way of dividing it kept everyone full." Written by the Narrative Designers.
- **In the story:** the scene after the mechanic reacts to the result through the ink variables in section 5. The mechanic does not show story consequences itself.
- **Tone:** never "wrong", "fail" or "bad choice". A share that is short is described, not judged.

## 4. Data fields

**Proposed** new dossier type `"ration"` with a new field `ration`. All of it is a dossier schema change, so it needs Lead Developer approval and an update to the Dossier schema table in `docs/architecture.md`.

| Field | Type | Required | Used for |
| --- | --- | --- | --- |
| `id`, `title`, `summary`, `era`, `year`, `type`, `verified`, `sources` | (existing) | yes | Same as every dossier. `type` is `"ration"` (**Proposed**). |
| `ration.prompt` | string | yes | Intro line above the rows |
| `ration.portions` | number | yes | How many portions there are to share |
| `ration.unit` | string | yes | Word for one portion, for example `"portion of rice"` |
| `ration.confirmLabel` | string | no | Confirm button text. Default `"Share it out"` |
| `ration.reflection` | string | no | Closing line after confirming |
| `ration.shares[]` | array | yes, 2–4 items | One row each |
| `ration.shares[].id` | string | yes | `snake_case`. Key in the result, for example `family`, `guests`, `seed` |
| `ration.shares[].label` | string | yes | Row title, for example "Our family" |
| `ration.shares[].summary` | string | yes | One short line under the title |
| `ration.shares[].need` | number | yes | Portions this share needs to get by. Drives "Enough / Not enough" |

**Proposed** dossiers:

- `rationing_rice_1942`: shares `family`, `neighbors`. Example: 6 portions, needs 4 + 3.
- `rationing_seed_1942`: shares `family`, `guests`, `seed`. Example: 6 portions, needs 3 + 3 + 2.

All numbers are **placeholders**, not historical amounts. They are game units chosen so the needs exceed the portions. `TODO(research)`: how much food a family in hiding had, and what an upland family saved as seed (outline, Scene 2.2b; Gowing 1980 is cited there only for the barter economy). `TODO(research)`: consultant review of the share labels and descriptions, especially on Ramil's path.

**Open question for the Lead Developer:** Jeorge's idea 3 notes that dossiers are meant for real documents. A rationing setup is not a document. Should it still live in `data/dossiers.json` (as mechanic-ideas.md proposes, and like the Sanctuary Map's sites), or somewhere else? This note assumes the dossier, because the mechanic interface already passes `ctx.dossier`.

## 5. Result & ink variables

**Proposed** module `js/mechanics/rationing.js`, following the existing mechanic interface:

```js
export async function run({ container, dossier }) { /* … */ }
// resolves once, on Continue, with:
{
  shares: { family: 3, guests: 3, seed: 0 },   // portions given to each share id
  total: 6,                                    // = dossier.ration.portions
  short: ['family', 'seed'],                   // share ids that got less than their need
}
```

**Proposed** registration in `MECHANICS` in `js/main.js` (protected, Lead Developer):

```js
ration: {
  title: 'Sharing the food',
  run: (id) => runRationing({ container: ui.mechanicBody, dossier: requireDossier(id) }),
  apply: (r, id) => { /* see the rules below */ },
},
```

How the result changes ink, using the rules in mechanic-ideas.md (idea 2):

| Ink variable | Status | Rule |
| --- | --- | --- |
| `understanding` | existing | +1 if the guests' (or neighbors') share is at least half of `total` |
| `traded_box` | **Proposed** (outline) | Norhaya's path: `true` if `family` is in `short` (the family's own rice runs out, so the mother trades the box) |
| `shared_seed` | **Proposed** (outline) | Ramil's path: `true` if `seed` is in `short` (seed was given away) |

Worked example, Norhaya's path: the player gives the neighbors 3 of 6. That is half, so `understanding` +1. The family gets 3 of the 4 it needs, so `traded_box = true`. This matches the outline's "Share the rice" branch. Giving the neighbors 2 or fewer leaves `traded_box = false`, matching "Keep the rice".

Notes:

- `traded_box` and `shared_seed` would be declared in `narrative/main.ink` with the default `false` (outline, Variables). Adding shared ink variables is a contract change: Narrative Designers and Lead Developer agree first, then `docs/architecture.md` is updated.
- The outline mentions one pair of general variable names for both paths as an option. The mechanic doesn't care: it returns `short`, and `apply` decides which variable to set.
- `apply` needs to know which share counts as "the guests" and which flag to set. Today `openMechanic()` calls `apply(result)` without the dossier id, so either `main.js` passes the id to `apply` (small change, Lead Developer), or the result carries it. Alternative (**Proposed** field): `ration.guestShare: "guests"`.
- **Question for Jeorge:** on Ramil's path the player can protect the seed and short the family instead. Then `shared_seed` is `false` but the family goes hungry. Should 2.2b have a line for that case?

## 6. Accessibility

- **Keyboard:** everything works with Tab, Shift+Tab, Enter and Space. No drag and drop, no timers.
- **Screen readers:** each share is a `<fieldset>` with a `<legend>` (its label). The **+** and **−** buttons are real `<button>`s with labels such as "Give one more portion to The guests" and "Give one less portion to The guests". Each count is an `<output>`. The "left to share" line is `aria-live="polite"`, so after each press a screen reader hears, for example, "The guests: 3. 1 portion left to share."
- **Disabled states:** **−** is disabled at 0, and **+** is disabled when nothing is left to share. Disabled buttons still show why in the "left to share" line.
- **Color:** counts are numbers, and "Enough / Not enough" is text plus an icon.
- **Touch:** all buttons use `.btn`, which has `min-height: var(--tap-target)` (44 px).
- **Focus:** after confirming, focus moves to **Continue**, which is linked to the feedback with `aria-describedby` (same pattern as the Sanctuary Map).
- **Reduced motion:** no animation is needed. If portion icons animate later, they respect `prefers-reduced-motion`.

## 7. One mechanic or two?

Jeorge asked whether one mechanic with two dossiers is easier to build than two separate mechanics.

**Answer: one mechanic, two dossiers.** Reasons:

1. **The interaction is the same on both paths.** In both, the player divides a fixed number of portions between labeled shares. The only differences are the labels, the number of shares (2 or 3) and the needs. Those are data, so they belong in the dossier.
2. **The difference in ink variables doesn't need a second mechanic.** The mechanic returns the same result shape on both paths. `apply` (or ink) turns it into `traded_box` or `shared_seed`.
3. **Half the work to build, test and keep accessible.** One module, one `MECHANICS` entry, one CSS section, one Explore station, one set of keyboard and screen reader checks.
4. **The team already works this way.** The Sanctuary Map serves a second scene with a new dossier (mechanic-ideas.md, idea 1), and the mechanic interface passes the dossier in `ctx`.

**When two mechanics would be better:** if one path later needs a different interaction, for example planting over more than one season on Ramil's path. Nothing in the current outline needs that.

## 8. Ownership

| Part | Owner |
| --- | --- |
| Approving the new mechanic, `MECHANICS` entry, `MECHANIC_STATIONS`, new ink variables in `main.ink` | Lead Developer |
| `js/mechanics/rationing.js` logic, result shape | Mechanics Developer (Dawn, if assigned) |
| `.ration*` styles in `css/components.css` (**Proposed** class prefix) | Frontend Developer or Rizza, to agree |
| Share labels, prompt, reflection, scenes 2.2a and 2.2b that read the result | Narrative Designers |
| Portion numbers, sources, `verified` | Historical Researchers, with consultant review |

New files the game loads, including `js/mechanics/rationing.js`, must be added to `PRECACHE_URLS` in `sw.js` (protected, Lead Developer).
