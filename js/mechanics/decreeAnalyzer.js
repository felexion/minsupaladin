/**
 * Decree Analyzer — the player reads a colonial or Commonwealth decree clause by
 * clause and tags what each clause does (claims authority, controls land,
 * imposes obligations, grants or withholds rights...). Their tags are compared
 * with the annotations in data/dossiers.json. Each clause then shows the
 * player's reading beside the archive's, with the clause's note, and a summary
 * counts the readings per category before the player continues.
 *
 * There is no fail state: the score only feeds the ink variable `decree_insight`.
 * Opening the category hints never changes the score.
 *
 * @param {object} ctx
 * @param {HTMLElement} ctx.container
 * @param {object} ctx.dossier       Dossier with a `clauses` array.
 * @param {{id: string, label: string, hint?: string}[]} ctx.categories
 * @returns {Promise<{ score: number, total: number, answers: Record<string, string | null> }>}
 *   `answers` is null for a clause the player left blank. Resolves once, on Continue.
 */
export function run({ container, dossier, categories }) {
  return new Promise((resolve) => {
    const clauses = dossier.clauses ?? [];
    const labelOf = (id) => categories.find((c) => c.id === id)?.label ?? id;
    container.replaceChildren();

    container.append(
      h('p', { class: 'mechanic__intro' },
        `Read each clause of “${dossier.title}”. Choose what you think it does. Then compare your reading with the archive notes.`),
    );

    // Hints on request. The hints belong to the categories, not the clauses,
    // so one toggle above the clauses shows all of them.
    const withHints = categories.filter((cat) => cat.hint);
    if (withHints.length) {
      const hintsId = `decree-hints-${dossier.id}`;
      const toggle = h('button', {
        type: 'button', class: 'btn clause__hints-toggle', 'aria-expanded': 'false', 'aria-controls': hintsId,
      }, 'What do the categories mean?');
      const hints = h('dl', { class: 'clause__hints', id: hintsId, hidden: '' },
        ...withHints.flatMap((cat) => [h('dt', {}, cat.label), h('dd', {}, cat.hint)]),
      );
      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        hints.hidden = open;
      });
      container.append(h('div', { class: 'clause__help' }, toggle, hints));
    }

    const form = h('form', { class: 'decree', novalidate: '' });
    clauses.forEach((clause, i) => {
      form.append(
        h('section', { class: 'clause', 'data-clause': clause.id },
          // The clause text is the fieldset's <legend>, so screen readers name the group with it.
          // No `required` on the radios: leaving a clause blank is allowed (no fail states).
          h('fieldset', { class: 'clause__tags' },
            h('legend', { class: 'clause__text' }, `${i + 1}. ${clause.text}`),
            ...categories.map((cat) =>
              h('label', {},
                h('input', { type: 'radio', name: clause.id, value: cat.id }),
                h('span', {}, cat.label),
              ),
            ),
          ),
          h('p', { class: 'mechanic__feedback', hidden: '' }),
        ),
      );
    });

    // Live region for the summary. It is rendered empty with the form and filled on compare,
    // because a live region created at the moment of the change is often not announced.
    const status = h('div', { class: 'clause__status', 'aria-live': 'polite' });
    const submit = h('button', { type: 'submit', class: 'btn btn--primary' }, 'Compare with the archive');
    form.append(status, h('div', { class: 'mechanic__actions' }, submit));
    container.append(form);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const answers = {};
      let score = 0;

      clauses.forEach((clause) => {
        const answer = data.get(clause.id); // null when the clause was left blank
        answers[clause.id] = answer;
        const section = form.querySelector(`[data-clause="${clause.id}"]`);
        const match = answer === clause.category;
        if (match) score += 1;
        section.dataset.result = answer === null ? 'unanswered' : match ? 'match' : 'miss';

        // The player's reading beside the archive's, then the clause's note.
        const archive = labelOf(clause.category);
        let reading;
        if (answer === null) reading = `Not answered. Archive reading: ${archive}.`;
        else if (match) reading = `Your reading: ${archive}. Same as the archive.`;
        else reading = `Your reading: ${labelOf(answer)}. Archive reading: ${archive}.`;
        const feedback = section.querySelector('.mechanic__feedback');
        feedback.hidden = false;
        feedback.append(h('span', { class: 'clause__reading' }, reading));
        if (clause.note) feedback.append(h('span', { class: 'clause__note' }, clause.note));
        section.querySelectorAll('input').forEach((input) => { input.disabled = true; });
      });

      submit.remove();
      status.append(summarize({ clauses, categories, answers, score }));
      const done = h('button', { type: 'button', class: 'btn btn--primary' }, 'Continue');
      form.querySelector('.mechanic__actions').append(done);
      done.focus();
      done.addEventListener('click', () => resolve({ score, total: clauses.length, answers }), { once: true });
    });
  });
}

/**
 * Summary shown after compare: the score, each category's count of archive
 * readings with how many the player matched, and which clauses matched.
 * The counts say "of the clauses shown" because a dossier holds a chosen
 * sample of clauses, not the whole law (design note, section 3).
 */
function summarize({ clauses, categories, answers, score }) {
  const numbers = (list) =>
    `${list.length > 1 ? 'clauses' : 'clause'} ${list.map((clause) => clauses.indexOf(clause) + 1).join(', ')}`;
  const matched = clauses.filter((c) => answers[c.id] === c.category);
  const different = clauses.filter((c) => answers[c.id] !== null && answers[c.id] !== c.category);
  const blank = clauses.filter((c) => answers[c.id] === null);

  const perCategory = categories.map((cat) => {
    const inCategory = clauses.filter((c) => c.category === cat.id);
    const hits = inCategory.filter((c) => answers[c.id] === cat.id).length;
    const count = `${cat.label}: ${inCategory.length} of the clauses shown.`;
    return h('li', {}, inCategory.length ? `${count} You matched ${hits}.` : count);
  });

  const byClause = [
    matched.length && `Matched: ${numbers(matched)}.`,
    different.length && `Different reading: ${numbers(different)}.`,
    blank.length && `Not answered: ${numbers(blank)}.`,
  ].filter(Boolean).map((text) => h('li', {}, text));

  return h('section', { class: 'mechanic__feedback clause__summary' },
    h('h3', { class: 'clause__summary-title' }, 'Summary'),
    h('p', {}, `You matched ${score} of ${clauses.length} archive readings.`),
    h('p', {}, 'Archive readings by category:'),
    h('ul', {}, ...perCategory),
    h('p', {}, 'By clause:'),
    h('ul', {}, ...byClause),
  );
}

/** Tiny DOM helper: h('p', { class: 'x' }, 'text', childNode) */
function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
