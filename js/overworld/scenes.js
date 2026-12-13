/**
 * scenes.js — memory scenes for the overworld (Explore mode).
 *
 * When the story reaches one of the scene headings below, the overworld fades
 * from the archive into a pixel scene of that moment, and fades back to the
 * archive when the story needs it again (a mechanic station, a `# walk:` to the
 * long table, or a heading with no scene).
 *
 * DRAFT SCENES, PLACEHOLDER ART. Buildings, people and objects are generic and
 * drawn in code (sprites.js). They show no Maguindanaon or Manobo house style,
 * dress or motif: those need community cultural consultants first
 * (docs/content-guidelines.md). People differ only by colour.
 *
 * Historical figures are named only on notices, newspapers and signs, never as
 * walking characters, because the sources do not say where they stood or what
 * they said beyond what is paraphrased here. Facts follow the GEC110 readings;
 * see docs/research/verification-gec110-2026-12-08.md for sources and open checks.
 * The Manobo leader of 1926-1927 in Rodil's account is NOT named until the
 * consultants decide (verification doc, section 4).
 *
 * `headings` must match the ink heading text exactly (narrative/*.ink).
 * Target names must not reuse the archive's targets (norhaya, ramil, table,
 * desk, recorder, maptable, shelves, boxes, plant, door), because those send the
 * player back to the archive.
 *
 * `spots` (optional) picks one tile for a target whose tiles are spread out,
 * e.g. `spots: { inland: [23, 4] }`: the "!" goes over it and "Go there" walks
 * next to it. Without it, the "!" goes over the target's top row and "Go there"
 * walks to the nearest of its tiles.
 *
 * Tile legend (one character per 16×16 tile; none reuse archive characters):
 *   ,  grass              :  dirt path           x  plank dock or bridge
 *   ~  water (solid)      t  tree (solid)        F  dense forest (solid)
 *   A  hills (solid)      r  rice field (solid)  H  roof (solid)
 *   h  house wall (solid) n  N  doorway (solid)  f  fence post (solid)
 *   b  notice board (solid)  q  boat (solid)     v  table (solid)
 *   j  survey pole (solid)   c  sacks and goods (solid)   u  truck (solid)
 */

export const SCENE_SOLID_TILES = ['~', 't', 'F', 'A', 'r', 'H', 'h', 'n', 'N', 'f', 'b', 'q', 'v', 'j', 'c', 'u'];

/* ---------- 1899: the river landing (both lenses) ---------- */

const RIVER_1899 = {
  id: 'river_1899',
  headings: ['1899 — News on the river'],
  description: 'Memory scene: a river landing on the Pulangi in 1899, with a house, traders, boats and a trail to the uplands.',
  rows: [
    'ttttttttttttttttttttAttt',
    't,,HHHHH,,,,,,,,,,,t:ttt',
    't,,hhnhh,,,,,,,,,,,,:,tt',
    't,,,,:,,,,,,,,,,,,,,:,,t',
    't,,,,::::::::::::::::,,t',
    't,c,,:,,,,,,,,,,,,,,,,,t',
    't,cc,:,,,,t,,,,,,,t,,,,t',
    '~~~~~x~~~~~~~~~~~~~~~~~~',
    '~~~~~xq~~~~~~~~~~~q~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~',
  ],
  start: { x: 5, y: 5, dir: 'down' },
  entities: [
    { id: 'elder_a', name: 'Elder', x: 4, y: 3, dir: 'down', palette: 'elder', targets: ['elders'] },
    { id: 'elder_b', name: 'Elder', x: 7, y: 3, dir: 'left', palette: 'elder_b', targets: ['elders'] },
    { id: 'trader_a', name: 'Trader', x: 7, y: 6, dir: 'up', palette: 'villager_a', targets: ['traders'] },
    { id: 'trader_b', name: 'Trader', x: 8, y: 6, dir: 'left', palette: 'villager_b', targets: ['traders'] },
  ],
  tileTargets: { n: 'house', q: 'boat', '~': 'river', A: 'hills', c: 'goods' },
  labels: { elders: 'the elders', traders: 'the traders', house: 'the house', boat: 'the boat', river: 'the river', hills: 'the trail to the hills', goods: 'the goods' },
  visit: { target: 'traders', hint: 'Walk to the traders at the landing.' },
  examine: {
    traders: { text: 'Traders unload their boats at the landing. Everyone is talking about the news from the coast.' },
    elders: { text: 'The elders talk quietly in the shade. They are in no hurry to decide anything.' },
    house: { text: `A house by the river.` },
    boat: { text: 'A trading boat. Forest goods go down the river. Salt, cloth, and news come back up.' },
    river: { text: 'The Pulangi river.' },
    hills: { text: 'The trail climbs toward the uplands, where Manobo families clear their fields and plant rice.' },
    goods: { text: 'Sacks and bundles, waiting for the boats.' },
  },
};

/* ---------- 1914 to 1920: the farm colony and the new trail (both lenses) ---------- */

const COLONY_1914 = {
  id: 'colony_1914',
  headings: ['1914 to 1920 — A new kind of government'],
  description: 'Memory scene: a government farm colony in Cotabato in the 1910s, with houses, rice fields, a shared canal, a dispensary and a new trail to the hills.',
  rows: [
    'tttttttttttttttttttttAtt',
    't,HHH,,HHH,,,b,,,,,,:,tt',
    't,hnh,,hnh,,,,,,,,,,:,,t',
    't,,:,,,,:,,,,,,,,HHH:,,t',
    't,,:::::::::::::,hNh:,,t',
    't,,,,,,,,,,,,,,:,,:,:,,t',
    't,rrrr~rrrr,,,,:::::::,t',
    't,rrrr~rrrr,,,,,,,,,,,,t',
    't,rrrr~rrrr,,,,,,,,,,,,t',
    't,,,,,~,,,,,,,,,,,,,,,,t',
    'tttttt~ttttttttttttttttt',
  ],
  start: { x: 3, y: 4, dir: 'down' },
  entities: [
    { id: 'farmer_a', name: 'Colony farmer', x: 5, y: 5, dir: 'down', palette: 'villager_a', targets: ['neighbor_a'] },
    { id: 'farmer_b', name: 'Colony farmer', x: 8, y: 5, dir: 'down', palette: 'settler', targets: ['neighbor_b'] },
    { id: 'student', name: 'Student', x: 12, y: 2, dir: 'down', palette: 'student', targets: ['student'] },
    { id: 'walker', name: 'Traveler', x: 21, y: 2, dir: 'left', palette: 'villager_c', targets: ['walker'] },
  ],
  tileTargets: { n: 'house', N: 'clinic', b: 'board', r: 'fields', '~': 'canal', A: 'hills' },
  labels: { neighbor_a: 'the farmer', neighbor_b: 'the new neighbor', student: 'the student', walker: 'the traveler', house: 'the house', clinic: 'the dispensary', board: 'the notice board', fields: 'the rice fields', canal: 'the canal', hills: 'the hills' },
  visit: { target: 'board', hint: 'Read the notice board.' },
  examine: {
    board: { text: 'Department of Mindanao and Sulu. Its first civilian governor, Frank W. Carpenter, was appointed in December 1913. The notice lists new schools, roads, clinics and farm programs: what the government called its "policy of attraction".' },
    neighbor_a: { speaker: 'Colony farmer', text: 'My family prays at the mosque. The family on the next plot goes to church. We still share the same canal.' },
    neighbor_b: { speaker: 'Colony farmer', text: 'We are new here. Our neighbors showed us when the water rises.' },
    student: { speaker: 'Student', text: 'They chose me to study in Manila, as a pensionado. My mother says: come back the same person.' },
    walker: { speaker: 'Traveler', text: 'The government cut a new trail to the hills. Traders come up it now. So do officials, and teachers.' },
    clinic: { text: 'A small government dispensary. A report will say medical care came within reach of nearly everyone. Ask the people who had to walk here.' },
    fields: { text: 'Rice fields. In Cotabato, Muslim and Christian families farmed side by side in these colonies, at least for a few years.' },
    canal: { text: 'The canal that every family in the colony shares.' },
    house: { text: `A colony house.` },
    hills: { text: 'The uplands. The new trail climbs this way.' },
  },
};

/* ---------- 1923 and 1920: the schoolhouse (one layout, two scenes) ---------- */

const SCHOOL_ROWS = [
  'tttttttttttttttttttttttt',
  't,,,,,,HHHHHHH,,,,,,,,,t',
  't,,,,,,hhhNhhh,,,,c,,,,t',
  't,,,,,,,,,:,,,,,,,cc,,,t',
  't,f,f,f,,,:,,,,,,,,,,,,t',
  't,,,,,,,,,:,,,,,,,,,,,,t',
  't::::::::::::::::::::::t',
  't,,,,,,,,,,,,,,,,,,,,,,t',
  't,,t,,,,,,,,,,,,,,,,t,,t',
  't,,,,,,,,,,,,,,,,,,,,,,t',
  'tttttttttttttttttttttttt',
];

// Moro lens. Gowing (GEC110 pp. 87, 90, 104): compulsory schools, the fear that
// schools would teach another religion, unpaid repair work near Parang, 1923-24.
const SCHOOL_1923 = {
  id: 'school_1923',
  headings: ['1923 — The schoolhouse roof'],
  description: 'Memory scene: a government schoolhouse near Parang in 1923. Men are repairing the roof while a school official watches.',
  rows: SCHOOL_ROWS,
  start: { x: 2, y: 6, dir: 'right' },
  entities: [
    { id: 'official', name: 'School official', x: 11, y: 3, dir: 'down', palette: 'official', targets: ['official'] },
    { id: 'worker_a', name: 'Worker', x: 17, y: 3, dir: 'up', palette: 'villager_a', targets: ['workers'] },
    { id: 'worker_b', name: 'Worker', x: 20, y: 3, dir: 'left', palette: 'villager_b', targets: ['workers'] },
    { id: 'child', name: 'Child', x: 5, y: 5, dir: 'up', palette: 'student', targets: ['children'] },
  ],
  tileTargets: { N: 'school', H: 'roof', c: 'materials', f: 'fence' },
  // The roof can only be reached from the grass at its ends. Pin the "!" and
  // "Go there" to its left end; centred, the "!" sat over the door (issue #75).
  spots: { roof: [7, 1] },
  labels: { official: 'the school official', workers: 'the workers', children: 'the child', school: 'the schoolhouse', roof: 'the schoolhouse roof', materials: 'the building materials', fence: 'the fence' },
  visit: { target: 'roof', hint: 'Look at the schoolhouse roof.' },
  examine: {
    roof: { text: 'The roof leaks. The men were told to repair it. No one said who would pay them.' },
    official: { speaker: 'School official', text: 'Attendance is required. The report must show the numbers.' },
    workers: { speaker: 'Worker', text: 'We fix the school roof while our own fields wait.' },
    children: { speaker: 'Child', text: 'Will the school teach us another religion?' },
    school: { text: 'A government schoolhouse. Under American rule, attendance was made compulsory.' },
    materials: { text: 'Materials for the roof repair.' },
    fence: { text: `The schoolyard fence.` },
  },
};

// Manobo lens. Rodil (GEC110 pp. 101-102): a new village with a school, every
// child required to attend, parents threatened with jail, young people hiding in
// the forest. The leader, the movement and the witness are not named or shown.
const SCHOOL_1920 = {
  id: 'school_1920',
  // Id kept as school_1920 so saves made inside the scene still load. Dated 1926 to match Rodil's 1926-1927 account.
  headings: ['1926 — The village school'],
  description: 'Memory scene: a new village school in 1926. The school official waits, a policeman stands nearby, and most of the benches are empty.',
  rows: SCHOOL_ROWS,
  start: { x: 2, y: 6, dir: 'right' },
  entities: [
    { id: 'official', name: 'School official', x: 11, y: 3, dir: 'down', palette: 'official', targets: ['official'] },
    { id: 'policeman', name: 'Policeman', x: 12, y: 5, dir: 'left', palette: 'policeman', targets: ['policeman'] },
    { id: 'parent', name: 'Parent', x: 4, y: 8, dir: 'up', palette: 'villager_c', targets: ['parents'] },
  ],
  tileTargets: { N: 'school', H: 'school', c: 'materials', f: 'fence', t: 'forest' },
  labels: { official: 'the school official', policeman: 'the policeman', parents: 'the parent', school: 'the village school', materials: 'the supplies', fence: 'the fence', forest: 'the forest' },
  visit: { target: 'school', hint: 'Walk to the village school.' },
  examine: {
    school: { text: 'The new village school. Most of its benches are empty.' },
    official: { speaker: 'School official', text: 'Every child comes to school. Young people of twenty too, starting in the first grade.' },
    policeman: { text: 'A policeman sent by the school official. He has come to ask one of the leaders why the children stay away.' },
    parents: { speaker: 'Parent', text: 'If the children do not go, they say we parents will go to jail.' },
    forest: { text: 'The young people are hiding in the forest close by. They come home at night to eat.' },
    materials: { text: 'School supplies, still in their crates.' },
    fence: { text: `The schoolyard fence.` },
  },
};

/* ---------- 1926: the town plaza (Moro lens) ---------- */

const PLAZA_1926 = {
  id: 'plaza_1926',
  headings: ['1926 — A speech in the newspaper'],
  description: 'Memory scene: a town plaza in Cotabato in 1926. People gather at a notice board where a newspaper reports a speech by Gumbay Piang.',
  rows: [
    'tttttttttttttttttttttttt',
    't,HHHH,,HHHH,,,,HHHH,,,t',
    't,hhNh,,hhhh,,,,hhhh,,,t',
    't,,:,,,,,,,,,,,,,,,,,,,t',
    't,,::::::::::::::::::,,t',
    't,,:,,,,,,b,,,,,,,,:,,,t',
    't,,:,,c,,,,,,,,,c,,:,,,t',
    't,,::::::::::::::::::,,t',
    't,,,,,,,,,,t,,,,,,,,,,,t',
    't,,,,,,,,,,,,,,,,,,,,,,t',
    'tttttttttttttttttttttttt',
  ],
  start: { x: 3, y: 3, dir: 'down' },
  entities: [
    { id: 'vendor', name: 'Newspaper seller', x: 11, y: 5, dir: 'left', palette: 'student', targets: ['vendor'] },
    { id: 'reader_a', name: 'Townsperson', x: 9, y: 6, dir: 'up', palette: 'villager_a', targets: ['readers'] },
    { id: 'reader_b', name: 'Townsperson', x: 12, y: 6, dir: 'up', palette: 'elder', targets: ['readers'] },
    { id: 'official', name: 'Official', x: 15, y: 3, dir: 'down', palette: 'official', targets: ['official'] },
  ],
  tileTargets: { b: 'newspaper', N: 'office', c: 'market' },
  labels: { newspaper: 'the newspaper on the board', office: 'the provincial office', market: 'the market stalls', vendor: 'the newspaper seller', readers: 'the townspeople', official: 'the official' },
  visit: { target: 'newspaper', hint: 'Read the newspaper on the board.' },
  examine: {
    // TODO(research): check the Gumbay Piang paraphrase against the original 1926 speech.
    newspaper: { text: 'A report of a 1926 speech by Gumbay Piang, son of Datu Piang. Paraphrase: he warned that many Christian Filipino officials wanted to erase Moro ways, and wanted Mindanao\'s land for their own growth. (Paraphrased from a historian\'s account.)' },
    office: { text: 'The provincial office. Since the Jones Law of 1916, more and more of the officials here are Christian Filipinos.' },
    official: { speaker: 'Official', text: 'The law says independence will come. Until then, this office has work to do.' },
    readers: { speaker: 'Townsperson', text: 'Some datus will sign a petition to stay under American rule. Others work with the new officials. My family argues about it every night.' },
    vendor: { speaker: 'Newspaper seller', text: 'Newspaper! Datu Piang\'s son speaks out!' },
    market: { text: `Market stalls. Today everyone is talking about the same speech.` },
  },
};

/* ---------- 1934 and 1935: the polling place (one layout, two scenes) ---------- */

const POLLS_ROWS = [
  'tttttttttttttttttttttttt',
  't,,,,,HHHHHHHH,,,,,,,,,t',
  't,,,,,hhhNhhhh,,,b,,b,,t',
  't,,,,,,,,:,,,,,,,,,,,,,t',
  't,,,,,,,v:v,,,,,,,,,,,,t',
  't,::::::::::::::::::::,t',
  't,,,,,,,,,,,,,,,,,,,,,,t',
  't,,t,,,,,,,,,,,,,,,t,,,t',
  't,,,,,,,,,,,,,,,,,,,,,,t',
  't,,,,,,,,,,,,,,,,,,,,,,t',
  'tttttttttttttttttttttttt',
];

const POLLS_ENTITIES = [
  { id: 'clerk', name: 'Clerk', x: 11, y: 4, dir: 'left', palette: 'clerk', targets: ['clerk'] },
  { id: 'voter_a', name: 'Voter', x: 5, y: 6, dir: 'up', palette: 'villager_a', targets: ['voters'] },
  { id: 'voter_b', name: 'Voter', x: 6, y: 6, dir: 'up', palette: 'elder', targets: ['voters'] },
  { id: 'voter_c', name: 'Voter', x: 7, y: 6, dir: 'up', palette: 'villager_b', targets: ['voters'] },
];

const POLLS_LABELS = { clerk: 'the clerk', voters: 'the voters', ballot: 'the ballot table', notice: 'the notice board', hall: 'the polling place' };

// Gowing (GEC110 pp. 105-106): the July 1934 delegate election; Cotabato's delegates.
const POLLS_1934 = {
  id: 'polls_1934',
  headings: ['1934 — A first ballot'],
  description: 'Memory scene: a polling place in Cotabato in July 1934, when voters chose delegates to write a constitution.',
  rows: POLLS_ROWS,
  start: { x: 2, y: 5, dir: 'right' },
  entities: POLLS_ENTITIES,
  tileTargets: { v: 'ballot', b: 'notice', N: 'hall' },
  labels: POLLS_LABELS,
  visit: { target: 'notice', hint: 'Read the notice board.' },
  examine: {
    notice: { text: 'Results, July 1934. Delegates for Cotabato to the Constitutional Convention: Datu Minandang Piang and Datu Blah Sinsuat. Historians describe this as the first time Moros joined a nationwide vote.' },
    ballot: { text: 'Ballots for the delegates who will write a constitution for the coming Commonwealth.' },
    clerk: { speaker: 'Clerk', text: 'Delegates today. They will write the constitution.' },
    voters: { speaker: 'Voters', text: 'One voter: The first time we vote with the whole country.\nAnother voter: Or the first time they count us.' },
    hall: { text: `A polling place.` },
  },
};

// Gowing (GEC110 p. 107): the September 1935 Assembly vote in Cotabato; Arabic
// literacy and the convention's suffrage debate.
const POLLS_1935 = {
  id: 'polls_1935',
  headings: ['1935 — The second vote'],
  description: 'Memory scene: the same polling place in September 1935, when voters chose members of the National Assembly.',
  rows: POLLS_ROWS,
  start: { x: 2, y: 5, dir: 'right' },
  entities: POLLS_ENTITIES,
  tileTargets: { v: 'ballot', b: 'notice', N: 'hall' },
  labels: POLLS_LABELS,
  visit: { target: 'notice', hint: 'Read the notice board.' },
  examine: {
    notice: { text: 'Results, September 1935. National Assembly, Cotabato: Datu Sinsuat Balabaran is elected. Datu Minandang Piang, a delegate to the convention, loses.' },
    ballot: { text: 'A sample ballot. In the margin, someone has practiced writing a name in Arabic script.' },
    clerk: { speaker: 'Clerk', text: 'Members of the new National Assembly today.' },
    voters: { speaker: 'Voters', text: 'One voter: My cousin voted for the man who will speak for us in Manila.\nAnother voter: Mine voted for the man who knows Manila.' },
    hall: { text: `A polling place.` },
  },
};

/* ---------- 1938: new settlers in the valley (both lenses) ---------- */

const VALLEY_1938 = {
  id: 'valley_1938',
  headings: ['1938 — New settlers in the valley'],
  description: 'Memory scene: a valley in Cotabato in 1938. A truck brings settler families along a new road while surveyors mark lots near old fields.',
  rows: [
    'ttttttttttttttttttttAAAt',
    't,,,,,,,,,,,,,,,,,,,,,,t',
    't,rrrrrr,,,,j,,,j,,,,,,t',
    't,rrrrrr,,,,,,,,,,,,,,,t',
    't,,,,,,,,,,,,,,,,,,,,,,t',
    '::::::::::::::::::::::::',
    't,,,,,,,,uu,,,,,b,,,,,,t',
    't,HHH,,,,,,,,,,,,,,HHH,t',
    't,hnh,,,,,,,,,,,,,,hnh,t',
    't,,,,,,,,,,,,,,,,,,,,,,t',
    'tttttttttttttttttttttttt',
  ],
  start: { x: 1, y: 5, dir: 'right' },
  entities: [
    { id: 'surveyor_a', name: 'Surveyor', x: 13, y: 2, dir: 'left', palette: 'surveyor', targets: ['surveyors'] },
    { id: 'surveyor_b', name: 'Surveyor', x: 17, y: 3, dir: 'up', palette: 'surveyor', targets: ['surveyors'] },
    { id: 'settler_a', name: 'Settler', x: 11, y: 6, dir: 'left', palette: 'settler', targets: ['settlers'] },
    { id: 'settler_b', name: 'Settler', x: 12, y: 6, dir: 'left', palette: 'villager_c', targets: ['settlers'] },
    { id: 'farmer', name: 'Farmer', x: 5, y: 4, dir: 'right', palette: 'villager_a', targets: ['farmer'] },
  ],
  tileTargets: { j: 'poles', u: 'truck', b: 'notice', r: 'fields', A: 'hills', n: 'house' },
  labels: { surveyors: 'the surveyors', settlers: 'the settlers', farmer: 'the farmer', poles: 'the survey poles', truck: 'the truck', notice: 'the notice board', fields: 'the fields', hills: 'the hills', house: 'the house' },
  visit: { target: 'surveyors', hint: 'Walk to the surveyors.' },
  examine: {
    surveyors: { speaker: 'Surveyor', text: 'We mark the lots along the new road. Who farmed here before is not on our list.' },
    poles: { text: 'Survey poles. The lines run straight across ground that families already use.' },
    truck: { text: 'A truck along the new road, loaded with families and their things.' },
    settlers: { speaker: 'Settler', text: 'We paid our own way here. The road is new. The land office is far away.' },
    notice: { text: 'Paraphrase of President Manuel L. Quezon\'s address to the National Assembly, June 16, 1936: the time has come to settle and develop Mindanao, and to bring families from the crowded provinces of Luzon and the Visayas.' },
    farmer: { speaker: 'Farmer', text: 'They measure our fields. Nobody asked the datu.' },
    fields: { text: 'Fields everyone knows belong to the families who work them. Few of those families have a title on paper.' },
    hills: { text: 'The uplands. An elder will remember surveyors coming with chains and poles.' },
    house: { text: `A house by the road.` },
  },
};

/* ---------- 1942: Cotabato town under occupation (both lenses) ---------- */

const TOWN_1942 = {
  id: 'town_1942',
  headings: ['1942 — Leaving home'],
  description: 'Memory scene: Cotabato town at night in 1942. Shutters are closed, the market is half empty, and a road leads inland to the forest.',
  rows: [
    'tttttttttttttttttttttttt',
    't,HHH,HHH,,,,,,,,,,,FFFF',
    't,hnh,hhh,,,cc,,,,,,,FFF',
    't,,:,,,,,,,,,,,,,,,,,,FF',
    't,,::::::::::::::::::::F',
    't,,,,,,,,,,b,,,,,,,,,,FF',
    't,HHH,HHH,,,,,,,,,,t,FFF',
    't,hhh,hnh,,,,,,,,,,,,FFF',
    't,,,,,,,,,,,,,,,,,,,,,FF',
    '~~~~~~~~~~~~~~~~~~~FFFFF',
    '~~~~~~~~~~~~~~~~~~~~~FFF',
  ],
  start: { x: 3, y: 3, dir: 'down' },
  entities: [
    { id: 'townsperson', name: 'Neighbor', x: 10, y: 3, dir: 'left', palette: 'elder', targets: ['townspeople'] },
    { id: 'family_a', name: 'Neighbor', x: 16, y: 3, dir: 'right', palette: 'villager_b', targets: ['family'] },
    { id: 'family_b', name: 'Neighbor', x: 17, y: 3, dir: 'right', palette: 'student', targets: ['family'] },
  ],
  tileTargets: { F: 'inland', b: 'notice', c: 'market', n: 'house', '~': 'river' },
  // The forest where the road ends: the "!" and "Go there" point here, so the player stands on the road.
  spots: { inland: [23, 4] },
  labels: { inland: 'the road inland', notice: 'the notice', market: 'the market', house: 'the house', river: 'the river', townspeople: 'the neighbor', family: 'the family leaving' },
  visit: { target: 'inland', hint: 'Walk to the road inland.' },
  examine: {
    inland: { text: 'The road leads inland. The occupiers hold Cotabato town and the farm settlements in the south. The interior is beyond their reach. Guerrilla forces of Muslims and Christians, organized by Datu Salipada Pendatun and his brother-in-law Datu Udtog Matalam, hold it.' },
    notice: { text: 'A notice from the new authorities. People read it quickly and walk on.' },
    market: { text: 'The market is half empty. People buy what they can and go home early.' },
    house: { text: `Shutters closed, even in the daytime.` },
    river: { text: 'The river. Few boats go out now.' },
    townspeople: { speaker: 'Neighbor', text: 'Keep your head down and your voice low.' },
    family: { speaker: 'Neighbor', text: 'We are going inland, to relatives. Send word when you can.' },
  },
};

/* ---------- 1945: the walk home (both lenses) ---------- */

const HOME_1945 = {
  id: 'home_1945',
  headings: ['1945'],
  description: 'Memory scene: the road home in 1945. Families return to their houses and fields after the occupation.',
  rows: [
    'tttttttttttttttttttttttt',
    't,,,,,,,,,,,,,,,,,,,,,,t',
    't,HHH,,,,,,,,,,,,,HHH,,t',
    't,hnh,,,,,b,,,,,,,hnh,,t',
    't,,:,,,,,,,,,,,,,,,:,,,t',
    '::::::::::::::::::::::::',
    't,,,,,,,,,,,,,,,,,,,,,,t',
    't,rrrrr,,,,,,,,,rrrrr,,t',
    't,rrrrr,,,,t,,,,rrrrr,,t',
    't,,,,,,,,,,,,,,,,,,,,,,t',
    'tttttttttttttttttttttttt',
  ],
  start: { x: 1, y: 5, dir: 'right' },
  entities: [
    { id: 'walker_a', name: 'Neighbor', x: 8, y: 6, dir: 'right', palette: 'villager_a', targets: ['walkers'] },
    { id: 'walker_b', name: 'Neighbor', x: 9, y: 6, dir: 'right', palette: 'elder_b', targets: ['walkers'] },
    { id: 'relative', name: 'Relative', x: 4, y: 4, dir: 'down', palette: 'villager_c', targets: ['relative'] },
  ],
  tileTargets: { n: 'home', b: 'notice', r: 'fields' },
  // Two houses share the `home` door tile, so pin the "!" and "Go there" to the
  // left one; without this the "!" lands midway, by the notice board (issue #74).
  spots: { home: [3, 3] },
  labels: { home: 'home', notice: 'the notice board', fields: 'the fields', walkers: 'the neighbors', relative: 'the relative' },
  visit: { target: 'home', hint: 'Walk home.' },
  examine: {
    home: { text: 'The house is still standing. Inside, it smells of rain and dust.' },
    notice: { text: 'Notice: Datu Salipada Pendatun, who organized guerrilla forces in Cotabato during the war, is appointed governor of the province.' },
    fields: { text: 'Fields left untended for years. They will need clearing before anyone can plant.' },
    walkers: { speaker: 'Neighbor', text: 'We are counting who came back.' },
    relative: { speaker: 'Relative', text: 'Back pay for the guerrillas will come later. Some want to use it for the pilgrimage to Mecca.' },
  },
};

export const SCENES = [RIVER_1899, COLONY_1914, SCHOOL_1923, SCHOOL_1920, PLAZA_1926, POLLS_1934, POLLS_1935, VALLEY_1938, TOWN_1942, HOME_1945];

const BY_HEADING = new Map(SCENES.flatMap((scene) => scene.headings.map((h) => [h.trim(), scene])));

/** The scene for an ink heading, or null if that heading plays in the archive. */
export function sceneForHeading(text) {
  return BY_HEADING.get(String(text ?? '').trim()) ?? null;
}

export function sceneById(id) {
  return SCENES.find((s) => s.id === id) ?? null;
}
