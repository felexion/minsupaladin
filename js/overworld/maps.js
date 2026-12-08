/**
 * maps.js — overworld map data.
 *
 * The archive map: the present-day community archive from the prologue. The
 * memory scenes of historical moments are in scenes.js. Neither shows a
 * Maguindanaon or Manobo house, dress or motif. Those would need community
 * cultural consultants (docs/content-guidelines.md).
 *
 * Tile legend (one character per 16×16 tile):
 *   #  wall top (solid)        w  wall face (solid)      o  wall face with window (solid)
 *   .  wooden floor            _  rug
 *   T  long table (solid)      D  reading desk (solid)   R  recorder desk (solid)
 *   M  map table (solid)       S  archive shelf (solid)  B  stacked boxes (solid)
 *   P  potted plant (solid)    E  door (solid)
 *
 * Interaction targets are the names ink uses in `# walk: <target>` and in
 * choice tags `# at: <target>` (see docs/architecture.md).
 */

import { SCENE_SOLID_TILES } from './scenes.js';

export const TILE = 16;

export const ARCHIVE = {
  id: 'archive',
  rows: [
    '########################',
    '#wwowwowww#wwowwwwowwww#',
    '#P........#SSSS..SSSS..#',
    '#.........#...........B#',
    '#...TTTT..#SSSS..SSSS..#',
    '#...TTTT...............#',
    '#.........#SSSS..SSSS..#',
    '#.D....R..#............#',
    '#.........#.......MM..B#',
    '#...__....#.......MM.BB#',
    '####EE##################',
  ],
  start: { x: 4, y: 9, dir: 'up' },

  /** People. `targets` are the names they answer to, most specific first. */
  entities: [
    { id: 'norhaya', name: 'Norhaya', x: 5, y: 3, dir: 'down', palette: 'norhaya', targets: ['norhaya', 'table'] },
    { id: 'ramil', name: 'Ramil', x: 8, y: 4, dir: 'left', palette: 'ramil', targets: ['ramil', 'table'] },
  ],

  /** Which target each tile character belongs to. */
  tileTargets: { T: 'table', D: 'desk', R: 'recorder', M: 'maptable', S: 'shelves', B: 'boxes', P: 'plant', E: 'door' },

  /** Short names used in on-screen hints ("Walk to the reading desk"). */
  labels: {
    norhaya: 'Norhaya',
    ramil: 'Ramil',
    table: 'the long table',
    desk: 'the reading desk',
    recorder: 'the recorder',
    maptable: 'the map table',
    shelves: 'the archive shelves',
    boxes: 'the boxes',
    plant: 'the plant',
    door: 'the door',
  },

  /**
   * What the player sees when they inspect something outside a story beat.
   * Present-day, everyday descriptions only. Placeholder copy for the writers
   * to replace; nothing here is a historical or cultural claim.
   */
  examine: {
    norhaya: { speaker: 'Norhaya', text: '"Take your time. The documents will wait for you."' },
    ramil: { speaker: 'Ramil', text: '"Ready when you are."' },
    table: { text: 'The long reading table, covered in folders.' },
    desk: { text: 'A reading desk with a lamp and a magnifying glass.' },
    recorder: { text: 'An old cassette recorder and a box of labeled tapes.' },
    maptable: { text: 'A wide table for unfolding large maps.' },
    shelves: { text: 'Archive boxes, labeled by year, waiting to be scanned.' },
    boxes: { text: 'More boxes of records still to be catalogued.' },
    plant: { text: 'A potted plant. Someone keeps forgetting to water it.' },
    door: { text: 'There is still work to do here.' },
  },
};

// The archive's solid tiles, plus the outdoor ones used by the memory scenes
// (js/overworld/scenes.js). The two sets use different characters.
export const SOLID_TILES = new Set(['#', 'w', 'o', 'T', 'D', 'R', 'M', 'S', 'B', 'P', 'E', ...SCENE_SOLID_TILES]);

/** Throws if a map's rows are ragged, so a typo fails loudly during development. */
export function validateMap(map) {
  const width = map.rows[0].length;
  map.rows.forEach((row, y) => {
    if (row.length !== width) throw new Error(`[overworld] map "${map.id}" row ${y} is ${row.length} wide, expected ${width}.`);
  });
  return { width, height: map.rows.length };
}
