# Frontend, UI & Layout Developer

**Team member:** Clark Vincent D. Mula

> Engineers responsible for translating structural HTML and visual design tokens into a responsive, readable, and consistent browser interface across desktop and mobile screens.

## You own

| Area | Files |
| --- | --- |
| Page structure: title screen, story view, dialogs | `index.html` |
| Design tokens: colors, type, spacing, motion, dark mode | `css/tokens.css` |
| Page shell and responsive layout | `css/layout.css` |
| Shared components: buttons, story text, choices, panels, dossier cards | `css/components.css` |

Mechanics Developers and the SVG Map Developer add styles for their own features in `components.css`. You keep that file consistent.

## How the CSS is organized

1. **`tokens.css`:** all values (colors, font sizes, spacing, radii, durations) live here as CSS variables. Dark mode and reduced motion only change tokens.
2. **`layout.css`:** the reset, the header/main/footer grid, and breakpoints.
3. **`components.css`:** one section per component, using [BEM](https://getbem.com/naming/)-style names: `block__element--modifier`, for example `story__line` and `btn--primary`.

**Rule: don't use raw colors or sizes in `layout.css` or `components.css`.** Add or reuse a token. That way the dark theme and text size settings keep working.

## Don't break

JavaScript depends on certain ids, classes, and `data-action` attributes. They're listed in [Architecture → Contracts](../architecture.md#css-classes-used-by-javascript). Restyle them as much as you like, but **don't rename or remove them** without updating the JS (ask the Lead Developer).

The **Text size** setting works by changing `--text-scale`. Every font size must go through the `--font-size-*` tokens, or it won't scale.

## Requirements

- **Responsive:** works from 320 px phones to wide desktops. Test at 360, 768, and 1280 px widths. The story column stays at a readable width (`--measure`).
- **Accessible (WCAG 2.1 AA):**
  - Text contrast of at least 4.5:1 (3:1 for large text), in **both** light and dark mode.
  - Visible focus outline on everything you can interact with. Never use `outline: none` without a replacement.
  - Touch targets of at least 44×44 px (`--tap-target`).
  - Correct heading order, landmarks (`header`, `main`, `footer`, `nav`), and labeled form fields.
  - Respect `prefers-reduced-motion` and the in-game "Reduce motion" setting.
- **Mobile details:** safe-area insets (notched phones), no horizontal scrolling, dialogs that fit on small screens and scroll inside.
- **Performance:** no large frameworks or icon fonts. System fonts or one self-hosted font at most. If you add font or image files, add them to `PRECACHE_URLS` in `sw.js`.

## Useful tools

- DevTools device toolbar (**Ctrl+Shift+M**) for screen sizes.
- DevTools → **Rendering** → *Emulate prefers-color-scheme: dark* and *prefers-reduced-motion*.
- DevTools → **Lighthouse** → Accessibility report.
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).
- Keyboard-only test: unplug the mouse and play through.

## First tasks (Milestone 1)

- [ ] **UI audit.** Play the game on desktop and phone sizes, in light and dark mode, and keyboard-only. List the problems as GitHub issues.
- [ ] **Contrast check** of every token pair in both themes. Fix any that fail AA.
- [ ] **Propose a visual direction** for the final look in `docs/design/visual-direction.md`: typography, palette, textures, era themes, reference images. Note any cultural motifs that need consultant review before use.
- [ ] **Improve the title screen** and add a simple loading state while the story compiles.
- [ ] Style the dialogs so mechanic UIs stay usable on a 360 px screen.

## Definition of done (for your PRs)

- [ ] Checked at 360, 768, and 1280 px, in light and dark mode.
- [ ] Keyboard-only play-through works, with a visible focus outline throughout.
- [ ] Lighthouse accessibility score of 95 or higher.
- [ ] No raw color or size values outside `tokens.css`.
- [ ] No JS-dependent ids or classes renamed.
