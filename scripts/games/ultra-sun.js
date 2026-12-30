import { evolved } from './entries.js';
import sun, { alolaForms, cap, eastSea, islandScan } from './sun.js';

const [US, UM] = ['ultra-sun', 'ultra-moon'];
const starter = {
  locations: [{ where: 'Route 1', how: 'Starter from Professor Kukui' }],
  note: 'Each game gives one of the three. The third takes another save, then breed.',
};
const fossil = (name, only) => ({
  only,
  locations: [
    {
      where: 'Konikoni City',
      how: `${name} Fossil from the fossil seller, revived on Route 8`,
    },
  ],
});
const wormhole = (where, only) => ({
  only,
  locations: [{ where, how: 'Through a white Ultra Wormhole' }],
});
const HALL_OF_FAME = 'after the Hall of Fame';
const after = (where) => ({
  locations: [{ where, how: `Static encounter ${HALL_OF_FAME}` }],
});
const COSMOG = 'Each game has only one Cosmog, so the two of them take both.';
const ONE_EACH = 'Each game has only one, so the line takes both.';

const SPECIAL = {
  rowlet: starter,
  litten: starter,
  popplio: starter,
  omanyte: fossil('Helix', US),
  anorith: fossil('Claw', US),
  cranidos: fossil('Skull', US),
  tirtouga: fossil('Cover', US),
  tyrunt: fossil('Jaw', US),
  kabuto: fossil('Dome', UM),
  lileep: fossil('Root', UM),
  shieldon: fossil('Armor', UM),
  archen: fossil('Plume', UM),
  amaura: fossil('Sail', UM),
  aerodactyl: {
    locations: [{ where: 'Seafolk Village', how: 'Gift, Lv. 40' }],
  },
  porygon: {
    locations: [
      {
        where: 'Route 15',
        how: 'Gift at the Aether House, after the Team Rainbow Rocket story',
      },
    ],
  },
  lycanroc: {
    how: 'During the day',
    evolution: 'Evolve Rockruff at level 25 during the day in Ultra Sun',
  },
  gastrodon: eastSea('gastrodon'),
  shellos: {
    ...eastSea('shellos'),
    locations: [{ where: 'Pokémon Nursery', how: 'Breed Gastrodon' }],
  },
  pikachu: {
    locations: [
      {
        where: 'Heahea City',
        how: 'Gift that knows Surf, after a record on every Mantine Surf beach',
      },
    ],
  },
  milotic: {
    evolution: 'Evolve Feebas by trading it while it holds a Prism Scale',
  },
  'type-null': {
    locations: [
      { where: 'Ancient Poni Path', how: `Gift from Wicke, ${HALL_OF_FAME}` },
    ],
    note: ONE_EACH,
  },
  'tapu-koko': after('Ruins of Conflict'),
  'tapu-lele': after('Ruins of Life'),
  'tapu-bulu': after('Ruins of Abundance'),
  'tapu-fini': after('Ruins of Hope'),
  cosmog: {
    locations: [
      {
        where: 'Lake of the Sunne or Moone',
        how: `Requires Solgaleo or Lunala in the party, ${HALL_OF_FAME}`,
      },
    ],
    note: COSMOG,
  },
  cosmoem: { note: COSMOG },
  solgaleo: {
    only: US,
    locations: [
      { where: 'Mahalo Trail', how: 'After the Hall of Fame (only one)' },
    ],
  },
  lunala: {
    only: UM,
    locations: [
      { where: 'Mahalo Trail', how: 'After the Hall of Fame (only one)' },
    ],
  },
  nihilego: wormhole('Ultra Deep Sea'),
  buzzwole: wormhole('Ultra Jungle', US),
  pheromosa: wormhole('Ultra Desert', UM),
  xurkitree: wormhole('Ultra Plant'),
  celesteela: wormhole('Ultra Crater', UM),
  kartana: wormhole('Ultra Forest', US),
  guzzlord: wormhole('Ultra Ruin'),
  poipole: {
    locations: [{ where: 'Ultra Megalopolis', how: 'Gift during the story' }],
    note: ONE_EACH,
  },
  naganadel: { note: ONE_EACH },
  blacephalon: { only: US, ...after('Poni Grove') },
  stakataka: { only: UM, ...after('Poni Grove') },
  necrozma: {
    locations: [{ where: 'Mount Lanakila', how: 'Static encounter' }],
  },
  zygarde: after('Resolution Cave'),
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
  zeraora: {
    source: 'event',
    locations: [
      {
        where: 'Nintendo events in 2018 and 2019',
        how: 'Given out in shops or online',
      },
    ],
  },
};

// One a day on each island from Sunday to Saturday
const ISLAND_SCAN = [
  // Melemele Island
  ['charmander', 12, 'Route 3'],
  ['squirtle', 12, 'Seaward Cave'],
  ['onix', 14, 'Ten Carat Hill'],
  ['horsea', 18, "Kala'e Bay"],
  ['scatterbug', 9, "Hau'oli City"],
  ['bulbasaur', 10, 'Route 2'],
  ['litwick', 9, "Hau'oli Cemetery"],
  // Akala Island
  ['ralts', 17, 'Route 6'],
  ['spheal', 19, 'Route 7'],
  ['combusken', 20, 'Route 8'],
  ['honedge', 24, 'Akala Outskirts'],
  ['beedrill', 14, 'Route 4'],
  ['grovyle', 16, 'Route 5'],
  ['marshtomp', 17, 'Brooklet Hill'],
  // Ula'ula Island
  ['rhyhorn', 32, 'Blush Mountain'],
  ['swinub', 33, 'Tapu Village'],
  ['prinplup', 35, 'Route 16'],
  ['grotle', 36, "Ula'ula Meadow"],
  ['pidgeot', 29, 'Route 10'],
  ['monferno', 29, 'Route 11'],
  ['axew', 30, 'Mount Hokulani'],
  // Poni Island
  ['eelektross', 55, 'Poni Grove'],
  ['aggron', 57, 'Poni Plains'],
  ['rotom', 61, 'Poni Gauntlet'],
  ['leavanny', 57, 'Poni Meadow'],
  ['chesnaught', 45, 'Exeggutor Island'],
  ['greninja', 44, 'Poni Wilds'],
  ['delphox', 44, 'Ancient Poni Path'],
];
// Colour of the Ultra Wormhole, the only game it is in, and who has to come along
const WORMHOLES = {
  red: [
    ['articuno'],
    ['zapdos'],
    ['moltres'],
    ['ho-oh', US],
    ['rayquaza', null, 'Kyogre and Groudon'],
    ['cresselia'],
    ['tornadus', US],
    ['thundurus', UM],
    ['landorus', null, 'Tornadus and Thundurus'],
    ['yveltal', UM],
    ['swellow'],
    ['altaria'],
    ['yanmega'],
    ['sigilyph'],
    ['swanna'],
  ],
  blue: [
    ['suicune', null, 'Raikou and Entei'],
    ['lugia', UM],
    ['latias', UM],
    ['latios', US],
    ['kyogre', UM],
    ['uxie'],
    ['mesprit'],
    ['azelf'],
    ['kyurem', null, 'Reshiram and Zekrom'],
    ['quagsire'],
    ['lombre'],
    ['floatzel'],
    ['stunfisk'],
    ['barbaracle'],
  ],
  green: [
    ['mewtwo'],
    ['raikou', US],
    ['entei', UM],
    ['dialga', US],
    ['cobalion'],
    ['terrakion'],
    ['virizion'],
    ['reshiram', US],
    ['zekrom', UM],
    ['xerneas', US],
    ['nuzleaf'],
    ['grumpig'],
    ['drapion'],
    ['audino'],
    ['heliolisk'],
  ],
  yellow: [
    ['regirock'],
    ['regice'],
    ['registeel'],
    ['groudon', US],
    ['palkia', UM],
    ['heatran', US],
    ['regigigas', UM],
    ['giratina', null, 'Dialga and Palkia'],
    ['magcargo'],
    ['medicham'],
    ['hippowdon'],
    ['abomasnow'],
    ['crustle'],
  ],
};
/** Box of two colours of Ultra Wormholes with numbers from the first one. */
const wormholes = (first, colours) => ({
  title: `${colours.join(' and ')} Ultra Wormholes`,
  entries: colours
    .flatMap((colour) =>
      WORMHOLES[colour.toLowerCase()].map((entry) => [colour, ...entry]),
    )
    .map(([colour, species, only, company], i) => ({
      no: first + i,
      species,
      only,
      level: 60,
      where: 'Ultra Space Wilds',
      how: `Through a ${colour.toLowerCase()} Ultra Wormhole${company ? `, requires ${company} in the party` : ''}`,
    })),
});

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  islandScan(ISLAND_SCAN),
  wormholes(1051, ['Red', 'Blue']),
  wormholes(1081, ['Green', 'Yellow']),
  {
    title: 'In-game events',
    entries: [
      {
        no: 1041,
        species: 'electrode',
        level: 60,
        where: "Team Rocket's Castle",
        how: 'Disguised as an item on the floor, after the Hall of Fame',
      },
    ],
  },
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'hawlucha',
        kind: 'trade',
        where: 'Route 2',
        how: 'Trade a Spearow for Cha, in the Pokémon Center',
      },
      {
        no: 1002,
        species: 'noibat',
        kind: 'trade',
        where: 'Route 5',
        how: 'Trade a Lillipup for Noinoi, in the Pokémon Center',
      },
      {
        no: 1003,
        species: 'barboach',
        kind: 'trade',
        where: 'Royal Avenue',
        how: 'Trade a Tentacool for Babo',
      },
      {
        no: 1004,
        species: 'arbok',
        kind: 'trade',
        where: 'Route 8',
        how: 'Trade a Trumbeak for Arbo, in the Pokémon Center',
      },
      {
        no: 1005,
        species: 'trevenant',
        kind: 'trade',
        where: 'Tapu Village',
        how: 'Trade a Phantump for Tumptump, in the Pokémon Center',
        note: 'Tumptump is a Phantump that evolves as soon as it is traded.',
      },
      {
        no: 1006,
        species: 'shellos',
        kind: 'trade',
        where: 'Seafolk Village',
        how: 'Trade a Granbull for Solle',
        note: 'It is the pink one of the West Sea.',
      },
      {
        no: 1007,
        species: 'tauros',
        kind: 'trade',
        where: 'Poni Gauntlet',
        how: 'Trade a Bewear for Professor',
      },
    ],
  },
  {
    title: 'Other forms',
    entries: [
      ...alolaForms(
        1116,
        'Ultra Moon',
        63,
        'Gift from Dexio, after catching the one in Resolution Cave',
      ),
      {
        ...evolved(
          1121,
          'lycanroc',
          'dusk',
          'Dusk Form',
          'Evolve Rockruff with Own Tempo at level 25 between 5 and 6 p.m.',
          'Nintendo gave out this Rockruff online from November 2017 to January 2018.',
        ),
        event: true,
      },
    ],
  },
  {
    title: 'Pikachu in a cap',
    entries: [
      cap(1109, 'Original', 1),
      cap(1110, 'Hoenn', 6),
      cap(1111, 'Sinnoh', 9),
      cap(1112, 'Unova', 13),
      cap(1113, 'Kalos', 17),
      cap(1114, 'Alola', 19),
      {
        ...cap(1115, 'Partner', 21),
        where: 'Pikachu Valley',
        how: 'From a deliveryman, requires its QR Code',
      },
    ],
  },
];

export default {
  ...sun,
  game: US,
  name: 'Ultra Sun and Ultra Moon',
  versions: [US, UM],
  versionGroup: 'ultra-sun-ultra-moon',
  pokedex: 'updated-alola',
  // Totem-sized gifts look the same in a box
  skip: (area, methods) =>
    area.startsWith('heahea-beach') || sun.skip(area, methods),
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
