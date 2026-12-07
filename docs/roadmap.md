# Roadmap

Milestones are in order. A milestone is done when everything in it is merged into `develop` and CI passes. The Lead Developer updates the checkboxes.

## Milestone 0: Scaffold ✅

- [x] Repository structure, starter code, CI
- [x] Playable placeholder story covering all eras
- [x] Three working mechanics with placeholder data
- [x] Team docs (this folder)

## Milestone 1: Foundations

**Goal:** Every role can work on their own files without blocking anyone else.

| Task | Owner |
| --- | --- |
| ✅ Fix offline cache redirect bug in `sw.js` | Lead Developer |
| Turn on branch protection for `main` and `develop` (PR + passing CI required) | Lead Developer |
| ✅ Add a pull request template and CODEOWNERS | Lead Developer |
| Research plan: list of primary sources to find for each era | Historical Researchers |
| Story outline: scene list for each era, with the historical anchor for each scene | Narrative Designers |
| Mechanic design notes: one page per mechanic covering goals, feedback, accessibility | Mechanics Developers |
| Map requirements: regions, rivers, places, and the sources for each | SVG Map Developer + Researchers |
| UI audit: mobile layout, contrast, keyboard navigation | Frontend Developer |

## Milestone 2: Vertical slice (Era 1)

**Goal:** One era, the American colonial period, is fully written, sourced, and polished. It sets the quality bar for the rest of the game.

- [ ] Era 1 scenes written in ink from the approved outline
- [ ] Era 1 dossiers sourced, with clause texts checked against the originals
- [ ] Decree Analyzer: hints, better feedback, results summary
- [ ] Cartographer-quality Mindanao base map with historical layers
- [ ] Final visual style for the story screen and dialogs
- [ ] First playtest with 5+ players outside the team, with notes recorded

## Milestone 3: Bridge and Era 2

- [ ] 1938–1941 bridge and 1942–1945 scenes written and sourced
- [ ] Archival Bridge: more document sets, explanation of each link
- [ ] Sanctuary Map: consequences that carry into later scenes, era overlays on the map
- [ ] Audio: ambient soundscapes per era (with mute and volume settings)

## Milestone 4: Epilogue and review

- [ ] Present-day epilogue written
- [ ] Every dossier through the full review process (`"verified": true`)
- [ ] Community consultant review of the whole game
- [ ] Accessibility pass (screen reader run-through, WCAG AA contrast)

## Milestone 5: Release

- [ ] Deploy to GitHub Pages (HTTPS, so offline mode works on phones)
- [ ] Tested on Chrome, Firefox, Safari, Android, iOS
- [ ] Credits and sources screen
- [ ] Merge `develop` → `main`, tag `v1.0.0`
