import { cloaks, LETTERS, look, unown, wild } from './entries.js';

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

// Wild Pokémon outside the Johto dex by how they are found
const SWARMS =
  'poochyena wingull ralts sableye mawile gulpin swablu whiscash baltoy clamperl relicanth luvdisc buneary kricketot';
const HEADBUTT =
  'wurmple seedot taillow shroomish slakoth starly burmy combee cherubi';
const CONTEST = 'silcoon beautifly cascoon dustox nincada kricketune';
const RADIO =
  'zigzagoon linoone whismur makuhita plusle minun numel spoink spinda absol meditite bidoof shinx budew buizel chingling bronzor chatot carnivine';
const SAFARI_1 =
  'lotad lombre nuzleaf surskit masquerain breloom vigoroth azurill nosepass aron lairon medicham electrike manectric roselia torkoal trapinch vibrava cacnea cacturne zangoose seviper lunatone solrock barboach corphish shuppet banette duskull dusclops';
const SAFARI_2 =
  'volbeat illumise chimecho spheal bagon shelgon metang luxio pachirisu floatzel bronzong gible riolu hippopotas skorupi croagunk';

/** Pokémon that only the Pokéwalker has. */
const walker = (no, species, course, watts) => ({
  no,
  species,
  kind: 'wild',
  where: 'Pokéwalker',
  how: `${course} course, after ${watts} watts and the National Dex`,
});
/** Course that Nintendo gave out. */
const eventWalker = (no, species, course, note) => ({
  no,
  species,
  event: true,
  kind: 'wild',
  where: 'Pokéwalker',
  how: `${course} course from a Nintendo event`,
  note,
});
/** Pokémon revived from a fossil. */
const revived = (no, species, name, only) => ({
  no,
  species,
  only,
  kind: 'fossil',
  level: 20,
  where: 'Cliff Cave',
  how: `${name} from Rock Smash with the National Dex, revived in Pewter City`,
});

/** Way to a letter of Unown in the Ruins of Alph. */
const hall = (letter) => {
  if ('!?'.includes(letter))
    return 'Entrance hall, after catching the 26 letters and opening the four secret rooms';
  // Other letters than in Crystal
  const puzzle =
    (letter <= 'J' && 'Kabuto') ||
    (letter <= 'Q' && 'Omanyte') ||
    (letter <= 'V' && 'Aerodactyl') ||
    'Ho-Oh';
  return `After solving the ${puzzle} puzzle`;
};

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  // The order in each list must stay because the numbers count up
  { title: 'Swarms', entries: wild(1025, SWARMS) },
  {
    title: 'Headbutt and Bug-Catching Contest',
    entries: [...wild(1039, HEADBUTT), ...wild(1048, CONTEST)],
  },
  { title: 'Hoenn and Sinnoh Sounds', entries: wild(1054, RADIO) },
  { title: 'Safari Zone 1', entries: wild(1073, SAFARI_1) },
  {
    title: 'Safari Zone 2',
    entries: [
      ...wild(1103, SAFARI_2),
      // PokeAPI has this one without the blocks it needs
      {
        no: 1119,
        species: 'sealeo',
        kind: 'wild',
        where: 'Safari Zone',
        how: 'With the right blocks',
      },
    ],
  },
  {
    title: 'Pokéwalker and fossils',
    entries: [
      walker(1120, 'skitty', 'Hoenn Field', '5,000'),
      walker(1121, 'wailmer', 'Warm Beach', '7,500'),
      walker(1122, 'carvanha', 'Warm Beach', '7,500'),
      walker(1123, 'kecleon', 'Treehouse', '15,000'),
      walker(1124, 'castform', 'Treehouse', '15,000'),
      walker(1125, 'mime-jr', 'Sinnoh Field', '25,000'),
      walker(1126, 'snorunt', 'Icy Mountain Road', '30,000'),
      walker(1127, 'snover', 'Icy Mountain Road', '30,000'),
      walker(1128, 'tropius', 'Big Forest', '40,000'),
      walker(1129, 'bibarel', 'Big Forest', '40,000'),
      walker(1130, 'bonsly', 'Big Forest', '40,000'),
      walker(1131, 'shellos', 'Stormy Beach', '65,000'),
      walker(1132, 'finneon', 'Stormy Beach', '65,000'),
      walker(1133, 'feebas', 'Quiet Cave', '100,000'),
      walker(1134, 'spiritomb', 'Quiet Cave', '100,000'),
      walker(1135, 'munchlax', 'Quiet Cave', '100,000'),
      revived(1136, 'lileep', 'Root Fossil', 'soulsilver'),
      revived(1137, 'anorith', 'Claw Fossil', 'heartgold'),
    ],
  },
  {
    title: 'Unown',
    entries: LETTERS.map((letter, i) =>
      unown(1141 + i, letter, {
        level: 5,
        where: 'Ruins of Alph',
        how: hall(letter),
      }),
    ),
  },
  {
    title: 'Other forms',
    entries: [...cloaks(1169), look(1171, 'hippopotas', 'female', 'Female')],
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
    title: 'Pokémon Ranger',
    entries: [
      {
        no: 1138,
        species: 'manaphy',
        source: 'ranger',
        kind: 'gift',
        level: 1,
        where: 'Any Poké Mart',
        how: 'Collect the Manaphy Egg sent from Pokémon Ranger, then hatch it',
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
        formGeneration: 4,
        event: true,
        level: 30,
        where: 'Ilex Forest',
        how: 'At the shrine, requires a Pikachu-colored Pichu from a Nintendo event (only one)',
        note: 'This Spiky-eared Pichu cannot evolve or be traded.',
      },
      { no: 1022, species: 'dialga', ...SINJOH },
      { no: 1023, species: 'palkia', ...SINJOH },
      { no: 1024, species: 'giratina', form: 'giratina-origin', ...SINJOH },
      eventWalker(
        1139,
        'pelipper',
        'Sightseeing',
        'Only Japan and South Korea had this course.',
      ),
      eventWalker(
        1140,
        'happiny',
        'Amity Meadow',
        'Only Japan had this course.',
      ),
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
  // The games only have 18 boxes
  merge: {
    'Swarms, Headbutt, and Bug Contest': [
      'Swarms',
      'Headbutt and Bug-Catching Contest',
    ],
    'Other forms, events, and trades': [
      'Other forms',
      'In-game events',
      'In-game trades',
      'Pokémon Ranger',
    ],
  },
};
