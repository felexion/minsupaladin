/**
 * main.js — app entry point. Wires the ink story, game state, mechanics and UI.
 */
import { InkBridge } from './inkBridge.js';
import * as State from './state.js';
import { run as runDecreeAnalyzer } from './mechanics/decreeAnalyzer.js';
import { run as runArchivalBridge } from './mechanics/archivalBridge.js';
import { run as runSanctuaryMap } from './mechanics/sanctuaryMap.js';
import { run as runArchiveQuiz, checkQuestions, reviewQuestions } from './mechanics/archiveQuiz.js';
import { Overworld } from './overworld/world.js';
import { playMusic, setMusicVolume } from './audio/music.js';
import { playSfx, setSfxMuted } from './audio/sfx.js';

const ERA_LABELS = {
  prologue: 'Prologue',
  american: 'American colonial era · 1899–1930s',
  bridge: 'Commonwealth bridge · 1938–1941',
  japanese: 'Japanese occupation · 1942–1945',
  epilogue: 'Epilogue · Present day',
};

const $ = (selector) => document.querySelector(selector);
const ui = {
  root: document.documentElement,
  eraLabel: $('#era-label'),
  titleScreen: $('#screen-title'),
  storyScreen: $('#screen-story'),
  story: $('#story'),
  choices: $('#choices'),
  status: $('#status'),
  continueBtn: $('[data-action="continue"]'),
  newGameBtn: $('[data-action="new-game"]'),
  mechanicDialog: $('#mechanic-dialog'),
  mechanicTitle: $('#mechanic-title'),
  mechanicBody: $('#mechanic-body'),
  dossierDialog: $('#dossier-dialog'),
  dossierBody: $('#dossier-body'),
  settingsDialog: $('#settings-dialog'),
  settingsForm: $('#settings-form'),
  overworld: $('#overworld'),
  signinDialog: $('#signin-dialog'),
  signinForm: $('#signin-form'),
  signinError: $('#signin-error'),
};

/* ---------- Player name ----------
 * Asked on the volunteer sign-in sheet when a new game begins, and written to
 * the ink variable `player_name`, so it is saved with the ink state.
 */
const PLAYER_NAME_DEFAULT = 'You';
const PLAYER_NAME_MAX = 20;
/** Letters (any script, with accents), spaces, hyphens and apostrophes; starts with a letter. */
const PLAYER_NAME_PATTERN = /^\p{L}[\p{L}\p{M} '’-]*$/u;

/**
 * Cleans a typed name. Returns '' for an empty name, or null when it breaks the rules.
 * @param {string} raw
 */
function cleanPlayerName(raw) {
  const name = String(raw ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
  if (!name) return '';
  if ([...name].length > PLAYER_NAME_MAX || !PLAYER_NAME_PATTERN.test(name)) return null;
  return name;
}

/** Shows the sign-in sheet. Resolves with the player's name, or the default when skipped. */
function askPlayerName() {
  const dialog = ui.signinDialog;
  const form = ui.signinForm;
  const input = form.elements.playerName;
  return new Promise((resolve) => {
    const finish = (name) => {
      form.removeEventListener('submit', onSubmit);
      form.removeEventListener('click', onClick);
      dialog.removeEventListener('cancel', onCancel);
      dialog.close();
      resolve(name || PLAYER_NAME_DEFAULT);
    };
    const onSubmit = (event) => {
      event.preventDefault();
      const name = cleanPlayerName(input.value);
      if (name === null) {
        ui.signinError.textContent = `Use up to ${PLAYER_NAME_MAX} letters. Spaces, hyphens and apostrophes are fine.`;
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      finish(name);
    };
    const onClick = (event) => {
      if (event.target.closest('[data-signin="skip"]')) finish('');
    };
    // Escape skips, the same as the Skip button.
    const onCancel = (event) => {
      event.preventDefault();
      finish('');
    };
    form.reset();
    ui.signinError.textContent = '';
    input.removeAttribute('aria-invalid');
    form.addEventListener('submit', onSubmit);
    form.addEventListener('click', onClick);
    dialog.addEventListener('cancel', onCancel);
    // A held Enter (from Start game) would submit the empty form at once.
    input.onkeydown = (event) => { if (event.key === 'Enter' && event.repeat) event.preventDefault(); };
    dialog.showModal();
    input.focus();
  });
}

const ink = new InkBridge();
/** @type {Map<string, object>} */
let dossiers = new Map();
let categories = [];
let settings = State.loadSettings();

/* ---------- Explore mode (pixel overworld) ----------
 * The overworld presents the same ink story: lines play in its dialogue box,
 * and the player walks to a station to open each mechanic.
 */
/** @type {Overworld | null} */
let world = null;
/** Play mode of the running game. Settings changes apply at the next Begin / Load. */
let playMode = 'read';
const exploring = () => playMode === 'explore' && world !== null;

/** Where the player walks to open each mechanic (targets in js/overworld/maps.js). */
const MECHANIC_STATIONS = {
  decree: { target: 'desk', hint: 'Take the document to the reading desk.' },
  archive: { target: 'table', hint: 'Spread the documents out on the long table.' },
  sanctuary: { target: 'maptable', hint: 'Unfold the map on the map table.' },
  // `check` has no station: it is a quick question in place, not a walk.
  review: { target: 'shelves', hint: 'Put the documents back on the shelves.' },
};

/* ---------- Mechanics registry ----------
 * Each mechanic: title, run(id) → result, apply(result) writes back to ink.
 * Ink triggers one with a tag:  # mechanic: <name> <dossier_id>
 * (`review` takes an era instead of a dossier id: # mechanic: review american)
 */
const MECHANICS = {
  decree: {
    title: 'Decree Analyzer',
    run: (id) => runDecreeAnalyzer({ container: ui.mechanicBody, dossier: requireDossier(id), categories }),
    apply: (r) => ink.setVar('decree_insight', Number(ink.getVar('decree_insight')) + r.score),
  },
  archive: {
    title: 'Archival Bridge',
    run: (id) => runArchivalBridge({ container: ui.mechanicBody, config: requireDossier(id).bridge, dossiers }),
    apply: (r) => ink.setVar('archive_links', Number(ink.getVar('archive_links')) + r.supported),
  },
  sanctuary: {
    title: 'Sanctuary Map',
    run: (id) => runSanctuaryMap({ container: ui.mechanicBody, dossier: requireDossier(id) }),
    apply: (r) => ink.setVar('sanctuary_choice', r.siteId),
  },
  check: {
    title: 'Archive notes',
    run: (id) => runArchiveQuiz({ container: ui.mechanicBody, mode: 'check', questions: checkQuestions(requireDossier(id)) }),
    // Kept in State.game.mechanicResults only; the era review uses it to revisit missed checks.
    apply: () => {},
  },
  review: {
    title: 'Archive review',
    run: (era) => runArchiveQuiz({
      container: ui.mechanicBody,
      mode: 'review',
      questions: reviewQuestions({
        era,
        dossiers,
        unlocked: State.game.unlockedDossiers,
        results: State.game.mechanicResults,
      }),
    }),
    apply: (r) => ink.setVar('review_score', Number(ink.getVar('review_score')) + r.score),
  },
};

function requireDossier(id) {
  const dossier = dossiers.get(id);
  if (!dossier) throw new Error(`Unknown dossier "${id}" (check data/dossiers.json).`);
  return dossier;
}

/* ---------- Boot ---------- */

async function boot() {
  try {
    world = new Overworld(ui.overworld);
  } catch (err) {
    // Without canvas support the game still works in Read mode.
    console.error('[overworld] could not start; using Read mode.', err);
    world = null;
  }
  applySettings(settings);
  playMusic('title'); // starts on the player's first click or key press
  registerServiceWorker();
  bindUi();

  ui.newGameBtn.disabled = true;
  setStatus('Loading story…');
  try {
    const [data] = await Promise.all([
      fetch('data/dossiers.json').then((r) => {
        if (!r.ok) throw new Error(`dossiers.json failed to load (${r.status})`);
        return r.json();
      }),
      ink.load(),
    ]);
    dossiers = new Map(data.dossiers.map((d) => [d.id, d]));
    categories = data.categories ?? [];
    ink.observe('current_era', setEra);
    ui.newGameBtn.disabled = false;
    ui.continueBtn.hidden = !(State.hasSave(State.SLOTS.AUTO) || State.hasSave(State.SLOTS.MANUAL));
    setStatus('');
  } catch (err) {
    console.error(err);
    setStatus(`Could not start the game: ${err.message}`);
  }
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch((err) => console.warn('[sw] registration failed', err));
  });
}

/* ---------- Story loop ---------- */

async function advance() {
  const { lines, choices, mechanic, ended } = ink.step();
  const entries = renderLines(lines);

  if (exploring()) {
    // Kept in the save, so a game saved mid-scene replays the unread lines.
    State.game.overworldQueue = entries;
    await playQueue();
  }

  if (mechanic) {
    await runMechanic(mechanic);
    return advance();
  }

  if (exploring()) {
    // A finished game leaves nothing to Continue: drop the autosave instead of saving the end.
    if (ended) State.deleteSave(State.SLOTS.AUTO);
    else if (settings.autosave) saveSlot(State.SLOTS.AUTO);
    if (ended) {
      await world.pick([{ index: -1, text: 'Return to title' }]);
      showTitle();
      return;
    }
    choose(await world.pick(choices));
    return;
  }

  renderChoices(choices);
  if (ended) {
    renderEnd();
    State.deleteSave(State.SLOTS.AUTO);
  } else if (settings.autosave) saveSlot(State.SLOTS.AUTO);
}

/** Plays queued story lines in the overworld dialogue box, one at a time. */
async function playQueue() {
  const queue = State.game.overworldQueue ?? [];
  while (queue.length) {
    const entry = queue[0];
    await world.present(entry);
    if (entry.dossier) {
      playSfx('popup');
      world.toast(`New dossier: ${dossiers.get(entry.dossier)?.title ?? entry.dossier}`);
    }
    queue.shift();
  }
}

/** In Explore mode the player walks to the mechanic's station first. */
async function runMechanic(mechanic) {
  // Mark it pending before walking, so a save made on the way still reopens it.
  State.game.pendingMechanic = mechanic;
  if (exploring()) {
    const station = MECHANIC_STATIONS[mechanic.name];
    if (station) await world.goTo(station.target, station.hint);
  }
  await openMechanic(mechanic);
}

/** Saves the game, including the player's place in the overworld. */
function saveSlot(slot) {
  if (exploring()) State.game.overworld = world.snapshot();
  return State.saveGame(slot, ink.saveState());
}

function choose(choice) {
  ui.choices.replaceChildren();
  // A spoken choice (# speaker:, no brackets in the ink) comes back from ink as
  // the player's own line, so only action choices get the "›" echo here.
  if (!choice.tags?.some((t) => t.key === 'speaker')) {
    const echo = { text: choice.text, kind: 'choice' };
    appendLine(echo);
    State.appendTranscript([echo]);
  }
  ink.choose(choice.index);
  advance().catch(reportError);
}

async function openMechanic({ name, id }) {
  const mechanic = MECHANICS[name];
  if (!mechanic) {
    console.warn(`[mechanic] Unknown mechanic "${name}" — skipped.`);
    return;
  }
  State.game.pendingMechanic = { name, id };
  if (settings.autosave) saveSlot(State.SLOTS.AUTO);

  ui.mechanicTitle.textContent = mechanic.title;
  ui.mechanicDialog.showModal();
  try {
    const result = await mechanic.run(id);
    mechanic.apply(result);
    State.recordMechanicResult(name, id, result);
  } catch (err) {
    console.error(err);
    setStatus(`${mechanic.title} could not run: ${err.message}. The story continues.`);
  } finally {
    State.game.pendingMechanic = null;
    ui.mechanicDialog.close();
    ui.mechanicBody.replaceChildren();
    focusStory();
  }
}

function focusStory() {
  if (exploring()) world.focus();
  else ui.story.focus();
}

/* ---------- Rendering ---------- */

/** Renders story lines into the text log. Returns the entries for the overworld to play. */
function renderLines(lines) {
  const entries = [];
  for (const { text, tags } of lines) {
    const entry = { text, kind: 'line' };
    let walk = null;
    let newDossier = null;
    for (const { key, value } of tags) {
      if (key === 'era') setEra(value);
      else if (key === 'dossier') newDossier = unlock(value) ? value : null;
      else if (key === 'speaker') entry.speaker = value;
      else if (key === 'heading') entry.kind = 'heading';
      else if (key === 'note') entry.kind = 'note';
      else if (key === 'divider') entry.kind = 'divider';
      else if (key === 'walk' && typeof value === 'string') walk = value;
    }
    if (!text && entry.kind !== 'divider') continue;
    appendLine(entry);
    entries.push({ ...entry, walk, dossier: newDossier });
    State.appendTranscript([entry]);
  }
  return entries;
}

function appendLine({ text, kind, speaker }) {
  let node;
  if (kind === 'divider') {
    node = document.createElement('hr');
    node.className = 'story__divider';
    if (text) {
      ui.story.append(node);
      node = document.createElement('p');
      node.className = 'story__line story__note';
      node.textContent = text;
    }
  } else if (kind === 'heading') {
    node = document.createElement('h2');
    node.className = 'story__heading';
    node.textContent = text;
  } else {
    node = document.createElement('p');
    node.className = `story__line${kind === 'note' ? ' story__note' : ''}${kind === 'choice' ? ' story__note' : ''}`;
    if (speaker) {
      const who = document.createElement('span');
      who.className = 'story__speaker';
      who.textContent = speaker;
      node.append(who);
    }
    node.append(kind === 'choice' ? `› ${text}` : text);
  }
  ui.story.append(node);
  node.scrollIntoView({ block: 'nearest', behavior: settings.reduceMotion ? 'auto' : 'smooth' });
}

/** Keyboard presses this soon after choices appear are ignored, so mashing Enter through lines can't pick one. */
const CHOICE_GUARD_MS = 500;

function renderChoices(choices) {
  const shownAt = performance.now();
  ui.choices.replaceChildren(
    ...choices.map((choice) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn choice';
      btn.textContent = choice.text;
      btn.addEventListener('keydown', (e) => { if (e.repeat) e.preventDefault(); });
      btn.addEventListener('click', (e) => {
        // detail is 0 for a click made with Enter or Space.
        if (e.detail === 0 && performance.now() - shownAt < CHOICE_GUARD_MS) return;
        if (btn.dataset.chosen) return;
        btn.dataset.chosen = '1';
        choose(choice);
      });
      li.append(btn);
      return li;
    }),
  );
  ui.choices.querySelector('button')?.focus({ preventScroll: true });
}

function renderEnd() {
  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn--primary';
  btn.textContent = 'Return to title';
  btn.addEventListener('click', showTitle);
  li.append(btn);
  ui.choices.replaceChildren(li);
}

function setEra(era) {
  if (!era) return;
  State.game.era = era;
  ui.eraLabel.textContent = ERA_LABELS[era] ?? era;
  ui.story.dataset.era = era;
  world?.setEra(era);
  if (!ui.storyScreen.hidden) playMusic(era);
}

/** @returns {boolean} true if the dossier was newly unlocked */
function unlock(id) {
  if (!State.unlockDossier(id)) return false;
  // In Explore mode the overworld announces it when the line is shown.
  if (!exploring()) {
    playSfx('popup');
    setStatus(`New dossier: ${dossiers.get(id)?.title ?? id}`, { clearAfter: NOTICE_MS });
  }
  return true;
}

const NOTICE_MS = 5000; // save and load notices clear themselves after this long

let statusTimer = null;

/**
 * Shows a message in the status box. With `clearAfter` (ms) the message clears
 * itself, unless another message has replaced it by then. Errors stay until replaced.
 */
function setStatus(message, { clearAfter = 0 } = {}) {
  clearTimeout(statusTimer);
  ui.status.textContent = message;
  if (clearAfter) {
    statusTimer = setTimeout(() => {
      if (ui.status.textContent === message) ui.status.textContent = '';
    }, clearAfter);
  }
}

function reportError(err) {
  console.error(err);
  setStatus(`Something went wrong: ${err.message}`);
}

/* ---------- Screens ---------- */

/** Shows the story screen in the play mode chosen in Settings. */
function showStory() {
  playMode = settings.playMode === 'read' || !world ? 'read' : 'explore';
  ui.storyScreen.dataset.mode = playMode;
  ui.titleScreen.hidden = true;
  ui.storyScreen.hidden = false;
  playMusic(State.game.era || 'prologue');
  if (exploring()) {
    world.setEra(State.game.era);
    world.start(State.game.overworld);
  } else {
    world?.stop();
  }
}

function showTitle() {
  world?.stop();
  ui.storyScreen.hidden = true;
  ui.titleScreen.hidden = false;
  playMusic('title');
  ui.continueBtn.hidden = !(State.hasSave(State.SLOTS.AUTO) || State.hasSave(State.SLOTS.MANUAL));
  ui.eraLabel.textContent = '—';
}

async function newGame() {
  const playerName = await askPlayerName();
  ink.reset();
  ink.setVar('player_name', playerName);
  State.resetGame();
  setStatus(''); // drop any notice left from the last game
  ui.story.replaceChildren();
  ui.choices.replaceChildren();
  setEra('prologue');
  showStory();
  advance().catch(reportError);
}

/**
 * Continue loads the newest of the manual and auto saves. Load (pause menu) loads
 * the manual save, which an autosave would otherwise always hide.
 */
function loadLatest({ manual = false } = {}) {
  const slots = manual ? [State.SLOTS.MANUAL] : [State.SLOTS.MANUAL, State.SLOTS.AUTO];
  const latest = State.listSaves().find((s) => slots.includes(s.slot));
  if (!latest) {
    setStatus(manual ? 'No manual save yet. Choose Save first.' : 'No saved game found.', { clearAfter: NOTICE_MS });
    return;
  }
  const save = State.readSave(latest.slot);
  if (!save) {
    setStatus('This save is damaged or from a newer version of the game, and cannot be loaded.');
    return;
  }

  // Keep the current story position so a failed load leaves the game untouched.
  const previousInk = ink.saveState();
  try {
    ink.reset();
    ink.loadState(save.ink);
  } catch (err) {
    console.error(err);
    ink.loadState(previousInk);
    setStatus('This save was made with an older version of the story and cannot be loaded.');
    return;
  }
  State.applySave(save);

  ui.story.replaceChildren();
  ui.choices.replaceChildren();
  State.game.transcript.forEach(appendLine);
  setEra(State.game.era);
  showStory();
  setStatus(`Loaded save from ${new Date(save.savedAt).toLocaleString()}.`, { clearAfter: NOTICE_MS });

  resumeLoaded().catch(reportError);
}

/** Picks up a loaded game where it stopped: unread lines, then an unfinished mechanic, then the story. */
async function resumeLoaded() {
  if (exploring()) await playQueue();
  else State.game.overworldQueue = [];
  const pending = State.game.pendingMechanic;
  if (pending) await runMechanic(pending);
  await advance();
}

function saveManual() {
  if (ui.storyScreen.hidden) {
    setStatus('Start or continue a game before saving.', { clearAfter: NOTICE_MS });
    return;
  }
  const persisted = saveSlot(State.SLOTS.MANUAL);
  setStatus(persisted ? 'Game saved.' : 'Saved for this session only (browser storage is unavailable).', { clearAfter: NOTICE_MS });
}

/**
 * Saves to the manual slot and goes back to the title screen. Continue there
 * loads the newest save, so the player picks up at the same line and spot.
 * The story loop left waiting on the overworld is dropped: world.start() on the
 * next game discards its unanswered prompt.
 */
function saveAndQuit() {
  if (ui.storyScreen.hidden) return;
  const persisted = saveSlot(State.SLOTS.MANUAL); // before showTitle(): it stops the overworld
  showTitle();
  ui.continueBtn.focus({ preventScroll: true });
  setStatus(
    persisted ? 'Game saved. Choose Continue to pick up where you left off.' : 'Saved for this session only (browser storage is unavailable).',
    { clearAfter: NOTICE_MS },
  );
}

/* ---------- Dossiers ---------- */

function openDossiers() {
  const unlocked = State.game.unlockedDossiers.map((id) => dossiers.get(id)).filter(Boolean);
  if (!unlocked.length) {
    ui.dossierBody.replaceChildren(Object.assign(document.createElement('p'), {
      textContent: 'No dossiers yet. Records unlock as the story unfolds.',
    }));
  } else {
    const list = document.createElement('ul');
    list.className = 'dossier-list';
    for (const d of unlocked) {
      const li = document.createElement('li');
      li.className = 'dossier-card';
      li.innerHTML = `
        <div class="dossier-card__meta"></div>
        <h3 class="dossier-card__title"></h3>
        <p class="dossier-card__summary"></p>
        <p class="dossier-card__meta dossier-card__sources"></p>`;
      const meta = li.querySelector('.dossier-card__meta');
      meta.textContent = `${d.year} · ${d.type.replace('_', ' ')}`;
      li.querySelector('.dossier-card__title').textContent = d.title;
      li.querySelector('.dossier-card__summary').textContent = d.summary;
      li.querySelector('.dossier-card__sources').textContent =
        (d.sources ?? []).map((s) => s.citation).join(' · ');
      list.append(li);
    }
    ui.dossierBody.replaceChildren(list);
  }
  ui.dossierDialog.showModal();
}

/* ---------- Settings ---------- */

function applySettings(s) {
  ui.root.style.setProperty('--text-scale', String(s.textScale));
  ui.root.dataset.reduceMotion = String(Boolean(s.reduceMotion));
  world?.setReduceMotion(s.reduceMotion || matchMedia('(prefers-reduced-motion: reduce)').matches);
  world?.setDialogueSound(s.dialogueSound !== false);
  setMusicVolume(s.musicVolume ?? State.DEFAULT_SETTINGS.musicVolume);
  // Sound effects have their own switch (with the dialogue sounds), so Music Off doesn't silence them.
  setSfxMuted(s.dialogueSound === false);
}

function openSettings() {
  const form = ui.settingsForm;
  form.elements.textScale.value = String(settings.textScale);
  form.elements.playMode.value = settings.playMode === 'read' ? 'read' : 'explore';
  form.elements.reduceMotion.checked = settings.reduceMotion;
  form.elements.autosave.checked = settings.autosave;
  form.elements.dialogueSound.checked = settings.dialogueSound !== false;
  form.elements.musicVolume.value = String(settings.musicVolume ?? State.DEFAULT_SETTINGS.musicVolume);
  ui.settingsDialog.showModal();
}

/* ---------- Event wiring ---------- */

function bindUi() {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action], [data-close]');
    if (!target) return;
    if (target.hasAttribute('data-close')) {
      target.closest('dialog')?.close();
      return;
    }
    switch (target.dataset.action) {
      case 'new-game': newGame().catch(reportError); break;
      case 'continue': loadLatest(); break;
      case 'load': loadLatest({ manual: true }); break;
      case 'save': saveManual(); break;
      case 'save-quit': saveAndQuit(); break;
      case 'dossiers': openDossiers(); break;
      case 'settings': openSettings(); break;
      case 'reset':
        if (window.confirm('Delete all saved games? This cannot be undone.')) {
          State.deleteAllSaves();
          setStatus('All saves deleted.', { clearAfter: NOTICE_MS });
        }
        break;
      default: break;
    }
  });

  ui.settingsForm.addEventListener('change', () => {
    const form = ui.settingsForm;
    settings = {
      textScale: Number(form.elements.textScale.value),
      reduceMotion: form.elements.reduceMotion.checked,
      autosave: form.elements.autosave.checked,
      dialogueSound: form.elements.dialogueSound.checked,
      musicVolume: Number(form.elements.musicVolume.value),
      playMode: form.elements.playMode.value,
    };
    applySettings(settings);
    State.saveSettings(settings);
  });

  // The music button in the top bar (js/gameMenu.js) changes the volume; keep it for next time.
  document.addEventListener('musicvolumechange', (event) => {
    settings = { ...settings, musicVolume: event.detail };
    State.saveSettings(settings);
  });

  // Mechanics must be finished, not dismissed: block Escape on that dialog.
  ui.mechanicDialog.addEventListener('cancel', (event) => event.preventDefault());
}

boot();
