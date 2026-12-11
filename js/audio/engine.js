/**
 * engine.js — the one Web Audio context the game's sounds share (blip.js, music.js).
 *
 * Browsers only allow audio after the player clicks or presses a key, so this
 * module listens for the first input itself and unlocks the context then.
 * It also suspends audio while the tab is in the background.
 */

let ctx = null;
const onRunning = new Set();

function create() {
  if (ctx) return ctx;
  const AC = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  ctx.addEventListener('statechange', () => {
    if (ctx.state === 'running') onRunning.forEach((fn) => fn());
  });
  return ctx;
}

/** The shared context, or null before the first unlock (or without Web Audio). */
export function audioContext() {
  return ctx;
}

/** Creates or resumes the context. Must run inside a click or key handler the first time. */
export function unlockAudio() {
  const c = create();
  if (c && c.state === 'suspended' && !document.hidden) c.resume();
}

/** Calls `fn` each time the context starts (or restarts) running. */
export function whenRunning(fn) {
  onRunning.add(fn);
  if (ctx?.state === 'running') fn();
}

window.addEventListener('pointerdown', unlockAudio, { capture: true });
window.addEventListener('keydown', unlockAudio, { capture: true });

document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend();
  else ctx.resume();
});
