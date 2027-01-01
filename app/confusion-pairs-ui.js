'use strict';
/* Confusion-pair drill surface. Recall before reveal: renders only
 * session.current() (id/pair/prompt/position) and shows the answer
 * solely from the attempt() result after a non-empty attempt.
 * Never reads the engine item list. textContent only.
 * Device/ears UNVERIFIED until run in the app. */

function mountConfusionPairs(card, createSession) {
  if (!card || typeof createSession !== 'function') return null;
  const session = createSession();
  const promptEl = card.querySelector('[data-confusion-prompt]');
  const metaEl = card.querySelector('[data-confusion-meta]');
  const inputEl = card.querySelector('[data-confusion-input]');
  const checkEl = card.querySelector('[data-confusion-check]');
  const nextEl = card.querySelector('[data-confusion-next]');
  const resultEl = card.querySelector('[data-confusion-result]');
  if (!promptEl || !inputEl || !checkEl || !nextEl || !resultEl) return null;

  function render() {
    const current = session.current();
    if (!current) {
      promptEl.textContent = 'Drill complete.';
      if (metaEl) metaEl.textContent = '';
      inputEl.disabled = true;
      checkEl.disabled = true;
      nextEl.disabled = true;
      return;
    }
    promptEl.textContent = current.prompt;
    if (metaEl) metaEl.textContent = `${current.pair} · ${current.position} of ${current.total}`;
    inputEl.value = '';
    resultEl.textContent = '';
    nextEl.disabled = true;
  }

  checkEl.addEventListener('click', () => {
    const outcome = session.attempt(inputEl.value);
    if (!outcome) {
      resultEl.textContent = 'Type an answer first.';
      return;
    }
    resultEl.textContent = outcome.correct
      ? `Correct: ${outcome.answer}. ${outcome.why}`
      : `Not quite: ${outcome.answer}. ${outcome.why}`;
    nextEl.disabled = false;
  });
  nextEl.addEventListener('click', () => {
    session.next();
    render();
  });
  render();
  return session;
}

if (typeof module !== 'undefined') module.exports = { mountConfusionPairs };
