/**
 * effects.js — lighting, depth, particles and post-processing for the overworld.
 *
 * Everything renders at the canvas's native resolution (256 × 176), and the page
 * scales the canvas up with `image-rendering: pixelated`, so every effect lands
 * on whole pixels. Light falloff is banded (a few hard steps instead of smooth
 * gradients) to match the pixel art. Plain Canvas 2D: no WebGL, no libraries.
 *
 * Frame order, driven by world.js:
 *   tiles → window views (parallax sky) → paper flecks → people
 *   → drawLighting (light map: multiply, then additive glow, lamp flicker)
 *   → drawRims (1 px rim light on people) → drawMotes (dust in the light)
 *   → applyPost (bloom, vignette, colour grading LUT) → "!" markers on top
 *
 * Reduce motion turns off everything that moves by itself: dust motes, paper
 * flecks, lamp flicker, drifting clouds and window parallax. Static lighting,
 * bloom, vignette and grading stay, because they don't move.
 *
 * PLACEHOLDER ART. The view through the windows is generic sky, cloud, hill and
 * treeline shapes. It shows no real place. Any recognisable landscape needs
 * consultant review first (docs/content-guidelines.md).
 */
import { TILE, SOLID_TILES } from './maps.js';

/** Turn single effects off here while tuning or debugging. */
export const FX = { lighting: true, rim: true, windows: true, particles: true, bloom: true, vignette: true, grading: true };

const BANDS = 4; // light levels between dark and fully lit
const AO_RANGE = 5; // px of contact shadow along walls
const AO_STRENGTH = 0.2;
const FURNITURE_SHADOW = 2; // px of shadow on the floor just below furniture
const WALL_TILES = new Set(['#', 'w', 'o', 'E']);
const LAMPS = [[2.5, 7.3], [6, 4.8], [18.5, 8.6]]; // tile units: desk, long table, map table
const PANORAMA_W = 512; // width of the scenery strip seen through the windows
const LUT_BITS = 5; // 32 × 32 × 32 colour lookup table
const POST_BUDGET_MS = 6; // if post-processing is slower than this, it steps down

/**
 * Per-era settings. `ambient` scales ERA_LIGHT.tint (the room's base light).
 * Grade values: `lift`/`gain` per channel (0–1), `shadow`/`highlight` are
 * split-toning colours where 0.5 is neutral.
 */
export const ERA_FX = {
  prologue: {
    ambient: 0.92,
    beam: { color: '#d6e0f0', strength: 0.5, length: 54, slant: 0.04 },
    glow: 0.1,
    lamp: null,
    hill: '#4a5a52', clouds: 0.85, stars: false,
    motes: { count: 8, color: '#dfe6f2', alpha: 0.55 },
    bloom: { threshold: 0.8, strength: 0.3 },
    vignette: 0.22,
    grade: { lift: [0.015, 0.02, 0.035], gain: [0.98, 0.99, 1], contrast: 1.04, sat: 0.92, shadow: [0.46, 0.48, 0.56], highlight: [0.52, 0.51, 0.48], split: 0.12 },
  },
  american: {
    ambient: 0.9,
    beam: { color: '#ffdca6', strength: 0.75, length: 64, slant: 0.32 },
    glow: 0.2,
    lamp: null,
    hill: '#6a6a3e', clouds: 0.35, stars: false,
    motes: { count: 22, color: '#ffe7b8', alpha: 0.8 },
    bloom: { threshold: 0.8, strength: 0.4 },
    vignette: 0.26,
    grade: { lift: [0.03, 0.02, 0.01], gain: [1, 0.97, 0.9], contrast: 1.05, sat: 0.88, shadow: [0.53, 0.5, 0.46], highlight: [0.54, 0.51, 0.45], split: 0.14 },
  },
  bridge: {
    ambient: 0.9,
    beam: { color: '#ead0a8', strength: 0.5, length: 58, slant: 0.45 },
    glow: 0.12,
    lamp: null,
    hill: '#565748', clouds: 0.55, stars: false,
    motes: { count: 10, color: '#f0dcb8', alpha: 0.55 },
    bloom: { threshold: 0.82, strength: 0.3 },
    vignette: 0.26,
    grade: { lift: [0.02, 0.02, 0.015], gain: [0.99, 0.97, 0.93], contrast: 1.03, sat: 0.84, shadow: [0.5, 0.5, 0.47], highlight: [0.53, 0.5, 0.47], split: 0.12 },
  },
  japanese: {
    ambient: 1,
    beam: { color: '#a8b6e6', strength: 0.22, length: 44, slant: -0.1 },
    glow: 0.12,
    lamp: { color: '#ffcf8a', strength: 0.95, radius: 44 },
    hill: '#151a2c', clouds: 0.3, stars: true,
    motes: { count: 7, color: '#ffd9a0', alpha: 0.6 },
    bloom: { threshold: 0.55, strength: 0.55 },
    vignette: 0.3,
    grade: { lift: [0.01, 0.012, 0.03], gain: [1, 0.98, 0.97], contrast: 1.08, sat: 0.82, shadow: [0.45, 0.46, 0.58], highlight: [0.54, 0.51, 0.46], split: 0.16 },
  },
  epilogue: {
    ambient: 0.93,
    beam: { color: '#fff3cf', strength: 0.8, length: 66, slant: -0.28 },
    glow: 0.2,
    lamp: null,
    hill: '#4f7a4c', clouds: 0.4, stars: false,
    motes: { count: 26, color: '#fff6da', alpha: 0.85 },
    bloom: { threshold: 0.82, strength: 0.45 },
    vignette: 0.16,
    grade: { lift: [0.01, 0.02, 0.02], gain: [1, 1, 0.96], contrast: 1.03, sat: 1.05, shadow: [0.47, 0.51, 0.5], highlight: [0.52, 0.51, 0.47], split: 0.1 },
  },
};

/* ---------- Small helpers ---------- */

const hexRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const css = (rgb, a = 1) => `rgb(${rgb.map((v) => Math.round(clamp01(v) * 255)).join(' ')} / ${a})`;

// Deterministic hash, so the scenery never flickers between frames.
const hash1 = (i) => {
  let h = (i * 374761393) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
// 1D value noise that repeats every `cells` lattice steps, so the panorama wraps seamlessly.
const noise = (x, cells, seed) => {
  const i = Math.floor(x);
  const f = x - i;
  const s = f * f * (3 - 2 * f);
  const a = hash1(((i % cells) + cells) % cells + seed * 1000);
  const b = hash1((((i + 1) % cells) + cells) % cells + seed * 1000);
  return a + (b - a) * s;
};

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/* ---------- Colour grading ---------- */

function grade(r, g, b, G) {
  r = G.lift[0] + r * (G.gain[0] - G.lift[0]);
  g = G.lift[1] + g * (G.gain[1] - G.lift[1]);
  b = G.lift[2] + b * (G.gain[2] - G.lift[2]);
  r = (r - 0.5) * G.contrast + 0.5;
  g = (g - 0.5) * G.contrast + 0.5;
  b = (b - 0.5) * G.contrast + 0.5;
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  r = l + (r - l) * G.sat;
  g = l + (g - l) * G.sat;
  b = l + (b - l) * G.sat;
  const ws = (1 - clamp01(l)) ** 2 * G.split;
  const wh = clamp01(l) ** 2 * G.split;
  r += (G.shadow[0] - 0.5) * ws + (G.highlight[0] - 0.5) * wh;
  g += (G.shadow[1] - 0.5) * ws + (G.highlight[1] - 0.5) * wh;
  b += (G.shadow[2] - 0.5) * ws + (G.highlight[2] - 0.5) * wh;
  return [clamp01(r), clamp01(g), clamp01(b)];
}

/* ---------- The effects layer ---------- */

export class OverworldEffects {
  /**
   * @param {object} map     Map data from maps.js.
   * @param {number} cols    Map width in tiles.
   * @param {number} rows    Map height in tiles.
   */
  constructor(map, cols, rows) {
    this.map = map;
    this.W = cols * TILE;
    this.H = rows * TILE;
    this.windows = [];
    map.rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === 'o') this.windows.push({ x, y }); }));
    this.motes = [];
    this.flecks = [];
    this.lastSteps = null;
    this.prevPlayer = null;
    this.rimCache = new WeakMap();
    this.perf = { on: true, bloom: true, avg: 0, frames: 0 };
  }

  /** Rebuilds everything that depends on the era. Called by Overworld.setEra(). */
  setEra(era, light) {
    this.cfg = ERA_FX[era] ?? ERA_FX.prologue;
    this.light = light;
    this.#buildLightMap();
    this.#buildPanorama();
    this.#buildLut();
    this.vignetteKey = null;
    this.motes = [];
    this.flecks = [];
  }

  /* ---------- Light map ---------- */

  #solid(tx, ty) {
    const ch = this.map.rows[ty]?.[tx];
    return ch === undefined || SOLID_TILES.has(ch);
  }

  #wall(tx, ty) {
    const ch = this.map.rows[ty]?.[tx];
    return ch === undefined || WALL_TILES.has(ch);
  }

  /**
   * Banded contact shadow on floor pixels. Walls darken the floor along every
   * side, which deepens the room's edges and corners. Furniture only casts a
   * short shadow on the floor just below it (away from the windows), because
   * furniture doesn't fill its whole tile and a ring around the tile would float.
   */
  #ao(x, y) {
    const tx = Math.floor(x / TILE);
    const ty = Math.floor(y / TILE);
    if (this.#solid(tx, ty)) return 1;
    const lx = x - tx * TILE;
    const ly = y - ty * TILE;
    const far = TILE - 1;
    let d = AO_RANGE;
    if (this.#wall(tx - 1, ty)) d = Math.min(d, lx);
    if (this.#wall(tx + 1, ty)) d = Math.min(d, far - lx);
    if (this.#wall(tx, ty - 1)) d = Math.min(d, ly);
    if (this.#wall(tx, ty + 1)) d = Math.min(d, far - ly);
    if (this.#wall(tx - 1, ty - 1)) d = Math.min(d, Math.max(lx, ly));
    if (this.#wall(tx + 1, ty - 1)) d = Math.min(d, Math.max(far - lx, ly));
    if (this.#wall(tx - 1, ty + 1)) d = Math.min(d, Math.max(lx, far - ly));
    if (this.#wall(tx + 1, ty + 1)) d = Math.min(d, Math.max(far - lx, far - ly));
    let shade = d >= AO_RANGE ? 0 : AO_STRENGTH * (Math.ceil((1 - d / AO_RANGE) * 3) / 3);
    const above = this.map.rows[ty - 1]?.[tx];
    if (ly < FURNITURE_SHADOW && above && !WALL_TILES.has(above) && SOLID_TILES.has(above)) {
      shade = Math.max(shade, AO_STRENGTH * (ly === 0 ? 1 : 0.5));
    }
    return 1 - shade;
  }

  /** Light from one window, falling as a slanted, widening patch on the floor below. */
  #beamAt(w, x, y) {
    const b = this.cfg.beam;
    const y0 = (w.y + 1) * TILE;
    const dy = y - y0;
    if (dy < 0 || dy > b.length) return 0;
    const cx = w.x * TILE + TILE / 2 + b.slant * dy;
    const half = 7 + dy * 0.14;
    const edge = Math.min(1, (half - Math.abs(x + 0.5 - cx)) / 4);
    if (edge <= 0) return 0;
    // Fades in over the first few pixels so the patch doesn't start as a hard block under the sill.
    const fadeIn = Math.min(1, (dy + 2) / 8);
    return b.strength * edge * fadeIn * (1 - dy / b.length);
  }

  #lampAt(x, y) {
    const lamp = this.cfg.lamp;
    if (!lamp) return 0;
    let sum = 0;
    for (const [lx, ly] of LAMPS) {
      const d = Math.hypot(x + 0.5 - lx * TILE, y + 0.5 - ly * TILE);
      if (d < lamp.radius) sum += lamp.strength * (1 - d / lamp.radius) ** 1.3;
    }
    return sum;
  }

  /**
   * Builds two map-sized layers once per era:
   *   mul: ambient light × contact shadow, brightened toward the light colour where lit;
   *   add: a warm additive glow on the brightest bands.
   * Also keeps the raw light level and its colour per pixel for rims and dust.
   */
  #buildLightMap() {
    const { W, H, cfg } = this;
    const ambient = hexRgb(this.light.tint).map((c) => c * cfg.ambient);
    const beamRgb = hexRgb(cfg.beam.color);
    const lampRgb = cfg.lamp ? hexRgb(cfg.lamp.color) : beamRgb;
    const mul = new ImageData(W, H);
    const add = new ImageData(W, H);
    this.lightRaw = new Float32Array(W * H);
    this.lampShare = new Float32Array(W * H);
    this.beamRgb = beamRgb;
    this.lampRgb = lampRgb;

    for (let y = 0; y < H; y += 1) {
      for (let x = 0; x < W; x += 1) {
        const p = y * W + x;
        const ao = this.#ao(x, y);
        let beam = 0;
        for (const w of this.windows) beam += this.#beamAt(w, x, y);
        const lamp = this.#lampAt(x, y);
        const raw = Math.min(1, beam + lamp);
        const share = beam + lamp > 0 ? lamp / (beam + lamp) : 0;
        const level = Math.min(1, Math.floor(raw * BANDS + 0.35) / BANDS);
        const lightRgb = mix(beamRgb, lampRgb, share);
        // Multiply can only darken, so the brightening comes from this additive glow, in the same bands.
        const glow = level * cfg.glow;
        this.lightRaw[p] = raw;
        this.lampShare[p] = share;
        for (let c = 0; c < 3; c += 1) {
          const base = ambient[c] * ao;
          mul.data[p * 4 + c] = Math.round(clamp01(base + (lightRgb[c] - base) * level) * 255);
          add.data[p * 4 + c] = Math.round(lightRgb[c] * glow * 255);
        }
        mul.data[p * 4 + 3] = 255;
        add.data[p * 4 + 3] = 255;
      }
    }
    this.mulLayer ??= canvas(W, H);
    this.addLayer ??= canvas(W, H);
    this.mulLayer.getContext('2d').putImageData(mul, 0, 0);
    this.addLayer.getContext('2d').putImageData(add, 0, 0);

    // A soft, banded glow sprite for lamp flicker.
    if (cfg.lamp) {
      const r = cfg.lamp.radius;
      const sprite = new ImageData(r * 2, r * 2);
      for (let y = 0; y < r * 2; y += 1) {
        for (let x = 0; x < r * 2; x += 1) {
          const d = Math.hypot(x + 0.5 - r, y + 0.5 - r) / r;
          const a = d >= 1 ? 0 : Math.ceil((1 - d) * BANDS) / BANDS;
          const i = (y * r * 2 + x) * 4;
          [sprite.data[i], sprite.data[i + 1], sprite.data[i + 2]] = lampRgb.map((v) => Math.round(v * 255));
          sprite.data[i + 3] = Math.round(a * 255);
        }
      }
      this.lampSprite = canvas(r * 2, r * 2);
      this.lampSprite.getContext('2d').putImageData(sprite, 0, 0);
    } else {
      this.lampSprite = null;
    }
  }

  /** Light level (0–1) at a map pixel. */
  lightAt(x, y) {
    const xi = Math.round(x);
    const yi = Math.round(y);
    if (xi < 0 || yi < 0 || xi >= this.W || yi >= this.H) return 0;
    return this.lightRaw[yi * this.W + xi];
  }

  #lightColourAt(x, y) {
    const xi = Math.max(0, Math.min(this.W - 1, Math.round(x)));
    const yi = Math.max(0, Math.min(this.H - 1, Math.round(y)));
    return mix(this.beamRgb, this.lampRgb, this.lampShare[yi * this.W + xi]);
  }

  /** Applies the light map over the scene. Call after tiles and people are drawn. */
  drawLighting(ctx, cam, time, reduceMotion) {
    if (!FX.lighting) {
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = this.light.tint;
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.globalCompositeOperation = 'source-over';
      return;
    }
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(this.mulLayer, -cam, 0);
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(this.addLayer, -cam, 0);
    // Lamps breathe very slightly (well under 1 Hz, a few percent). Off with Reduce motion.
    if (this.lampSprite && !reduceMotion) {
      const r = this.cfg.lamp.radius;
      LAMPS.forEach(([lx, ly], i) => {
        const t = time / 1000 + i * 2.3;
        ctx.globalAlpha = 0.05 + 0.03 * (0.5 + 0.3 * Math.sin(t * 2.1) + 0.2 * Math.sin(t * 3.7 + 1));
        ctx.drawImage(this.lampSprite, Math.round(lx * TILE - r - cam), Math.round(ly * TILE - r));
      });
      ctx.globalAlpha = 1;
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ---------- Rim light ---------- */

  /** Edge masks: opaque, non-outline pixels whose neighbour on that side is outline or empty. */
  #rimMasks(sprite) {
    let entry = this.rimCache.get(sprite);
    if (entry) return entry;
    const { width: w, height: h } = sprite;
    const px = sprite.getContext('2d').getImageData(0, 0, w, h).data;
    const alpha = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : px[(y * w + x) * 4 + 3]);
    const isOutline = (x, y) => {
      const i = (y * w + x) * 4;
      return px[i] < 40 && px[i + 1] < 35 && px[i + 2] < 30;
    };
    const open = (x, y) => alpha(x, y) === 0 || isOutline(x, y);
    const sides = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
    entry = { masks: {}, tinted: new Map() };
    for (const [side, [dx, dy]] of Object.entries(sides)) {
      const img = new ImageData(w, h);
      for (let y = 0; y < h; y += 1) {
        for (let x = 0; x < w; x += 1) {
          if (alpha(x, y) && !isOutline(x, y) && open(x + dx, y + dy)) img.data.set([255, 255, 255, 255], (y * w + x) * 4);
        }
      }
      const c = canvas(w, h);
      c.getContext('2d').putImageData(img, 0, 0);
      entry.masks[side] = c;
    }
    this.rimCache.set(sprite, entry);
    return entry;
  }

  #tintedRim(sprite, side, rgb) {
    const entry = this.#rimMasks(sprite);
    const key = `${side}|${rgb.map((v) => Math.round(v * 15)).join(',')}`;
    let c = entry.tinted.get(key);
    if (!c) {
      c = canvas(sprite.width, sprite.height);
      const g = c.getContext('2d');
      g.drawImage(entry.masks[side], 0, 0);
      g.globalCompositeOperation = 'source-in';
      g.fillStyle = css(rgb);
      g.fillRect(0, 0, c.width, c.height);
      entry.tinted.set(key, c);
    }
    return c;
  }

  /**
   * A 1 px highlight on the side of each person that faces the light.
   * @param {{ sprite: HTMLCanvasElement, x: number, y: number }[]} people  map-pixel position of each sprite's top-left
   */
  drawRims(ctx, people, cam) {
    if (!FX.rim || !FX.lighting) return;
    ctx.globalCompositeOperation = 'lighter';
    for (const { sprite, x, y } of people) {
      const cx = x + TILE / 2;
      const cy = y + 6;
      const level = this.lightAt(cx, cy);
      if (level < 0.15) continue;
      const dx = this.lightAt(cx + 7, cy) - this.lightAt(cx - 7, cy);
      const dy = this.lightAt(cx, cy + 7) - this.lightAt(cx, cy - 7);
      let side = 'up'; // even light still comes from the windows above
      if (Math.max(Math.abs(dx), Math.abs(dy)) > 0.06) side = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
      ctx.globalAlpha = Math.round(Math.min(0.75, 0.2 + 0.6 * level) * 10) / 10;
      ctx.drawImage(this.#tintedRim(sprite, side, this.#lightColourAt(cx, cy)), Math.round(x - cam), Math.round(y));
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ---------- Window views (parallax depth) ---------- */

  /** One scenery strip per era: sky bands plus cloud, far-hill and treeline layers. */
  #buildPanorama() {
    const { cfg, light } = this;
    const H = 8;
    const sky = hexRgb(light.sky);
    const night = cfg.stars;
    const horizon = mix(sky, [1, 1, 1], night ? 0.06 : 0.25);
    const hill = hexRgb(cfg.hill);
    this.skyBands = [
      [0, 3, css(mix(sky, [0, 0, 0], night ? 0.25 : 0.08))],
      [3, 3, css(sky)],
      [6, 2, css(horizon)],
    ];
    const layer = (f, drift, draw) => {
      const c = canvas(PANORAMA_W, H);
      draw(c.getContext('2d'));
      return { canvas: c, f, drift };
    };
    const layers = [];
    if (cfg.stars) {
      layers.push(layer(0.02, 0, (g) => {
        g.fillStyle = 'rgb(230 235 255 / 0.75)';
        for (let x = 0; x < PANORAMA_W; x += 1) if (hash1(x * 7 + 3) > 0.93) g.fillRect(x, Math.floor(hash1(x) * 5), 1, 1);
      }));
    }
    if (light.sun) {
      layers.push(layer(0.03, 0, (g) => {
        g.fillStyle = css(mix(sky, [1, 0.97, 0.8], 0.6));
        g.fillRect(199, 1, 4, 4);
        g.fillStyle = '#fff4c2';
        g.fillRect(200, 2, 2, 2);
      }));
    }
    layers.push(layer(0.08, 0.0015, (g) => {
      g.fillStyle = css(mix(sky, [1, 1, 1], night ? 0.12 : 0.45));
      const threshold = 1 - cfg.clouds * 0.6;
      for (let x = 0; x < PANORAMA_W; x += 1) {
        const n = noise(x / 16, PANORAMA_W / 16, 1);
        if (n <= threshold) continue;
        const h = Math.min(3, 1 + Math.floor((n - threshold) * 8));
        g.fillRect(x, 3 - Math.ceil(h / 2), 1, h);
      }
    }));
    // Far hills fade toward the horizon colour (fog), near trees keep more of their own colour.
    layers.push(layer(0.15, 0, (g) => {
      g.fillStyle = css(mix(hill, horizon, 0.55));
      for (let x = 0; x < PANORAMA_W; x += 1) {
        const h = 2 + Math.round(noise(x / 32, PANORAMA_W / 32, 2) * 2);
        g.fillRect(x, H - h, 1, h);
      }
    }));
    layers.push(layer(0.4, 0, (g) => {
      g.fillStyle = css(mix(hill, sky, 0.18));
      for (let x = 0; x < PANORAMA_W; x += 1) {
        const h = Math.round(noise(x / 8, PANORAMA_W / 8, 3) * 2.4 - 0.3);
        if (h > 0) g.fillRect(x, H - h, 1, h);
      }
    }));
    this.panorama = layers;
  }

  /**
   * Draws the view through one window pane. Layers shift with the player's
   * position (nearer layers more), and clouds drift. Both stop with Reduce motion.
   * @param {number} glassX   map-pixel x of the pane's left edge
   * @param {number} playerX  map-pixel x of the player's centre
   */
  drawWindowView(ctx, sx, sy, w, h, glassX, playerX, time, reduceMotion) {
    if (!FX.windows) {
      ctx.fillStyle = this.light.sky;
      ctx.fillRect(sx, sy, w, h);
      return;
    }
    for (const [row, rowsTall, colour] of this.skyBands) {
      ctx.fillStyle = colour;
      ctx.fillRect(sx, sy + row, w, Math.min(rowsTall, h - row));
    }
    for (const { canvas: c, f, drift } of this.panorama) {
      const shift = reduceMotion ? 0 : (playerX - glassX) * f;
      const flow = reduceMotion ? 0 : time * drift;
      const start = (((Math.round(glassX * 0.5 - shift + flow)) % PANORAMA_W) + PANORAMA_W) % PANORAMA_W;
      const first = Math.min(w, PANORAMA_W - start);
      ctx.drawImage(c, start, 0, first, h, sx, sy, first, h);
      if (first < w) ctx.drawImage(c, 0, 0, w - first, h, sx + first, sy, w - first, h);
    }
  }

  /* ---------- Particles ---------- */

  #spawnMote(initial) {
    const { cfg } = this;
    const life = 4000 + Math.random() * 5000;
    let x;
    let y;
    if (cfg.lamp) {
      const [lx, ly] = LAMPS[Math.floor(Math.random() * LAMPS.length)];
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * cfg.lamp.radius * 0.6;
      x = lx * TILE + Math.cos(a) * r;
      y = ly * TILE + Math.sin(a) * r * 0.7 - 4;
    } else {
      const w = this.windows[Math.floor(Math.random() * this.windows.length)];
      const b = cfg.beam;
      const dy = Math.random() * b.length * 0.85;
      const half = 7 + dy * 0.14;
      x = w.x * TILE + TILE / 2 + b.slant * dy + (Math.random() * 2 - 1) * half;
      y = (w.y + 1) * TILE + dy - Math.random() * 8;
    }
    return { x, y, vx: 0, vy: 0, age: initial ? Math.random() * life : 0, life, seed: Math.random() * Math.PI * 2 };
  }

  /** Paper flecks drift off shelves, folders and boxes as the player walks past. */
  #maybeFlecks(tx, ty) {
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ch = this.map.rows[ty + dy]?.[tx + dx];
      if (!'STB'.includes(ch ?? '.') || Math.random() > 0.5) continue;
      const n = 1 + Math.floor(Math.random() * 2);
      for (let i = 0; i < n; i += 1) {
        this.flecks.push({
          x: (tx + dx) * TILE + 3 + Math.random() * 10,
          y: (ty + dy) * TILE + 5 + Math.random() * 6,
          vy: 0.008 + Math.random() * 0.008,
          age: 0,
          life: 450 + Math.random() * 400,
          seed: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  /**
   * Moves dust and flecks. Dust drifts lazily and swirls away from the player.
   * @param {number} dt  ms since the last frame
   * @param {{ x: number, y: number, tx: number, ty: number, steps: number }} player  map-pixel centre and tile
   */
  update(dt, time, player, reduceMotion) {
    if (reduceMotion || !FX.particles || !this.cfg) {
      this.motes.length = 0;
      this.flecks.length = 0;
      this.lastSteps = player.steps;
      this.prevPlayer = null;
      return;
    }
    const pvx = this.prevPlayer ? (player.x - this.prevPlayer.x) / Math.max(dt, 1) : 0;
    const pvy = this.prevPlayer ? (player.y - this.prevPlayer.y) / Math.max(dt, 1) : 0;
    this.prevPlayer = { x: player.x, y: player.y };

    while (this.motes.length < this.cfg.motes.count) this.motes.push(this.#spawnMote(true));
    const relax = Math.min(1, dt / 700);
    for (let i = 0; i < this.motes.length; i += 1) {
      const m = this.motes[i];
      m.age += dt;
      const baseX = 0.004 * Math.sin(m.seed + time / 1700);
      const baseY = -0.0015 + 0.002 * Math.sin(m.seed * 2 + time / 2300);
      m.vx += (baseX - m.vx) * relax;
      m.vy += (baseY - m.vy) * relax;
      const ox = m.x - player.x;
      const oy = m.y - player.y;
      const d = Math.hypot(ox, oy) || 1;
      if (d < 16 && (pvx || pvy)) {
        const push = (1 - d / 16) * 0.0006 * dt;
        m.vx += (ox / d) * push - (oy / d) * push * 0.6 + pvx * 0.02;
        m.vy += (oy / d) * push + (ox / d) * push * 0.6 + pvy * 0.02;
      }
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.age > m.life || m.x < 0 || m.y < 0 || m.x >= this.W || m.y >= this.H) this.motes[i] = this.#spawnMote(false);
    }

    if (this.lastSteps !== null && player.steps !== this.lastSteps) this.#maybeFlecks(player.tx, player.ty);
    this.lastSteps = player.steps;
    for (const f of this.flecks) {
      f.age += dt;
      f.y += f.vy * dt;
      f.x += Math.sin(f.seed + f.age / 80) * 0.01 * dt;
    }
    this.flecks = this.flecks.filter((f) => f.age < f.life);
  }

  /** Flecks are paper, so they are drawn before lighting and get lit with the room. */
  drawFlecks(ctx, cam) {
    for (const f of this.flecks) {
      ctx.globalAlpha = f.age > f.life * 0.6 ? 0.5 : 1;
      ctx.fillStyle = '#efe6cf';
      ctx.fillRect(Math.round(f.x - cam), Math.round(f.y), 1, 1);
    }
    ctx.globalAlpha = 1;
  }

  /** Dust shows mostly where light falls on it. Drawn after lighting, additively. */
  drawMotes(ctx, cam) {
    if (!this.motes.length) return;
    const { color, alpha } = this.cfg.motes;
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = color;
    for (const m of this.motes) {
      const envelope = Math.sin(Math.PI * Math.min(1, m.age / m.life));
      const a = envelope * (0.1 + 0.9 * Math.min(1, this.lightAt(m.x, m.y) * 1.4)) * alpha;
      const stepped = Math.round(a * 4) / 4; // a few fixed brightness steps, like a palette
      if (stepped <= 0) continue;
      ctx.globalAlpha = stepped;
      ctx.fillRect(Math.round(m.x - cam), Math.round(m.y), 1, 1);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ---------- Post-processing ---------- */

  /** A 32³ LUT storing, for each colour cell, how far grading moves its centre. */
  #buildLut() {
    const n = 1 << LUT_BITS;
    const lut = new Float32Array(n * n * n * 3);
    let k = 0;
    for (let r = 0; r < n; r += 1) {
      for (let g = 0; g < n; g += 1) {
        for (let b = 0; b < n; b += 1) {
          const cr = (r + 0.5) / n;
          const cg = (g + 0.5) / n;
          const cb = (b + 0.5) / n;
          const [gr, gg, gb] = grade(cr, cg, cb, this.cfg.grade);
          lut[k] = (gr - cr) * 255;
          lut[k + 1] = (gg - cg) * 255;
          lut[k + 2] = (gb - cb) * 255;
          k += 3;
        }
      }
    }
    this.lut = lut;
  }

  #ensureBuffers(w, h) {
    const key = `${w}x${h}|${this.cfg.vignette}`;
    if (this.vignetteKey === key) return;
    this.vignetteKey = key;
    this.vignette = new Float32Array(w * h);
    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < w; x += 1) {
        const nx = ((x + 0.5) / w) * 2 - 1;
        const ny = ((y + 0.5) / h) * 2 - 1;
        const r = Math.sqrt(nx * nx * 0.75 + ny * ny);
        const t = clamp01((r - 0.55) / 0.75);
        this.vignette[y * w + x] = 1 - this.cfg.vignette * t * t * (3 - 2 * t);
      }
    }
    this.bw = Math.ceil(w / 4);
    this.bh = Math.ceil(h / 4);
    this.bloomBuf = new Float32Array(this.bw * this.bh * 3);
    this.bloomTmp = new Float32Array(this.bw * this.bh * 3);
  }

  /** Separable [1 2 1] blur on the quarter-size bloom buffer. */
  #blur() {
    const { bw, bh } = this;
    for (let pass = 0; pass < 2; pass += 1) {
      const [src, dst] = [this.bloomBuf, this.bloomTmp];
      for (let y = 0; y < bh; y += 1) {
        for (let x = 0; x < bw; x += 1) {
          const l = Math.max(0, x - 1);
          const r = Math.min(bw - 1, x + 1);
          for (let c = 0; c < 3; c += 1) dst[(y * bw + x) * 3 + c] = (src[(y * bw + l) * 3 + c] + 2 * src[(y * bw + x) * 3 + c] + src[(y * bw + r) * 3 + c]) / 4;
        }
      }
      for (let y = 0; y < bh; y += 1) {
        const u = Math.max(0, y - 1);
        const d = Math.min(bh - 1, y + 1);
        for (let x = 0; x < bw; x += 1) {
          for (let c = 0; c < 3; c += 1) src[(y * bw + x) * 3 + c] = (dst[(u * bw + x) * 3 + c] + 2 * dst[(y * bw + x) * 3 + c] + dst[(d * bw + x) * 3 + c]) / 4;
        }
      }
    }
  }

  /**
   * Bloom on the brightest pixels, a slight vignette, and per-era colour grading,
   * in one read-modify-write pass over the frame. Steps down by itself on slow devices.
   */
  applyPost(ctx) {
    const P = this.perf;
    if (!P.on || !this.cfg || !(FX.bloom || FX.vignette || FX.grading)) return;
    const t0 = performance.now();
    const { width: w, height: h } = ctx.canvas;
    this.#ensureBuffers(w, h);
    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    const { threshold, strength } = this.cfg.bloom;
    const bloomOn = FX.bloom && P.bloom && strength > 0;
    const { bw, bloomBuf: buf, lut, vignette } = this;

    if (bloomOn) {
      buf.fill(0);
      const span = 1 - threshold;
      for (let y = 0; y < h; y += 1) {
        const row = (y >> 2) * bw;
        for (let x = 0; x < w; x += 1) {
          const i = (y * w + x) * 4;
          const lum = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
          if (lum <= threshold) continue;
          const k = (lum - threshold) / span / 16;
          const b = (row + (x >> 2)) * 3;
          buf[b] += d[i] * k;
          buf[b + 1] += d[i + 1] * k;
          buf[b + 2] += d[i + 2] * k;
        }
      }
      this.#blur();
    }

    const shift = 8 - LUT_BITS;
    const bh = this.bh;
    for (let y = 0; y < h; y += 1) {
      const fy = Math.max(0, (y + 0.5) / 4 - 0.5);
      const y0 = Math.min(bh - 1, Math.floor(fy));
      const y1 = Math.min(bh - 1, y0 + 1);
      const ty = fy - y0;
      for (let x = 0; x < w; x += 1) {
        const i = (y * w + x) * 4;
        let r = d[i];
        let g = d[i + 1];
        let b = d[i + 2];
        if (bloomOn) {
          const fx = Math.max(0, (x + 0.5) / 4 - 0.5);
          const x0 = Math.min(bw - 1, Math.floor(fx));
          const x1 = Math.min(bw - 1, x0 + 1);
          const tx = fx - x0;
          const a = (y0 * bw + x0) * 3;
          const bb = (y0 * bw + x1) * 3;
          const c = (y1 * bw + x0) * 3;
          const e = (y1 * bw + x1) * 3;
          const w00 = (1 - tx) * (1 - ty);
          const w10 = tx * (1 - ty);
          const w01 = (1 - tx) * ty;
          const w11 = tx * ty;
          r += (buf[a] * w00 + buf[bb] * w10 + buf[c] * w01 + buf[e] * w11) * strength;
          g += (buf[a + 1] * w00 + buf[bb + 1] * w10 + buf[c + 1] * w01 + buf[e + 1] * w11) * strength;
          b += (buf[a + 2] * w00 + buf[bb + 2] * w10 + buf[c + 2] * w01 + buf[e + 2] * w11) * strength;
        }
        if (FX.vignette) {
          const v = vignette[y * w + x];
          r *= v;
          g *= v;
          b *= v;
        }
        if (FX.grading) {
          const ri = r > 255 ? 255 : r | 0;
          const gi = g > 255 ? 255 : g | 0;
          const bi = b > 255 ? 255 : b | 0;
          const li = (((ri >> shift) << (2 * LUT_BITS)) | ((gi >> shift) << LUT_BITS) | (bi >> shift)) * 3;
          r += lut[li];
          g += lut[li + 1];
          b += lut[li + 2];
        }
        d[i] = r;
        d[i + 1] = g;
        d[i + 2] = b;
      }
    }
    ctx.putImageData(img, 0, 0);

    // Step down on slow devices: first drop bloom, then all post-processing.
    const ms = performance.now() - t0;
    P.avg = P.frames ? P.avg * 0.95 + ms * 0.05 : ms;
    P.frames += 1;
    if (P.frames > 90 && P.avg > POST_BUDGET_MS) {
      if (P.bloom) P.bloom = false;
      else P.on = false;
      P.frames = 0;
      console.info(`[overworld] post-processing took ${P.avg.toFixed(1)} ms per frame; turned off ${P.on ? 'bloom' : 'post-processing'}.`);
    }
  }
}
