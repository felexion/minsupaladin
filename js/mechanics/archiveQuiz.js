/**
 * Archive Quiz — questions about documents the player has already read.
 *
 * Two uses, both registered in js/main.js:
 *   - check:  one short question right after a key dossier unlocks
 *             (`# mechanic: check <dossier_id>`).
 *   - review: a review at the end of an era, built from the dossiers this player
 *             actually unlocked (`# mechanic: review <era>`). Players on different
 *             lenses unlock different dossiers, so they get different questions.
 *
 * Questions live on each dossier in data/dossiers.json (field `questions`), with
 * `stage: "check"` or `stage: "review"`. Every answer must come from text already
 * in that dossier, so the quiz never adds a historical claim of its own.
 *
 * There is no fail state: the player can check without choosing, and every
 * question shows its explanation.
 */

/** Which dossier eras each end-of-era review covers. The bridge years are reviewed with Era 2. */
export const REVIEW_ERAS = {
  american: ['american'],
  japanese: ['bridge', 'japanese'],
};

/** Most questions in one end-of-era review. */
export const REVIEW_LIMIT = 8;

/** The check question for a dossier, or [] if it has none. */
export function checkQuestions(dossier) {
  const q = (dossier.questions ?? []).find((x) => x.stage === 'check');
  return q ? [{ ...q, dossier }] : [];
}

/**
 * Builds an end-of-era review from the dossiers the player unlocked.
 * Dossiers whose check question was missed (or skipped) are covered first, so a
 * short review still returns to them. Questions are taken round-robin across
 * dossiers (one each, then a second each, …) up to REVIEW_LIMIT, then shown in the
 * order the player met the dossiers. Check questions are never repeated here.
 *
 * @param {object} p
 * @param {string} p.era                       A key of REVIEW_ERAS
 * @param {Map<string, object>} p.dossiers
 * @param {string[]} p.unlocked                Dossier ids in the order they were unlocked
 * @param {Record<string, object>} p.results   State.game.mechanicResults
 */
export function reviewQuestions({ era, dossiers, unlocked, results = {}, limit = REVIEW_LIMIT }) {
  const eras = REVIEW_ERAS[era] ?? [];
  const seen = unlocked
    .map((id) => dossiers.get(id))
    .filter((d) => d && eras.includes(d.era));

  const missedCheck = (d) => {
    const r = results[`check:${d.id}`];
    return r && r.total > 0 && r.score < r.total;
  };
  const priority = [...seen.filter(missedCheck), ...seen.filter((d) => !missedCheck(d))];
  const pools = priority.map((d) => (d.questions ?? [])
    .filter((q) => q.stage === 'review')
    .map((q) => ({ ...q, dossier: d })));

  const picked = [];
  for (let round = 0; picked.length < limit; round += 1) {
    const layer = pools.map((pool) => pool[round]).filter(Boolean);
    if (!layer.length) break;
    picked.push(...layer.slice(0, limit - picked.length));
  }
  const order = new Map(seen.map((d, i) => [d.id, i]));
  return picked.sort((a, b) => order.get(a.dossier.id) - order.get(b.dossier.id));
}

/**
 * @param {object} ctx
 * @param {HTMLElement} ctx.container
 * @param {'check' | 'review'} ctx.mode
 * @param {Array<object>} ctx.questions  From checkQuestions() or reviewQuestions().
 *   Each: { id, prompt, options: [{ id, text }], answer, explain, dossier }
 * @param {string} [ctx.intro]
 * @returns {Promise<{ score: number, total: number, answers: Record<string, string | null> }>}
 *   `answers` is keyed by "<dossier_id>/<question_id>"; null for a question checked without choosing.
 */
export function run({ container, mode = 'review', questions = [], intro }) {
  return new Promise((resolve) => {
    const answers = {};
    let score = 0;
    const single = mode === 'check';

    container.replaceChildren();
    container.append(
      h('p', { class: 'mechanic__intro' }, intro ?? (single
        ? 'A quick note for the archive. Answer from what you just read.'
        : 'Before you close this part of the archive, check what you remember. Each answer comes from a dossier you read.')),
    );

    const stage = h('div', { class: `quiz quiz--${mode}` });
    // Rendered once and reused, so screen readers announce each new result.
    const status = h('div', { class: 'quiz__status', 'aria-live': 'polite' });
    container.append(stage, status);

    if (!questions.length) {
      finish();
      return;
    }
    showQuestion(0);

    function showQuestion(index) {
      const q = questions[index];
      const key = `${q.dossier.id}/${q.id}`;
      status.replaceChildren();

      const heading = h('p', { class: 'quiz__progress', tabindex: '-1' },
        single ? `From the dossier: ${q.dossier.title}` : `Question ${index + 1} of ${questions.length}`);
      const form = h('form', { class: 'quiz__question', novalidate: '', 'data-question': key },
        // No `required`: checking without an answer is allowed (no fail states).
        h('fieldset', { class: 'quiz__options' },
          h('legend', { class: 'quiz__prompt' }, q.prompt),
          ...q.options.map((option) =>
            h('label', {},
              h('input', { type: 'radio', name: key, value: option.id }),
              h('span', {}, option.text),
            ),
          ),
        ),
        h('div', { class: 'mechanic__actions' },
          h('button', { type: 'submit', class: 'btn btn--primary' }, 'Check answer'),
        ),
      );
      stage.replaceChildren(heading, form);
      if (index > 0) heading.focus();

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const answer = new FormData(form).get(key); // null when nothing was chosen
        const match = answer === q.answer;
        answers[key] = answer;
        if (match) score += 1;
        form.dataset.result = answer === null ? 'unanswered' : match ? 'match' : 'miss';

        form.querySelectorAll('input').forEach((input) => { input.disabled = true; });
        form.querySelectorAll('label').forEach((label) => {
          if (label.querySelector('input').value === q.answer) label.dataset.answer = '';
        });

        const expected = q.options.find((o) => o.id === q.answer)?.text ?? q.answer;
        let reading;
        if (answer === null) reading = `Not answered. Archive answer: ${expected}.`;
        else if (match) reading = 'Same answer as the archive.';
        else reading = `Archive answer: ${expected}.`;

        const feedback = h('div', { class: 'mechanic__feedback' },
          h('p', {}, `${reading} ${q.explain ?? ''}`.trim()),
        );
        if (!single) {
          const source = h('p', { class: 'quiz__source' }, `From the dossier: ${q.dossier.title} `);
          if (!q.dossier.verified) source.append(h('span', { class: 'badge badge--draft' }, 'Draft — unverified'));
          feedback.append(source);
        }
        status.replaceChildren(feedback);

        const actions = form.querySelector('.mechanic__actions');
        const last = index === questions.length - 1;
        let label = 'Next question';
        if (last) label = single ? 'Continue' : 'See results';
        const next = h('button', { type: 'button', class: 'btn btn--primary' }, label);
        actions.replaceChildren(next);
        next.focus();
        next.addEventListener('click', () => {
          if (!last) showQuestion(index + 1);
          else if (single) done();
          else finish();
        }, { once: true });
      }, { once: true });
    }

    function finish() {
      const btn = h('button', { type: 'button', class: 'btn btn--primary' }, 'Continue');
      stage.replaceChildren(h('div', { class: 'mechanic__actions' }, btn));
      status.replaceChildren(
        h('p', { class: 'mechanic__feedback' },
          questions.length
            ? `You gave the same answer as the archive on ${score} of ${questions.length} questions.`
            : 'There is nothing to review here yet.'),
      );
      btn.focus();
      btn.addEventListener('click', done, { once: true });
    }

    function done() {
      resolve({ score, total: questions.length, answers });
    }
  });
}

/** Tiny DOM helper: h('p', { class: 'x' }, 'text', childNode) */
function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
