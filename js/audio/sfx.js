/**
 * sfx.js — short sound effects on the shared Web Audio context (engine.js).
 *
 *   playSfx('click')       plays a cached SFX buffer (optional cooldownMs)
 *   setSfxVolume(0.7)      0 turns SFX off; >0 brings it back
 *   setSfxMuted(true)      mutes SFX without changing volume
 *
 * Automatically plays 'click' for enabled interactable buttons across the UI.
 */
import { audioContext, whenRunning } from './engine.js';

/** Sound id → asset path. Credits: assets/audio/CREDITS.md */
export const SOUNDS = Object.freeze({
  click: 'assets/audio/sfx/choice_click.wav',
  popup: 'assets/audio/sfx/pop_up.wav',
  walk: 'assets/audio/sfx/walk.wav',
});

let volume = 0.7;
let muted = false;
let bus = null;
/** @type {Map<string, Promise<AudioBuffer>>} */
const buffers = new Map();
/** @type {Map<string, number>} */
const lastPlayed = new Map();

function output(ctx) {
  if (!bus) {
    bus = ctx.createGain();
    bus.gain.value = muted ? 0 : volume;
    bus.connect(ctx.destination);
  }
  return bus;
}

function load(ctx, id) {
  const url = SOUNDS[id];
  if (!url) return Promise.reject(new Error(`Unknown SFX "${id}"`));
  if (!buffers.has(id)) {
    const promise = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${url} failed to load (${r.status})`);
        return r.arrayBuffer();
      })
      .then((data) => ctx.decodeAudioData(data));
    promise.catch(() => buffers.delete(id));
    buffers.set(id, promise);
  }
  return buffers.get(id);
}

whenRunning(() => {
  const ctx = audioContext();
  if (!ctx) return;
  load(ctx, 'click').catch(() => {});
  load(ctx, 'popup').catch(() => {});
});

/**
 * Plays an SFX once if unmuted and outside its cooldown window.
 * @param {keyof typeof SOUNDS} id
 * @param {number} [cooldownMs=0]
 */
export async function playSfx(id, cooldownMs = 0) {
  if (muted || volume === 0 || !SOUNDS[id]) return;
  const ctx = audioContext();
  if (!ctx) return;

  const effectiveCooldown = id === 'click' ? Math.max(cooldownMs, 50) : cooldownMs;
  const now = performance.now();
  if (effectiveCooldown > 0) {
    const last = lastPlayed.get(id) ?? 0;
    if (now - last < effectiveCooldown) return;
  }
  lastPlayed.set(id, now);

  try {
    const buffer = await load(ctx, id);
    if (muted || volume === 0 || ctx.state !== 'running') return;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(output(ctx));
    source.start(ctx.currentTime);
  } catch (err) {
    console.warn('[sfx] could not play', id, err);
  }
}

/** @param {number} v 0–1 */
export function setSfxVolume(v) {
  const num = Number(v);
  if (!Number.isFinite(num)) return;
  volume = Math.min(1, Math.max(0, num));
  const ctx = audioContext();
  if (bus && ctx) bus.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.02);
}

/** @param {boolean} m */
export function setSfxMuted(m) {
  muted = Boolean(m);
  const ctx = audioContext();
  if (bus && ctx) bus.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.02);
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', (event) => {
    const target = event.target?.closest?.(
      'button:not(:disabled), [role="button"]:not([aria-disabled="true"]), .sanctuary__site:not([aria-disabled="true"]), .clause__tags label'
    );
    if (!target) return;
    if (target.matches('.clause__tags label') && target.querySelector('input:disabled')) return;
    playSfx('click');
  }, { capture: true });
}
