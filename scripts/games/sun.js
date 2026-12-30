import { look } from './entries.js';

const starter = {
  locations: [{ where: 'Iki Town', how: 'Starter from Hala' }],
  note: 'Each game gives one of the three. The third takes another save, then breed.',
};
const fossil = (name, game) => ({
  only: game,
  locations: [
    {
      where: 'Konikoni City',
      how: `${name} Fossil from the fossil seller, revived on Route 8`,
    },
  ],
});
const ULTRA_BEAST = {
  how: "Looker's Ultra Beast mission, after the Hall of Fame",
};
const COSMOG = 'Each game has only one Cosmog, so the line takes both.';

// Alola only has Shellos and Gastrodon of the East Sea
export const eastSea = (species) => ({ look: `${species}-east` });

const SPECIAL = {
  rowlet: starter,
  litten: starter,
  popplio: starter,
  cranidos: fossil('Skull', 'sun'),
  tirtouga: fossil('Cover', 'sun'),
  shieldon: fossil('Armor', 'moon'),
  archen: fossil('Plume', 'moon'),
  shellos: eastSea('shellos'),
  gastrodon: eastSea('gastrodon'),
  lycanroc: {
    how: 'During the day',
    evolution: 'Evolve Rockruff at level 25 during the day in Sun',
  },
  milotic: {
    evolution: 'Evolve Feebas by trading it while it holds a Prism Scale',
  },
  'type-null': {
    locations: [{ where: 'Aether Paradise', how: 'Gift from Gladion' }],
    note: 'Each game has only one, so the line takes both.',
  },
  cosmog: {
    how: 'Gift, after the Hall of Fame',
    note: COSMOG,
  },
  cosmoem: { note: COSMOG },
  solgaleo: { only: 'sun' },
  lunala: { only: 'moon' },
  nihilego: ULTRA_BEAST,
  buzzwole: ULTRA_BEAST,
  pheromosa: ULTRA_BEAST,
  xurkitree: ULTRA_BEAST,
  celesteela: ULTRA_BEAST,
  kartana: ULTRA_BEAST,
  guzzlord: ULTRA_BEAST,
  necrozma: { how: 'After all the Ultra Beast missions (only one)' },
  zygarde: {
    locations: [
      { where: 'Route 16', how: 'Assembled from at least 50 Zygarde Cells' },
    ],
  },
  magearna: {
    source: 'event',
    locations: [
      {
        where: "Hau'oli City",
        how: 'In the shopping mall, requires its QR Code',
      },
    ],
  },
  marshadow: {
    source: 'event',
    locations: [
      { where: 'Nintendo events in 2017', how: 'Given out in shops or online' },
    ],
  },
};

const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
/** Box of the Island Scan. */
export const islandScan = (list) => ({
  title: 'Island Scan',
  entries: list.map(([species, level, where], i) => ({
    no: 1011 + i,
    species,
    level,
    where,
    how: `Island Scan on ${DAYS[i % 7]}s`,
  })),
});
// One a day on each island from Sunday to Saturday
const ISLAND_SCAN = [
  // Melemele Island
  ['cyndaquil', 12, 'Route 3'],
  ['totodile', 12, 'Seaward Cave'],
  ['deino', 13, 'Ten Carat Hill'],
  ['horsea', 18, "Kala'e Bay"],
  ['klink', 8, "Hau'oli City"],
  ['chikorita', 10, 'Route 2'],
  ['litwick', 10, "Hau'oli Cemetery"],
  // Akala Island
  ['gothita', 17, 'Route 6'],
  ['spheal', 19, 'Route 7'],
  ['luxio', 20, 'Route 8'],
  ['honedge', 23, 'Akala Outskirts'],
  ['venipede', 14, 'Route 4'],
  ['bellsprout', 16, 'Route 5'],
  ['marill', 17, 'Brooklet Hill'],
  // Ula'ula Island
  ['rhyhorn', 30, 'Blush Mountain'],
  ['swinub', 31, 'Tapu Village'],
  ['duosion', 33, 'Route 16'],
  ['roselia', 34, "Ula'ula Meadow"],
  ['staravia', 27, 'Route 10'],
  ['vigoroth', 27, 'Route 11'],
  ['axew', 28, 'Mount Hokulani'],
  // Poni Island
  ['eelektross', 55, 'Poni Grove'],
  ['conkeldurr', 57, 'Poni Plains'],
  ['togekiss', 59, 'Poni Gauntlet'],
  ['leavanny', 57, 'Poni Meadow'],
  ['serperior', 43, 'Exeggutor Island'],
  ['samurott', 43, 'Poni Wilds'],
  ['emboar', 43, 'Ancient Poni Path'],
];
/** Pikachu in a cap from the anime. */
export const cap = (no, name, level) => ({
  no,
  species: 'pikachu',
  form: `pikachu-${name.toLowerCase()}-cap`,
  name: `Pikachu (${name} Cap)`,
  formGeneration: 7,
  event: true,
  kind: 'gift',
  level,
  where: 'Nintendo events in 2017 and 2018',
  how: 'Given out online with a code',
  note: 'Pikachu in a cap cannot evolve or breed.',
});

/** Oricorio, Lycanroc, and Zygarde in their other forms. */
export const alolaForms = (first, night, level, zygarde) => [
  ...[
    ['pom-pom', 'Pom-Pom Style', 'Yellow'],
    ['pau', "Pa'u Style", 'Pink'],
    ['sensu', 'Sensu Style', 'Purple'],
  ].map(([form, label, nectar], i) =>
    look(first + i, 'oricorio', form, label, {
      note: `${nectar} Nectar gives any Oricorio this form.`,
    }),
  ),
  look(first + 3, 'lycanroc', 'midnight', 'Midnight Form', {
    when: 'at night',
    evolution: `Evolve Rockruff at level 25 at night in ${night}`,
  }),
  look(first + 4, 'zygarde', '10', '10% Forme', {
    formGeneration: 7,
    kind: 'gift',
    level,
    where: 'Route 16',
    how: zygarde,
  }),
];

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  islandScan(ISLAND_SCAN),
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'machop',
        kind: 'trade',
        where: 'Route 2',
        how: 'Trade a Spearow for Macho, in the Pokémon Center',
      },
      {
        no: 1002,
        species: 'bounsweet',
        kind: 'trade',
        where: 'Route 5',
        how: 'Trade a Lillipup for Bouncee, in the Pokémon Center',
      },
      {
        no: 1003,
        species: 'poliwhirl',
        kind: 'trade',
        where: 'Konikoni City',
        how: 'Trade a Zubat for Whirly, in the Pokémon Center',
      },
      {
        no: 1004,
        species: 'happiny',
        kind: 'trade',
        where: 'Malie City',
        how: 'Trade a Pancham for Happini, in the Sushi High Roller',
      },
      {
        no: 1005,
        species: 'golem',
        form: 'golem-alola',
        kind: 'trade',
        where: 'Tapu Village',
        how: 'Trade a Haunter for Veler, in the Pokémon Center',
        note: 'Veler is a Graveler that evolves as soon as it is traded.',
      },
      {
        no: 1006,
        species: 'steenee',
        kind: 'trade',
        where: 'Seafolk Village',
        how: 'Trade a Granbull for Stena',
      },
      {
        no: 1007,
        species: 'talonflame',
        kind: 'trade',
        where: 'Poni Gauntlet',
        how: 'Trade a Bewear for Talo',
        note: 'It has its Hidden Ability.',
      },
    ],
  },
  {
    title: 'Other forms',
    entries: alolaForms(1046, 'Moon', 30, 'Assembled from 10 Zygarde Cells'),
  },
  {
    title: 'Special Pikachu and Greninja',
    entries: [
      cap(1039, 'Original', 1),
      cap(1040, 'Hoenn', 6),
      cap(1041, 'Sinnoh', 9),
      cap(1042, 'Unova', 13),
      cap(1043, 'Kalos', 17),
      cap(1044, 'Alola', 19),
      {
        no: 1045,
        species: 'greninja',
        form: 'greninja-battle-bond',
        sprite: 'greninja-ash',
        name: 'Ash-Greninja',
        formGeneration: 7,
        source: 'special-demo',
        kind: 'gift',
        level: 36,
        where: 'Special Demo Version',
        how: 'Sent over by Professor Kukui in the demo of Sun and Moon',
        note: 'It only takes this form in battle, after it makes a Pokémon faint, and looks like any other Greninja in a box. The Nintendo eShop no longer has the demo.',
      },
    ],
  },
];

export default {
  game: 'sun',
  name: 'Sun and Moon',
  versions: ['sun', 'moon'],
  dex: 'Alola',
  generation: 7,
  pokedex: 'original-alola',
  form: 'alola',
  dayCare: 'Pokémon Nursery',
  starters: ['rowlet', 'litten', 'popplio'],
  // Poni Island and the way to the Pokémon League
  late: (where) =>
    /Poni|Seafolk|Resolution|Exeggutor Island|Lanakila/.test(where),
  // Route 14 has no grass, Tapu Village has no water, and trials allow no catching
  skip: (area, methods) => {
    const water = methods.some((m) => /surf|rod|bubbling/.test(m));
    if (area === 'alola-route-14-area') return !water;
    if (area === 'tapu-village-area') return water;
    return area.endsWith('trial-site');
  },
  // PokeAPI has one name for moving spots on land and in water
  reword: (how, { species, pokemon }) => {
    const fish =
      pokemon.types.some((t) => t.type.name === 'water') ||
      ['dratini', 'dhelmise'].includes(species.name);
    return fish
      ? how
      : how.replace('Fishing at a bubbling spot', 'Ambush from a moving spot');
  },
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
