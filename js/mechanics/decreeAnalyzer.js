/**
 * Decree Analyzer — the player reads a colonial or Commonwealth decree clause by
 * clause and tags what each clause does (claims authority, controls land,
 * imposes obligations, grants or withholds rights...). Their tags are compared
 * with the annotations in data/dossiers.json.
 *
 * Layout: one clause at a time, with a progress row (one dot per clause, which
 * also jumps to that clause) and Back / Next buttons. Each choice shows its
 * category hint under the label, so there is no separate hints panel. After
 * "Compare with the archive", a results view lists every clause with the
 * player's reading beside the archive's and the clause's note, then counts the
 * archive readings per category.
 *
 * There is no fail state: clauses can be left blank, and the score only feeds
 * the ink variable `decree_insight`.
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
    let current = 0;
    container.replaceChildren();

    const intro = h('p', { class: 'mechanic__intro' },
      `Read each clause of “${dossier.title}” and choose what it does. Then compare your reading with the archive notes.`);

    // Progress: "Clause 2 of 4" and one dot per clause. The dots are buttons, so
    // the player can go back to any clause; each says whether it has an answer.
    const counter = h('p', { class: 'clause__counter', tabindex: '-1' });
    const dots = h('ol', { class: 'clause__dots' },
      ...clauses.map((clause, i) => h('li', {},
        h('button', { type: 'button', class: 'clause__dot', 'data-index': String(i) }),
      )),
    );
    const progress = h('div', { class: 'clause__progress' }, counter, dots);

    const form = h('form', { class: 'decree', novalidate: '' });
    clauses.forEach((clause) => {
      form.append(
        h('section', { class: 'clause', 'data-clause': clause.id, hidden: '' },
          // The clause text is the fieldset's <legend>, so screen readers name the group with it.
          // No `required` on the radios: leaving a clause blank is allowed (no fail states).
          h('fieldset', { class: 'clause__tags' },
            h('legend', { class: 'clause__text' }, clause.text),
            ...categories.map((cat) =>
              h('label', { class: 'clause__choice' },
                h('input', { type: 'radio', name: clause.id, value: cat.id }),
                h('span', { class: 'clause__choice-text' },
                  h('span', { class: 'clause__choice-label' }, cat.label),
                  cat.hint ? h('span', { class: 'clause__choice-hint' }, cat.hint) : '',
                ),
              ),
            ),
          ),
        ),
      );
    });

    const back = h('button', { type: 'button', class: 'btn' }, 'Back');
    const next = h('button', { type: 'button', class: 'btn btn--primary' }, 'Next clause');
    const compare = h('button', { type: 'submit', class: 'btn btn--primary' }, 'Compare with the archive');
    const nav = h('div', { class: 'mechanic__actions clause__nav' }, back, next, compare);
    form.append(nav);

    // Live region, rendered empty and filled on compare, so the result is announced.
    const status = h('div', { class: 'clause__status', 'aria-live': 'polite' });
    container.append(intro, progress, form, status);

    const sections = [...form.querySelectorAll('.clause')];
    const answered = (i) => form.querySelector(`input[name="${clauses[i].id}"]:checked`) !== null;

    function show(index, { focus = true } = {}) {
      current = index;
      sections.forEach((section, i) => { section.hidden = i !== index; });
      counter.textContent = `Clause ${index + 1} of ${clauses.length}`;
      updateDots();
      back.disabled = index === 0;
      const last = index === clauses.length - 1;
      next.hidden = last;
      compare.hidden = !last;
      if (focus) counter.focus();
    }

    function updateDots() {
      dots.querySelectorAll('.clause__dot').forEach((dot, i) => {
        const done = answered(i);
        dot.dataset.state = i === current ? 'current' : done ? 'done' : 'todo';
        dot.setAttribute('aria-label', `Clause ${i + 1}${done ? ', answered' : ', not answered'}`);
        if (i === current) dot.setAttribute('aria-current', 'step');
        else dot.removeAttribute('aria-current');
      });
    }

    dots.addEventListener('click', (event) => {
      const dot = event.target.closest('.clause__dot');
      if (dot) show(Number(dot.dataset.index));
    });
    back.addEventListener('click', () => show(Math.max(0, current - 1)));
    next.addEventListener('click', () => show(Math.min(clauses.length - 1, current + 1)));
    form.addEventListener('change', updateDots);
    // Enter on an option would submit the form from any clause and skip the rest.
    // Before the last clause it moves on instead; on the last it compares.
    form.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' || event.target.tagName !== 'INPUT') return;
      event.preventDefault();
      if (event.repeat) return;
      if (current < clauses.length - 1) show(current + 1);
      else form.requestSubmit(compare);
    });

    if (!clauses.length) {
      showResults({});
      return;
    }
    show(0, { focus: false });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const answers = {};
      clauses.forEach((clause) => { answers[clause.id] = data.get(clause.id); }); // null when blank
      showResults(answers);
    }, { once: true });

    function showResults(answers) {
      const score = clauses.filter((c) => answers[c.id] === c.category).length;

      const list = h('ol', { class: 'clause__results' },
        ...clauses.map((clause, i) => {
          const answer = answers[clause.id] ?? null;
          const match = answer === clause.category;
          const archive = labelOf(clause.category);
          let reading;
          let verdict;
          if (answer === null) {
            reading = `Not answered. Archive reading: ${archive}.`;
            verdict = 'Not answered';
          } else if (match) {
            reading = `Your reading: ${archive}. Same as the archive.`;
            verdict = 'Same reading';
          } else {
            reading = `Your reading: ${labelOf(answer)}. Archive reading: ${archive}.`;
            verdict = 'Different reading';
          }
          return h('li', {
            class: 'clause',
            'data-clause': clause.id,
            'data-result': answer === null ? 'unanswered' : match ? 'match' : 'miss',
          },
            // The verdict repeats the reading's meaning as a short label; it is hidden from
            // screen readers, which already hear it in the reading below.
            h('p', { class: 'clause__result-head' },
              h('span', {}, `Clause ${i + 1}`),
              h('span', { class: 'clause__verdict', 'aria-hidden': 'true' }, verdict),
            ),
            h('p', { class: 'clause__text' }, clause.text),
            h('p', { class: 'mechanic__feedback' },
              h('span', { class: 'clause__reading' }, reading),
              clause.note ? h('span', { class: 'clause__note' }, clause.note) : '',
            ),
          );
        }),
      );

      const done = h('button', { type: 'button', class: 'btn btn--primary' }, 'Continue');
      intro.textContent = `Your reading of “${dossier.title}”, beside the archive notes.`;
      progress.remove();
      form.replaceChildren(list, h('div', { class: 'mechanic__actions' }, done));
      const summary = summarize({ clauses, categories, answers, score });
      status.append(summary);
      // The summary goes first, above the clause list. Focus its title so the player
      // starts reading from the top; Continue is the next stop after the list.
      form.before(status);
      const title = summary.querySelector('.clause__summary-title');
      title.setAttribute('tabindex', '-1');
      title.focus({ preventScroll: true });
      container.closest('dialog')?.scrollTo(0, 0);
      container.scrollTo?.(0, 0);
      done.addEventListener('click', () => resolve({ score, total: clauses.length, answers }), { once: true });
    }
  });
}

/**
 * Summary shown after compare: the score, then each category's count of archive
 * readings with how many the player matched. The counts say "of the clauses
 * shown" because a dossier holds a chosen sample of clauses, not the whole law
 * (design note, section 3).
 */
function summarize({ clauses, categories, answers, score }) {
  const perCategory = categories.map((cat) => {
    const inCategory = clauses.filter((c) => c.category === cat.id);
    const hits = inCategory.filter((c) => answers[c.id] === cat.id).length;
    return h('li', { 'data-empty': inCategory.length ? null : '' },
      h('span', { class: 'clause__summary-label' }, cat.label),
      h('span', { class: 'clause__summary-count' },
        inCategory.length
          ? `${inCategory.length} of the clauses shown · you matched ${hits}`
          : '0 of the clauses shown'),
    );
  });

  return h('section', { class: 'mechanic__feedback clause__summary' },
    h('h3', { class: 'clause__summary-title' }, `You matched ${score} of ${clauses.length} archive readings.`),
    h('p', {}, 'Archive readings by category:'),
    h('ul', { class: 'clause__summary-list' }, ...perCategory),
  );
}

/** Tiny DOM helper: h('p', { class: 'x' }, 'text', childNode). A null attribute is skipped. */
function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) if (value !== null) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
