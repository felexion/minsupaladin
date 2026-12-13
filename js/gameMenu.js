/**
 * gameMenu.js — the in-game pause menu behind the ☰ button.
 *
 * The menu's Save / Load / Dossiers / Settings buttons carry the same
 * data-action attributes the old header used. js/main.js handles those with
 * one document-level click listener, so this file never calls into main.js.
 * It only opens and closes the menu:
 *   - ☰ button or Escape (while a game is open and nothing else is) opens it;
 *   - ✕, Resume, Escape or a click outside the window closes it;
 *   - picking an action closes it at once, so the dialog that action opens
 *     (Dossiers, Settings) appears alone and returns focus to ☰ when closed.
 * While it is open, the overworld and the Read-mode roll pause by themselves:
 * both ignore input while any <dialog> is open.
 */

import { isMusicMuted, setMusicMuted, musicState, setMusicVolume, onMusicChange } from './audio/music.js';

const overworld = document.getElementById('overworld');
const choices = document.getElementById('choices');

const button = document.getElementById('game-menu-button');
const bgmButton = document.getElementById('bgm-toggle-button');
const menu = document.getElementById('game-menu');
const storyScreen = document.getElementById('screen-story');

const reduceMotion = () =>
  document.documentElement.dataset.reduceMotion === 'true' ||
  matchMedia('(prefers-reduced-motion: reduce)').matches;

const items = () => [...menu.querySelectorAll('.game-menu__item')];

function open() {
  if (menu.open || storyScreen.hidden) return;
  menu.removeAttribute('data-closing');
  menu.showModal();
  button.setAttribute('aria-expanded', 'true');
  items()[0]?.focus();
}

/** Closes with a short stepped slide-out, or at once when `instant` or Reduce motion. */
function close({ instant = false } = {}) {
  if (!menu.open) return;
  if (instant || reduceMotion()) {
    menu.removeAttribute('data-closing');
    menu.close();
    return;
  }
  if (menu.hasAttribute('data-closing')) return;
  menu.setAttribute('data-closing', '');
  const done = () => {
    menu.removeEventListener('animationend', done);
    clearTimeout(fallback);
    menu.removeAttribute('data-closing');
    if (menu.open) menu.close();
  };
  // In case the animation never runs (e.g. the tab is in the background).
  const fallback = setTimeout(done, 400);
  menu.addEventListener('animationend', done);
}

button.addEventListener('click', open);

menu.addEventListener('close', () => {
  menu.removeAttribute('data-closing');
  button.setAttribute('aria-expanded', 'false');
});

// Escape: animate the close instead of the browser's instant one.
menu.addEventListener('cancel', (event) => {
  event.preventDefault();
  close();
});

menu.addEventListener('click', (event) => {
  // The dialog element itself has no padding, so a click on it is a click on
  // the dimmed backdrop, outside the window.
  if (event.target === menu) {
    close();
    return;
  }
  if (event.target.closest('[data-menu-close]')) {
    close();
    return;
  }
  // Close before main.js (listening on document) runs the action.
  if (event.target.closest('[data-action]')) close({ instant: true });
});

// Hovering an option selects it (moves focus), so only one cursor ever shows.
menu.addEventListener('pointerover', (event) => {
  const item = event.target.closest('.game-menu__item');
  if (item && document.activeElement !== item) item.focus({ preventScroll: true });
});

// Up/Down move between the options, wrapping round like a game menu.
menu.addEventListener('keydown', (event) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (!step) return;
  const list = items();
  const i = list.indexOf(document.activeElement);
  if (i === -1) return;
  event.preventDefault();
  list[(i + step + list.length) % list.length].focus();
});

// Escape opens the menu during a game, like a console's Start button. Listens
// on window, after the Read-mode roll (document), which uses Escape to skip a
// rolling passage and marks the event handled.
window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || event.defaultPrevented || event.repeat) return;
  if (storyScreen.hidden || document.querySelector('dialog[open]')) return;
  event.preventDefault();
  open();
});

// When the last open dialog closes during a game, focus goes back to the game,
// so arrow keys walk and Space talks instead of reopening the menu from ☰.
document.addEventListener('close', () => {
  setTimeout(() => {
    if (storyScreen.hidden || document.querySelector('dialog[open]')) return;
    const a = document.activeElement;
    if (a && a !== document.body && a !== button && a !== bgmButton) return;
    if (overworld && !overworld.hidden) overworld.focus({ preventScroll: true });
    else choices?.querySelector('button')?.focus({ preventScroll: true });
  }, 0);
}, true); // close doesn't bubble; capture sees it for every dialog

// Back on the title screen (e.g. "Return to title"): make sure the menu is shut.
new MutationObserver(() => {
  if (storyScreen.hidden) close({ instant: true });
}).observe(storyScreen, { attributes: true, attributeFilter: ['hidden'] });

if (bgmButton) {
  const syncBgmButton = () => {
    const off = isMusicMuted() || musicState().volume === 0;
    bgmButton.setAttribute('aria-pressed', String(off));
    const label = off ? 'Turn background music on' : 'Turn background music off';
    bgmButton.setAttribute('aria-label', label);
    bgmButton.title = label;
  };
  let lastOn = musicState().volume || 0.5; // the volume to come back to
  bgmButton.addEventListener('click', () => {
    const currentlyOff = isMusicMuted() || musicState().volume === 0;
    if (!currentlyOff) lastOn = musicState().volume;
    const volume = currentlyOff ? lastOn : 0;
    setMusicMuted(false);
    setMusicVolume(volume);
    // main.js saves it, so the choice lasts and Settings shows it.
    document.dispatchEvent(new CustomEvent('musicvolumechange', { detail: volume }));
    syncBgmButton();
  });
  onMusicChange(syncBgmButton);
  syncBgmButton();
}
