const starter = {
  locations: [
    { where: 'Nuvema Town', how: "Starter from Professor Juniper's gift box" },
  ],
  note: 'Each game gives one of the three. The third takes another save, then breed.',
};
const fossil = (name) => ({
  source: 'pick',
  locations: [
    {
      where: 'Relic Castle',
      how: `${name} Fossil, revived in Nacrene City`,
    },
  ],
  note: 'Each game gives only one of the two fossils, so take the other in the second game.',
});
const event = (where, how, note) => ({
  source: 'event',
  locations: [{ where, how }],
  note,
});
const roaming = {
  locations: [
    {
      where: 'Roaming Unova',
      how: 'After the storm at the house on Route 7 (only one)',
    },
  ],
};

const castle = {
  locations: [{ where: "N's Castle", how: 'Static encounter' }],
};

const SPECIAL = {
  snivy: starter,
  tepig: starter,
  oshawott: starter,
  tirtouga: fossil('Cover'),
  carracosta: { source: 'pick' },
  archen: fossil('Plume'),
  archeops: { source: 'pick' },
  larvesta: {
    locations: [
      { where: 'Route 18', how: 'Egg from the Treasure Hunter in the house' },
    ],
  },
  terrakion: {
    locations: [
      {
        where: 'Victory Road',
        how: 'Trial Chamber, after meeting Cobalion (only one)',
      },
    ],
  },
  cobalion: {
    locations: [
      { where: 'Mistralton Cave', how: 'Guidance Chamber (only one)' },
    ],
  },
  virizion: {
    locations: [
      {
        where: 'Pinwheel Forest',
        how: 'Rumination Field, after meeting Cobalion (only one)',
      },
    ],
  },
  musharna: {
    locations: [
      {
        where: 'Dreamyard',
        how: 'Rustling grass, or on Fridays after the credits',
      },
    ],
  },
  reshiram: { only: 'black', ...castle },
  zekrom: { only: 'white', ...castle },
  tornadus: { only: 'black', ...roaming },
  thundurus: { only: 'white', ...roaming },
  landorus: {
    locations: [
      {
        where: 'Abundant Shrine',
        how: 'Requires both Tornadus and Thundurus in the party (only one)',
      },
    ],
  },
  victini: event('Liberty Garden', 'Requires the Liberty Pass (only one)'),
  zorua: event(
    'Castelia City',
    'Gift at Game Freak, requires the event Celebi in the party',
  ),
  zoroark: event(
    'Lostlorn Forest',
    'Requires the event Raikou, Entei, or Suicune in the party (only one)',
  ),
  keldeo: event(
    'Nintendo events in 2012 and 2013',
    'Given out in shops or online',
  ),
  meloetta: event(
    'Nintendo events in 2012 and 2013',
    'Given out in shops or online',
  ),
  genesect: event(
    'Nintendo events in 2012 and 2013',
    'Given out in shops or online',
  ),
};

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'petilil',
        only: 'black',
        kind: 'trade',
        where: 'Nacrene City',
        how: 'Trade a Cottonee for Lillil',
      },
      {
        no: 1002,
        species: 'cottonee',
        only: 'white',
        kind: 'trade',
        where: 'Nacrene City',
        how: 'Trade a Petilil for Fluffee',
      },
      {
        no: 1003,
        species: 'basculin',
        only: 'black',
        kind: 'trade',
        where: 'Driftveil City',
        how: 'Trade a Minccino for Redeye',
        note: 'It is the red-striped one.',
      },
      {
        no: 1004,
        species: 'basculin',
        form: 'basculin-blue-striped',
        only: 'white',
        kind: 'trade',
        where: 'Driftveil City',
        how: 'Trade a Minccino for Blueeye',
        note: 'It is the blue-striped one.',
      },
      {
        no: 1005,
        species: 'emolga',
        kind: 'trade',
        where: 'Route 7',
        how: 'Trade a Boldore for Minipete',
      },
      {
        no: 1006,
        species: 'rotom',
        kind: 'trade',
        where: 'Route 15',
        how: 'Trade a Ditto for Eeks',
      },
      {
        no: 1007,
        species: 'munchlax',
        kind: 'trade',
        where: 'Undella Town',
        how: 'Trade a Cinccino for Gorge, in summer',
      },
    ],
  },
  {
    title: 'In-game events',
    entries: [
      {
        no: 1008,
        species: 'magikarp',
        kind: 'gift',
        level: 5,
        where: 'Marvelous Bridge',
        how: 'Sold by a man there for ₽500',
      },
    ],
  },
];

export default {
  game: 'black',
  name: 'Black and White',
  versions: ['black', 'white'],
  dex: 'Unova',
  generation: 5,
  pokedex: 'original-unova',
  starters: ['snivy', 'tepig', 'oshawott'],
  // Places after the Pokémon League
  late: (where) =>
    /^(Route 1[1-6]|Trial Chamber|Victory Road|Giant Chasm|Challenger's Cave|Undella|Lacunosa|Black City|White Forest|Village Bridge|Marvelous Bridge)/.test(
      where,
    ),
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
