/**
 * Dialogue blips: short retro "talking" sounds made with the Web Audio API.
 * No audio files: every blip is a tiny oscillator note built on the fly.
 *
 * Usage:
 *   import { unlockAudio, voiceFor, blip } from './audio/blip.js';
 *   unlockAudio();                    // call from a click or key press (browsers require a gesture)
 *   const voice = voiceFor('Ramil');  // same name → same voice, every time
 *   blip(char, voice);                // call once per typed character
 *
 * blip() skips spaces and punctuation and limits itself to one note every
 * `voice.gap` seconds, so calling it on every character of a fast typewriter is fine.
 */

/**
 * @typedef {object} Voice
 * @property {OscillatorType} wave  'square' (buzzy), 'triangle' (soft) or 'sawtooth' (bright)
 * @property {number} base          lowest pitch in Hz
 * @property {number[]} scale       semitone steps above base that letters map onto
 * @property {number} length        note length in seconds
 * @property {number} gap           minimum seconds between notes
 * @property {number} gain          loudness of this voice (0–1), before the master volume
 */

import { audioContext, unlockAudio } from './engine.js';
import { duckMusic } from './music.js';

const PENTATONIC = [0, 2, 4, 7, 9, 12];

/** Lines with no speaker: low and soft, so narration doesn't sound like talking. */
export const NARRATOR = Object.freeze({
  wave: 'triangle', base: 150, scale: [0, 2, 4, 7], length: 0.05, gap: 0.07, gain: 0.35,
});

/**
 * Hand-picked voices by speaker name. Anyone not listed gets a voice made from
 * their name by voiceFor(). Add entries here to tune a character.
 * @type {Record<string, Voice>}
 */
export const VOICES = {};

const WAVES = /** @type {OscillatorType[]} */ (['square', 'square', 'triangle', 'sawtooth']);

let master = null;
let volume = 0.8; // blips are quiet oscillator notes; music sits under them (issue #71)
let muted = false;
let lastAt = 0;

// The shared context (engine.js) unlocks itself on the player's first input.
// Re-exported so pages that only use blips can still unlock it explicitly.
export { unlockAudio };

/** The blips' own gain node on the shared context, made on first use. */
function output(ctx) {
  if (!master) {
    master = ctx.createGain();
    master.gain.value = volume;
    master.connect(ctx.destination);
  }
  return master;
}

/** @param {number} v 0–1 */
export function setBlipVolume(v) {
  volume = Math.min(1, Math.max(0, Number(v) || 0));
  const ctx = audioContext();
  if (master && ctx) master.gain.setTargetAtTime(volume, ctx.currentTime, 0.01);
}

/** @param {boolean} m */
export function setBlipMuted(m) {
  muted = Boolean(m);
}

/** Small, stable string hash (FNV-1a). */
function hash(str) {
  let h = 0x811c9dc5;
  for (const ch of str) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * The voice for a speaker. No name → NARRATOR. A name in VOICES → that voice.
 * Any other name → a voice derived from the name, so it never changes between plays.
 * @param {string | null | undefined} name
 * @returns {Voice}
 */
export function voiceFor(name) {
  if (!name) return NARRATOR;
  if (VOICES[name]) return VOICES[name];
  const h = hash(name.trim().toLowerCase());
  return {
    wave: WAVES[h % WAVES.length],
    base: 170 + ((h >>> 4) % 220), // 170–389 Hz
    scale: PENTATONIC,
    length: 0.045 + ((h >>> 12) % 3) * 0.01,
    gap: 0.055 + ((h >>> 16) % 3) * 0.01,
    gain: 0.5,
  };
}

const SOUNDING = /[\p{L}\p{N}]/u;
// Square and sawtooth waves sound much louder than triangle at the same gain.
const WAVE_LEVEL = { square: 0.18, sawtooth: 0.15, triangle: 0.45, sine: 0.45 };

/**
 * Plays one blip for a typed character, if it should sound.
 * @param {string} ch  the character just shown
 * @param {Voice} [voice]
 */
export function blip(ch, voice = NARRATOR) {
  const ctx = audioContext();
  if (muted || volume === 0 || !ctx || ctx.state !== 'running') return;
  if (!ch || !SOUNDING.test(ch)) return;
  const t = ctx.currentTime;
  if (t - lastAt < voice.gap) return;
  lastAt = t;

  // Same letter → same note, so a repeated word has a recognisable little tune.
  const step = voice.scale[ch.toLowerCase().codePointAt(0) % voice.scale.length];
  const freq = voice.base * 2 ** (step / 12);
  const peak = voice.gain * (WAVE_LEVEL[voice.wave] ?? 0.2);

  const osc = ctx.createOscillator();
  osc.type = voice.wave;
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.88, t + voice.length); // slight chirp down

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(peak, t + 0.004);
  env.gain.exponentialRampToValueAtTime(0.0001, t + voice.length);

  osc.connect(env).connect(output(ctx));
  osc.start(t);
  duckMusic(); // keep the music under the dialogue while the line types out
  osc.stop(t + voice.length + 0.02);
}
