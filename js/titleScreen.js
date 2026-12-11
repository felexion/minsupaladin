/**
 * titleScreen.js — the start screen: pixel scene, menu cursor, credits.
 *
 * The menu's Start game / Continue / Settings buttons carry data-action
 * attributes that js/main.js already handles (and main.js shows or hides
 * Continue). This file only adds what a game's start screen needs on top:
 *   - a pixel-art scene drawn in code on #title-bg (no image files): a river
 *     valley under the uplands at dusk. Generic landscape only: no buildings,
 *     people or cultural motifs (docs/content-guidelines.md);
 *   - one selected menu option with a pixel cursor, moved by hover, focus and
 *     the arrow keys; Enter picks it even before any button has focus;
 *   - the Credits dialog (data-open="credits-dialog").
 *
 * The scene is drawn at a low resolution and scaled up by a whole number, so
 * every art pixel is a crisp square at any window size. It never stretches:
 * the canvas is re-laid out for the window's shape on resize.
 *
 * Motion is kept calm so it never competes with the title and menu: the sky's
 * colours drift slowly between two dusk palettes (the dither pattern stays
 * put, only the colours change), ripples slide along the river, and a few
 * fireflies fade in and out. The sky is left empty on purpose: no moon,
 * clouds or stars. Every effect is a function of time with
 * its own cycle, so the scene loops with no visible seam. It stops while the
 * title screen is hidden or the tab is in the background, and is a still
 * picture with Reduce motion.
 */

const screen = document.getElementById('screen-title');
const canvas = document.getElementById('title-bg');
const menuList = screen.querySelector('.title-menu__list');

/* ---------- Menu: selection cursor and keyboard ---------- */

const options = () => [...menuList.querySelectorAll('.title-menu__item')].filter((b) => !b.hidden && !b.disabled);

let selected = null;
/** True once the player has moved the cursor; until then it rests on the first option. */
let chosen = false;
function select(item) {
  if (!item || item === selected) return;
  selected?.classList.remove('is-selected');
  selected = item;
  selected.classList.add('is-selected');
}

/** Keeps a valid option selected. main.js disables Start while the story
 * loads and shows Continue when a save exists; until the player has moved the
 * cursor, it goes back to the first option (Start) once that is enabled. */
function ensureSelection() {
  const list = options();
  if (!chosen || !list.includes(selected)) {
    if (!list.includes(selected)) {
      selected?.classList.remove('is-selected');
      selected = null;
    }
    select(list[0]);
  }
}

menuList.addEventListener('pointerover', (event) => {
  const item = event.target.closest('.title-menu__item');
  if (item && !item.disabled) {
    chosen = true;
    select(item);
  }
});
menuList.addEventListener('focusin', (event) => {
  const item = event.target.closest('.title-menu__item');
  if (item) {
    chosen = true;
    select(item);
  }
});

// main.js disables Start while the story loads and unhides Continue when a save exists.
new MutationObserver(ensureSelection).observe(menuList, {
  attributes: true,
  subtree: true,
  attributeFilter: ['hidden', 'disabled'],
});
ensureSelection();

document.addEventListener('keydown', (event) => {
  if (screen.hidden || document.querySelector('dialog[open]')) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.target.closest?.('input, select, textarea')) return;
  const list = options();
  if (!list.length) return;
  ensureSelection();
  const i = list.indexOf(selected);
  let next = null;
  if (event.key === 'ArrowDown' || event.key === 's' || event.key === 'S') next = list[(i + 1) % list.length];
  else if (event.key === 'ArrowUp' || event.key === 'w' || event.key === 'W') next = list[(i - 1 + list.length) % list.length];
  else if (event.key === 'Home') next = list[0];
  else if (event.key === 'End') next = list[list.length - 1];
  else if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest?.('button, a')) {
    // Nothing focused yet (first key press on the page): pick the selected option.
    event.preventDefault();
    selected?.click();
    return;
  }
  if (!next) return;
  event.preventDefault();
  select(next);
  next.focus();
});

/* ---------- Credits ---------- */

document.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-open]');
  if (!opener) return;
  const dialog = document.getElementById(opener.dataset.open);
  if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
});

/* ---------- Pixel scene ---------- */

/** Colours: the overworld's ink and gold, plus a dusk sky. Fixed in both themes. */
const C = {
  // Two dusk palettes the sky drifts between (dark top → amber horizon).
  sky: ['#0d0c1c', '#131228', '#1b1834', '#26203f', '#352847', '#4b304c', '#68394b', '#8c4749', '#b35e47', '#d58249', '#e8a85b'],
  skyAlt: ['#100d22', '#18142f', '#211a3c', '#2e2248', '#40294f', '#593251', '#7a4050', '#9d524f', '#c06b4d', '#df9052', '#efb767'],
  far: '#3a3150',
  farRim: '#55456a',
  mist: '#6d4a5e',
  mid: '#232838',
  midRim: '#343a4e',
  ground: '#121912',
  groundTuft: '#1c281c',
  trees: '#0f1510',
  bank: '#2b3a2a',
  river: ['#1d1a33', '#2a2142', '#3d2a4b'],
  // Ripples: [soft, crest] for the near, middle and far (horizon-lit) water.
  ripple: [['#262140', '#38305a'], ['#352847', '#4b3458'], ['#56344c', '#8c4749']],
  ink: '#0a0d0a',
  // Firefly brightness steps, dim to warm (never white).
  firefly: ['#3b3820', '#6f6a2c', '#b3a548', '#e6d673'],
};

/** 4×4 ordered (Bayer) dither: smooth-looking bands with only flat colours. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Small seeded random number generator, so the scene is the same every visit. */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A ridge line: sum of a few seeded sine waves. Returns a height for each x. */
function ridge(width, seed, amp, waves) {
  const r = rng(seed);
  const parts = waves.map((f) => ({ f, p: r() * Math.PI * 2, a: 0.5 + r() * 0.5 }));
  const total = parts.reduce((s, w) => s + w.a, 0);
  const out = new Float32Array(width);
  for (let x = 0; x < width; x += 1) {
    let v = 0;
    for (const w of parts) v += Math.sin(x * w.f + w.p) * w.a;
    out[x] = ((v / total) * 0.5 + 0.5) * amp;
  }
  return out;
}

let scene = null; // built per window size
let rafId = 0;
let lastFrame = 0;
const FRAME_MS = 1000 / 12; // 12 fps: smooth enough for slow drift, still pixel-stepped
const SKY_PERIOD = 48; // seconds for one full sky colour cycle
const hexRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Art pixel size in CSS px: big enough to read as pixel art, whole numbers only. */
function pixelScale(w, h) {
  return Math.max(2, Math.min(6, Math.floor(Math.min(h / 180, w / 200))));
}

function build() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const s = pixelScale(vw, vh);
  const W = Math.ceil(vw / s);
  const H = Math.ceil(vh / s);
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = `${W * s}px`;
  canvas.style.height = `${H * s}px`;

  const portrait = H > W;
  const horizon = Math.round(H * (portrait ? 0.68 : 0.64)); // foot of the far mountains
  const groundTop = horizon + 2;

  /* Sky: dithered dusk bands, dark at the top (behind the title), amber at
   * the horizon. The band each pixel takes is fixed here; draw() only decides
   * the colours, so the dither never crawls while the colours drift. */
  const skyRows = horizon + 4;
  const skyBand = new Uint8Array(W * skyRows);
  const n = C.sky.length - 1;
  for (let y = 0; y < skyRows; y += 1) {
    const v = Math.pow(Math.min(1, y / horizon), 2.1) * n;
    const base = Math.floor(v);
    const frac = v - base;
    for (let x = 0; x < W; x += 1) {
      skyBand[y * W + x] = Math.min(n, frac * 16 > BAYER[(y & 3) * 4 + (x & 3)] + 0.5 ? base + 1 : base);
    }
  }
  const skyImg = new ImageData(W, skyRows);

  const r = rng(1899);

  /* Land: everything in front of the sky, drawn once. */
  const land = document.createElement('canvas');
  land.width = W;
  land.height = H;
  const l = land.getContext('2d');
  const col = (x, top, bottom, color) => {
    if (bottom <= top) return;
    l.fillStyle = color;
    l.fillRect(x, top, 1, bottom - top);
  };

  // Far mountains (the uplands) with a lighter rim, then a dithered mist band.
  const farH = ridge(W, 7, H * 0.2, [0.021, 0.047, 0.11, 0.23]);
  for (let x = 0; x < W; x += 1) {
    const top = Math.round(horizon - farH[x] - H * 0.03);
    col(x, top, horizon + 1, C.far);
    col(x, top, top + 1, C.farRim);
  }
  for (let y = horizon - Math.round(H * 0.05); y < horizon; y += 1) {
    const t = 1 - (horizon - y) / (H * 0.05);
    for (let x = 0; x < W; x += 1) {
      if (t * 16 * 0.6 > BAYER[(y & 3) * 4 + (x & 3)]) {
        l.fillStyle = C.mist;
        l.fillRect(x, y, 1, 1);
      }
    }
  }
  // Nearer hills.
  const midH = ridge(W, 41, H * 0.085, [0.033, 0.071, 0.19]);
  for (let x = 0; x < W; x += 1) {
    const top = Math.round(horizon - midH[x] + H * 0.01);
    col(x, top, groundTop + 1, C.mid);
    col(x, top, top + 1, C.midRim);
  }
  // Valley floor.
  l.fillStyle = C.ground;
  l.fillRect(0, groundTop, W, H - groundTop);

  // The river: narrow at the horizon, winding wider towards the viewer.
  const riverAt = (y) => {
    const p = (y - groundTop) / (H - groundTop);
    const cx = W * 0.5 + Math.sin(p * 5.2 + 0.6) * W * 0.1 * p + W * 0.02;
    const half = 1 + Math.pow(p, 1.5) * W * (portrait ? 0.3 : 0.2);
    return { left: Math.round(cx - half), right: Math.round(cx + half), p };
  };
  const riverRows = [];
  for (let y = groundTop; y < H; y += 1) {
    const { left, right, p } = riverAt(y);
    const band = p < 0.25 ? 2 : p < 0.6 ? 1 : 0; // reflects the bright horizon far away
    l.fillStyle = C.bank;
    l.fillRect(left - 1, y, right - left + 3, 1);
    l.fillStyle = C.river[band];
    l.fillRect(left, y, right - left + 1, 1);
    // Every third row carries a ripple line (drawn per frame in draw()).
    if ((y - groundTop) % 3 === 1 && right - left > 3) {
      riverRows.push({ y, left: left + 1, right: right - 1, p, phase: r() * Math.PI * 2 });
    }
  }

  // Treeline along the far bank, broken where the river runs.
  const treeH = ridge(W, 93, 6, [0.4, 0.9, 1.7]);
  const mouth = riverAt(groundTop + 1);
  for (let x = 0; x < W; x += 1) {
    if (x >= mouth.left - 2 && x <= mouth.right + 2) continue;
    col(x, Math.round(groundTop - 1 - treeH[x]), groundTop + 2, C.trees);
  }

  // Grass tufts on the valley floor, denser towards the front.
  for (let i = 0; i < W * 1.2; i += 1) {
    const y = groundTop + 3 + Math.floor(Math.pow(r(), 0.7) * (H - groundTop - 3));
    const x = Math.floor(r() * W);
    const { left, right } = riverAt(y);
    if (x >= left - 2 && x <= right + 2) continue;
    l.fillStyle = C.groundTuft;
    l.fillRect(x, y, 1, 1);
    l.fillRect(x + 1, y - 1, 1, 1);
    l.fillRect(x + 2, y, 1, 1);
  }

  // Palm silhouettes framing the sides (left and right of the menu). Tall
  // enough that the crowns stand against the glow above the hills.
  const palm = (baseX, baseY, height, lean) => {
    l.fillStyle = C.ink;
    // Trunk: a gentle curve, 3 px wide at the foot, 2 px at the crown.
    // The lean is capped, so very tall palms (portrait screens) don't bend off-screen.
    const bend = lean * Math.min(height * 0.3, W * 0.06);
    let x = baseX;
    for (let i = 0; i < height; i += 1) {
      x = baseX + Math.round(bend * Math.pow(i / height, 2));
      l.fillRect(x - 1, baseY - i, i < height * 0.35 ? 3 : 2, 1);
    }
    const topX = x;
    const topY = baseY - height;
    const len = Math.max(6, Math.round(height * 0.34));
    // Fronds: arcs that rise, then droop, 2 px thick near the crown, with
    // leaflets hanging from their underside. Lengths are kept close together
    // and the droop gentle, so no single frond trails out past the crown.
    const fronds = [[166, 0.85], [14, 0.85], [138, 0.9], [42, 0.9], [110, 0.72], [70, 0.72], [192, 0.75], [-12, 0.75]];
    for (const [deg, k] of fronds) {
      const a = (deg * Math.PI) / 180;
      const L = len * k;
      for (let i = 0; i <= L; i += 1) {
        const t = i / L;
        const fx = Math.round(topX + Math.cos(a) * i);
        const fy = Math.round(topY - Math.sin(a) * i + t * t * L * 0.5);
        l.fillRect(fx, fy, 1, t < 0.55 ? 2 : 1);
        if (t > 0.25 && i % 2 === 0) l.fillRect(fx, fy + 2, 1, t > 0.7 ? 1 : 2);
      }
    }
    l.fillRect(topX - 2, topY - 1, 4, 3); // crown
  };
  const ph = Math.round(H * (portrait ? 0.3 : 0.46));
  // Each side: a tall palm leaning out towards the edge and a shorter one
  // leaning in, so their crowns sit apart instead of tangling together.
  palm(Math.round(W * 0.1), H + 2, ph, -0.6);
  palm(Math.round(W * 0.2), H - Math.round(H * 0.07), Math.round(ph * 0.66), 0.5);
  palm(Math.round(W * 0.9), H + 2, Math.round(ph * 0.92), 0.6);
  palm(Math.round(W * 0.8), H - Math.round(H * 0.09), Math.round(ph * 0.6), -0.5);

  // Foreground reeds along the bottom edge, in ink.
  for (let x = 0; x < W; x += 1) {
    const { left, right } = riverAt(H - 1);
    const inRiver = x > left + 3 && x < right - 3;
    const h = inRiver ? 0 : Math.round(2 + Math.abs(Math.sin(x * 0.9) * 3) + Math.abs(Math.sin(x * 0.37) * 3));
    col(x, H - h, H, C.ink);
  }

  /* Fireflies: a few, low over the valley, drifting in slow loops. */
  const flies = [];
  const flyCount = portrait ? 6 : 9;
  for (let i = 0; i < flyCount; i += 1) {
    flies.push({
      x: r() * W,
      y: groundTop + r() * (H - groundTop) * 0.85 - H * 0.04,
      rx: 3 + r() * 5,
      ry: 2 + r() * 3,
      phase: r() * Math.PI * 2,
      speed: 0.18 + r() * 0.2, // radians per second
      pulse: (Math.PI * 2) / (3.5 + r() * 3), // one fade in and out every 3.5–6.5 s
    });
  }

  const skyA = C.sky.map(hexRgb);
  const skyB = C.skyAlt.map(hexRgb);
  scene = { W, H, skyBand, skyImg, skyA, skyB, land, riverRows, flies };
}

/** Draws the scene at `time` seconds. Every effect is periodic in time. */
function draw(time) {
  const ctx = canvas.getContext('2d');
  const { skyBand, skyImg, skyA, skyB, land, riverRows, flies } = scene;
  ctx.imageSmoothingEnabled = false;

  // Sky: blend the two palettes (0 → 1 → 0 over SKY_PERIOD), then paint the
  // fixed band map with the blended colours.
  const k = 0.5 - 0.5 * Math.cos((time / SKY_PERIOD) * Math.PI * 2);
  const pal = skyA.map((a, i) => a.map((c, j) => Math.round(c + (skyB[i][j] - c) * k)));
  const data = skyImg.data;
  for (let i = 0, o = 0; i < skyBand.length; i += 1, o += 4) {
    const c = pal[skyBand[i]];
    data[o] = c[0];
    data[o + 1] = c[1];
    data[o + 2] = c[2];
    data[o + 3] = 255;
  }
  ctx.putImageData(skyImg, 0, 0);

  ctx.drawImage(land, 0, 0);

  // Water: two slow waves per ripple line, sliding sideways. Where they add
  // up, a soft lighter shade; at the very top of a crest, a slightly brighter
  // one. Longer waves near the viewer, shorter ones far away (perspective).
  for (const row of riverRows) {
    const shades = C.ripple[row.p < 0.3 ? 2 : row.p < 0.65 ? 1 : 0];
    const kx = 0.55 / (0.35 + row.p * 1.4);
    let run = -1;
    let runShade = null;
    for (let x = row.left; x <= row.right + 1; x += 1) {
      let shade = null;
      if (x <= row.right) {
        const v = Math.sin(x * kx - time * 0.9 + row.phase) + 0.6 * Math.sin(x * kx * 0.47 + time * 0.5 + row.phase * 1.7);
        shade = v > 1.25 ? shades[1] : v > 0.8 ? shades[0] : null;
      }
      if (shade !== runShade) {
        if (runShade) {
          ctx.fillStyle = runShade;
          ctx.fillRect(run, row.y, x - run, 1);
        }
        run = x;
        runShade = shade;
      }
    }
  }

  // Fireflies: slow wandering loops and a gentle fade in four steps.
  for (const f of flies) {
    const b = Math.pow(0.5 - 0.5 * Math.cos(time * f.pulse + f.phase), 1.6);
    const level = b > 0.8 ? 3 : b > 0.5 ? 2 : b > 0.25 ? 1 : b > 0.1 ? 0 : -1;
    if (level < 0) continue;
    const t = time * f.speed + f.phase;
    const x = Math.round(f.x + Math.cos(t) * f.rx + Math.sin(t * 0.43) * f.rx * 0.5);
    const y = Math.round(f.y + Math.sin(t * 1.3) * f.ry);
    if (level === 3) {
      ctx.fillStyle = C.firefly[0];
      ctx.fillRect(x - 1, y, 3, 1);
      ctx.fillRect(x, y - 1, 1, 3);
    }
    ctx.fillStyle = C.firefly[level];
    ctx.fillRect(x, y, 1, 1);
  }
}

const still = () =>
  document.documentElement.dataset.reduceMotion === 'true' ||
  matchMedia('(prefers-reduced-motion: reduce)').matches;

function tick(now) {
  rafId = requestAnimationFrame(tick);
  if (now - lastFrame < FRAME_MS) return;
  lastFrame = now;
  draw(now / 1000);
}

/** Starts, stops or redraws the scene to match the current state. */
function update() {
  cancelAnimationFrame(rafId);
  rafId = 0;
  if (screen.hidden) return;
  if (!scene) build();
  if (still() || document.hidden) {
    draw(SKY_PERIOD / 4); // a still frame halfway between the two palettes
    return;
  }
  rafId = requestAnimationFrame(tick);
}

if (canvas?.getContext) {
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      scene = null;
      update();
    }, 120);
  });
  document.addEventListener('visibilitychange', update);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', update);
  const watch = new MutationObserver(update);
  watch.observe(screen, { attributes: true, attributeFilter: ['hidden'] });
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-reduce-motion'] });
  update();
}
