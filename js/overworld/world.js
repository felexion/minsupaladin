/**
 * world.js — the explorable pixel overworld ("Explore" play mode).
 *
 * The ink story still decides everything. This module only presents it:
 *   - story lines appear one at a time in a dialogue box under the map;
 *   - `# walk: <target>` on a line pauses the story until the player walks to
 *     that target and presses the action key;
 *   - choices whose tags all carry `# at: <target>` are made by walking to a
 *     person or object; other choices appear as a menu in the dialogue box;
 *   - main.js calls goTo() before each mechanic so the player walks to its
 *     station (reading desk, long table, map table) to open it;
 *   - a scene heading listed in scenes.js fades the map into a memory scene of
 *     that moment, and the player walks to its point of interest. The map fades
 *     back to the archive at a heading with no scene, or when the story needs an
 *     archive target (a mechanic station, `# walk: table`, `# at: norhaya`).
 *
 * Controls: arrow keys / WASD to walk, Space / Enter / Z to talk or continue,
 * click or tap a spot to walk there. The hint bar has a "Go there" button
 * that walks automatically, so no story beat needs precise movement.
 *
 * All UI is built inside the root element passed to the constructor.
 */
import { ARCHIVE, TILE, SOLID_TILES, validateMap } from './maps.js';
import { buildCharacter, drawTile, drawWindowGlass, drawMarker, ERA_LIGHT } from './sprites.js';
import { OverworldEffects } from './effects.js';
import { sceneForHeading, sceneById } from './scenes.js';
import { voiceFor, blip, setBlipMuted } from '../audio/blip.js'; // audio unlocks itself on first input (engine.js)
import { playSfx } from '../audio/sfx.js';

/**
 * The view is the whole room: 24 × 11 tiles (384 × 176). The camera never
 * slides, like a classic RPG room. The room's outer walls are solid, so
 * collision already keeps the player inside the visible area.
 *
 * Phones held upright are the exception: there the whole room would be drawn
 * at about 1 screen pixel per art pixel. They show one half of the room at a
 * time (HALF_VIEW_TILES wide, about twice as large) and the view jumps to the
 * other half when the player crosses the middle ("screen flip", #updateCamera).
 * The two halves overlap by two columns. In the archive the left half is the
 * reading room and the right half is the whole stacks room.
 */
const VIEW_W = ARCHIVE.rows[0].length * TILE;
const VIEW_H = ARCHIVE.rows.length * TILE;
const HALF_VIEW_TILES = 13;
const STEP_MS = 170; // time to walk one tile
const TURN_GRACE_MS = 90; // a quick tap turns in place instead of stepping
const TYPE_MS = 22; // typewriter speed per character
const FADE_MS = 260; // fade to and from a memory scene
const CHOICE_GUARD_MS = 500; // keyboard picks this soon after a choice menu opens are ignored (mashed Enter)
const ARCHIVE_LABEL = 'The community archive, seen from above. Use the arrow keys to walk and Space to talk, or use the Go there buttons.';
const CONTROLS_LABEL = 'Use the arrow keys to walk and Space to talk, or use the Go there buttons.';

/** Mixes two #rrggbb colours. */
const mixHex = (a, b, t) => '#' + [1, 3, 5].map((i) => {
  const v = Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t);
  return v.toString(16).padStart(2, '0');
}).join('');

const DIRS = {
  up: { dx: 0, dy: -1, opposite: 'down' },
  down: { dx: 0, dy: 1, opposite: 'up' },
  left: { dx: -1, dy: 0, opposite: 'right' },
  right: { dx: 1, dy: 0, opposite: 'left' },
};
const KEY_DIRS = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right',
};
const ACTION_KEYS = new Set([' ', 'Enter', 'z', 'Z']);

const el = (tag, className, attrs = {}) => Object.assign(document.createElement(tag), { className, ...attrs });

/**
 * A pixel arrow (ink outline, paper fill, the "!" marker's colours) whose tip
 * is at (x, y), pointing left (dir -1) or right (dir 1). Shown at the edge of
 * the view when the story's goal is in the other half of the room.
 */
function drawEdgeArrow(ctx, x, y, dir) {
  for (let i = 0; i <= 5; i += 1) {
    const col = x - dir * i;
    ctx.fillStyle = '#1b1612';
    ctx.fillRect(col, y - i - 1, 1, 2 * i + 3);
    if (i >= 1 && i <= 4) {
      ctx.fillStyle = '#fff8e6';
      ctx.fillRect(col, y - i + 1, 1, 2 * i - 1);
    }
  }
}

export class Overworld {
  /**
   * @param {HTMLElement} root  Empty container; the overworld builds its UI inside it.
   * @param {{ reduceMotion?: boolean }} [options]
   */
  constructor(root, { reduceMotion = false } = {}) {
    this.root = root;
    this.map = ARCHIVE;
    // The lighting effects (windows, lamps, dust) belong to the archive room only.
    const archive = validateMap(ARCHIVE);
    this.fx = new OverworldEffects(ARCHIVE, archive.width, archive.height);
    this.archiveTargets = new Set([...Object.values(ARCHIVE.tileTargets), ...ARCHIVE.entities.flatMap((e) => e.targets)]);
    this.fade = 0; // 0 = clear, 1 = black, while switching maps
    this.reduceMotion = reduceMotion;
    this.active = false;
    this.era = 'prologue';
    this.time = 0;

    this.player = { x: 0, y: 0, dir: 'down', moving: null, steps: 0, sprites: buildCharacter('player') };
    this.held = [];
    this.tap = null;
    this.turnedAt = 0;
    this.path = [];
    this.afterPath = null;

    this.gate = null; // { ids, resolve }
    this.worldChoices = null; // { byTarget: Map<target, choice>, resolve }
    this.box = { mode: 'idle', resolve: null, full: '', shown: 0, timer: null };
    this.hint = null; // { text, goals: [{ label, target }] }
    this.examining = false;

    this.camX = 0; // left edge of the view: 0, or the right half's start on upright phones
    this.viewW = VIEW_W; // view width in art pixels (#fitView)
    this.halves = false; // true on upright phones: one half of the room at a time
    this.#buildDom();
    this.#bindInput();
    this.#loadMap(ARCHIVE);
    this.setEra('prologue');
  }

  /* ---------- Public API (used by main.js) ---------- */

  /** Shows the overworld and places the player. Drops any unfinished prompt from a previous game. */
  start(saved) {
    this.#gen += 1; // map switches still running from before this start are dropped (m16)
    this.lastSaid = null; // the menu prompt; not carried over from the last game
    this.#loadMap((saved?.map && sceneById(saved.map)) || ARCHIVE);
    this.fade = 0;
    const ok = saved && Number.isInteger(saved.x) && Number.isInteger(saved.y) && this.#walkable(saved.x, saved.y);
    if (ok) Object.assign(this.player, { x: saved.x, y: saved.y, dir: DIRS[saved.dir] ? saved.dir : 'up' });
    this.#updateCamera(true);
    this.path = [];
    this.gate = null;
    this.worldChoices = null;
    this.examining = false;
    this.#setHint(null);
    this.#closeBox();
    this.root.hidden = false;
    if (!this.active) {
      this.active = true;
      this.last = performance.now();
      requestAnimationFrame(this.#frame);
    }
    this.root.focus({ preventScroll: true });
  }

  stop() {
    this.active = false;
    this.root.hidden = true;
    this.#closeBox();
  }

  focus() {
    (this.box.mode === 'menu' ? this.ui.menu.querySelector('button') : this.root)?.focus({ preventScroll: true });
  }

  setEra(era) {
    this.era = ERA_LIGHT[era] ? era : 'prologue';
    this.light = ERA_LIGHT[this.era];
    // Memory scenes are outdoors: the era tint, softened, instead of the room's light map.
    this.outdoorTint = mixHex(this.light.tint, '#ffffff', 0.35);
    this.root.dataset.era = this.era;
    this.#renderTiles();
    this.fx.setEra(this.era, this.light);
  }

  setReduceMotion(value) {
    this.reduceMotion = Boolean(value);
  }

  /** Turns the typewriter's dialogue blips on or off (on by default). */
  setDialogueSound(on) {
    setBlipMuted(!on);
  }

  /** Position to store in the save. */
  snapshot() {
    return { x: this.player.x, y: this.player.y, dir: this.player.dir, map: this.map.id };
  }

  /** Shows a short notice over the map, e.g. "New dossier: …". */
  toast(text) {
    const { toast } = this.ui;
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
  }

  /**
   * Plays one rendered story entry ({ text, kind, speaker, walk }) in the
   * dialogue box. Resolves when the player has read it and, for `walk`
   * entries, reached the target.
   */
  async present(entry) {
    if (entry.kind === 'divider') {
      if (!entry.text) return;
      entry = { ...entry, kind: 'note' }; // a transition line, read like a note
    }
    let visit = null;
    if (entry.kind === 'heading') {
      const scene = sceneForHeading(entry.text);
      const next = scene ?? ARCHIVE;
      if (next !== this.map) {
        await this.#switchMap(next);
        if (scene) this.toast('Memory scene.');
      }
      visit = scene?.visit ?? null; // also after loading a save made inside the scene
      this.#banner(entry.text);
    }
    await this.#say(entry);
    if (visit) {
      await this.goTo(visit.target, visit.hint);
      // Reaching the spot opens the gate, so show what is there (the notice, the newspaper…).
      const seen = this.map.examine[visit.target];
      if (seen) await this.#say({ text: seen.text, speaker: seen.speaker, kind: 'line' });
    }
    if (entry.walk) await this.goTo(entry.walk);
  }

  /** Waits until the player reaches `target` and presses the action key. */
  async goTo(target, text) {
    if (!this.targets.has(target) && this.#belongsToArchive(target)) await this.#switchMap(ARCHIVE);
    if (!this.targets.has(target)) {
      console.warn(`[overworld] Unknown walk target "${target}" — skipped.`);
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      this.gate = { ids: [target], resolve };
      this.#setHint({ text: text ?? `Walk to ${this.#label(target)}.`, goals: [{ label: 'Go there', target }] });
      this.root.focus({ preventScroll: true });
    });
  }

  /**
   * Lets the player make an ink choice. Resolves with the chosen choice object.
   * @param {{ index: number, text: string, tags?: { key: string, value: string|true }[] }[]} choices
   */
  async pick(choices) {
    const at = (c) => c.tags?.find((t) => t.key === 'at' && typeof t.value === 'string')?.value;
    if (choices.length && choices.every((c) => this.#belongsToArchive(at(c)))) await this.#switchMap(ARCHIVE);
    const placed = choices.length > 0 && choices.every((c) => this.targets.has(at(c)));
    if (!placed) return this.#menu(choices.map((c) => ({ text: c.text, value: c })), this.lastSaid);

    return new Promise((resolve) => {
      const byTarget = new Map(choices.map((c) => [at(c), c]));
      this.worldChoices = { byTarget, resolve };
      const names = [...byTarget.keys()].map((t) => this.#label(t));
      const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} or ${names.at(-1)}` : names[0];
      this.#setHint({
        text: `Go to ${list} to choose.`,
        goals: [...byTarget.keys()].map((target) => ({ label: `Go to ${this.#label(target)}`, target })),
      });
      this.root.focus({ preventScroll: true });
    });
  }

  /* ---------- Maps (the archive and the memory scenes) ---------- */

  /** True when `target` is an archive target and the player is in a memory scene. */
  #belongsToArchive(target) {
    return this.map !== ARCHIVE && Boolean(target) && !this.targets.has(target) && this.archiveTargets.has(target);
  }

  #loadMap(map) {
    this.map = map;
    Object.assign(this, validateMap(map));
    this.entities = map.entities.map((e) => ({ ...e, home: e.dir, sprites: buildCharacter(e.palette), nextTurn: 0 }));
    this.#buildTargets();
    this.#renderTiles();
    this.canvas.setAttribute('aria-label', map === ARCHIVE ? ARCHIVE_LABEL : `${map.description} ${CONTROLS_LABEL}`);
    Object.assign(this.player, { ...map.start, moving: null });
    this.#updateCamera(true);
    this.path = [];
    this.afterPath = null;
    this.held = [];
    this.tap = null;
  }

  /* ---------- Camera ---------- */

  /**
   * Picks the view width for the scene's area (the frame's content box, in CSS
   * px). Half the room when that makes it at least 1.5× larger and the whole
   * room would be drawn under 1.5×: that is phones held upright. Tablets,
   * PCs and phones held sideways keep the whole room.
   */
  #fitView(w, h) {
    if (!w || !h) return; // hidden
    const halfW = HALF_VIEW_TILES * TILE;
    const full = Math.min(w / VIEW_W, h / VIEW_H);
    const half = Math.min(w / halfW, h / VIEW_H);
    const halves = full < 1.5 && half >= full * 1.5;
    const viewW = halves ? halfW : VIEW_W;
    if (viewW === this.viewW) return;
    this.halves = halves;
    this.viewW = viewW;
    this.canvas.width = viewW; // resizing clears the canvas and its settings
    this.ctx.imageSmoothingEnabled = false;
    this.root.style.setProperty('--ow-view-w', String(viewW)); // the view's shape, for css/overworld.css
    this.root.dataset.view = halves ? 'half' : 'room'; // css/overworld.css
    this.#updateCamera(true);
  }

  /**
   * Screen flip: on upright phones the view shows the left half (columns
   * 0–12) or the right half (columns 11–23). It jumps, never slides. Leaving
   * the left half's last column flips right; stepping off the right half's
   * first column flips left. The overlap stops it flipping back and forth on
   * the boundary. `snap` picks the half the player is in (new map, load).
   */
  #updateCamera(snap = false) {
    if (!this.halves || this.width <= HALF_VIEW_TILES) {
      this.camX = 0;
      return;
    }
    const p = this.player;
    const x = p.moving ? p.moving.tx : p.x; // flip as a step starts, not after it
    const rightStart = this.width - HALF_VIEW_TILES; // first column of the right half
    let right;
    if (snap) right = x * 2 + 1 > this.width;
    else if (this.camX > 0) right = x >= rightStart;
    else right = x >= HALF_VIEW_TILES - 1;
    this.camX = right ? rightStart * TILE : 0;
  }

  /** Fades out, swaps the map, fades in. Instant with Reduce motion. */
  async #switchMap(map) {
    const gen = this.#gen;
    this.gate = null;
    this.worldChoices = null;
    this.#setHint(null);
    const animate = this.active && !this.reduceMotion && !document.hidden;
    if (animate) await this.#fadeTo(1);
    if (gen !== this.#gen) return; // the game was quit or restarted during the fade
    this.#loadMap(map);
    if (animate) await this.#fadeTo(0);
    else this.fade = 0;
  }

  #fadeTo(level) {
    return new Promise((resolve) => {
      const from = this.fade;
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / FADE_MS);
        this.fade = from + (level - from) * k;
        if (k < 1 && this.active) requestAnimationFrame(step);
        else {
          this.fade = level;
          resolve();
        }
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- DOM ---------- */

  #buildDom() {
    const root = this.root;
    root.classList.add('ow');
    root.tabIndex = -1;
    root.replaceChildren();

    const frame = el('div', 'ow__frame');
    const canvas = el('canvas', 'ow__canvas', { width: VIEW_W, height: VIEW_H });
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', ARCHIVE_LABEL);
    const banner = el('p', 'ow__banner', { hidden: true });
    const toast = el('p', 'ow__toast', { hidden: true });
    toast.setAttribute('role', 'status');
    frame.append(canvas, banner, toast);

    const hint = el('div', 'ow__hint', { hidden: true });
    const hintText = el('p', 'ow__hint-text visually-hidden'); // shown in the box; read out here
    hintText.setAttribute('aria-live', 'polite');
    const hintGoals = el('div', 'ow__hint-goals');
    hint.append(hintText, hintGoals);

    const box = el('div', 'ow-box');
    const speaker = el('p', 'ow-box__speaker', { hidden: true });
    const text = el('p', 'ow-box__text');
    text.setAttribute('aria-hidden', 'true'); // the typewriter is visual only…
    const live = el('p', 'visually-hidden'); // …screen readers get the whole line at once.
    live.setAttribute('aria-live', 'polite');
    const next = el('button', 'ow-box__next', { type: 'button', hidden: true, textContent: '▼' });
    next.setAttribute('aria-label', 'Continue');
    const menu = el('ul', 'ow-box__menu', { hidden: true });
    menu.setAttribute('aria-label', 'Choices');
    box.append(speaker, text, live, next, menu);

    const pad = el('div', 'ow__pad');
    pad.setAttribute('aria-hidden', 'true'); // touch convenience; keyboard and Go there buttons cover the same actions
    pad.append(this.#buildDpad());
    const act = el('button', 'ow__pad-btn ow__pad-btn--a', { type: 'button', tabIndex: -1, textContent: 'A' });
    act.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      playSfx('click');
      // In a choice menu, A picks the selected option (the D-pad moves the selection).
      if (this.box.mode === 'menu') {
        const { menu } = this.ui;
        (menu.contains(document.activeElement) ? document.activeElement : menu.querySelector('button'))?.click();
      } else {
        this.#action();
      }
    });
    pad.append(act);

    // The window and the controls share the area under the scene. On phones
    // held upright css/overworld.css lays this area out on its own (the
    // controls get a row of their own when it is tall enough); elsewhere it is
    // `display: contents`, so its children are cells of the .ow grid.
    const bottom = el('div', 'ow__bottom');
    bottom.append(hint, box, pad);
    root.append(frame, bottom);
    this.canvas = canvas;
    root.style.setProperty('--ow-view-w', String(VIEW_W)); // the view's shape, for css/overworld.css
    root.dataset.view = 'room'; // or 'half' on upright phones (#fitView)
    // Post-processing reads the frame back every frame (effects.js applyPost).
    this.ctx = canvas.getContext('2d', { willReadFrequently: true });
    this.ctx.imageSmoothingEnabled = false;
    // The frame's size comes from the page layout, never from the canvas, so
    // resizing the canvas here cannot loop back into this observer.
    new ResizeObserver(([entry]) => this.#fitView(entry.contentRect.width, entry.contentRect.height)).observe(frame);
    this.ui = { banner, toast, hint, hintText, hintGoals, box, speaker, text, live, next, menu };

    next.addEventListener('click', () => this.#action());
    box.addEventListener('click', (e) => { if (e.target === box || e.target === text) this.#action(); });
    canvas.addEventListener('click', (e) => this.#clickMap(e));
  }

  /**
   * The touch D-pad: one cross that follows the thumb. The direction comes
   * from where the finger is on the cross, so sliding from ▲ to ▶ turns
   * without lifting, like a real D-pad. The middle keeps the current
   * direction. In a choice menu it moves the selection instead of walking.
   */
  #buildDpad() {
    const dpad = el('div', 'ow__dpad');
    for (const dir of ['up', 'left', 'right', 'down']) dpad.append(el('span', `ow__pad-btn ow__pad-btn--${dir}`));
    dpad.append(el('span', 'ow__dpad-hub'));

    let pointer = null; // the finger steering the pad
    let held = null;
    const steer = (dir) => {
      if (dir === held) return;
      if (held) this.#release(held);
      held = dir;
      dpad.dataset.dir = dir ?? '';
      if (!dir) return;
      playSfx('click');
      if (this.box.mode === 'menu') this.#menuStep(dir === 'up' || dir === 'left' ? -1 : 1);
      else this.#press(dir);
    };
    const dirAt = (e) => {
      const r = dpad.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      if (Math.hypot(dx, dy) < r.width * 0.12) return held;
      if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'right' : 'left';
      return dy > 0 ? 'down' : 'up';
    };
    const end = (e) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      steer(null);
    };
    dpad.addEventListener('pointerdown', (e) => {
      if (pointer !== null) return;
      e.preventDefault();
      pointer = e.pointerId;
      dpad.setPointerCapture(e.pointerId);
      steer(dirAt(e));
    });
    dpad.addEventListener('pointermove', (e) => { if (e.pointerId === pointer) steer(dirAt(e)); });
    dpad.addEventListener('pointerup', end);
    dpad.addEventListener('pointercancel', end);
    dpad.addEventListener('lostpointercapture', end);
    return dpad;
  }

  #buildTargets() {
    /** @type {Map<string, { tiles: [number, number][], entities: object[] }>} */
    this.targets = new Map();
    const add = (id) => {
      if (!this.targets.has(id)) this.targets.set(id, { tiles: [], entities: [] });
      return this.targets.get(id);
    };
    this.map.rows.forEach((row, y) => [...row].forEach((ch, x) => {
      const id = this.map.tileTargets[ch];
      if (id) add(id).tiles.push([x, y]);
    }));
    for (const e of this.entities) e.targets.forEach((id) => add(id).entities.push(e));
    // A scene can pin a spread-out target to one tile (scenes.js, `spots`).
    for (const [id, spot] of Object.entries(this.map.spots ?? {})) {
      if (this.targets.has(id)) this.targets.get(id).spot = spot;
    }
  }

  /* ---------- Dialogue box ---------- */

  #say({ text, kind, speaker }) {
    const { ui } = this;
    return new Promise((resolve) => {
      this.#clearTyping();
      ui.menu.hidden = true;
      ui.box.dataset.kind = kind ?? 'line';
      ui.speaker.hidden = !(speaker || kind === 'note');
      ui.speaker.textContent = speaker ?? (kind === 'note' ? 'Note' : '');
      ui.live.textContent = speaker ? `${speaker}: ${text}` : text;
      if (!this.examining) this.lastSaid = { text, kind, speaker };
      Object.assign(this.box, { mode: 'typing', resolve, full: text, shown: 0 });
      ui.next.hidden = true;
      if (this.reduceMotion) {
        this.#finishTyping(); // the whole line at once, so no blips
      } else {
        ui.text.textContent = '';
        const voice = voiceFor(speaker); // no speaker (narration, notes) → the soft narrator voice
        this.box.timer = setInterval(() => {
          this.box.shown += 1;
          ui.text.textContent = text.slice(0, this.box.shown);
          blip(text[this.box.shown - 1], voice);
          if (this.box.shown >= text.length) this.#finishTyping();
        }, TYPE_MS);
      }
    });
  }

  #finishTyping() {
    this.#clearTyping();
    this.ui.text.textContent = this.box.full;
    this.box.mode = 'waiting';
    this.ui.next.hidden = false;
  }

  #clearTyping() {
    clearInterval(this.box.timer);
    this.box.timer = null;
  }

  /**
   * Shows a list of options in the box, under a prompt (usually the line just read).
   * Resolves with the picked option's value.
   */
  #menu(options, prompt) {
    const { ui } = this;
    this.#clearTyping();
    ui.next.hidden = true;
    ui.box.dataset.kind = prompt?.kind ?? 'line';
    ui.speaker.hidden = !prompt?.speaker;
    ui.speaker.textContent = prompt?.speaker ?? '';
    ui.text.textContent = prompt?.text ?? '';
    return new Promise((resolve) => {
      this.box.mode = 'menu';
      const shownAt = performance.now();
      let picked = false;
      ui.menu.replaceChildren(...options.map((opt) => {
        const li = el('li');
        const b = el('button', 'ow-box__choice', { type: 'button', textContent: opt.text });
        b.addEventListener('keydown', (e) => { if (e.repeat) e.preventDefault(); });
        b.addEventListener('click', (e) => {
          // Mashed or held Enter/Space (detail 0) right after the menu opens doesn't pick.
          if (picked || (e.detail === 0 && performance.now() - shownAt < CHOICE_GUARD_MS)) return;
          picked = true;
          ui.menu.hidden = true;
          ui.menu.replaceChildren();
          this.box.mode = 'idle';
          this.#showHintInBox();
          resolve(opt.value);
        });
        li.append(b);
        return li;
      }));
      ui.menu.hidden = false;
      ui.menu.querySelector('button')?.focus({ preventScroll: true });
    });
  }

  #closeBox() {
    this.#clearTyping();
    Object.assign(this.box, { mode: 'idle', resolve: null });
    this.ui.menu.hidden = true;
    this.ui.menu.replaceChildren();
    this.#showHintInBox();
  }

  /** While nothing is being said, the box repeats the current goal. */
  #showHintInBox() {
    const { ui } = this;
    ui.next.hidden = true;
    ui.speaker.hidden = true;
    ui.box.dataset.kind = 'hint';
    ui.text.textContent = this.hint?.text ?? '';
  }

  #setHint(hint) {
    this.hint = hint;
    const { ui } = this;
    ui.hint.hidden = !hint;
    ui.hintText.textContent = hint?.text ?? '';
    ui.hintGoals.replaceChildren(...(hint?.goals ?? []).map(({ label, target }) => {
      const b = el('button', 'btn ow__go', { type: 'button', textContent: label });
      b.addEventListener('click', () => {
        this.#walkToTarget(target);
        this.root.focus({ preventScroll: true });
      });
      return b;
    }));
    if (this.box.mode === 'idle') this.#showHintInBox();
  }

  #banner(text) {
    const { banner } = this.ui;
    banner.textContent = text;
    banner.hidden = false;
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => { banner.hidden = true; }, 3500);
  }

  #label(target) {
    return this.map.labels[target] ?? target;
  }

  /* ---------- Input ---------- */

  #bindInput() {
    window.addEventListener('keydown', (e) => {
      if (!this.active || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      const t = e.target;
      if (t.closest?.('input, select, textarea')) return;
      const inMenu = t.closest?.('.ow-box__menu');
      if (inMenu) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 's' || e.key === 'w') {
          e.preventDefault();
          this.#menuStep(e.key === 'ArrowDown' || e.key === 's' ? 1 : -1);
        }
        return; // Enter / Space click the focused choice natively.
      }
      // Leave buttons and links outside the overworld (header menu, Go there) to the browser.
      if (t.closest?.('button, a') && !t.closest('.ow__pad')) return;

      const dir = KEY_DIRS[e.key];
      if (dir) {
        e.preventDefault();
        if (!e.repeat) this.#press(dir);
      } else if (ACTION_KEYS.has(e.key)) {
        e.preventDefault();
        if (!e.repeat) this.#action();
      }
    });
    window.addEventListener('keyup', (e) => {
      const dir = KEY_DIRS[e.key];
      if (dir) this.#release(dir);
    });
    window.addEventListener('blur', () => { this.held = []; });
  }

  /** Moves the selection in the choice menu one option up (-1) or down (1). */
  #menuStep(step) {
    const buttons = [...this.ui.menu.querySelectorAll('button')];
    if (!buttons.length) return;
    const i = buttons.indexOf(document.activeElement);
    buttons[i < 0 ? 0 : (i + step + buttons.length) % buttons.length].focus();
  }

  #press(dir) {
    this.path = [];
    this.afterPath = null;
    this.held = [...this.held.filter((d) => d !== dir), dir];
    this.tap = dir;
  }

  #release(dir) {
    this.held = this.held.filter((d) => d !== dir);
  }

  #action() {
    if (!this.active) return;
    if (this.box.mode === 'typing') return this.#finishTyping();
    if (this.box.mode === 'waiting') {
      const { resolve } = this.box;
      Object.assign(this.box, { mode: 'idle', resolve: null });
      this.#showHintInBox();
      return resolve?.();
    }
    if (this.box.mode === 'idle' && !this.player.moving) this.#interact();
  }

  #clickMap(event) {
    if (this.box.mode === 'typing' || this.box.mode === 'waiting') return this.#action();
    if (this.box.mode !== 'idle') return;
    const r = this.canvas.getBoundingClientRect();
    const x = Math.floor(((event.clientX - r.left) / r.width * this.viewW + this.camX) / TILE);
    const y = Math.floor(((event.clientY - r.top) / r.height * VIEW_H) / TILE);
    if (this.#idsAt(x, y).length) {
      this.#walkTo([[x, y]], true);
    } else if (this.#walkable(x, y)) {
      this.#walkTo([[x, y]], false);
    }
  }

  /* ---------- Interaction ---------- */

  #entityAt(x, y) {
    return this.entities.find((e) => e.x === x && e.y === y);
  }

  #idsAt(x, y) {
    const entity = this.#entityAt(x, y);
    if (entity) return entity.targets;
    const id = this.map.tileTargets[this.map.rows[y]?.[x]];
    return id ? [id] : [];
  }

  #walkable(x, y) {
    const ch = this.map.rows[y]?.[x];
    return ch !== undefined && !SOLID_TILES.has(ch) && !this.#entityAt(x, y);
  }

  async #interact() {
    const { x, y, dir } = this.player;
    const fx = x + DIRS[dir].dx;
    const fy = y + DIRS[dir].dy;
    const ids = this.#idsAt(fx, fy);
    if (!ids.length) return;
    const entity = this.#entityAt(fx, fy);
    if (entity) entity.dir = DIRS[dir].opposite;

    if (this.gate && ids.some((id) => this.gate.ids.includes(id))) {
      const { resolve } = this.gate;
      this.gate = null;
      this.#setHint(null);
      return resolve();
    }

    if (this.worldChoices) {
      const target = ids.find((id) => this.worldChoices.byTarget.has(id));
      if (target) {
        const choice = this.worldChoices.byTarget.get(target);
        const picked = await this.#menu(
          [{ text: choice.text, value: choice }, { text: 'Not yet', value: null }],
          { text: `Choose this with ${this.#label(target)}?` },
        );
        if (picked && this.worldChoices) {
          const { resolve } = this.worldChoices;
          this.worldChoices = null;
          this.#setHint(null);
          resolve(picked);
        } else {
          this.root.focus({ preventScroll: true });
        }
        return;
      }
    }

    const examine = this.map.examine[ids[0]];
    if (examine && !this.examining) {
      this.examining = true;
      await this.#say({ text: examine.text, speaker: examine.speaker, kind: 'line' });
      this.examining = false;
    }
  }

  /* ---------- Path finding (click to walk, Go there) ---------- */

  #walkToTarget(target) {
    const t = this.targets.get(target);
    if (!t) return;
    this.#walkTo(t.spot ? [t.spot] : [...t.tiles, ...t.entities.map((e) => [e.x, e.y])], true);
  }

  /**
   * Walks to the nearest of `goals`. With `interact`, stops next to the goal
   * tile, faces it and presses the action key.
   */
  #walkTo(goals, interact) {
    if (this.box.mode !== 'idle') return;
    const key = (x, y) => `${x},${y}`;
    const ends = new Map(); // tile to stop on → direction to face afterwards
    for (const [gx, gy] of goals) {
      if (!interact) {
        ends.set(key(gx, gy), null);
        continue;
      }
      for (const [name, d] of Object.entries(DIRS)) {
        const sx = gx - d.dx;
        const sy = gy - d.dy;
        const here = sx === this.player.x && sy === this.player.y;
        if (here || this.#walkable(sx, sy)) ends.set(key(sx, sy), name);
      }
    }
    // Breadth-first search from the player's tile.
    const start = key(this.player.x, this.player.y);
    const prev = new Map([[start, null]]);
    const queue = [[this.player.x, this.player.y]];
    let found = null;
    while (queue.length) {
      const [cx, cy] = queue.shift();
      if (ends.has(key(cx, cy))) { found = [cx, cy]; break; }
      for (const [name, d] of Object.entries(DIRS)) {
        const nx = cx + d.dx;
        const ny = cy + d.dy;
        const k = key(nx, ny);
        if (prev.has(k) || !this.#walkable(nx, ny)) continue;
        prev.set(k, { from: key(cx, cy), dir: name });
        queue.push([nx, ny]);
      }
    }
    if (!found) return;
    const steps = [];
    for (let k = key(...found); prev.get(k); k = prev.get(k).from) steps.unshift(prev.get(k).dir);
    this.held = [];
    this.tap = null;
    this.path = steps;
    const face = ends.get(key(...found));
    this.afterPath = interact ? () => { if (face) this.player.dir = face; this.#interact(); } : null;
  }

  /* ---------- Simulation ---------- */

  /** Bumped by start(), so a fade begun in the last game can't change the new one's map. */
  #gen = 0;

  #frame = (now) => {
    if (!this.active) return;
    const dt = Math.min(now - this.last, 100);
    this.last = now;
    // A dialog (pause menu, dossiers, settings, a mechanic) pauses the world: no walking, no arrivals.
    const paused = document.querySelector('dialog[open]') !== null;
    if (!paused) {
      this.time += dt;
      this.#update(now, dt);
    }
    const [px, py] = this.#pixelPos(this.player);
    if (this.map === ARCHIVE && !paused) this.fx.update(dt, this.time, { x: px + TILE / 2, y: py + TILE / 2, tx: this.player.x, ty: this.player.y, steps: this.player.steps }, this.reduceMotion);
    this.#draw();
    requestAnimationFrame(this.#frame);
  };

  #update(now, dt) {
    const p = this.player;
    if (p.moving) {
      p.moving.t += dt / STEP_MS;
      if (p.moving.t >= 1) {
        p.x = p.moving.tx;
        p.y = p.moving.ty;
        p.moving = null;
        p.steps += 1;
        p.chain = this.held.at(-1) === p.dir; // keep walking without the turn pause
      }
    }
    const free = this.box.mode === 'idle';
    if (!p.moving && free) {
      if (this.path.length) {
        this.#tryStep(this.path.shift());
        if (!this.path.length && !p.moving && this.afterPath) this.#runAfterPath();
      } else if (this.afterPath) {
        this.#runAfterPath();
      } else {
        // A held key keeps walking; a quick tap still counts once.
        const dir = this.held.at(-1) ?? this.tap;
        this.tap = null;
        if (!dir) {
          p.chain = false;
        } else if (p.dir !== dir && !p.chain) {
          p.dir = dir;
          this.turnedAt = now;
        } else if (p.chain || now - this.turnedAt >= TURN_GRACE_MS) {
          this.#tryStep(dir);
        }
      }
    }

    // People glance around now and then.
    if (!this.reduceMotion && free) {
      for (const e of this.entities) {
        if (now < e.nextTurn) continue;
        e.nextTurn = now + 2500 + Math.random() * 4000;
        if (Math.random() < 0.6) e.dir = ['down', 'left', 'right', e.home][Math.floor(Math.random() * 4)];
      }
    }
  }

  #runAfterPath() {
    if (this.player.moving) return;
    const fn = this.afterPath;
    this.afterPath = null;
    fn?.();
  }

  #tryStep(dir) {
    const p = this.player;
    p.dir = dir;
    const tx = p.x + DIRS[dir].dx;
    const ty = p.y + DIRS[dir].dy;
    if (this.#walkable(tx, ty)) {
      p.moving = { tx, ty, t: 0 };
      playSfx('walk', 280);
    } else {
      this.path = [];
      this.afterPath = null;
      p.chain = false;
    }
  }

  /* ---------- Rendering ---------- */

  #renderTiles() {
    const layer = this.tileLayer ?? document.createElement('canvas');
    layer.width = this.width * TILE;
    layer.height = this.height * TILE;
    const ctx = layer.getContext('2d');
    this.map.rows.forEach((row, y) => [...row].forEach((_, x) => drawTile(ctx, this.map, x, y, x * TILE, y * TILE)));
    this.tileLayer = layer;
  }

  #pixelPos(obj) {
    const m = obj.moving;
    const x = m ? obj.x + (m.tx - obj.x) * m.t : obj.x;
    const y = m ? obj.y + (m.ty - obj.y) * m.t : obj.y;
    return [Math.round(x * TILE), Math.round(y * TILE)];
  }

  #draw() {
    const { ctx, player: p } = this;
    const [ppx] = this.#pixelPos(p);
    this.#updateCamera();
    const cam = this.camX; // 0, except on the right half on upright phones
    const viewW = this.viewW;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, viewW, VIEW_H);
    ctx.drawImage(this.tileLayer, -cam, 0);

    const indoors = this.map === ARCHIVE;
    if (indoors) {
      // Windows: the view outside (parallax scenery from effects.js), then the weather.
      const playerX = ppx + TILE / 2;
      this.map.rows.forEach((row, y) => [...row].forEach((ch, x) => {
        if (ch !== 'o') return;
        const view = (vx, vy, w, h) => this.fx.drawWindowView(ctx, vx, vy, w, h, x * TILE + 3, playerX, this.time, this.reduceMotion);
        drawWindowGlass(ctx, x * TILE - cam, y * TILE, this.light, this.time, this.reduceMotion, view);
      }));
      this.fx.drawFlecks(ctx, cam);
    }

    // People, back to front.
    const people = [...this.entities, p].sort((a, b) => this.#pixelPos(a)[1] - this.#pixelPos(b)[1]);
    const drawn = [];
    for (const who of people) {
      const [x, y] = this.#pixelPos(who);
      const frame = who.moving ? (who.moving.t < 0.5 ? 0 : 1 + (who.steps % 2)) : 0;
      const sprite = who.sprites[who.dir][frame];
      ctx.fillStyle = 'rgb(0 0 0 / 0.22)';
      ctx.fillRect(x - cam + 3, y + 13, 10, 3);
      ctx.drawImage(sprite, x - cam, y - 3);
      drawn.push({ sprite, x, y: y - 3 });
    }

    if (indoors) {
      // Era light (light map, contact shadows, lamps), rim light, dust.
      this.fx.drawLighting(ctx, cam, this.time, this.reduceMotion);
      this.fx.drawRims(ctx, drawn, cam);
      this.fx.drawMotes(ctx, cam);
    } else {
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = this.outdoorTint;
      ctx.fillRect(0, 0, viewW, VIEW_H);
      ctx.globalCompositeOperation = 'source-over';
    }
    this.fx.applyPost(ctx); // bloom, vignette and era grading work on any map

    // "!" over whatever the story is waiting for.
    const bob = this.reduceMotion ? 0 : Math.round(Math.sin(this.time / 180) * 1.5);
    for (const target of this.#markedTargets()) {
      const t = this.targets.get(target);
      if (!t) continue;
      const spots = t.spot ? [this.#topCentre([t.spot])]
        : t.tiles.length ? [this.#topCentre(t.tiles)] : t.entities.map((e) => [e.x, e.y - 1]);
      for (const [mx, my] of spots) {
        const sx = Math.round(mx * TILE + TILE / 2 - cam);
        const sy = Math.round(my * TILE - 2 + bob);
        if (sx >= 0 && sx < viewW) drawMarker(ctx, sx, sy);
        // In the other half of the room (upright phones): "!" and an arrow at that edge.
        else if (sx < 0) { drawEdgeArrow(ctx, 1, sy + 4, -1); drawMarker(ctx, 12, sy); }
        else { drawEdgeArrow(ctx, viewW - 2, sy + 4, 1); drawMarker(ctx, viewW - 13, sy); }
      }
    }

    if (this.fade > 0) {
      ctx.fillStyle = `rgb(14 11 9 / ${this.fade})`;
      ctx.fillRect(0, 0, viewW, VIEW_H);
    }
  }

  #markedTargets() {
    if (this.gate) return this.gate.ids;
    if (this.worldChoices) return [...this.worldChoices.byTarget.keys()];
    return [];
  }

  #topCentre(tiles) {
    const top = Math.min(...tiles.map(([, y]) => y));
    const row = tiles.filter(([, y]) => y === top).map(([x]) => x);
    return [(Math.min(...row) + Math.max(...row)) / 2, top + 0.15];
  }
}
