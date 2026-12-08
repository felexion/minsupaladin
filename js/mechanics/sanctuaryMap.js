/**
 * Sanctuary Map — during the occupation, the player helps a family decide where
 * to shelter. Sites are drawn on assets/maps/mindanao.svg. Each site has
 * trade-offs (distance, cover, food, water, kin ties). No site is "correct".
 * The choice shapes later scenes through the ink variable `sanctuary_choice`.
 *
 * Keyboard: Tab to a site (on the map or in the list), Enter or Space to inspect it.
 * After "Shelter here", the choice is locked, a line names the chosen site, and
 * focus moves to Continue. The Promise resolves only when Continue is pressed.
 * If the map can't load, the sites are shown as a list of buttons so the story
 * can continue (no fail state).
 *
 * @param {object} ctx
 * @param {HTMLElement} ctx.container
 * @param {object} ctx.dossier   Dossier with a `sites` array:
 *                               [{ id, name, x, y, summary, factors: { label: value } }]
 * @param {string} [ctx.mapUrl]
 * @returns {Promise<{ siteId: string }>}
 */

// Show the list of sites next to the map every time, not only when the map fails.
// Agreed with Rizza (docs/map/structure.md §8): every site gets a 44×44 px target.
// Set to false to show the list only when the map fails.
const ALWAYS_SHOW_LIST = true;

export async function run({ container, dossier, mapUrl = 'assets/maps/mindanao.svg' }) {
  container.replaceChildren(h('p', { class: 'mechanic__intro' }, 'Loading map…'));

  const sites = dossier.sites ?? [];

  // null when the map can't be loaded or parsed; the list is shown instead.
  let svg = null;
  try {
    const svgText = await fetch(mapUrl).then((r) => {
      if (!r.ok) throw new Error(`Map failed to load (${r.status})`);
      return r.text();
    });
    const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
    if (doc.documentElement.localName !== 'svg' || doc.querySelector('parsererror')) {
      throw new Error('Map file is not valid SVG');
    }
    svg = doc.documentElement;
    svg.setAttribute('role', 'radiogroup');
    svg.setAttribute('aria-label', 'Possible places of refuge');
  } catch (err) {
    console.warn(`[sanctuary] ${err.message}. Showing the list of places instead.`);
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const layer = document.createElementNS(SVG_NS, 'g');
  layer.setAttribute('id', 'sanctuary-sites');
  svg?.append(layer);

  return new Promise((resolve) => {
    let selected = null;
    let locked = false;

    const details = h('div', { class: 'sanctuary__details', 'aria-live': 'polite' },
      h('p', { class: 'mechanic__intro' },
        svg ? 'Select a place on the map to weigh what it offers and what it costs.'
            : 'Select a place from the list to weigh what it offers and what it costs.'));
    const confirm = h('button', { type: 'button', class: 'btn btn--primary', disabled: '' }, 'Shelter here');
    const actions = h('div', { class: 'mechanic__actions' }, confirm);
    const list = h('div', { class: 'sanctuary__list', role: 'group', 'aria-label': 'Places of refuge' });
    const showList = !svg || ALWAYS_SHOW_LIST;

    container.replaceChildren(
      h('p', { class: 'mechanic__intro' }, dossier.summary ?? ''),
      ...(svg ? [] : [h('p', { class: 'mechanic__feedback' }, 'The map could not load. Choose a place from the list instead.')]),
      h('div', { class: 'sanctuary' },
        ...(svg ? [h('div', { class: 'sanctuary__map' }, svg)] : []),
        ...(showList ? [list] : []),
        details,
      ),
      actions,
    );

    for (const site of sites) {
      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('class', 'sanctuary__site');
      dot.setAttribute('cx', site.x);
      dot.setAttribute('cy', site.y);
      dot.setAttribute('r', '12');
      dot.setAttribute('tabindex', '0');
      dot.setAttribute('role', 'radio');
      dot.setAttribute('aria-checked', 'false');
      dot.setAttribute('aria-label', site.name);
      dot.dataset.id = site.id;
      const title = document.createElementNS(SVG_NS, 'title');
      title.textContent = site.name;
      dot.append(title);

      const pick = () => selectSite(site);
      dot.addEventListener('click', pick);
      dot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
      layer.append(dot);

      const option = h('button', { type: 'button', class: 'btn sanctuary__option', 'aria-pressed': 'false', 'data-id': site.id }, site.name);
      option.addEventListener('click', pick);
      list.append(option);
    }

    function selectSite(site) {
      if (locked) return;
      selected = site;
      layer.querySelectorAll('.sanctuary__site').forEach((c) => c.setAttribute('aria-checked', String(c.dataset.id === site.id)));
      list.querySelectorAll('.sanctuary__option').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === site.id)));
      details.replaceChildren(
        h('h3', {}, site.name),
        h('p', {}, site.summary),
        h('dl', {}, ...Object.entries(site.factors ?? {}).flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
      );
      confirm.disabled = false;
    }

    // Lock the choice, name it, and wait for Continue. `site` is null only when
    // the dossier has no sites, so the story can still go on.
    function finish(site) {
      locked = true;
      layer.querySelectorAll('.sanctuary__site').forEach((dot) => {
        dot.setAttribute('tabindex', '-1');
        dot.setAttribute('aria-disabled', 'true');
      });
      list.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      confirm.remove();

      const feedback = h('p', { class: 'mechanic__feedback', id: 'sanctuary-feedback' },
        site ? `You chose: ${site.name}.` : 'There are no places to choose from on this map.');
      const cont = h('button', { type: 'button', class: 'btn btn--primary', 'aria-describedby': 'sanctuary-feedback' }, 'Continue');
      actions.append(feedback, cont);
      cont.addEventListener('click', () => resolve({ siteId: site?.id ?? '' }), { once: true });
      cont.focus();
    }

    confirm.addEventListener('click', () => {
      if (selected && !locked) finish(selected);
    });

    if (sites.length === 0) finish(null);
  });
}

function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
