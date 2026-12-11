/**
 * music.js — looping background music on the shared audio context (engine.js).
 *
 *   playMusic('title')   fades in a track (or crossfades from the one playing)
 *   stopMusic()          fades the current track out
 *   setMusicVolume(0.5)  0 turns music off and stops playback; >0 brings it back
 *
 * Calling playMusic() before the player's first click or key press is fine: the
 * track is remembered and starts as soon as the browser allows audio.
 *
 * Each track is stored twice, as .ogg and .mp3, and the browser gets the one it
 * can play. Tracks are decoded once and looped by Web Audio, which loops
 * sample-exactly (an <audio loop> element can leave a gap).
 */
import { audioContext, whenRunning } from './engine.js';

/** Track id → file path without extension. Credits: assets/audio/CREDITS.md */
export const TRACKS = Object.freeze({
  title: 'assets/audio/music/main_menu/forgotten_path',
});

const FADE_S = 1.2;
const EXT = document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"') ? 'ogg' : 'mp3';

let volume = 0.5;
let wanted = null; // the track id that should be playing
/** @type {{ id: string, source: AudioBufferSourceNode | null, gain: GainNode | null } | null} */
let current = null;
let bus = null;
/** @type {Map<string, Promise<AudioBuffer>>} */
const buffers = new Map();

function output(ctx) {
  if (!bus) {
    bus = ctx.createGain();
    bus.gain.value = volume;
    bus.connect(ctx.destination);
  }
  return bus;
}

function load(ctx, id) {
  if (!buffers.has(id)) {
    const url = `${TRACKS[id]}.${EXT}`;
    const promise = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`${url} failed to load (${r.status})`);
        return r.arrayBuffer();
      })
      .then((data) => ctx.decodeAudioData(data));
    promise.catch(() => buffers.delete(id)); // try again next time
    buffers.set(id, promise);
  }
  return buffers.get(id);
}

function fadeOut(track, ctx) {
  if (!track.source) return;
  const t = ctx.currentTime;
  const g = track.gain.gain;
  g.cancelScheduledValues(t);
  g.setValueAtTime(g.value, t);
  g.linearRampToValueAtTime(0, t + FADE_S);
  track.source.stop(t + FADE_S + 0.05);
}

/** Brings playback in line with `wanted` and `volume`. Safe to call any time. */
async function sync() {
  const ctx = audioContext();
  if (!ctx || ctx.state !== 'running') return; // whenRunning() calls again once audio is allowed
  const id = volume > 0 && TRACKS[wanted] ? wanted : null;
  if ((current?.id ?? null) === id) return;
  if (current) fadeOut(current, ctx);
  current = id ? { id, source: null, gain: null } : null;
  if (!id) return;

  const track = current;
  let buffer;
  try {
    buffer = await load(ctx, id);
  } catch (err) {
    console.warn('[music] could not play', id, err);
    if (current === track) current = null;
    return;
  }
  if (current !== track) return; // another track was asked for while this one loaded

  const t = ctx.currentTime;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(1, t + FADE_S);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(gain).connect(output(ctx));
  source.start(t);
  Object.assign(track, { source, gain });
}

whenRunning(sync);

/** @param {keyof typeof TRACKS} id */
export function playMusic(id) {
  wanted = id;
  sync();
}

export function stopMusic() {
  wanted = null;
  sync();
}

/** @param {number} v 0–1; 0 stops the music */
export function setMusicVolume(v) {
  volume = Math.min(1, Math.max(0, Number(v) || 0));
  const ctx = audioContext();
  if (bus && ctx) bus.gain.setTargetAtTime(volume, ctx.currentTime, 0.05);
  sync();
}

/** For tests and debugging: what is playing now. */
export function musicState() {
  return { wanted, playing: current?.source ? current.id : null, volume, format: EXT };
}
