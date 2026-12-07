# Interactive Mechanics Developer

**Team members:** Charles Godwin P. Caas, Aernel Asa E. Gloria, Dawn Justine P. Remiscal

> Developers tasked with programming the specialized non-combat gameplay systems that give players analytical and causal agency across eras.

## You own

| Mechanic | File | Writes to ink | Suggested owner |
| --- | --- | --- | --- |
| Decree Analyzer | `js/mechanics/decreeAnalyzer.js` | `decree_insight` | Charles Godwin P. Caas |
| Archival Bridge | `js/mechanics/archivalBridge.js` | `archive_links` | Aernel Asa E. Gloria |
| Sanctuary Map (logic and consequences) | `js/mechanics/sanctuaryMap.js` | `sanctuary_choice` | Dawn Justine P. Remiscal |

The Lead Developer confirms the split. The Sanctuary Map is shared: you own the decision logic and consequences, and the SVG Map Developer owns the map art and spatial UI ([map-developer.md](map-developer.md)).

## What each mechanic is for

- **Decree Analyzer:** the player reads a law clause by clause and tags what each clause does. This teaches them to read official documents critically: who gains power, and who carries the burden.
- **Archival Bridge:** the player links documents from different eras. This shows how policies continued across regimes, especially land law from 1903 to 1939.
- **Sanctuary Map:** in 1942, the player helps a family choose where to shelter. Every option has trade-offs, and the choice shapes later scenes.

All three follow one rule: **no fail states.** Mechanics measure and reflect understanding. They never block the story.

## The contract

See [Architecture → Mechanic interface](../architecture.md#mechanic-interface).

```js
// js/mechanics/myMechanic.js
export async function run({ container, dossier /*, …whatever you need */ }) {
  container.replaceChildren(/* build your UI here, only inside container */);
  return new Promise((resolve) => {
    continueButton.addEventListener('click', () => resolve({ score: 3 }), { once: true });
  });
}
```

Then the Lead Developer, or you in a PR they review, registers it in `MECHANICS` in `js/main.js`, with an `apply()` that writes the result to an ink variable.

**Rules:**
- Build UI only inside `container`. Don't touch other parts of the page.
- Resolve the Promise exactly once.
- Read content from `data/dossiers.json`. Never hard-code historical text in JS.
- Don't import `main.js` (it would create a circular import). Everything you need arrives in `ctx`.
- Use existing CSS classes where possible (`btn`, `mechanic__intro`, `mechanic__actions`, `mechanic__feedback`). Ask the Frontend Developer for new styles, or add them to `css/components.css` under your mechanic's section.

## Accessibility (required)

- **Keyboard:** everything works with Tab, Enter, Space, and arrow keys where they make sense.
- **Screen readers:** use real `<button>`, `<fieldset>`, and `<label>` elements. Give icon-only controls an `aria-label`. Announce results with `aria-live`.
- **Color:** never use color alone. Pair it with text or an icon (see the badges in the Archival Bridge).
- **Touch:** targets of at least 44×44 px.
- **Focus:** when the mechanic finishes, move focus to the Continue button.

## Testing a mechanic quickly

You don't need to play the whole story each time. Make a throwaway test page, for example `sandbox.html` at the repo root. **Don't commit it**: add it to your local `.git/info/exclude`.

```html
<!doctype html>
<meta charset="utf-8">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<div id="box" class="panel__body"></div>
<script type="module">
  import { run } from './js/mechanics/decreeAnalyzer.js';
  const data = await fetch('data/dossiers.json').then((r) => r.json());
  const dossier = data.dossiers.find((d) => d.id === 'act_787_1903');
  const result = await run({ container: document.getElementById('box'), dossier, categories: data.categories });
  console.log('result', result);
</script>
```

Run `npx serve .` and open `/sandbox.html`. Your mechanic loads instantly with real data.

## First tasks (Milestone 1)

- [ ] Each owner: write a one-page design note in `docs/mechanics/<mechanic>.md` covering:
  - Learning goal: what the player should understand afterwards.
  - Interaction: step by step.
  - Feedback: what the player sees after each action, and at the end.
  - Data: what fields it needs from `dossiers.json`.
  - Result: what it returns, and which ink variable that changes.
  - Accessibility: how it works with keyboard and screen reader.
- [ ] Ideas to consider:
  - **Decree Analyzer:** a hint button; showing the original wording next to the paraphrase; a summary screen.
  - **Archival Bridge:** asking *why* two documents connect (pick a reason); more than two eras; showing a timeline.
  - **Sanctuary Map:** consequences that appear in later scenes; resources (food, trust) that change by site; travel shown on the map.
- [ ] Agree on any new ink variables with the Narrative Designers and the Lead Developer before writing code.

## Definition of done (for your PRs)

- [ ] Works with mouse, touch, and keyboard only.
- [ ] Tested in a narrow mobile viewport.
- [ ] No console errors. The Promise resolves once.
- [ ] Reads all content from `dossiers.json`.
- [ ] Updated the contracts in `docs/architecture.md` if the inputs or result changed.
