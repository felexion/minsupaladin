/**
 * Archival Bridge — connects documents across eras. The player selects one
 * document from the earlier era and one from the later era to draw a link
 * between them. Links that match a dossier's `links` array count as
 * "supported by the archive". Other links are kept but flagged for review,
 * since the record is incomplete and the player may be noticing something real.
 *
 * Feeds the ink variable `archive_links`.
 *
 * @param {object} ctx
 * @param {HTMLElement} ctx.container
 * @param {object} ctx.config        { from: string[], to: string[], prompt?: string } (dossier `bridge` field)
 * @param {Map<string, object>} ctx.dossiers
 * @returns {Promise<{ supported: number, unsupported: number, links: [string, string][] }>}
 */
export function run({ container, config, dossiers }) {
  return new Promise((resolve) => {
    const fromDocs = config.from.map((id) => dossiers.get(id)).filter(Boolean);
    const toDocs = config.to.map((id) => dossiers.get(id)).filter(Boolean);
    /** @type {Map<string, [string, string]>} key "a|b" → pair */
    const links = new Map();
    let selectedFrom = null;
    let selectedTo = null;

    container.replaceChildren();
    container.append(
      h('p', { class: 'mechanic__intro' },
        config.prompt ?? 'Select one document from each column to link them. Look for continuities: the same idea, office, or land rule carried forward.'),
    );

    const column = (title, docs, side) =>
      h('div', { class: 'bridge__column' },
        h('h3', {}, title),
        ...docs.map((doc) => {
          const btn = h('button', { type: 'button', class: 'btn bridge__doc', 'aria-pressed': 'false', 'data-id': doc.id, 'data-side': side },
            `${doc.year} — ${doc.title}`);
          btn.addEventListener('click', () => select(side, doc.id));
          return btn;
        }),
      );

    const grid = h('div', { class: 'bridge' },
      column(config.fromLabel ?? 'Earlier record', fromDocs, 'from'),
      column(config.toLabel ?? 'Later record', toDocs, 'to'),
    );
    const list = h('ul', { class: 'bridge__links', 'aria-label': 'Your links', 'aria-live': 'polite' });
    const done = h('button', { type: 'button', class: 'btn btn--primary' }, 'Submit links');
    container.append(grid, list, h('div', { class: 'mechanic__actions' }, done));

    function select(side, id) {
      if (side === 'from') selectedFrom = selectedFrom === id ? null : id;
      else selectedTo = selectedTo === id ? null : id;
      grid.querySelectorAll('.bridge__doc').forEach((btn) => {
        const chosen = btn.dataset.side === 'from' ? selectedFrom : selectedTo;
        btn.setAttribute('aria-pressed', String(btn.dataset.id === chosen));
      });
      if (selectedFrom && selectedTo) {
        links.set(`${selectedFrom}|${selectedTo}`, [selectedFrom, selectedTo]);
        selectedFrom = selectedTo = null;
        grid.querySelectorAll('.bridge__doc').forEach((btn) => btn.setAttribute('aria-pressed', 'false'));
        renderLinks();
      }
    }

    function renderLinks() {
      list.replaceChildren(
        ...[...links].map(([key, [a, b]]) => {
          const remove = h('button', { type: 'button', class: 'btn btn--ghost', 'aria-label': `Remove link ${dossiers.get(a).title} to ${dossiers.get(b).title}` }, 'Remove');
          remove.addEventListener('click', () => { links.delete(key); renderLinks(); });
          return h('li', {}, h('span', {}, `${dossiers.get(a).title} ↔ ${dossiers.get(b).title}`), remove);
        }),
      );
    }

    const isSupported = (a, b) =>
      (dossiers.get(a)?.links ?? []).includes(b) || (dossiers.get(b)?.links ?? []).includes(a);

    done.addEventListener('click', () => {
      const pairs = [...links.values()];
      const supported = pairs.filter(([a, b]) => isSupported(a, b));
      const unsupported = pairs.length - supported.length;

      grid.querySelectorAll('button').forEach((btn) => { btn.disabled = true; });
      list.querySelectorAll('button').forEach((btn) => btn.remove());
      list.querySelectorAll('li').forEach((li, i) => {
        const [a, b] = pairs[i];
        li.append(h('span', { class: 'badge' }, isSupported(a, b) ? 'Supported by the archive' : 'Needs more evidence'));
      });

      done.remove();
      const cont = h('button', { type: 'button', class: 'btn btn--primary' }, 'Continue');
      container.querySelector('.mechanic__actions').append(
        h('p', { class: 'mechanic__feedback' },
          `${supported.length} link(s) supported by the archive, ${unsupported} still need evidence.`),
        cont,
      );
      cont.focus();
      cont.addEventListener('click', () => resolve({ supported: supported.length, unsupported, links: pairs }), { once: true });
    });
  });
}

function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
