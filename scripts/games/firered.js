const starter = {
  locations: [{ where: 'Pallet Town', how: 'Starter from Professor Oak' }],
  note: 'Each game gives one of the three. The third takes another save, then breed.',
};
const dojo = {
  source: 'pick',
  locations: [
    {
      where: 'Saffron City',
      how: 'Gift from the Fighting Dojo, after beating everyone there',
    },
  ],
  note: 'Each game gives only one of the two, so take the other in the second game.',
};
const fossil = (name) => ({
  source: 'pick',
  locations: [
    {
      where: 'Mt. Moon',
      how: `${name} Fossil, revived on Cinnabar Island`,
    },
  ],
  note: 'Each game gives only one of the two fossils, so take the other in the second game.',
});

const SPECIAL = {
  bulbasaur: starter,
  charmander: starter,
  squirtle: starter,
  // The Old Rod catches nothing else
  magikarp: {
    locations: [{ where: 'Any water', how: 'Fishing with the Old Rod' }],
  },
  electrode: {
    locations: [
      { where: 'Power Plant', how: 'Disguised as an item' },
      { where: 'Cerulean Cave', how: 'Walking' },
    ],
  },
  hitmonlee: dojo,
  hitmonchan: dojo,
  lapras: {
    locations: [
      { where: 'Saffron City', how: 'Gift on the 7th floor of Silph Co.' },
    ],
  },
  eevee: {
    locations: [
      { where: 'Celadon City', how: 'Gift on the roof of Celadon Mansion' },
    ],
  },
  omanyte: fossil('Helix'),
  omastar: { source: 'pick' },
  kabuto: fossil('Dome'),
  kabutops: { source: 'pick' },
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
  articuno: {
    locations: [{ where: 'Seafoam Islands', how: 'At the bottom (only one)' }],
  },
  zapdos: {
    locations: [{ where: 'Power Plant', how: 'At the end (only one)' }],
  },
  moltres: {
    locations: [{ where: 'Mt. Ember', how: 'At the summit (only one)' }],
  },
  mewtwo: {
    locations: [
      {
        where: 'Cerulean Cave',
        how: 'At the bottom, after giving Celio the Ruby and Sapphire (only one)',
      },
    ],
  },
  mew: {
    source: 'event',
    locations: [
      {
        where: 'Nintendo events in 2006',
        how: 'Such as the one at Toys "R" Us in the US',
      },
    ],
  },
};

const beast = (name, roars) => ({
  source: 'choice',
  level: 50,
  where: 'Roaming Kanto',
  how: 'After giving Celio the Ruby and Sapphire (only one)',
  note: `Which beast comes depends on the starter: this one comes with ${name}. Each game has only one.${roars ? ' On the Game Boy Advance it is gone for good if it uses Roar.' : ''}`,
});
/** Island that needs a ticket. */
const ticket = (level, where, name) => ({
  event: true,
  level,
  where,
  how: `Requires the ${name} Ticket (only one)`,
});
/** Unown that is new in Gen 3. */
const unown = (letter, sprite, chamber) => ({
  species: 'unown',
  sprite,
  letter,
  formGeneration: 3,
  kind: 'wild',
  level: 25,
  where: 'Tanoby Ruins',
  how: `${chamber} Chamber, after solving the Tanoby Key puzzle in Sevault Canyon`,
  note: 'Very rare. Only about 1 in 100 Unown in that chamber has this form.',
});
const SWITCH =
  'The Nintendo Switch version gives the ticket after the Hall of Fame.';

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  {
    title: 'Unown ! and ?',
    entries: [
      { no: 1019, ...unown('!', 'unown-exclamation', 'Viapois') },
      { no: 1020, ...unown('?', 'unown-question', 'Monean') },
    ],
  },
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'mr-mime',
        kind: 'trade',
        where: 'Route 2',
        how: 'Trade an Abra for Mimien',
      },
      {
        no: 1002,
        species: 'nidoran-f',
        kind: 'trade',
        only: 'firered',
        where: 'Route 5',
        how: 'Trade a Nidoran♂ for Ms. Nido, in the Underground Path entrance',
      },
      {
        no: 1003,
        species: 'nidoran-m',
        kind: 'trade',
        only: 'leafgreen',
        where: 'Route 5',
        how: 'Trade a Nidoran♀ for Mr. Nido, in the Underground Path entrance',
      },
      {
        no: 1004,
        species: 'jynx',
        kind: 'trade',
        where: 'Cerulean City',
        how: 'Trade a Poliwhirl for Zynx',
      },
      {
        no: 1005,
        species: 'farfetchd',
        kind: 'trade',
        where: 'Vermilion City',
        how: "Trade a Spearow for Ch'ding",
      },
      {
        no: 1006,
        species: 'nidorina',
        kind: 'trade',
        only: 'firered',
        where: 'Route 11',
        how: 'Trade a Nidorino for Nina, upstairs in the gate',
      },
      {
        no: 1007,
        species: 'nidorino',
        kind: 'trade',
        only: 'leafgreen',
        where: 'Route 11',
        how: 'Trade a Nidorina for Nino, upstairs in the gate',
      },
      {
        no: 1008,
        species: 'lickitung',
        kind: 'trade',
        where: 'Route 18',
        how: 'Trade a Golduck in FireRed or a Slowbro in LeafGreen for Marc, upstairs in the gate',
      },
      {
        no: 1009,
        species: 'electrode',
        kind: 'trade',
        where: 'Cinnabar Island',
        how: 'Trade a Raichu for Esphere, in the Pokémon Lab',
      },
      {
        no: 1010,
        species: 'tangela',
        kind: 'trade',
        where: 'Cinnabar Island',
        how: 'Trade a Venonat for Tangeny, in the Pokémon Lab',
      },
      {
        no: 1011,
        species: 'seel',
        kind: 'trade',
        where: 'Cinnabar Island',
        how: 'Trade a Ponyta for Seelor, in the Pokémon Lab',
      },
    ],
  },
  {
    title: 'In-game events',
    entries: [
      {
        no: 1012,
        species: 'togepi',
        kind: 'gift',
        level: 5,
        where: 'Water Labyrinth',
        how: 'Egg from the man there, requires a Pokémon at full friendship first in the party',
      },
      { no: 1013, species: 'raikou', ...beast('Squirtle', true) },
      { no: 1014, species: 'entei', ...beast('Bulbasaur', true) },
      { no: 1015, species: 'suicune', ...beast('Charmander') },
    ],
  },
  {
    title: 'Event-exclusive',
    entries: [
      {
        no: 1016,
        species: 'lugia',
        ...ticket(70, 'Navel Rock', 'Mystic'),
        note: SWITCH,
      },
      {
        no: 1017,
        species: 'ho-oh',
        ...ticket(70, 'Navel Rock', 'Mystic'),
        note: SWITCH,
      },
      {
        no: 1018,
        species: 'deoxys',
        form: 'deoxys-attack',
        ...ticket(30, 'Birth Island', 'Aurora'),
        note: `Every Deoxys has its Attack Forme in FireRed and its Defense Forme in LeafGreen. ${SWITCH}`,
      },
    ],
  },
];

export default {
  game: 'firered',
  name: 'FireRed and LeafGreen',
  versions: ['firered', 'leafgreen'],
  versionGroup: 'firered-leafgreen',
  dex: 'Kanto',
  generation: 3,
  // Kanto is from Gen 1
  home: 1,
  pokedex: 'kanto',
  starters: ['bulbasaur', 'charmander', 'squirtle'],
  // Most of the Sevii Islands open after the Pokémon League
  late: (where, method) => {
    if (
      /^(Route 23|Victory|Cerulean Cave|(Four|Five|Six|Seven) |Icefall|Five Isle|Memorial|Water |Resort|Lost Cave|Pattern|Green Path|Ruin Valley|Outcast|Altering|Trainer|Canyon|Sevault|Tanoby)/.test(
        where,
      )
    )
      return 2;
    return method === 'Surfing' ||
      method === 'Fishing with the Super Rod' ||
      /^(Power Plant|Seafoam|Cinnabar|Pokémon Mansion|Route (19|2[01])$|(One|Two|Three) |Kindle|Treasure|Mt\. Ember|Cape|Bond|Berry)/.test(
        where,
      )
      ? 1
      : 0;
  },
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
