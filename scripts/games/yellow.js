/** Gift that comes once in a game without breeding. */
const gift = (where, how) => ({
  locations: [{ where, how }],
  note: 'The line needs 3, and there is only one here. It is a starter choice in Red and Blue, so the other two take their own saves.',
});
const RED_BLUE = ['red', 'blue'];
/** Evolution of a Pokémon that comes once. */
const another = (name) => ({
  source: 'single',
  tradeFrom: RED_BLUE,
  note: `Each game has only one ${name}. Trade for another one from Red or Blue.`,
});
const dojo = (other) => ({
  source: 'pick',
  tradeFrom: RED_BLUE,
  locations: [
    {
      where: 'Saffron City',
      how: 'Gift from the Fighting Dojo, after beating everyone there',
    },
  ],
  note: `If ${other} is picked, trade for this one from Red or Blue.`,
});
const fossil = (name, line) => ({
  source: 'pick',
  tradeFrom: RED_BLUE,
  locations: [
    {
      where: 'Mt. Moon',
      how: `${name} Fossil, revived on Cinnabar Island`,
    },
  ],
  note: `A save has only one fossil to choose, and ${line} need one each.`,
});
const prize = (coins) => ({
  locations: [
    { where: 'Celadon City', how: `Game Corner prize for ${coins} coins` },
  ],
});
/** Pokémon that a rod catches in any water. */
const anyWater = (rod) => ({ locations: [{ where: 'Any water', how: rod }] });

const SPECIAL = {
  bulbasaur: gift('Cerulean City', 'Gift, once Pikachu is happy enough'),
  ivysaur: another('Bulbasaur'),
  venusaur: another('Bulbasaur'),
  charmander: gift('Route 24', 'Gift from a trainer past Nugget Bridge'),
  charmeleon: another('Charmander'),
  charizard: another('Charmander'),
  squirtle: gift(
    'Vermilion City',
    'Gift from Officer Jenny, after the Thunder Badge',
  ),
  wartortle: another('Squirtle'),
  blastoise: another('Squirtle'),
  pikachu: {
    locations: [{ where: 'Pallet Town', how: 'Starter from Professor Oak' }],
    note: 'It refuses the Thunder Stone, so Raichu has to come from Red or Blue.',
  },
  raichu: {
    source: 'trade',
    note: 'Pikachu is wild in Viridian Forest in Red and Blue.',
  },
  vulpix: prize('1,000'),
  poliwag: anyWater('Fishing with the Good Rod'),
  goldeen: anyWater('Fishing with the Good Rod'),
  magikarp: anyWater('Fishing with the Old Rod'),
  electrode: {
    locations: [{ where: 'Power Plant', how: 'Disguised as an item' }],
  },
  // PokeAPI does not have Route 4
  seaking: {
    locations: ['Cerulean City', 'Route 4', 'Route 24', 'Cerulean Cave'].map(
      (where) => ({ where, how: 'Fishing with the Super Rod' }),
    ),
  },
  'mr-mime': {
    source: 'single',
    tradeFrom: RED_BLUE,
    locations: [{ where: 'Route 2', how: 'Trade a Clefairy for Miles' }],
    note: 'There is only one. For a second, trade an Abra for Marcel on Route 2 in Red or Blue.',
  },
  jynx: {
    locations: [
      { where: 'Cerulean City', how: 'Trade a Poliwhirl there for Lola' },
    ],
  },
  hitmonlee: dojo('Hitmonchan'),
  hitmonchan: dojo('Hitmonlee'),
  lapras: {
    locations: [
      { where: 'Saffron City', how: 'Gift on the 7th floor of Silph Co.' },
    ],
  },
  eevee: {
    locations: [
      { where: 'Celadon City', how: 'Gift on the roof of Celadon Mansion' },
    ],
    note: 'The family needs 4, and each game has only one. The other three take their own saves.',
  },
  vaporeon: another('Eevee'),
  jolteon: another('Eevee'),
  flareon: another('Eevee'),
  porygon: prize('9,999'),
  omanyte: fossil('Helix', 'Omanyte and Omastar'),
  omastar: { source: 'pick', tradeFrom: RED_BLUE },
  kabuto: fossil('Dome', 'Kabuto and Kabutops'),
  kabutops: { source: 'pick', tradeFrom: RED_BLUE },
  aerodactyl: {
    locations: [
      {
        where: 'Pewter City',
        how: 'Old Amber from the museum, revived on Cinnabar Island',
      },
    ],
  },
  snorlax: {
    locations: ['Route 12', 'Route 16'].map((where) => ({
      where,
      how: 'Asleep, requires the Poké Flute',
    })),
  },
  mewtwo: {
    locations: [
      {
        where: 'Cerulean Cave',
        how: 'At the bottom, after the Hall of Fame (only one)',
      },
    ],
  },
  mew: {
    source: 'event',
    locations: [
      {
        where: 'Nintendo events in 1999',
        how: 'Such as the Pokémon League tour in the US',
      },
    ],
  },
};

/** How late a place opens from 0 to 2 (2 is near the Pokémon League or after it). */
function late(where, method) {
  if (/^(Route 23|Victory Road|Cerulean Cave)$/.test(where)) return 2;
  return method === 'Surfing' ||
    method === 'Fishing with the Super Rod' ||
    /^(Power Plant|Seafoam|Cinnabar|Pokémon Mansion|Route (19|2[01])$)/.test(
      where,
    )
    ? 1
    : 0;
}

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'machamp',
        kind: 'trade',
        where: 'Route 5',
        how: 'Trade a Cubone for Ricky, in the Underground Path entrance',
        note: 'Ricky is a Machoke that evolves as soon as it is traded.',
      },
      {
        no: 1002,
        species: 'mr-mime',
        kind: 'trade',
        where: 'Route 2',
        how: 'Trade a Clefairy for Miles',
      },
      {
        no: 1003,
        species: 'dugtrio',
        kind: 'trade',
        where: 'Route 11',
        how: 'Trade a Lickitung for Gurio, upstairs in the gate',
      },
      {
        no: 1004,
        species: 'parasect',
        kind: 'trade',
        where: 'Route 18',
        how: 'Trade a Tangela for Spike, upstairs in the gate',
      },
      {
        no: 1005,
        species: 'rhydon',
        kind: 'trade',
        where: 'Cinnabar Island',
        how: 'Trade a Golduck for Buffy, in the Pokémon Lab',
      },
      {
        no: 1006,
        species: 'dewgong',
        kind: 'trade',
        where: 'Cinnabar Island',
        how: 'Trade a Growlithe for Cezanne, in the Pokémon Lab',
      },
      {
        no: 1007,
        species: 'muk',
        kind: 'trade',
        where: 'Cinnabar Island',
        how: 'Trade a Kangaskhan for Sticky, in the Pokémon Lab',
      },
    ],
  },
];

export default {
  game: 'yellow',
  name: 'Yellow',
  dex: 'Kanto',
  generation: 1,
  pokedex: 'kanto',
  partners: ['red', 'blue'],
  // Pikachu is the only starter and the other three are gifts
  starters: [],
  // Box size of Yellow's own PC
  box: { columns: 5, rows: 4 },
  late,
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
