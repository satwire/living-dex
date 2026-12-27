const choice = (where, how) => ({
  locations: [{ where, how }],
  note: 'Each game gives one of the three. The third takes another save, then breed.',
});
const johto = choice('New Bark Town', 'Starter from Professor Elm');
const kanto = choice(
  'Pallet Town',
  'Gift from Professor Oak, after beating Red',
);
const fossil = (name, only) => ({
  only,
  locations: [
    {
      where: 'Ruins of Alph',
      how: `${name} from Rock Smash, revived in Pewter City`,
    },
  ],
});
// PokeAPI counts each day of the contest on its own
const contest = {
  locations: [
    {
      where: 'National Park',
      how: 'Bug-Catching Contest on Tuesdays, Thursdays, and Saturdays',
    },
  ],
};
/** Places with the same way to get it. */
const at = (how, ...places) => places.map((where) => ({ where, how }));
const traps = at('Floor traps', 'Team Rocket HQ');
const roaming = {
  locations: [
    {
      where: 'Roaming Johto',
      how: 'After meeting it in the Burned Tower (only one)',
    },
  ],
};

const SPECIAL = {
  chikorita: johto,
  cyndaquil: johto,
  totodile: johto,
  bulbasaur: kanto,
  charmander: kanto,
  squirtle: kanto,
  togepi: {
    locations: [
      {
        where: 'Violet City',
        how: "Egg from Professor Elm's aide, after beating Falkner",
      },
    ],
  },
  tyrogue: {
    locations: [{ where: 'Mt. Mortar', how: 'Gift from Kiyo, after a battle' }],
  },
  eevee: {
    locations: [
      {
        where: 'Goldenrod City',
        how: 'Gift from Bill, after meeting him in Ecruteak City',
      },
      { where: 'Celadon City', how: 'Game Corner prize for 6,666 coins' },
    ],
  },
  shuckle: {
    locations: [
      { where: 'Cianwood City', how: 'Gift from Kirk, after beating Chuck' },
      { where: 'Vermilion City', how: 'Breaking rocks with Rock Smash' },
    ],
  },
  dratini: {
    locations: [
      {
        where: "Dragon's Den",
        how: 'Gift from the Elder, or fishing with the Good Rod',
      },
      { where: 'Safari Zone', how: 'Fishing with the Super Rod' },
    ],
  },
  // The Red Gyarados has a slot of its own
  gyarados: {
    locations: [
      ...at('Surfing', 'Lake of Rage'),
      ...at(
        'Fishing with the Super Rod',
        'Fuchsia City',
        'Seafoam Islands',
        'Mt. Silver',
      ),
    ],
  },
  koffing: { locations: [...at('Walking', 'Burned Tower'), ...traps] },
  voltorb: { locations: [...traps, ...at('Walking', 'Route 10')] },
  omanyte: fossil('Helix Fossil', 'heartgold'),
  kabuto: fossil('Dome Fossil', 'soulsilver'),
  aerodactyl: fossil('Old Amber'),
  scyther: contest,
  pinsir: contest,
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
        where: 'Route 11',
        how: 'Asleep, requires the Poké Flute channel on the radio',
      },
    ],
  },
  raikou: roaming,
  entei: roaming,
  suicune: {
    locations: [
      {
        where: 'Route 25',
        how: 'After following it around Johto and Kanto (only one)',
      },
    ],
  },
  lugia: {
    locations: [
      {
        where: 'Whirl Islands',
        how: 'Story battle in SoulSilver, requires the Silver Wing from Pewter City in HeartGold (only one)',
      },
    ],
  },
  'ho-oh': {
    locations: [
      {
        where: 'Bell Tower',
        how: 'Story battle in HeartGold, requires the Rainbow Wing from Pewter City in SoulSilver (only one)',
      },
    ],
  },
  mew: {
    source: 'event',
    locations: [
      {
        where: 'Nintendo Wi-Fi Connection',
        how: 'Given out online in October 2010',
      },
    ],
  },
  celebi: {
    source: 'event',
    locations: [
      {
        where: 'Nintendo events in 2010 and 2011',
        how: 'Given out in shops and at events',
      },
    ],
  },
};

// PokeAPI has these where they never appear
const WRONG = {
  golem: /safari-zone/,
  pidgeotto: /safari-zone/,
  magikarp: /route-45/,
};

const HOENN = {
  kind: 'gift',
  source: 'choice',
  level: 5,
  where: 'Saffron City',
  how: 'Gift from Steven in Silph Co., after beating Red',
  note: 'Each game gives one of the three.',
};
const SINJOH = {
  event: true,
  kind: 'gift',
  level: 1,
  where: 'Sinjoh Ruins',
  how: 'Requires an Arceus from a Nintendo event at the Ruins of Alph',
  note: 'Each Arceus gives one of the three.',
};
const EMBEDDED = { level: 50, where: 'Embedded Tower' };

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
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
        how: 'Trade a Drowzee for Muscle, in the Department Store',
      },
      {
        no: 1003,
        species: 'voltorb',
        kind: 'trade',
        where: 'Olivine City',
        how: 'Trade a Krabby for Billy',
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
        species: 'xatu',
        kind: 'trade',
        where: 'Pewter City',
        how: 'Trade a Haunter for Paul, in the Pokémon Center',
      },
      {
        no: 1007,
        species: 'pikachu',
        kind: 'trade',
        where: 'Saffron City',
        how: 'Trade a Pikachu for Volty, with Lt. Surge at the Magnet Train',
        note: 'He is there after a second win against him, and wants a Pikachu from Viridian Forest.',
      },
      {
        no: 1008,
        species: 'beldum',
        kind: 'trade',
        where: 'Saffron City',
        how: 'Trade a Forretress for Iron, with Steven in Silph Co.',
        note: 'He is there after giving out the Hoenn starter and a talk in the Pewter Museum.',
      },
      {
        no: 1009,
        species: 'rhyhorn',
        kind: 'trade',
        where: "Diglett's Cave",
        how: 'Trade a Bonsly for Hornlette, with Brock on Saturday evenings',
      },
      {
        no: 1010,
        species: 'steelix',
        kind: 'trade',
        where: 'Olivine City',
        how: 'Trade any Pokémon for Rusty, with Jasmine in her Gym',
        note: 'She offers it after a second win against her.',
      },
    ],
  },
  {
    title: 'In-game events',
    entries: [
      {
        no: 1011,
        species: 'gyarados',
        shiny: true,
        level: 30,
        where: 'Lake of Rage',
        how: 'The red one in the middle of the lake (only one)',
        note: 'It is always red, so it is a shiny Pokémon.',
      },
      { no: 1012, species: 'treecko', ...HOENN },
      { no: 1013, species: 'torchic', ...HOENN },
      { no: 1014, species: 'mudkip', ...HOENN },
      {
        no: 1015,
        species: 'latias',
        only: 'heartgold',
        level: 35,
        where: 'Roaming Kanto',
        how: 'After meeting Steven in Vermilion City (only one)',
      },
      {
        no: 1016,
        species: 'latios',
        only: 'soulsilver',
        level: 35,
        where: 'Roaming Kanto',
        how: 'After meeting Steven in Vermilion City (only one)',
      },
      {
        no: 1017,
        species: 'kyogre',
        only: 'heartgold',
        ...EMBEDDED,
        how: 'Requires the Blue Orb from Mr. Pokémon (only one)',
      },
      {
        no: 1018,
        species: 'groudon',
        only: 'soulsilver',
        ...EMBEDDED,
        how: 'Requires the Red Orb from Mr. Pokémon (only one)',
      },
      {
        no: 1019,
        species: 'rayquaza',
        ...EMBEDDED,
        how: 'Requires the Jade Orb from Professor Oak (only one)',
        note: 'He gives it for showing both Kyogre and Groudon, caught in HeartGold and SoulSilver.',
      },
    ],
  },
  {
    title: 'Event-exclusive',
    entries: [
      {
        no: 1021,
        species: 'pichu',
        sprite: 'pichu-spiky-eared',
        event: true,
        level: 30,
        where: 'Ilex Forest',
        how: 'At the shrine, requires a Pikachu-colored Pichu from a Nintendo event (only one)',
        note: 'This Spiky-eared Pichu cannot evolve or be traded.',
      },
      { no: 1022, species: 'dialga', ...SINJOH },
      { no: 1023, species: 'palkia', ...SINJOH },
      { no: 1024, species: 'giratina', form: 'giratina-origin', ...SINJOH },
    ],
  },
];

export default {
  game: 'heartgold',
  name: 'HeartGold and SoulSilver',
  versions: ['heartgold', 'soulsilver'],
  versionGroup: 'heartgold-soulsilver',
  dex: 'Johto',
  generation: 4,
  // Johto is from Gen 2
  home: 2,
  pokedex: 'updated-johto',
  starters: [
    'chikorita',
    'cyndaquil',
    'totodile',
    'bulbasaur',
    'charmander',
    'squirtle',
  ],
  // Unused tables and a gift for whoever is stuck without Surf
  skip: (area, methods, slug) =>
    /^(unknown-|cianwood-city-pokemon-center)/.test(area) ||
    WRONG[slug]?.test(area),
  // Kanto, Mt. Silver, and the way to the Pokémon League
  late: (where, method) =>
    method === 'Fishing with the Super Rod' ||
    /^(Route ([1-9]|1\d|2[0-8])$|Pallet|Viridian|Pewter|Cerulean|Vermilion|Celadon|Fuchsia|Cinnabar|Saffron|Mt\. Moon|Mt\. Silver|Rock Tunnel|Diglett|Seafoam|Power Plant|Tohjo|Victory)/.test(
      where,
    ),
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
