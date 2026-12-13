/**
 * music.js — looping background music on the shared audio context (engine.js).
 *
 *   playMusic('title')   fades in a track (or crossfades from the one playing)
 *   stopMusic()          fades the current track out
 *   setMusicVolume(0.5)  0 turns music off and stops playback; >0 brings it back
 *   duckMusic()          lowers music briefly under dialogue (blip.js calls it)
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
  prologue: 'assets/audio/bgm/prologue',
  american: 'assets/audio/bgm/american',
  bridge: 'assets/audio/bgm/bridge',
  japanese: 'assets/audio/bgm/japanese',
  epilogue: 'assets/audio/bgm/epilogue',
});

const FADE_S = 1.2;
const RESUME_FADE_S = 0.25;
// The music files are mastered near full scale, and the dialogue blips are tiny
// oscillator notes. Each Music setting plays at this share of full scale so
// music stays underneath the dialogue (issue #71).
const MUSIC_LEVEL = 0.6;
// While dialogue blips sound, music drops to this share and comes back once they stop.
const DUCK_LEVEL = 0.4;
const DUCK_ATTACK_S = 0.03; // time constant for dropping
const DUCK_HOLD_S = 0.3; // how long after the last blip music stays down
const DUCK_RELEASE_S = 0.25; // time constant for coming back
const EXT = document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"') ? 'ogg' : 'mp3';

let volume = 0.5;
let muted = false;
let wanted = null; // the track id that should be playing
/** @type {{ id: string, source: AudioBufferSourceNode | null, gain: GainNode | null, startedAt?: number, offset?: number, duration?: number } | null} */
let current = null;
let bus = null;
let duck = null; // between bus and speakers: duckMusic() lowers it while dialogue plays
/** @type {Map<string, Promise<AudioBuffer>>} */
const buffers = new Map();
/** @type {Map<string, number>} Saved playback positions (seconds) when muted/paused */
const pausedOffsets = new Map();
const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn());
}

/** The bus gain for the current setting: 0 when muted. */
function level() {
  return muted ? 0 : volume * MUSIC_LEVEL;
}

function output(ctx) {
  if (!bus) {
    duck = ctx.createGain();
    duck.connect(ctx.destination);
    bus = ctx.createGain();
    bus.gain.value = level();
    bus.connect(duck);
  }
  return bus;
}

/**
 * Lowers the music for a moment so dialogue can be heard. Call it whenever a
 * dialogue sound plays (blip.js does). Music comes back DUCK_HOLD_S after the
 * last call, so calling it on every typed letter keeps it down for the whole line.
 */
export function duckMusic() {
  const ctx = audioContext();
  if (!duck || !ctx) return;
  const t = ctx.currentTime;
  const g = duck.gain;
  g.cancelScheduledValues(t);
  g.setTargetAtTime(DUCK_LEVEL, t, DUCK_ATTACK_S);
  g.setTargetAtTime(1, t + DUCK_HOLD_S, DUCK_RELEASE_S);
}

async function fetchTrack(base) {
  const exts = EXT === 'ogg' ? ['ogg', 'mp3'] : ['mp3'];
  let lastStatus = 0;
  for (const ext of exts) {
    const url = `${base}.${ext}`;
    const r = await fetch(url);
    if (r.ok) return r.arrayBuffer();
    lastStatus = r.status;
  }
  throw new Error(`${base}.${exts[0]} failed to load (${lastStatus})`);
}

function load(ctx, id) {
  if (!buffers.has(id)) {
    const promise = fetchTrack(TRACKS[id]).then((data) => ctx.decodeAudioData(data));
    promise.catch(() => buffers.delete(id)); // try again next time
    buffers.set(id, promise);
  }
  return buffers.get(id);
}

function fadeOut(track, ctx, fadeSeconds = FADE_S) {
  if (!track.source) return;
  const t = ctx.currentTime;
  const g = track.gain.gain;
  g.cancelScheduledValues(t);
  g.setValueAtTime(g.value, t);
  g.linearRampToValueAtTime(0, t + fadeSeconds);
  track.source.stop(t + fadeSeconds + 0.05);
}

/** Brings playback in line with `wanted` and `volume`. Safe to call any time. */
async function sync() {
  const ctx = audioContext();
  if (!ctx || ctx.state !== 'running') return; // whenRunning() calls again once audio is allowed
  const id = !muted && volume > 0 && TRACKS[wanted] ? wanted : null;
  if ((current?.id ?? null) === id) return;
  if (current) {
    if (!id && current.source && current.duration > 0) {
      const elapsed = Math.max(0, ctx.currentTime - current.startedAt);
      pausedOffsets.set(current.id, (current.offset + elapsed) % current.duration);
    }
    fadeOut(current, ctx, id ? FADE_S : RESUME_FADE_S);
  }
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

  const savedOffset = pausedOffsets.get(id) ?? 0;
  pausedOffsets.delete(id);
  const offset = buffer.duration > 0 && Number.isFinite(savedOffset) ? savedOffset % buffer.duration : 0;
  const fade = offset > 0 ? RESUME_FADE_S : FADE_S;

  const t = ctx.currentTime;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(1, t + fade);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(gain).connect(output(ctx));
  source.start(t, offset);
  Object.assign(track, { source, gain, startedAt: t, offset, duration: buffer.duration });
}

whenRunning(sync);

/** @param {keyof typeof TRACKS} id */
export function playMusic(id) {
  if (id !== wanted) pausedOffsets.delete(id);
  wanted = id;
  sync();
}

export function stopMusic() {
  if (wanted) pausedOffsets.delete(wanted);
  wanted = null;
  sync();
}

/** @param {number} v 0–1; 0 stops the music */
export function setMusicVolume(v) {
  volume = Math.min(1, Math.max(0, Number(v) || 0));
  const ctx = audioContext();
  if (bus && ctx) bus.gain.setTargetAtTime(level(), ctx.currentTime, 0.05);
  sync();
  notify();
}

/** @param {boolean} m */
export function setMusicMuted(m) {
  muted = Boolean(m);
  const ctx = audioContext();
  if (bus && ctx) bus.gain.setTargetAtTime(level(), ctx.currentTime, 0.04);
  sync();
  notify();
}

export function onMusicChange(fn) {
  listeners.add(fn);
}

export function isMusicMuted() {
  return muted;
}

/** For tests and debugging: what is playing now. */
export function musicState() {
  return { wanted, playing: current?.source ? current.id : null, volume, muted, format: EXT };
}
