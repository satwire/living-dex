import { evolved, look } from './entries.js';

const choice = (where, how) => ({
  locations: [{ where, how }],
  note: 'Each game gives one of the three. The third takes another save, then breed.',
});
const kalos = choice(
  'Aquacorde Town',
  'Starter from Professor Sycamore, handed over by friends',
);
const kanto = choice('Lumiose City', 'Gift from Professor Sycamore');
const fossil = (name) => ({
  source: 'pick',
  locations: [
    {
      where: 'Glittering Cave',
      how: `${name} Fossil, revived in Ambrette Town`,
    },
  ],
  note: 'Each game gives only one of the two fossils, so take the other in the second game.',
});
const bird = (starter) => ({
  source: 'choice',
  locations: [
    {
      where: "Sea Spirit's Den",
      how: 'After chasing it around Kalos (only one)',
    },
  ],
  note: `Which bird comes depends on the starter: this one comes with ${starter}. Each game has only one.`,
});
const event = (years) => ({
  source: 'event',
  locations: [
    {
      where: `Nintendo events in ${years}`,
      how: 'Given out in shops or online',
    },
  ],
});

const incense = (parent, name) => ({
  locations: [
    { where: 'Day Care', how: `Breed ${parent} holding ${name} Incense` },
  ],
});

const SPECIAL = {
  chespin: kalos,
  fennekin: kalos,
  froakie: kalos,
  bulbasaur: kanto,
  charmander: kanto,
  squirtle: kanto,
  tyrunt: fossil('Jaw'),
  tyrantrum: { source: 'pick' },
  amaura: fossil('Sail'),
  aurorus: { source: 'pick' },
  aerodactyl: {
    locations: [
      {
        where: 'Glittering Cave',
        how: 'Old Amber from Rock Smash, revived in Ambrette Town',
      },
    ],
  },
  articuno: bird('Chespin'),
  zapdos: bird('Fennekin'),
  moltres: bird('Froakie'),
  snorlax: {
    locations: [{ where: 'Route 7', how: 'Asleep, requires the Poké Flute' }],
  },
  // The other colors have their own box
  flabebe: { locations: [{ where: 'Route 4', how: 'Red flowers' }] },
  vivillon: {
    note: 'This is the Meadow Pattern, from a 3DS set to most of France or northern Italy.',
  },
  munchlax: incense('Snorlax', 'Full'),
  wynaut: incense('Wobbuffet', 'Lax'),
  bonsly: incense('Sudowoodo', 'Rock'),
  mewtwo: {
    locations: [
      {
        where: 'Pokémon Village',
        how: 'Unknown Dungeon, after the Hall of Fame (only one)',
      },
    ],
  },
  diancie: event('2014 and 2015'),
  hoopa: event('2015 and 2016'),
  volcanion: event('2016'),
};

// Never reuse or change a number because progress is saved under it
const shauna = (no, species, name) => ({
  no,
  species,
  kind: 'trade',
  source: 'choice',
  where: 'Vaniville Town',
  how: `Trade any Pokémon with Shauna for ${name}, after the Hall of Fame`,
  note: 'Which of the three Shauna has depends on the starter.',
});
// Pokémon outside the Kalos dex by the type of a Friend Safari
const SAFARI_1 = {
  normal: 'aipom lillipup',
  fire: 'growlithe ponyta magmar',
  fighting: 'mankey',
  water: 'krabby',
  grass: 'tangela sunkern',
  poison: 'cascoon',
  ground: 'phanpy',
  psychic: 'drowzee munna',
  bug: 'paras',
  dark: 'nuzleaf vullaby',
  ice: 'snorunt spheal',
  fairy: 'togepi',
};
const SAFARI_2 = {
  normal: 'minccino',
  fire: 'larvesta',
  grass: 'swadloon petilil sawsbuck',
  electric: 'electabuzz',
  poison: 'venomoth',
  ground: 'camerupt',
  flying: 'tranquill',
  bug: 'beautifly',
  dark: 'cacturne',
  steel: 'forretress metang klang',
};
const SAFARI_3 = {
  normal: 'chansey',
  fire: 'ninetales',
  fighting: 'tyrogue breloom',
  grass: 'maractus',
  electric: 'luxio zebstrika galvantula',
  poison: 'muk',
  ground: 'gastrodon palpitoad',
  flying: 'tropius rufflet',
  psychic: 'xatu girafarig',
  ghost: 'dusclops spiritomb',
  ice: 'dewgong',
  steel: 'bronzong excadrill',
  fairy: 'clefairy',
};
/** Slot of the Friend Safari with numbers that count up. */
const safari = (first, types, note) =>
  Object.entries(types)
    .flatMap(([type, names]) => names.split(' ').map((name) => [type, name]))
    .map(([type, species], i) => ({
      no: first + i,
      species,
      kind: 'wild',
      level: 30,
      where: 'Friend Safari',
      how: `${type[0].toUpperCase()}${type.slice(1)}-type Safari, after the Hall of Fame`,
      note,
    }));
const CODE =
  'The type and the Pokémon of each Safari depend on the friend code of a friend on the 3DS.';
/** Pokémon revived from a fossil. */
const revived = (no, species, name, only) => ({
  no,
  species,
  only,
  kind: 'fossil',
  level: 20,
  where: 'Glittering Cave',
  how: `${name} from Rock Smash after the Hall of Fame, revived in Ambrette Town`,
});
// Where a 3DS has to be set to for each pattern
const PATTERNS = {
  'icy-snow': 'northern Canada, Finland, or the far north of Russia',
  polar: 'Alaska, most of Canada, or the northeastern United States',
  tundra: 'Iceland, Norway, or Hokkaido',
  continental: 'Germany, Poland, South Korea, or central China',
  garden: 'the United Kingdom, Ireland, or New Zealand',
  elegant: 'most of Japan',
  modern: 'the central or southeastern United States',
  marine: 'Spain, Portugal, southern Italy, or Chile',
  archipelago: 'Puerto Rico, Haiti, or the Dominican Republic',
  'high-plains': 'the western United States or northern Mexico',
  sandstorm: 'Saudi Arabia or the United Arab Emirates',
  river: 'most of Australia or South Africa',
  monsoon: 'India, Hong Kong, Taiwan, or Okinawa',
  savanna: 'most of Brazil, Bolivia, Paraguay, or Uruguay',
  sun: 'southern Mexico, Guatemala, or Honduras',
  ocean: 'Hawaii or Réunion',
  jungle: 'Malaysia, Singapore, Colombia, or Costa Rica',
};
/** Words with capitals like "High Plains". */
const words = (slug) =>
  slug
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');
/** Vivillon in a pattern that Nintendo gave out. */
const given = (no, form, name, how) =>
  look(no, 'vivillon', form, `${name} Pattern`, {
    event: true,
    kind: 'gift',
    level: 12,
    where: 'Nintendo events in 2014',
    how,
  });
/** Flabébé and what it evolves into with flowers of each color. */
const flowers = (first) => {
  const at = (color) =>
    ({
      yellow: [
        { where: 'Route 4', how: 'Yellow flowers' },
        { where: 'Route 7', how: 'Yellow flowers' },
      ],
      blue: [{ where: 'Route 7', how: 'Purple flowers' }],
    })[color] ?? [
      { where: 'Route 4', how: 'Red or yellow flowers' },
      { where: 'Route 7', how: 'Yellow or purple flowers' },
    ];
  const colors = ['yellow', 'orange', 'blue', 'white'];
  return [
    ...colors.map((color) => ['flabebe', color, { locations: at(color) }]),
    ...colors.map((color) => [
      'floette',
      color,
      {
        kind: 'evolution',
        evolution: `Evolve Flabébé (${words(color)} Flower) at level 19`,
      },
    ]),
    ...colors.map((color) => [
      'florges',
      color,
      {
        kind: 'evolution',
        evolution: `Evolve Floette (${words(color)} Flower) with a Shiny Stone`,
      },
    ]),
  ].map(([species, color, more], i) =>
    look(first + i, species, color, `${words(color)} Flower`, more),
  );
};
const SIZES = ['small', 'large', 'super'];

const EXTRA_BOXES = [
  // The order in each list must stay because the numbers count up
  {
    title: 'Friend Safari, first slot',
    entries: safari(1010, SAFARI_1, CODE),
  },
  {
    title: 'Friend Safari, second slot',
    entries: safari(1029, SAFARI_2, CODE),
  },
  {
    title: 'Friend Safari, third slot',
    entries: safari(
      1043,
      SAFARI_3,
      `${CODE} The third Pokémon only comes after that friend beat the game and played at the same time.`,
    ),
  },
  {
    title: 'Fossils',
    entries: [
      revived(1064, 'omanyte', 'Helix Fossil', 'y'),
      revived(1065, 'kabuto', 'Dome Fossil', 'y'),
      revived(1066, 'lileep', 'Root Fossil', 'x'),
      revived(1067, 'anorith', 'Claw Fossil', 'x'),
      revived(1068, 'cranidos', 'Skull Fossil'),
      revived(1069, 'shieldon', 'Armor Fossil'),
      revived(1070, 'tirtouga', 'Cover Fossil'),
      revived(1071, 'archen', 'Plume Fossil'),
    ],
  },
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'farfetchd',
        kind: 'trade',
        where: 'Santalune City',
        how: 'Trade a Bunnelby for Quacklin’',
      },
      {
        no: 1002,
        species: 'steelix',
        kind: 'trade',
        where: 'Cyllage City',
        how: 'Trade a Luvdisc for Thumper, in the Pokémon Center',
      },
      {
        no: 1003,
        species: 'bisharp',
        kind: 'trade',
        where: 'Snowbelle City',
        how: 'Trade a Jigglypuff for Pierce',
      },
      {
        no: 1004,
        species: 'magikarp',
        kind: 'trade',
        where: 'Hotels',
        how: 'Trade a Gyarados for Carpe Diem, after a few days of talking',
      },
      {
        no: 1005,
        species: 'eevee',
        kind: 'trade',
        where: 'Hotels',
        how: 'Trade any Pokémon for Stevie, after a few days of talking',
      },
      {
        no: 1006,
        species: 'ralts',
        kind: 'trade',
        where: 'Lumiose City',
        how: 'Trade any Pokémon with Diantha in the café, after the Hall of Fame',
        note: 'It holds a Gardevoirite.',
      },
      shauna(1007, 'chespin', 'Chester'),
      shauna(1008, 'fennekin', 'Kinniekins'),
      shauna(1009, 'froakie', 'Froabble'),
    ],
  },
  {
    title: 'Vivillon',
    entries: [
      ...Object.entries(PATTERNS).map(([form, region], i) =>
        look(1072 + i, 'vivillon', form, `${words(form)} Pattern`, {
          source: 'region',
          kind: 'evolution',
          evolution: 'Evolve Spewpa at level 12',
          note: `Only from a 3DS set to ${region} at the start of the game. A traded Scatterbug or Spewpa keeps its pattern.`,
        }),
      ),
      given(
        1089,
        'fancy',
        'Fancy',
        'Given out online in July, after 100 million trades on the GTS',
      ),
      given(
        1090,
        'poke-ball',
        'Poké Ball',
        'Given out in Pokémon Centers and online from June to September',
      ),
    ],
  },
  {
    title: 'Other forms',
    entries: [
      ...flowers(1091),
      evolved(
        1103,
        'pyroar',
        'female',
        'Female',
        'Evolve a female Litleo at level 35',
      ),
      evolved(
        1104,
        'meowstic',
        'female',
        'Female',
        'Evolve a female Espurr at level 25',
      ),
      ...SIZES.map((size, i) =>
        look(1105 + i, 'pumpkaboo', size, `${words(size)} Size`),
      ),
      ...SIZES.map((size, i) =>
        evolved(
          1108 + i,
          'gourgeist',
          size,
          `${words(size)} Size`,
          `Evolve Pumpkaboo (${words(size)} Size) by trading it`,
        ),
      ),
    ],
  },
];

export default {
  game: 'x',
  name: 'X and Y',
  versions: ['x', 'y'],
  dex: 'Kalos',
  generation: 6,
  pokedex: ['kalos-central', 'kalos-coastal', 'kalos-mountain'],
  parts: {
    'kalos-central': 'Central Kalos',
    'kalos-coastal': 'Coastal Kalos',
    'kalos-mountain': 'Mountain Kalos',
  },
  starters: [
    'chespin',
    'fennekin',
    'froakie',
    'bulbasaur',
    'charmander',
    'squirtle',
  ],
  // Friend Safari depends on friend codes
  skip: (area) => area.startsWith('friend-safari'),
  late: (where) =>
    /^(Route (19|2[01])|Victory Road|Pokémon Village)/.test(where),
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
