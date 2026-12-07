# MINSUPaladin Team Docs

Start here. This folder explains how the project fits together and what each role is responsible for.

## Read these first (everyone)

1. [Getting started](getting-started.md): install the tools, run the game locally.
2. [Branching and GitHub Desktop rules](branching.md): **one new branch per task, all Git work in GitHub Desktop.** Required before your first commit.
3. [AI coding agent rules](ai-agents.md): what AI agents may and may not do. **They never commit, open pull requests, or approve or merge them.** Required if you use any AI tool.
4. [Architecture](architecture.md): how the story, data, mechanics, and UI connect. Read at least the "Contracts" section.
5. [Content guidelines](content-guidelines.md): rules for historical accuracy and cultural respect. **Required for everyone**, not just writers and researchers.
6. [Roadmap](roadmap.md): milestones and what we're building next.

## Roles

Each role guide covers what you own, what you must not break, your first tasks, and your definition of done.

| Role | Team members | Guide | Main files |
| --- | --- | --- | --- |
| Lead Developer | Luis Philip Denis D. Bentoso | [lead-developer.md](roles/lead-developer.md) | `js/main.js`, `js/state.js`, `js/inkBridge.js`, `sw.js`, CI |
| Narrative Designer / Ink Scripter | Marek John S. Balabat, Jeorge Elisha Aniel Llovit | [narrative-designer.md](roles/narrative-designer.md) | `narrative/*.ink` |
| Historical Researcher | Sam Vincent N. Crisostomo, Edrian T. Yata | [historical-researcher.md](roles/historical-researcher.md) | `data/dossiers.json`, `docs/research/` |
| Interactive Mechanics Developer | Charles Godwin P. Caas, Aernel Asa E. Gloria, Dawn Justine P. Remiscal | [mechanics-developer.md](roles/mechanics-developer.md) | `js/mechanics/*.js` |
| SVG Map & Spatial UI Developer | Rizza Mae Wagas Colis | [map-developer.md](roles/map-developer.md) | `assets/maps/`, map rendering in `sanctuaryMap.js` |
| Frontend, UI & Layout Developer | Clark Vincent D. Mula | [frontend-developer.md](roles/frontend-developer.md) | `index.html`, `css/*.css` |

Role descriptions come from [`collaborators/`](../collaborators/).

## How the roles depend on each other

```text
Historical Researcher ──(verified facts, sources, dossiers)──▶ Narrative Designer
        │                                                          │
        │ dossier data (clauses, links, sites)                     │ ink tags: # mechanic, # dossier
        ▼                                                          ▼
Mechanics Developer ◀──────── mechanic contract ────────▶  Lead Developer (main.js, inkBridge.js)
        │                                                          │
        │ map sites, SVG ids                                       │ HTML structure, CSS classes
        ▼                                                          ▼
SVG Map Developer ◀──────────── design tokens ────────────▶ Frontend Developer
```

- **Researchers come before writers.** No scene ships with a historical claim a researcher hasn't checked.
- **Writers and mechanics developers agree on variables first.** Before a scene uses a new mechanic, agree on the tag and the ink variable it writes (see [Architecture → Contracts](architecture.md#contracts)).
- **The lead developer reviews every pull request** that touches `js/main.js`, `js/state.js`, `js/inkBridge.js`, `sw.js`, or CI.

## Questions

- Technical questions → Lead Developer.
- "Is this accurate?" → Historical Researchers.
- "How should this scene play?" → Narrative Designers.

Ask in the team chat, or open a GitHub issue so the answer is written down.
