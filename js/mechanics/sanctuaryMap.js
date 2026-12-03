/**
 * Sanctuary Map — during the occupation, the player helps a family decide where
 * to shelter. Sites are drawn on assets/maps/mindanao.svg. Each site has
 * trade-offs (distance, cover, food, water, kin ties). No site is "correct".
 * The choice shapes later scenes through the ink variable `sanctuary_choice`.
 *
 * Keyboard: Tab to a site, Enter or Space to inspect it.
 *
 * @param {object} ctx
 * @param {HTMLElement} ctx.container
 * @param {object} ctx.dossier   Dossier with a `sites` array:
 *                               [{ id, name, x, y, summary, factors: { label: value } }]
 * @param {string} [ctx.mapUrl]
 * @returns {Promise<{ siteId: string }>}
 */
export async function run({ container, dossier, mapUrl = 'assets/maps/mindanao.svg' }) {
  container.replaceChildren(h('p', { class: 'mechanic__intro' }, 'Loading map…'));

  const svgText = await fetch(mapUrl).then((r) => {
    if (!r.ok) throw new Error(`Map failed to load (${r.status})`);
    return r.text();
  });
  const svg = new DOMParser().parseFromString(svgText, 'image/svg+xml').documentElement;
  svg.setAttribute('role', 'radiogroup');
  svg.setAttribute('aria-label', 'Possible places of refuge');

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const layer = document.createElementNS(SVG_NS, 'g');
  layer.setAttribute('id', 'sanctuary-sites');
  svg.append(layer);

  return new Promise((resolve) => {
    let selected = null;

    const details = h('div', { class: 'sanctuary__details', 'aria-live': 'polite' },
      h('p', { class: 'mechanic__intro' }, 'Select a place on the map to weigh what it offers and what it costs.'));
    const confirm = h('button', { type: 'button', class: 'btn btn--primary', disabled: '' }, 'Shelter here');

    container.replaceChildren(
      h('p', { class: 'mechanic__intro' }, dossier.summary ?? ''),
      h('div', { class: 'sanctuary' },
        h('div', { class: 'sanctuary__map' }, svg),
        details,
      ),
      h('div', { class: 'mechanic__actions' }, confirm),
    );

    for (const site of dossier.sites ?? []) {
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

      const pick = () => selectSite(site, dot);
      dot.addEventListener('click', pick);
      dot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
      layer.append(dot);
    }

    function selectSite(site, dot) {
      selected = site;
      layer.querySelectorAll('.sanctuary__site').forEach((c) => c.setAttribute('aria-checked', String(c === dot)));
      details.replaceChildren(
        h('h3', {}, site.name),
        h('p', {}, site.summary),
        h('dl', {}, ...Object.entries(site.factors ?? {}).flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
      );
      confirm.disabled = false;
    }

    confirm.addEventListener('click', () => {
      if (selected) resolve({ siteId: selected.id });
    });
  });
}

function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
