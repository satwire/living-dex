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
const EXTRA_BOXES = [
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
