/**
 * state.js — game state and persistence (localStorage).
 *
 * Holds everything outside the ink story itself: unlocked dossiers, mechanic
 * results, settings. The ink story state is stored alongside it as the JSON
 * string produced by `story.state.toJson()`.
 *
 * Every save carries SAVE_VERSION. Bump it when the shape changes and add a
 * step to `migrate()` so older saves keep working.
 */

export const SAVE_VERSION = 1;

const NAMESPACE = 'minsupaladin';
const SAVE_PREFIX = `${NAMESPACE}:save:`;
const SETTINGS_KEY = `${NAMESPACE}:settings`;

export const SLOTS = Object.freeze({ AUTO: 'auto', MANUAL: 'manual' });

export const DEFAULT_SETTINGS = Object.freeze({
  textScale: 1,
  reduceMotion: false,
  autosave: true,
  dialogueSound: true,
  musicVolume: 0.5,
});

/* ---------- Storage wrapper (falls back to memory in private mode / quota errors) ---------- */

const memoryStore = new Map();

const storage = {
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return memoryStore.get(key) ?? null;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (err) {
      console.warn('[state] localStorage unavailable, keeping data in memory only.', err);
      memoryStore.set(key, value);
      return false;
    }
  },
  remove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
    memoryStore.delete(key);
  },
  keys() {
    const keys = new Set(memoryStore.keys());
    try {
      for (let i = 0; i < window.localStorage.length; i += 1) keys.add(window.localStorage.key(i));
    } catch {
      /* ignore */
    }
    return [...keys];
  },
};

function readJson(key) {
  const raw = storage.get(key);
  if (raw == null) return null;
  try {
    return JSON.parse(raw);
  } catch {
    console.warn(`[state] Corrupt data under "${key}" was ignored.`);
    return null;
  }
}

/* ---------- Game state ---------- */

/** Creates a fresh in-memory game state. */
export function createGameState() {
  return {
    era: 'prologue',
    unlockedDossiers: [],
    /** Results keyed by `${mechanic}:${id}`, e.g. "decree:act_787_1903". */
    mechanicResults: {},
    /** Mechanic opened but not yet finished; re-opened after loading a save. */
    pendingMechanic: null,
    /** Recent story lines, so a loaded game can show where the player left off. */
    transcript: [],
    /** Explore mode: where the player stands; set by the overworld. Reset so a new game starts fresh. */
    overworld: null,
    /** Explore mode: story lines not yet shown on the map. */
    overworldQueue: [],
    startedAt: new Date().toISOString(),
  };
}

const TRANSCRIPT_LIMIT = 30;

export function appendTranscript(entries) {
  game.transcript.push(...entries);
  if (game.transcript.length > TRANSCRIPT_LIMIT) {
    game.transcript.splice(0, game.transcript.length - TRANSCRIPT_LIMIT);
  }
}

export const game = createGameState();

export function resetGame() {
  Object.assign(game, createGameState());
}

export function unlockDossier(id) {
  if (id && !game.unlockedDossiers.includes(id)) {
    game.unlockedDossiers.push(id);
    return true;
  }
  return false;
}

export function recordMechanicResult(mechanic, id, result) {
  game.mechanicResults[`${mechanic}:${id}`] = { ...result, at: new Date().toISOString() };
}

/* ---------- Save / load ---------- */

/**
 * Persists the game state and the ink story state to a slot.
 * @param {string} slot
 * @param {string} inkStateJson  Result of `story.state.toJson()`.
 * @returns {boolean} true if written to localStorage (false = memory only).
 */
export function saveGame(slot, inkStateJson) {
  const payload = {
    version: SAVE_VERSION,
    savedAt: new Date().toISOString(),
    game: structuredClone(game),
    ink: inkStateJson,
  };
  return storage.set(SAVE_PREFIX + slot, JSON.stringify(payload));
}

/**
 * Reads a slot without changing the current game. Call `applySave()` once the
 * ink state has been restored successfully.
 * @param {string} slot
 * @returns {{ ink: string, savedAt: string, game: object } | null}
 */
export function readSave(slot) {
  const payload = migrate(readJson(SAVE_PREFIX + slot));
  if (!payload) return null;
  return { ink: payload.ink, savedAt: payload.savedAt, game: payload.game };
}

/** Replaces the current game state with a save's game state. */
export function applySave(save) {
  Object.assign(game, createGameState(), structuredClone(save.game));
}

export function hasSave(slot) {
  return storage.get(SAVE_PREFIX + slot) != null;
}

/** @returns {{ slot: string, savedAt: string, era: string }[]} newest first */
export function listSaves() {
  return storage
    .keys()
    .filter((key) => key.startsWith(SAVE_PREFIX))
    .map((key) => {
      const payload = readJson(key);
      return payload && {
        slot: key.slice(SAVE_PREFIX.length),
        savedAt: payload.savedAt,
        era: payload.game?.era ?? 'unknown',
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.savedAt.localeCompare(a.savedAt));
}

export function deleteSave(slot) {
  storage.remove(SAVE_PREFIX + slot);
}

export function deleteAllSaves() {
  storage.keys().filter((key) => key.startsWith(SAVE_PREFIX)).forEach((key) => storage.remove(key));
}

/** Upgrades older save payloads to SAVE_VERSION. Returns null if unusable. */
function migrate(payload) {
  if (!payload || typeof payload !== 'object') return null;
  if (typeof payload.version !== 'number' || payload.version > SAVE_VERSION) return null;
  // if (payload.version === 1) { ...transform...; payload.version = 2; }
  return payload;
}

/* ---------- Settings ---------- */

export function loadSettings() {
  return { ...DEFAULT_SETTINGS, ...(readJson(SETTINGS_KEY) ?? {}) };
}

export function saveSettings(settings) {
  storage.set(SETTINGS_KEY, JSON.stringify({ ...DEFAULT_SETTINGS, ...settings }));
}
