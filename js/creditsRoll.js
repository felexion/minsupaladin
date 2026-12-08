/**
 * creditsRoll.js — Read mode presentation: each passage rolls up like end credits.
 *
 * New story lines enter at the bottom of the screen, move up at a steady speed and
 * leave past the top. The choices stay hidden until the passage has gone, then fade
 * in. Works only by watching #story and #choices, so main.js (protected) renders,
 * saves and handles choices exactly as before.
 *
 * - Read mode only (#screen-story[data-mode="read"]). Explore mode is untouched.
 * - Speed: Settings → "Read mode scrolling speed" (#roll-speed). Stored under its own
 *   key, because main.js saves only the settings it knows about.
 * - Skip (#roll-skip, or Escape) shows the whole passage and the choices at once.
 * - Pause: press and hold the text, or press Space. The roll also waits while a
 *   dialog (mechanic, dossiers, settings) is open or the tab is in the background.
 * - Reduce motion (setting or OS) turns the roll off: the normal story log returns.
 * - Screen readers still hear each line as it is added (#story is aria-live).
 */

const READING_WPM = 220; // base pace: a line stays on screen long enough to read at this rate
// Multipliers of the base pace. Slow = 220 wpm, Normal ≈ 330, Fast = 550, Very fast = 880 (skimming).
const SPEEDS = { slow: 1, normal: 1.5, fast: 2.5, faster: 4 };
const SPEED_KEY = 'minsupaladin:readSpeed';
const MIN_SPEED = 8; // px per second, before the speed setting
const MAX_SPEED = 90;

const root = document.documentElement;
const screen = document.getElementById('screen-story');
const story = document.getElementById('story');
const choices = document.getElementById('choices');
const header = document.querySelector('.app-header');
const skipButton = document.getElementById('roll-skip');
const speedSelect = document.getElementById('roll-speed');

let queue = []; // passages waiting to roll: arrays of nodes
let current = null; // { nodes, y, speed }
let frame = 0;
let lastTime = 0;
let held = false;
let keyPaused = false;
let fadeTimer = 0;
let speedName = readSpeed();

const reducedMotion = () =>
  root.dataset.reduceMotion === 'true' || matchMedia('(prefers-reduced-motion: reduce)').matches;
const enabled = () => screen && !screen.hidden && screen.dataset.mode === 'read' && !reducedMotion();
const busy = () => current !== null || queue.length > 0;
const dialogOpen = () => document.querySelector('dialog[open]') !== null;

/* main.js echoes the chosen option as `› text` (a .story__note line). On a loaded
 * save the whole transcript arrives at once; only the part from the last echo on
 * is the current passage, the rest has already been read. */
const isEcho = (node) => node.matches('p.story__note') && node.textContent.startsWith('› ');

function paused() {
  return held || keyPaused || document.hidden || dialogOpen();
}

/* ---------- Speed setting ---------- */

function readSpeed() {
  try {
    const saved = localStorage.getItem(SPEED_KEY);
    return saved in SPEEDS ? saved : 'normal';
  } catch {
    return 'normal';
  }
}

function saveSpeed(name) {
  speedName = name in SPEEDS ? name : 'normal';
  try {
    localStorage.setItem(SPEED_KEY, speedName);
  } catch {
    // Private mode or full storage: keep the choice for this visit only.
  }
}

/* ---------- Watching main.js's output ---------- */

function onMutations(records) {
  let reset = false;
  let choicesChanged = false;
  const added = [];
  for (const record of records) {
    if (record.target === story) {
      if (record.removedNodes.length) reset = true;
      for (const node of record.addedNodes) if (node.nodeType === Node.ELEMENT_NODE) added.push(node);
    } else if (record.target === choices) {
      choicesChanged = true;
    } else if (!enabled()) {
      stopAll(); // data-mode, hidden or data-reduce-motion changed
    }
  }

  if (reset) cancel(); // new game or load: the old nodes are gone
  if (!enabled()) return;

  const nodes = added.filter((node) => node.parentNode === story);
  if (nodes.length) {
    let start = 0;
    nodes.forEach((node, i) => { if (isEcho(node)) start = i; });
    nodes.slice(0, start).forEach((node) => node.classList.add('story__rolled'));
    enqueue(nodes.slice(start));
  }
  if (choicesChanged && busy() && choices.children.length) holdChoices();
}

function enqueue(nodes) {
  for (const node of nodes) node.classList.add('story__queued');
  queue.push(nodes);
  if (!current) startNext();
}

/* ---------- The roll ---------- */

function startNext() {
  const nodes = queue.shift();
  if (!nodes) {
    finish();
    return;
  }
  clearTimeout(fadeTimer);
  hideEarlierPassages(nodes);
  for (const node of nodes) node.classList.remove('story__queued');

  story.classList.remove('story--fading');
  story.classList.add('story--rolling');
  skipButton.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
  placeStage();
  if (!story.contains(document.activeElement) && document.activeElement !== skipButton) {
    story.focus({ preventScroll: true });
  }

  const words = nodes.reduce((n, node) => n + node.textContent.trim().split(/\s+/).filter(Boolean).length, 0);
  current = { nodes, y: story.clientHeight - extent(nodes).top, readingSeconds: Math.max(1, words / (READING_WPM / 60)) };
  applyY();
  lastTime = performance.now();
  frame = requestAnimationFrame(tick);
}

/** Pixels per second: the passage's height covered in the time it takes to read it,
 * times the speed setting. Worked out every frame, so a new text size or speed
 * applies at once. */
function speed() {
  const { top, bottom } = extent(current.nodes);
  const base = Math.min(MAX_SPEED, Math.max(MIN_SPEED, (bottom - top) / current.readingSeconds));
  return base * SPEEDS[speedName];
}

function tick(now) {
  if (!current) return;
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  if (!paused()) current.y -= speed() * dt;
  applyY();
  story.scrollTop = 0; // in case anything scrolled the clipped stage

  // Done once the last line's bottom edge is above the top of the stage.
  if (current.y + extent(current.nodes).bottom <= 0) {
    for (const node of current.nodes) node.classList.add('story__rolled');
    current = null;
    startNext();
    return;
  }
  frame = requestAnimationFrame(tick);
}

/** Earlier passages have rolled away; keep only this one in the story area. */
function hideEarlierPassages(nodes) {
  for (const child of story.children) {
    if (!nodes.includes(child) && !child.classList.contains('story__queued')) child.classList.add('story__rolled');
  }
}

/** Top and bottom of a passage inside the stage, before the roll offset. */
function extent(nodes) {
  const shown = nodes.filter((node) => node.isConnected);
  if (!shown.length) return { top: 0, bottom: 0 };
  const first = shown[0];
  const last = shown[shown.length - 1];
  return { top: first.offsetTop, bottom: last.offsetTop + last.offsetHeight };
}

function applyY() {
  story.style.setProperty('--roll-y', `${current.y.toFixed(2)}px`);
}

/** The stage covers the whole window below the header. */
function placeStage() {
  if (!story.classList.contains('story--rolling')) return;
  const top = Math.max(0, Math.round(header?.getBoundingClientRect().bottom ?? 0));
  story.style.setProperty('--roll-top', `${top}px`);
}

/* ---------- Ending a roll ---------- */

function holdChoices() {
  choices.classList.remove('choices--entering');
  choices.classList.add('choices--waiting');
}

/** All passages have gone: fade the empty stage away, then fade the choices in. */
function finish() {
  cancelAnimationFrame(frame);
  resetPause();
  skipButton.hidden = true;
  story.classList.add('story--fading');
  const ms = parseFloat(getComputedStyle(root).getPropertyValue('--duration-base')) || 0;
  fadeTimer = setTimeout(() => {
    clearStage();
    revealChoices();
  }, ms);
}

/** Skip: the rest of this passage (and any waiting after it) appears at once, then the choices. */
function skip() {
  if (!busy()) return;
  const nodes = [...(current?.nodes ?? []), ...queue.flat()];
  cancelAnimationFrame(frame);
  clearTimeout(fadeTimer);
  current = null;
  queue = [];
  resetPause();
  skipButton.hidden = true;
  hideEarlierPassages(nodes);
  for (const node of nodes) node.classList.remove('story__queued', 'story__rolled');
  clearStage();
  window.scrollTo({ top: 0, behavior: 'instant' });
  revealChoices();
  if (!choices.querySelector('button')) story.focus({ preventScroll: true });
}

function revealChoices() {
  if (!choices.classList.contains('choices--waiting')) return;
  choices.classList.remove('choices--waiting');
  choices.classList.add('choices--entering');
  choices.querySelector('button')?.focus({ preventScroll: true });
}

function clearStage() {
  story.classList.remove('story--rolling', 'story--fading');
  story.style.removeProperty('--roll-y');
}

function resetPause() {
  keyPaused = false;
  held = false;
  story.classList.remove('story--paused');
}

/** New game or load: drop everything without revealing anything early. */
function cancel() {
  cancelAnimationFrame(frame);
  clearTimeout(fadeTimer);
  current = null;
  queue = [];
  resetPause();
  skipButton.hidden = true;
  clearStage();
}

/** Roll switched off (Explore mode, Reduce motion, title screen): back to the plain log. */
function stopAll() {
  cancel();
  for (const node of story.querySelectorAll('.story__queued, .story__rolled')) {
    node.classList.remove('story__queued', 'story__rolled');
  }
  choices.classList.remove('choices--waiting', 'choices--entering');
}

/* ---------- Controls ---------- */

if (screen && story && choices && skipButton) {
  skipButton.addEventListener('click', skip);

  story.addEventListener('pointerdown', () => { if (current) held = true; });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) {
    story.addEventListener(type, () => { held = false; });
  }

  document.addEventListener('keydown', (event) => {
    if (!busy() || event.repeat || dialogOpen()) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      skip();
      return;
    }
    if (event.key !== ' ' || !current) return;
    if (event.target.closest?.('button, input, select, textarea, a')) return;
    event.preventDefault(); // don't scroll the page
    keyPaused = !keyPaused;
    story.classList.toggle('story--paused', keyPaused);
  });

  if (speedSelect) {
    speedSelect.value = speedName;
    speedSelect.addEventListener('change', () => saveSpeed(speedSelect.value));
    // "Done" closes the dialog: take the value then too, and the roll resumes at it.
    speedSelect.closest('dialog')?.addEventListener('close', () => {
      saveSpeed(speedSelect.value);
      speedSelect.value = speedName;
    });
  }

  window.addEventListener('resize', placeStage);

  const observer = new MutationObserver(onMutations);
  observer.observe(story, { childList: true });
  observer.observe(choices, { childList: true });
  observer.observe(screen, { attributes: true, attributeFilter: ['data-mode', 'hidden'] });
  observer.observe(root, { attributes: true, attributeFilter: ['data-reduce-motion'] });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => { if (!enabled()) stopAll(); });
}
