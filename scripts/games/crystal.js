import { LETTERS, unown } from './entries.js';

const STARTER = {
  note: 'Choose one starter in Crystal. Trade for the other two from Gold or Silver, then breed.',
  locations: [{ where: 'New Bark Town', how: 'Starter from Professor Elm' }],
};
const baby = (parents) => ({
  locations: [
    {
      where: 'Day Care',
      how: `Breed ${parents}, or by luck from the Odd Egg`,
    },
  ],
});
// PokeAPI does not list the contest
const CONTEST = {
  source: 'crystal',
  locations: [
    {
      where: 'National Park',
      how: 'Bug-Catching Contest on Tuesdays, Thursdays, and Saturdays',
    },
  ],
};
const ROAMING = {
  locations: [
    {
      where: 'Roaming Johto',
      how: 'After meeting it in the Burned Tower (only one)',
    },
  ],
};
const swarm = (who) => ({
  note: `Very rare, except during a swarm. ${who} phones when there is one.`,
});
/** Places with the same way to get it. */
const at = (how, ...places) => places.map((where) => ({ where, how }));

const SPECIAL = {
  chikorita: STARTER,
  cyndaquil: STARTER,
  totodile: STARTER,
  pichu: baby('Pikachu or Raichu'),
  cleffa: baby('Clefairy or Clefable'),
  igglybuff: baby('Jigglypuff or Wigglytuff'),
  smoochum: baby('Jynx'),
  elekid: baby('Electabuzz'),
  magby: baby('Magmar'),
  togepi: {
    locations: [{ where: 'Violet City', how: "Egg from Professor Elm's aide" }],
  },
  tyrogue: {
    locations: [{ where: 'Mt. Mortar', how: 'Gift from Kiyo, after a battle' }],
    note: 'The whole family needs 4. Evolve the first one, then breed it with Ditto.',
  },
  eevee: {
    locations: [
      {
        where: 'Goldenrod City',
        how: 'Gift from Bill, after meeting him in Ecruteak City',
      },
    ],
    note: 'The whole family needs 6. Breed the first one with Ditto.',
  },
  porygon: {
    locations: [
      { where: 'Celadon City', how: 'Game Corner prize for 5,555 coins' },
    ],
  },
  aerodactyl: {
    locations: [
      { where: 'Day Care', how: 'Breed Aeroy from Route 14 with Ditto' },
    ],
  },
  scyther: CONTEST,
  pinsir: CONTEST,
  heracross: {
    note: 'About one tree in ten has it. Which ones depends on the Trainer ID.',
  },
  unown: {
    locations: [
      {
        where: 'Ruins of Alph',
        how: 'After solving a stone puzzle (any letter counts)',
      },
    ],
  },
  sudowoodo: {
    locations: [
      {
        where: 'Route 36',
        how: 'Disguised as a tree, requires the SquirtBottle',
      },
    ],
  },
  lapras: {
    locations: [{ where: 'Union Cave', how: 'Bottom floor, only on Fridays' }],
  },
  snorlax: {
    locations: [
      {
        where: 'Vermilion City',
        how: 'Asleep, requires the Poké Flute channel on the radio',
      },
    ],
  },
  raikou: ROAMING,
  entei: ROAMING,
  suicune: {
    locations: [
      {
        where: 'Tin Tower',
        how: 'Ground floor, requires the Clear Bell from the Radio Tower (only one)',
      },
    ],
  },
  lugia: {
    locations: [
      {
        where: 'Whirl Islands',
        how: 'At the bottom, requires the Silver Wing from Pewter City (only one)',
      },
    ],
  },
  'ho-oh': {
    locations: [
      { where: 'Tin Tower', how: 'Roof, requires the Rainbow Wing (only one)' },
    ],
    note: 'The Rainbow Wing comes after the Hall of Fame, once Raikou, Entei, and Suicune are all caught.',
  },
  // The event gave it out for Crystal, Gold, and Silver
  mew: {
    source: 'event',
    locations: [
      {
        where: 'Club Nintendo offices in Mexico',
        how: 'Given to readers of the magazine in 2002',
      },
    ],
  },
  celebi: {
    source: 'event',
    locations: [
      { where: 'Ilex Forest', how: 'Requires the GS Ball (only one)' },
    ],
    note: 'Nintendo only gave out the GS Ball for Japanese games. The 3DS version has it for everyone, after the Hall of Fame.',
  },

  dunsparce: swarm('Hiker Anthony on Route 33'),
  yanma: swarm('Bug Catcher Arnie on Route 35'),
  koffing: {
    locations: [
      ...at('Walking', 'Burned Tower'),
      ...at('Floor traps', 'Team Rocket HQ'),
    ],
  },
  voltorb: {
    locations: [
      ...at('Floor traps', 'Team Rocket HQ'),
      ...at('Walking', 'Route 10'),
    ],
  },

  // PokeAPI has the wrong times or places for these
  bellsprout: {
    locations: at(
      'Walking',
      'Route 31',
      'Route 32',
      'Route 36',
      'Route 44',
      'Route 24',
      'Route 25',
    ),
  },
  ledian: { locations: at('Walking in the morning', 'Route 37', 'Route 2') },
  magmar: {
    locations: at('Walking in the morning or during the day', 'Mt. Silver'),
  },
  meowth: {
    locations: at(
      'Walking at night',
      'Route 38',
      'Route 39',
      'Route 5',
      'Route 6',
      'Route 7',
      'Route 8',
      'Route 11',
    ),
  },
  noctowl: {
    locations: [
      ...at('Walking at night', 'Route 43', 'Route 38', 'Route 39', 'Route 37'),
      ...at('Shaking trees with Headbutt', 'Ilex Forest'),
      ...at('Walking at night', 'Route 26', 'Route 27', 'Route 8', 'Route 5'),
      ...at('Walking at night', 'Route 13', 'Route 14', 'Route 15', 'Route 2'),
      ...at('Walking at night', 'Route 25', 'Route 11'),
    ],
  },
  quagsire: {
    locations: [
      ...at('Walking at night', 'Union Cave'),
      ...at('Surfing', 'Ruins of Alph', 'Route 32'),
      ...at('Walking at night', 'Route 27', 'Route 26'),
      ...at('Walking at night', 'Route 13', 'Route 14', 'Route 15'),
      ...at('Surfing', 'Route 12'),
    ],
  },
  seel: {
    locations: at('Walking in the morning or during the day', 'Whirl Islands'),
  },
  smeargle: {
    locations: at('Walking in the morning or during the day', 'Ruins of Alph'),
  },
  ursaring: {
    locations: at(
      'Walking in the morning or during the day',
      'Dark Cave',
      'Mt. Silver',
    ),
  },
  wooper: {
    locations: [
      ...at('Walking at night', 'Route 32', 'Union Cave'),
      ...at('Surfing', 'Ruins of Alph'),
    ],
  },
};

// First of each family that only Red, Blue, and Yellow have
const LEAVE_OUT = [
  'bulbasaur',
  'charmander',
  'squirtle',
  'omanyte',
  'kabuto',
  'articuno',
  'zapdos',
  'moltres',
  'mewtwo',
];

// Kanto, Mt. Silver, and the way to the Pokémon League
const LATE =
  /^(Route ([1-9]|1\d|2[0-8])$|Pallet|Viridian|Pewter|Cerulean|Vermilion|Celadon|Fuchsia|Cinnabar|Mt\. Moon|Mt\. Silver|Rock Tunnel|Diglett|Tohjo|Victory)/;

/** Stone puzzle that lets a letter appear. */
const puzzle = (letter) => {
  if (letter <= 'K') return 'Kabuto';
  if (letter <= 'R') return 'Omanyte';
  return letter <= 'W' ? 'Aerodactyl' : 'Ho-Oh';
};
const UNOWN = LETTERS.slice(0, 26).map((letter, i) =>
  unown(1009 + i, letter, {
    level: 5,
    where: 'Ruins of Alph',
    how: `After solving the ${puzzle(letter)} puzzle`,
  }),
);

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  // A box has room for 20
  { title: 'Unown A–T', entries: UNOWN.slice(0, 20) },
  { title: 'Unown U–Z', entries: UNOWN.slice(20) },
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'onix',
        kind: 'trade',
        where: 'Violet City',
        how: 'Trade a Bellsprout for Rocky',
      },
      {
        no: 1002,
        species: 'machop',
        kind: 'trade',
        where: 'Goldenrod City',
        how: 'Trade an Abra for Muscle, in the Department Store',
      },
      {
        no: 1003,
        species: 'voltorb',
        kind: 'trade',
        where: 'Olivine City',
        how: 'Trade a Krabby for Volty',
      },
      {
        no: 1004,
        species: 'dodrio',
        kind: 'trade',
        where: 'Blackthorn City',
        how: 'Trade a female Dragonair for Doris',
      },
      {
        no: 1005,
        species: 'magneton',
        kind: 'trade',
        where: 'Power Plant',
        how: 'Trade a Dugtrio for Maggie',
      },
      {
        no: 1006,
        species: 'aerodactyl',
        kind: 'trade',
        where: 'Route 14',
        how: 'Trade a Chansey for Aeroy',
      },
      {
        no: 1007,
        species: 'xatu',
        kind: 'trade',
        where: 'Pewter City',
        how: 'Trade a Haunter for Paul, in the Pokémon Center',
      },
    ],
  },
  {
    title: 'In-game events',
    entries: [
      {
        no: 1008,
        species: 'gyarados',
        shiny: true,
        level: 30,
        where: 'Lake of Rage',
        how: 'The red one in the middle of the lake (only one)',
        note: 'It is always red, so it is a shiny Pokémon.',
      },
    ],
  },
];

export default {
  game: 'crystal',
  name: 'Crystal',
  dex: 'Johto',
  generation: 2,
  pokedex: 'original-johto',
  partners: ['gold', 'silver'],
  starters: ['chikorita', 'cyndaquil', 'totodile'],
  // Versions with the starters that are not picked
  starterTrades: ['gold', 'silver'],
  leaveOut: LEAVE_OUT,
  // Box size of Crystal's own PC
  box: { columns: 5, rows: 4 },
  late: (where, method) =>
    method === 'Fishing with the Super Rod' || LATE.test(where),
  // Name before HeartGold and SoulSilver
  renamed: { 'Bell Tower': 'Tin Tower' },
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
  // The game only has 14 boxes
  merge: {
    'Unown U–Z, trades, and events': [
      'Unown U–Z',
      'In-game trades',
      'In-game events',
    ],
  },
};
