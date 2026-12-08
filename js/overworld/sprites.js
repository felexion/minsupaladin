/**
 * sprites.js — pixel art drawn in code. No image files, nothing to license.
 *
 * PLACEHOLDER ART. People wear plain present-day clothes and differ only by
 * colour. The art team replaces these; any cultural detail needs consultant
 * review first (docs/content-guidelines.md).
 */
import { TILE } from './maps.js';

/* ---------- People ---------- */

// Palette keys: H hair, S skin, E eyes, C shirt, P trousers, K shoes. '.' is transparent.
const HEAD_DOWN = [
  '................',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '....HHHHHHHH....',
  '....HSSSSSSH....',
  '....SESSSSES....',
  '....SSSSSSSS....',
  '.....SSSSSS.....',
];
const HEAD_DOWN_LONG = [
  '................',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '...HHHHHHHHHH...',
  '...HHSSSSSSHH...',
  '...HSESSSSESH...',
  '...HSSSSSSSSH...',
  '...HHSSSSSSHH...',
];
const HEAD_UP = [
  '................',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '....HHHHHHHH....',
  '....HHHHHHHH....',
  '....HHHHHHHH....',
  '....SHHHHHHS....',
  '.....SSSSSS.....',
];
const HEAD_UP_LONG = [
  '................',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '...HHHHHHHHHH...',
  '...HHHHHHHHHH...',
  '...HHHHHHHHHH...',
  '...HHHHHHHHHH...',
  '...HHSSSSSSHH...',
];
const HEAD_SIDE = [
  '................',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '....HHHHHHHHH...',
  '....HHHSSSSSS...',
  '....HHHSSSES....',
  '....HHSSSSSSS...',
  '.....SSSSSS.....',
];
const HEAD_SIDE_LONG = [
  '................',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '...HHHHHHHHHH...',
  '...HHHHSSSSSS...',
  '...HHHHSSSES....',
  '...HHHSSSSSSS...',
  '...HHHSSSSSS....',
];
const BODY_FRONT = [
  '....CCCCCCCC....',
  '...SCCCCCCCCS...',
  '...SCCCCCCCCS...',
  '....CCCCCCCC....',
  '....PPPPPPPP....',
];
const BODY_SIDE = [
  '.....CCCCCC.....',
  '.....CCSSCC.....',
  '.....CCSSCC.....',
  '.....CCCCCC.....',
  '.....PPPPPP.....',
];
const LEGS_FRONT = [
  ['....PPP..PPP....', '....PPP..PPP....', '....KKK..KKK....'],
  ['....PPP..PPP....', '....PPP...KK....', '....KKK.........'],
  ['....PPP..PPP....', '....KK...PPP....', '.........KKK....'],
];
const LEGS_SIDE = [
  ['.....PPPPPP.....', '......PPPP......', '......KKKK......'],
  ['.....PP..PP.....', '....PP....PP....', '....KK....KK....'],
  ['.....PPPPP......', '......PPP.......', '......KKKK......'],
];

export const PALETTES = {
  player: { H: '#2b2118', S: '#c68a5e', E: '#1a1410', C: '#2f7d74', P: '#38415c', K: '#2a2420', long: false },
  norhaya: { H: '#1c1512', S: '#b97c53', E: '#1a1410', C: '#8a4f7d', P: '#4a3b52', K: '#2a2420', long: true },
  ramil: { H: '#221a14', S: '#a86f48', E: '#1a1410', C: '#c08a2c', P: '#3c4a3a', K: '#2a2420', long: false },
  // Memory scenes (scenes.js). Plain clothes that differ only by colour; no cultural dress.
  elder: { H: '#9a948c', S: '#b07a52', E: '#1a1410', C: '#6a5a48', P: '#4a4038', K: '#2a2420', long: false },
  elder_b: { H: '#a8a29a', S: '#a86f48', E: '#1a1410', C: '#5a6a5a', P: '#3e3a36', K: '#2a2420', long: true },
  villager_a: { H: '#1c1512', S: '#b97c53', E: '#1a1410', C: '#7a5a3a', P: '#3c3a34', K: '#2a2420', long: false },
  villager_b: { H: '#221a14', S: '#a86f48', E: '#1a1410', C: '#4f6a7a', P: '#3a3a44', K: '#2a2420', long: true },
  villager_c: { H: '#2b2118', S: '#9e6a44', E: '#1a1410', C: '#8a6a3a', P: '#4a3b2a', K: '#2a2420', long: false },
  student: { H: '#1c1512', S: '#c08a5e', E: '#1a1410', C: '#e8e4da', P: '#2e3a52', K: '#2a2420', long: false },
  settler: { H: '#2b2118', S: '#c68a5e', E: '#1a1410', C: '#9a4a3a', P: '#4a4a3a', K: '#2a2420', long: true },
  official: { H: '#2b2118', S: '#c9946a', E: '#1a1410', C: '#ece8dc', P: '#d8d2c4', K: '#3a2e24', long: false },
  clerk: { H: '#221a14', S: '#b97c53', E: '#1a1410', C: '#d8d0b8', P: '#3a3a44', K: '#2a2420', long: false },
  policeman: { H: '#1c1512', S: '#a86f48', E: '#1a1410', C: '#6a6a4a', P: '#5a5a3e', K: '#2a2420', long: false },
  surveyor: { H: '#3a2e24', S: '#c68a5e', E: '#1a1410', C: '#b8a678', P: '#6a5a3e', K: '#2a2420', long: false },
};

const OUTLINE = '#1b1612';

function frameRows(dir, frame, long) {
  const head = {
    down: long ? HEAD_DOWN_LONG : HEAD_DOWN,
    up: long ? HEAD_UP_LONG : HEAD_UP,
    right: long ? HEAD_SIDE_LONG : HEAD_SIDE,
  }[dir];
  const body = dir === 'right' ? BODY_SIDE : BODY_FRONT;
  const legs = (dir === 'right' ? LEGS_SIDE : LEGS_FRONT)[frame];
  return [...head, ...body, ...legs];
}

function paint(rows, palette, flip) {
  const canvas = document.createElement('canvas');
  canvas.width = TILE;
  canvas.height = TILE;
  const ctx = canvas.getContext('2d');
  const solid = (x, y) => y >= 0 && y < TILE && x >= 0 && x < TILE && rows[y][x] !== '.';
  for (let y = 0; y < TILE; y += 1) {
    for (let x = 0; x < TILE; x += 1) {
      const key = rows[y][x];
      let color = key === '.' ? null : palette[key];
      // 1px dark outline around the figure, for the handheld-console look.
      if (!color && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) color = OUTLINE;
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(flip ? TILE - 1 - x : x, y, 1, 1);
    }
  }
  return canvas;
}

/**
 * Builds every frame for one person.
 * @returns {{ down: HTMLCanvasElement[], up: HTMLCanvasElement[], left: HTMLCanvasElement[], right: HTMLCanvasElement[] }}
 */
export function buildCharacter(paletteName) {
  const palette = PALETTES[paletteName] ?? PALETTES.player;
  const frames = (dir, flip) => [0, 1, 2].map((f) => paint(frameRows(dir, f, palette.long), palette, flip));
  return { down: frames('down'), up: frames('up'), right: frames('right'), left: frames('right', true) };
}

/* ---------- Era lighting ---------- */

/** A symbolic day in the archive, following docs/design/visual-direction.md. */
export const ERA_LIGHT = {
  prologue: { tint: '#c4cfdc', sky: '#7d8ea3', rain: true },
  american: { tint: '#f2d6a2', sky: '#e9b46a' },
  bridge: { tint: '#d6d0c0', sky: '#a9a99e' },
  japanese: { tint: '#7c84ad', sky: '#1d2240', lamps: true },
  epilogue: { tint: '#f1f6e4', sky: '#bfe0f0', sun: true },
};

/* ---------- Tiles ---------- */

// Small deterministic hash so shelves and folders look varied but never flicker.
const hash = (x, y) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

function rect(ctx, color, x, y, w, h) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function floor(ctx, px, py, tx, ty) {
  rect(ctx, '#b98a5a', px, py, TILE, TILE);
  for (let row = 0; row < 4; row += 1) {
    rect(ctx, '#a5784b', px, py + row * 4 + 3, TILE, 1);
    const seam = (row + tx * 2 + ty) % 4 === 0 ? 4 : 12;
    rect(ctx, '#9c6f44', px + seam, py + row * 4, 1, 3);
  }
}

function rug(ctx, px, py, map, tx, ty) {
  rect(ctx, '#7a3f3a', px, py, TILE, TILE);
  const at = (x, y) => map.rows[y]?.[x] === '_';
  rect(ctx, '#a85c4a', px, py, TILE, 2);
  rect(ctx, '#a85c4a', px, py + TILE - 2, TILE, 2);
  if (!at(tx - 1, ty)) rect(ctx, '#a85c4a', px, py, 2, TILE);
  if (!at(tx + 1, ty)) rect(ctx, '#a85c4a', px + TILE - 2, py, 2, TILE);
}

function wallTop(ctx, px, py) {
  rect(ctx, '#3b2f2a', px, py, TILE, TILE);
  rect(ctx, '#4a3b34', px, py, TILE, 2);
}

function wallFace(ctx, px, py) {
  rect(ctx, '#d8c9a8', px, py, TILE, TILE);
  rect(ctx, '#c4b38f', px, py, TILE, 2);
  rect(ctx, '#8a6a48', px, py + TILE - 3, TILE, 3);
  rect(ctx, '#6e533a', px, py + TILE - 3, TILE, 1);
}

function windowFrame(ctx, px, py) {
  wallFace(ctx, px, py);
  rect(ctx, '#5a4632', px + 2, py + 2, 12, 10);
  rect(ctx, '#e8e2d2', px + 2, py + 12, 12, 1);
}

/**
 * The glass is redrawn every frame so the weather can move.
 * Draws a window pane: the view outside, rain on the glass, then the frame bars.
 * `drawView(x, y, w, h)` paints the view outside (effects.js uses it for the
 * parallax scenery). Without it, the pane shows a flat sky.
 */
export function drawWindowGlass(ctx, px, py, light, time, reduceMotion, drawView) {
  if (drawView) {
    drawView(px + 3, py + 3, 10, 8);
  } else {
    rect(ctx, light.sky, px + 3, py + 3, 10, 8);
    if (light.sun) rect(ctx, '#fff4c2', px + 9, py + 4, 2, 2);
  }
  if (light.rain) {
    ctx.fillStyle = 'rgb(220 230 245 / 0.75)';
    const offset = reduceMotion ? 0 : Math.floor(time / 70);
    for (let i = 0; i < 4; i += 1) {
      const x = px + 3 + ((i * 3 + 1) % 10);
      const y = py + 3 + ((offset + i * 5) % 8);
      ctx.fillRect(x, y, 1, 2);
    }
  }
  rect(ctx, '#5a4632', px + 7, py + 3, 1, 8);
  rect(ctx, '#5a4632', px + 3, py + 6, 10, 1);
}

function shelf(ctx, px, py, tx, ty) {
  rect(ctx, '#6b4a2e', px, py, TILE, TILE);
  const spines = ['#c9b48a', '#a8946a', '#d9c9a0', '#b9a37a', '#8f7d5a'];
  for (let level = 0; level < 3; level += 1) {
    const y = py + 1 + level * 5;
    rect(ctx, '#4e3520', px, y + 4, TILE, 1);
    let x = px + 1;
    let i = 0;
    while (x < px + TILE - 1) {
      const w = 2 + Math.floor(hash(tx * 7 + i, ty * 3 + level) * 3);
      const width = Math.min(w, px + TILE - 1 - x);
      rect(ctx, spines[Math.floor(hash(tx + i, ty + level * 11) * spines.length)], x, y, width, 4);
      rect(ctx, '#f3ead6', x, y + 1, Math.min(1, width), 1);
      x += width + 1;
      i += 1;
    }
  }
}

function tableTop(ctx, px, py, map, tx, ty, ch) {
  floor(ctx, px, py, tx, ty);
  const same = (x, y) => map.rows[y]?.[x] === ch;
  const left = same(tx - 1, ty) ? 0 : 1;
  const right = same(tx + 1, ty) ? 0 : 1;
  const top = same(tx, ty - 1) ? 0 : 2;
  const bottom = same(tx, ty + 1) ? 0 : 4;
  rect(ctx, '#8a5a34', px + left, py + top, TILE - left - right, TILE - top - bottom);
  if (top) rect(ctx, '#a06d43', px + left, py + top, TILE - left - right, 1);
  if (bottom) {
    rect(ctx, '#5e3b20', px + left, py + TILE - bottom, TILE - left - right, 2);
    rect(ctx, '#4a2e18', px + left + 1, py + TILE - 2, 2, 2);
    rect(ctx, '#4a2e18', px + TILE - right - 3, py + TILE - 2, 2, 2);
  }
}

function folders(ctx, px, py, tx, ty) {
  if (hash(tx, ty) > 0.35) {
    rect(ctx, '#efe6d0', px + 3, py + 4, 7, 5);
    rect(ctx, '#d1c3a0', px + 3, py + 8, 7, 1);
  }
  if (hash(ty, tx) > 0.5) {
    rect(ctx, '#c9a35a', px + 8, py + 2, 6, 4);
    rect(ctx, '#e8dcbd', px + 9, py + 3, 4, 1);
  }
}

function desk(ctx, px, py, map, tx, ty) {
  tableTop(ctx, px, py, map, tx, ty, 'D');
  rect(ctx, '#efe6d0', px + 3, py + 4, 7, 6);
  rect(ctx, '#bfb194', px + 4, py + 6, 5, 1);
  rect(ctx, '#bfb194', px + 4, py + 8, 4, 1);
  rect(ctx, '#3e3a36', px + 11, py + 3, 1, 5);
  rect(ctx, '#e7c35a', px + 10, py + 2, 3, 2);
}

function recorder(ctx, px, py, map, tx, ty) {
  tableTop(ctx, px, py, map, tx, ty, 'R');
  rect(ctx, '#2e2a27', px + 3, py + 3, 10, 6);
  rect(ctx, '#8d8780', px + 5, py + 5, 2, 2);
  rect(ctx, '#8d8780', px + 9, py + 5, 2, 2);
  rect(ctx, '#c7412f', px + 12, py + 3, 1, 1);
}

function mapTable(ctx, px, py, map, tx, ty) {
  tableTop(ctx, px, py, map, tx, ty, 'M');
  const same = (x, y) => map.rows[y]?.[x] === 'M';
  const x0 = same(tx - 1, ty) ? 0 : 3;
  const x1 = same(tx + 1, ty) ? 0 : 3;
  const y0 = same(tx, ty - 1) ? 0 : 3;
  const y1 = same(tx, ty + 1) ? 0 : 6;
  rect(ctx, '#e9dfc4', px + x0, py + y0, TILE - x0 - x1, TILE - y0 - y1);
  ctx.fillStyle = '#cbbd98';
  for (let i = 0; i < 3; i += 1) ctx.fillRect(px + x0, py + y0 + 2 + i * 3, TILE - x0 - x1, 1);
}

function plant(ctx, px, py, tx, ty) {
  floor(ctx, px, py, tx, ty);
  rect(ctx, '#2f6b3a', px + 3, py + 1, 10, 8);
  rect(ctx, '#3f8a4a', px + 5, py + 2, 4, 3);
  rect(ctx, '#245530', px + 9, py + 5, 3, 3);
  rect(ctx, '#9a5a3a', px + 4, py + 9, 8, 6);
  rect(ctx, '#7a4428', px + 4, py + 9, 8, 1);
}

function boxes(ctx, px, py, tx, ty) {
  floor(ctx, px, py, tx, ty);
  rect(ctx, '#b8925e', px + 1, py + 6, 14, 9);
  rect(ctx, '#9c784a', px + 1, py + 6, 14, 1);
  rect(ctx, '#d8c7a0', px + 7, py + 6, 2, 9);
  if (hash(tx, ty) > 0.4) {
    rect(ctx, '#c9a46e', px + 3, py + 1, 10, 6);
    rect(ctx, '#d8c7a0', px + 7, py + 1, 2, 6);
  }
}

function door(ctx, px, py) {
  wallTop(ctx, px, py);
  rect(ctx, '#2a211c', px + 1, py, 14, TILE);
  rect(ctx, '#6f8a5a', px + 2, py, 12, 4);
}

/* ---------- Outdoor tiles for the memory scenes (scenes.js) ----------
 * Generic placeholder art: no house style, boat type or crop is meant to show a
 * particular community. The art team replaces these after consultant review. */

function grass(ctx, px, py, tx, ty) {
  rect(ctx, '#6f9a4c', px, py, TILE, TILE);
  for (let i = 0; i < 4; i += 1) {
    const x = Math.floor(hash(tx * 5 + i, ty) * 14);
    const y = Math.floor(hash(tx, ty * 5 + i) * 13);
    rect(ctx, i % 2 ? '#5e8a40' : '#86b05e', px + x, py + y, 1, 2);
  }
}

function dirt(ctx, px, py, map, tx, ty) {
  rect(ctx, '#c9a874', px, py, TILE, TILE);
  const same = (x, y) => [':', 'x'].includes(map.rows[y]?.[x]) || map.rows[y]?.[x] === undefined;
  if (!same(tx, ty - 1)) rect(ctx, '#a8b868', px, py, TILE, 1);
  if (!same(tx, ty + 1)) rect(ctx, '#a08458', px, py + TILE - 1, TILE, 1);
  for (let i = 0; i < 3; i += 1) rect(ctx, '#b39260', px + Math.floor(hash(tx + i, ty * 3) * 14), py + Math.floor(hash(tx * 3, ty + i) * 14), 2, 1);
}

function water(ctx, px, py, tx, ty) {
  rect(ctx, '#3f6f8f', px, py, TILE, TILE);
  for (let i = 0; i < 2; i += 1) {
    const x = Math.floor(hash(tx * 7 + i, ty * 2) * 10);
    rect(ctx, '#5f8fae', px + x, py + 4 + i * 6, 5, 1);
  }
}

function planks(ctx, px, py, tx, ty) {
  water(ctx, px, py, tx, ty);
  rect(ctx, '#9a7246', px + 2, py, 12, TILE);
  for (let y = 3; y < TILE; y += 4) rect(ctx, '#7a5434', px + 2, py + y, 12, 1);
}

function tree(ctx, px, py, tx, ty, dark) {
  grass(ctx, px, py, tx, ty);
  rect(ctx, '#6b4a2e', px + 7, py + 10, 2, 5);
  rect(ctx, dark ? '#1e4426' : '#2f6b3a', px + 2, py + 1, 12, 10);
  rect(ctx, dark ? '#1e4426' : '#2f6b3a', px + 1, py + 3, 14, 6);
  rect(ctx, dark ? '#2a5a34' : '#3f8a4a', px + 4, py + 2, 5, 3);
  if (hash(tx, ty) > 0.5) rect(ctx, dark ? '#16361e' : '#245530', px + 9, py + 6, 4, 3);
}

function hills(ctx, px, py, tx, ty) {
  grass(ctx, px, py, tx, ty);
  ctx.fillStyle = '#6a7a58';
  for (let y = 0; y < 14; y += 1) ctx.fillRect(px + 7 - Math.floor(y / 2), py + 1 + y, 2 + y, 1);
  ctx.fillStyle = '#56644a';
  for (let y = 0; y < 14; y += 1) ctx.fillRect(px + 8, py + 1 + y, 1 + Math.floor(y / 2), 1);
}

function rice(ctx, px, py, map, tx, ty) {
  rect(ctx, '#7f9f48', px, py, TILE, TILE);
  for (let y = 2; y < TILE; y += 4) {
    for (let x = 1 + (y % 8 ? 2 : 0); x < TILE; x += 4) rect(ctx, '#a8c868', px + x, py + y, 1, 2);
  }
  const same = (x, y) => map.rows[y]?.[x] === 'r';
  if (!same(tx - 1, ty)) rect(ctx, '#9c8458', px, py, 1, TILE);
  if (!same(tx + 1, ty)) rect(ctx, '#9c8458', px + TILE - 1, py, 1, TILE);
  if (!same(tx, ty - 1)) rect(ctx, '#9c8458', px, py, TILE, 1);
  if (!same(tx, ty + 1)) rect(ctx, '#9c8458', px, py + TILE - 1, TILE, 1);
}

function roof(ctx, px, py, map, tx, ty) {
  rect(ctx, '#7a4a2e', px, py, TILE, TILE);
  for (let y = 3; y < TILE; y += 4) rect(ctx, '#6a3e24', px, py + y, TILE, 1);
  if (map.rows[ty - 1]?.[tx] !== 'H') rect(ctx, '#9a6a44', px, py, TILE, 2);
  if (map.rows[ty][tx - 1] !== 'H') rect(ctx, '#5a321c', px, py, 1, TILE);
  if (map.rows[ty][tx + 1] !== 'H') rect(ctx, '#5a321c', px + TILE - 1, py, 1, TILE);
}

function houseWall(ctx, px, py) {
  rect(ctx, '#c9a87a', px, py, TILE, TILE);
  for (let x = 3; x < TILE; x += 4) rect(ctx, '#a8865a', px + x, py, 1, TILE);
  rect(ctx, '#7a5a3a', px, py + TILE - 2, TILE, 2);
}

function doorway(ctx, px, py) {
  houseWall(ctx, px, py);
  rect(ctx, '#4a3020', px + 4, py + 3, 8, 13);
  rect(ctx, '#e7c35a', px + 10, py + 9, 1, 1);
}

function fencePost(ctx, px, py, tx, ty) {
  grass(ctx, px, py, tx, ty);
  rect(ctx, '#7a5a3a', px + 6, py + 4, 3, 11);
  rect(ctx, '#8a6a48', px, py + 7, TILE, 2);
}

function noticeBoard(ctx, px, py, tx, ty) {
  grass(ctx, px, py, tx, ty);
  rect(ctx, '#6b4a2e', px + 3, py + 9, 2, 7);
  rect(ctx, '#6b4a2e', px + 11, py + 9, 2, 7);
  rect(ctx, '#8a6a48', px + 1, py + 1, 14, 10);
  rect(ctx, '#efe6d0', px + 2, py + 2, 12, 8);
  for (let y = 4; y < 10; y += 2) rect(ctx, '#bfb194', px + 3, py + y, 6 + (y % 4), 1);
}

function boat(ctx, px, py, tx, ty) {
  water(ctx, px, py, tx, ty);
  rect(ctx, '#5a3e24', px + 1, py + 6, 14, 5);
  rect(ctx, '#5a3e24', px + 3, py + 11, 10, 1);
  rect(ctx, '#9a7246', px + 2, py + 6, 12, 2);
  rect(ctx, '#c9b48a', px + 5, py + 4, 5, 2);
}

function fieldTable(ctx, px, py, tx, ty) {
  grass(ctx, px, py, tx, ty);
  rect(ctx, '#8a5a34', px + 1, py + 4, 14, 8);
  rect(ctx, '#a06d43', px + 1, py + 4, 14, 1);
  rect(ctx, '#4a2e18', px + 2, py + 12, 2, 3);
  rect(ctx, '#4a2e18', px + 12, py + 12, 2, 3);
  rect(ctx, '#efe6d0', px + 4, py + 6, 4, 4);
  rect(ctx, '#efe6d0', px + 9, py + 5, 4, 4);
}

function surveyPole(ctx, px, py, tx, ty) {
  grass(ctx, px, py, tx, ty);
  rect(ctx, '#e8e2d2', px + 7, py + 1, 2, 14);
  rect(ctx, '#c4402c', px + 7, py + 3, 2, 2);
  rect(ctx, '#c4402c', px + 7, py + 8, 2, 2);
  rect(ctx, 'rgb(0 0 0 / 0.2)', px + 9, py + 13, 4, 2);
}

function sacks(ctx, px, py, tx, ty) {
  grass(ctx, px, py, tx, ty);
  rect(ctx, '#c9b48a', px + 1, py + 6, 7, 8);
  rect(ctx, '#b8a274', px + 8, py + 8, 7, 6);
  rect(ctx, '#a8946a', px + 3, py + 6, 3, 1);
  rect(ctx, '#d9c9a0', px + 4, py + 2, 7, 5);
}

function truck(ctx, px, py, map, tx, ty) {
  grass(ctx, px, py, tx, ty);
  const cab = map.rows[ty][tx - 1] !== 'u';
  rect(ctx, '#5a6b4a', px + (cab ? 2 : 0), py + 3, cab ? 14 : 14, 9);
  if (cab) {
    rect(ctx, '#a9c0cc', px + 4, py + 4, 6, 4);
  } else {
    rect(ctx, '#c9b48a', px + 1, py + 2, 11, 3);
    rect(ctx, '#7a5a3a', px, py + 3, 14, 1);
  }
  rect(ctx, '#2a2420', px + (cab ? 4 : 8), py + 11, 4, 4);
}

/** Draws one map tile at pixel position (px, py). */
export function drawTile(ctx, map, tx, ty, px, py) {
  const ch = map.rows[ty][tx];
  switch (ch) {
    case ',': return grass(ctx, px, py, tx, ty);
    case ':': return dirt(ctx, px, py, map, tx, ty);
    case '~': return water(ctx, px, py, tx, ty);
    case 'x': return planks(ctx, px, py, tx, ty);
    case 't': return tree(ctx, px, py, tx, ty, false);
    case 'F': return tree(ctx, px, py, tx, ty, true);
    case 'A': return hills(ctx, px, py, tx, ty);
    case 'r': return rice(ctx, px, py, map, tx, ty);
    case 'H': return roof(ctx, px, py, map, tx, ty);
    case 'h': return houseWall(ctx, px, py);
    case 'n':
    case 'N': return doorway(ctx, px, py);
    case 'f': return fencePost(ctx, px, py, tx, ty);
    case 'b': return noticeBoard(ctx, px, py, tx, ty);
    case 'q': return boat(ctx, px, py, tx, ty);
    case 'v': return fieldTable(ctx, px, py, tx, ty);
    case 'j': return surveyPole(ctx, px, py, tx, ty);
    case 'c': return sacks(ctx, px, py, tx, ty);
    case 'u': return truck(ctx, px, py, map, tx, ty);
    case '#': return wallTop(ctx, px, py);
    case 'w': return wallFace(ctx, px, py);
    case 'o': return windowFrame(ctx, px, py);
    case '_': return rug(ctx, px, py, map, tx, ty);
    case 'S': return shelf(ctx, px, py, tx, ty);
    case 'T': tableTop(ctx, px, py, map, tx, ty, 'T'); return folders(ctx, px, py, tx, ty);
    case 'D': return desk(ctx, px, py, map, tx, ty);
    case 'R': return recorder(ctx, px, py, map, tx, ty);
    case 'M': return mapTable(ctx, px, py, map, tx, ty);
    case 'P': return plant(ctx, px, py, tx, ty);
    case 'B': return boxes(ctx, px, py, tx, ty);
    case 'E': return door(ctx, px, py);
    default: return floor(ctx, px, py, tx, ty);
  }
}

/** The bouncing "!" that marks where the story wants the player to go. */
export function drawMarker(ctx, x, y) {
  rect(ctx, OUTLINE, x - 3, y - 1, 7, 11);
  rect(ctx, '#fff8e6', x - 2, y, 5, 9);
  rect(ctx, '#c4402c', x, y + 1, 1, 4);
  rect(ctx, '#c4402c', x, y + 6, 1, 2);
}
