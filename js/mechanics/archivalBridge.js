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
 * @param {object} ctx.config        { from: string[], to: string[], prompt?: string, fromLabel?: string, toLabel?: string } (dossier `bridge` field)
 * @param {Map<string, object>} ctx.dossiers
 * @returns {Promise<{ supported: number, unsupported: number, links: [string, string][] }>}
 */
export function run({ container, config, dossiers }) {
  return new Promise((resolve) => {
    const fromLabel = config.fromLabel ?? 'Earlier record';
    const toLabel = config.toLabel ?? 'Later record';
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
      h('fieldset', { class: 'bridge__column' },
        h('legend', {}, title),
        ...docs.map((doc) => {
          // The tag shows which numbered links use this card, so a link stays
          // visible on the card itself and not only in the list further down.
          const btn = h('button', {
            type: 'button',
            class: 'btn bridge__doc',
            'aria-pressed': 'false',
            'data-id': doc.id,
            'data-side': side,
          },
          h('span', { class: 'bridge__doc-title' }, `${doc.year} — ${doc.title}`),
          h('span', { class: 'bridge__doc-tag', hidden: '' }));
          btn.addEventListener('click', () => select(side, doc.id));
          return btn;
        }),
      );

    const grid = h('div', { class: 'bridge' },
      column(fromLabel, fromDocs, 'from'),
      column(toLabel, toDocs, 'to'),
    );
    const list = h('ul', { class: 'bridge__links', 'aria-label': 'Your links' });
    // Live region rendered empty with the bridge and filled on updates/submit,
    // because a live region created at the moment of change is often not announced.
    const status = h('div', { class: 'bridge__status', 'aria-live': 'polite' });
    const done = h('button', { type: 'button', class: 'btn btn--primary' }, 'Submit links');
    const actions = h('div', { class: 'mechanic__actions' }, done);
    container.append(grid, list, status, actions);

    function setHint(message) {
      status.replaceChildren(
        message ? h('p', { class: 'bridge__hint' }, message) : '',
      );
    }

    function select(side, id) {
      if (side === 'from') selectedFrom = selectedFrom === id ? null : id;
      else selectedTo = selectedTo === id ? null : id;

      grid.querySelectorAll('.bridge__doc').forEach((btn) => {
        const chosen = btn.dataset.side === 'from' ? selectedFrom : selectedTo;
        btn.setAttribute('aria-pressed', String(btn.dataset.id === chosen));
      });

      if (selectedFrom && selectedTo) {
        const key = `${selectedFrom}|${selectedTo}`;
        const docA = dossiers.get(selectedFrom);
        const docB = dossiers.get(selectedTo);
        const alreadyLinked = links.has(key);
        if (!alreadyLinked) {
          links.set(key, [selectedFrom, selectedTo]);
        }
        selectedFrom = selectedTo = null;
        grid.querySelectorAll('.bridge__doc').forEach((btn) => btn.setAttribute('aria-pressed', 'false'));
        renderLinks();
        setHint(
          alreadyLinked
            ? `${docA?.title ?? key} and ${docB?.title ?? ''} are already linked.`
            : `Linked ${docA?.title ?? ''} and ${docB?.title ?? ''}. ${links.size} link(s) ready.`,
        );
        return;
      }

      const activeId = selectedFrom ?? selectedTo;
      if (activeId) {
        const doc = dossiers.get(activeId);
        const otherColumn = selectedFrom ? toLabel : fromLabel;
        setHint(`Selected ${doc?.year ?? ''} — ${doc?.title ?? activeId}. Now choose a document from ${otherColumn}.`);
      } else {
        setHint('Selection cleared.');
      }
    }

    /** Number the links in order and mark each card with the links it is part of. */
    function renderCardStates() {
      const numbers = new Map();
      [...links.values()].forEach(([a, b], i) => {
        for (const id of [a, b]) numbers.set(id, [...(numbers.get(id) ?? []), i + 1]);
      });
      grid.querySelectorAll('.bridge__doc').forEach((btn) => {
        const nums = numbers.get(btn.dataset.id) ?? [];
        const tag = btn.querySelector('.bridge__doc-tag');
        if (nums.length) {
          btn.dataset.linked = '';
          tag.textContent = `Linked: ${nums.join(', ')}`;
          tag.hidden = false;
        } else {
          delete btn.dataset.linked;
          tag.textContent = '';
          tag.hidden = true;
        }
      });
    }

    function linkText(n, titleA, titleB) {
      return [
        h('span', { class: 'bridge__link-num', 'aria-hidden': 'true' }, String(n)),
        h('span', { class: 'bridge__link-text' },
          h('span', { class: 'visually-hidden' }, `Link ${n}: `),
          `${titleA} ↔ ${titleB}`),
      ];
    }

    function renderLinks() {
      renderCardStates();
      list.replaceChildren(
        ...[...links].map(([key, [a, b]], i) => {
          const docA = dossiers.get(a);
          const docB = dossiers.get(b);
          const titleA = docA?.title ?? a;
          const titleB = docB?.title ?? b;
          const remove = h('button', {
            type: 'button',
            class: 'btn btn--ghost',
            'aria-label': `Remove link ${titleA} to ${titleB}`,
          }, 'Remove');
          remove.addEventListener('click', () => {
            links.delete(key);
            renderLinks();
            setHint(`Removed link between ${titleA} and ${titleB}.`);
            const nextFocus = list.querySelector('button') ?? done;
            nextFocus.focus();
          });
          return h('li', {},
            h('div', { class: 'bridge__link-row' },
              ...linkText(i + 1, titleA, titleB),
              remove,
            ),
          );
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
      list.replaceChildren(
        ...pairs.map(([a, b], i) => {
          const docA = dossiers.get(a);
          const docB = dossiers.get(b);
          const titleA = docA?.title ?? a;
          const titleB = docB?.title ?? b;
          const match = isSupported(a, b);
          const row = h('div', { class: 'bridge__link-row' },
            ...linkText(i + 1, titleA, titleB),
            h('span', { class: 'badge' }, match ? 'Supported by the archive' : 'Needs more evidence'),
          );
          const item = h('li', { 'data-result': match ? 'supported' : 'unsupported' }, row);

          if (match && (docA?.summary || docB?.summary)) {
            const why = h('div', { class: 'bridge__why' },
              h('p', { class: 'bridge__why-label' }, 'Why they connect (from the archive):'),
              ...(docA?.summary ? [h('p', {}, h('strong', {}, `${docA.year} — ${titleA}: `), docA.summary)] : []),
              ...(docB?.summary ? [h('p', {}, h('strong', {}, `${docB.year} — ${titleB}: `), docB.summary)] : []),
            );
            item.append(why);
          }
          return item;
        }),
      );

      done.remove();
      const cont = h('button', { type: 'button', class: 'btn btn--primary' }, 'Continue');
      status.replaceChildren(
        h('p', { class: 'mechanic__feedback' },
          `${supported.length} link(s) supported by the archive, ${unsupported} still need evidence.`),
      );
      actions.append(cont);
      cont.focus();
      cont.addEventListener('click', () => resolve({ supported: supported.length, unsupported, links: pairs }), { once: true });
    }, { once: true });
  });
}

function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}