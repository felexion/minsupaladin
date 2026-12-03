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
 * @returns {Promise<{ score: number, total: number, answers: Record<string, string> }>}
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
      const legendId = `clause-${clause.id}-legend`;
      form.append(
        h('section', { class: 'clause', 'data-clause': clause.id },
          h('p', { class: 'clause__text', id: legendId }, `${i + 1}. ${clause.text}`),
          h('fieldset', { class: 'clause__tags', 'aria-labelledby': legendId },
            ...categories.map((cat) =>
              h('label', { title: cat.hint ?? '' },
                h('input', { type: 'radio', name: clause.id, value: cat.id, required: '' }),
                h('span', {}, cat.label),
              ),
            ),
          ),
          h('p', { class: 'mechanic__feedback', hidden: '' }),
        ),
      );
    });

    const submit = h('button', { type: 'submit', class: 'btn btn--primary' }, 'Compare with the archive');
    form.append(h('div', { class: 'mechanic__actions' }, submit));
    container.append(form);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const answers = {};
      let score = 0;

      for (const clause of clauses) {
        const answer = data.get(clause.id);
        answers[clause.id] = answer;
        const section = form.querySelector(`[data-clause="${clause.id}"]`);
        const match = answer === clause.category;
        if (match) score += 1;
        section.dataset.result = match ? 'match' : 'miss';

        const expected = categories.find((c) => c.id === clause.category)?.label ?? clause.category;
        const feedback = section.querySelector('.mechanic__feedback');
        feedback.hidden = false;
        feedback.textContent = `${match ? 'Same reading as the archive.' : `Archive reading: ${expected}.`} ${clause.note ?? ''}`.trim();
        section.querySelectorAll('input').forEach((input) => { input.disabled = true; });
      }

      submit.remove();
      const done = h('button', { type: 'button', class: 'btn btn--primary' }, 'Continue');
      form.querySelector('.mechanic__actions').append(
        h('p', { class: 'mechanic__feedback' }, `You matched ${score} of ${clauses.length} archive readings.`),
        done,
      );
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
