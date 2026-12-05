/**
 * Decree Analyzer — the player reads a colonial or Commonwealth decree clause by
 * clause and tags what each clause does (claims authority, controls land,
 * imposes obligations, grants or withholds rights...). Their tags are compared
 * with the annotations in data/dossiers.json, and each clause then shows a
 * short explanation.
 *
 * There is no fail state: the score only feeds the ink variable `decree_insight`.
 *
 * @param {object} ctx
 * @param {HTMLElement} ctx.container
 * @param {object} ctx.dossier       Dossier with a `clauses` array.
 * @param {{id: string, label: string, hint?: string}[]} ctx.categories
 * @returns {Promise<{ score: number, total: number, answers: Record<string, string | null> }>}
 *   `answers` is null for a clause the player left blank.
 */
export function run({ container, dossier, categories }) {
  return new Promise((resolve) => {
    const clauses = dossier.clauses ?? [];
    container.replaceChildren();

    container.append(
      h('p', { class: 'mechanic__intro' },
        `Read each clause of “${dossier.title}”. Choose what you think it does. Then compare your reading with the archive notes.`),
    );

    const form = h('form', { class: 'decree', novalidate: '' });
    clauses.forEach((clause, i) => {
      form.append(
        h('section', { class: 'clause', 'data-clause': clause.id },
          // The clause text is the fieldset's <legend>, so screen readers name the group with it.
          // No `required` on the radios: leaving a clause blank is allowed (no fail states).
          h('fieldset', { class: 'clause__tags' },
            h('legend', { class: 'clause__text' }, `${i + 1}. ${clause.text}`),
            ...categories.map((cat) =>
              h('label', { title: cat.hint ?? '' },
                h('input', { type: 'radio', name: clause.id, value: cat.id }),
                h('span', {}, cat.label),
              ),
            ),
          ),
          h('p', { class: 'mechanic__feedback', hidden: '' }),
        ),
      );
    });

    // Live region for the result. It is rendered empty with the form and filled on compare,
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

      for (const clause of clauses) {
        const answer = data.get(clause.id); // null when the clause was left blank
        answers[clause.id] = answer;
        const section = form.querySelector(`[data-clause="${clause.id}"]`);
        const match = answer === clause.category;
        if (match) score += 1;
        section.dataset.result = answer === null ? 'unanswered' : match ? 'match' : 'miss';

        const expected = categories.find((c) => c.id === clause.category)?.label ?? clause.category;
        let reading;
        if (answer === null) reading = `Not answered. Archive reading: ${expected}.`;
        else if (match) reading = 'Same reading as the archive.';
        else reading = `Archive reading: ${expected}.`;
        const feedback = section.querySelector('.mechanic__feedback');
        feedback.hidden = false;
        feedback.textContent = `${reading} ${clause.note ?? ''}`.trim();
        section.querySelectorAll('input').forEach((input) => { input.disabled = true; });
      }

      submit.remove();
      const done = h('button', { type: 'button', class: 'btn btn--primary' }, 'Continue');
      status.append(
        h('p', { class: 'mechanic__feedback' }, `You matched ${score} of ${clauses.length} archive readings.`),
      );
      form.querySelector('.mechanic__actions').append(done);
      done.focus();
      done.addEventListener('click', () => resolve({ score, total: clauses.length, answers }), { once: true });
    });
  });
}

/** Tiny DOM helper: h('p', { class: 'x' }, 'text', childNode) */
function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
