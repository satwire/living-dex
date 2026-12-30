import { colosseumCelebi, wild } from './entries.js';

const STARTER = {
  note: 'Choose one starter in Emerald. Trade for the other two from Ruby or Sapphire, then breed.',
  locations: [
    { where: 'Route 101', how: "Starter from Professor Birch's bag" },
  ],
};
const FOSSIL_NOTE =
  'Take one fossil from the Mirage Tower. The other one is in the Desert Underpass after the Hall of Fame.';
const STERN_NOTE =
  'Captain Stern in Slateport swaps the Scanner for one Deep Sea item, a Tooth or a Scale. Get the other one from Ruby or Sapphire.';
const DEEP_SEA = {
  source: 'pick',
  tradeFrom: ['ruby', 'sapphire'],
  note: STERN_NOTE,
};
const REGIS =
  'First open the Sealed Chamber on Route 134, with Wailord first and Relicanth last in your party. That is the reverse of Ruby and Sapphire.';

const SPECIAL = {
  treecko: STARTER,
  torchic: STARTER,
  mudkip: STARTER,
  azurill: {
    locations: [
      {
        where: 'Day Care',
        how: 'Breed Marill or Azumarill holding Sea Incense',
      },
    ],
  },
  igglybuff: {
    locations: [{ where: 'Day Care', how: 'Breed Jigglypuff or Wigglytuff' }],
  },
  pichu: {
    locations: [{ where: 'Day Care', how: 'Breed Pikachu or Raichu' }],
  },
  wynaut: { locations: [{ where: 'Lavaridge Town', how: 'Gift, as an Egg' }] },
  lileep: {
    locations: [
      { where: 'Mirage Tower', how: 'Root Fossil, revived in Rustboro City' },
    ],
    note: FOSSIL_NOTE,
  },
  anorith: {
    locations: [
      { where: 'Mirage Tower', how: 'Claw Fossil, revived in Rustboro City' },
    ],
    note: FOSSIL_NOTE,
  },
  electrode: {
    locations: [
      { where: 'New Mauville', how: 'Walking' },
      { where: 'Aqua Hideout', how: 'Disguised as an item' },
    ],
  },
  feebas: {
    locations: [{ where: 'Route 119', how: 'Fishing in the river' }],
    note: "Only six tiles have Feebas. They move when Dewford Town's trendy phrase changes.",
  },
  huntail: DEEP_SEA,
  gorebyss: DEEP_SEA,
  castform: {
    locations: [
      { where: 'Weather Institute', how: 'Gift, after clearing out Team Aqua' },
    ],
  },
  beldum: {
    locations: [
      {
        where: 'Mossdeep City',
        how: "Gift in Steven's house, after the Hall of Fame",
      },
    ],
  },
  regirock: {
    locations: [{ where: 'Route 111', how: 'Desert Ruins (only one)' }],
    note: REGIS,
  },
  regice: {
    locations: [{ where: 'Route 105', how: 'Island Cave (only one)' }],
    note: REGIS,
  },
  registeel: {
    locations: [{ where: 'Route 120', how: 'Ancient Tomb (only one)' }],
    note: REGIS,
  },
  latias: {
    source: 'pick',
    tradeFrom: ['sapphire'],
    locations: [
      {
        where: 'Roaming Hoenn',
        how: 'After the Hall of Fame, by answering red about the TV news (only one)',
      },
    ],
    note: 'If Latios is picked, trade for Latias from Sapphire.',
  },
  latios: {
    source: 'pick',
    tradeFrom: ['ruby'],
    locations: [
      {
        where: 'Roaming Hoenn',
        how: 'After the Hall of Fame, by answering blue about the TV news (only one)',
      },
    ],
    note: 'If Latias is picked, trade for Latios from Ruby.',
  },
  kyogre: {
    locations: [
      { where: 'Marine Cave', how: 'After the Hall of Fame (only one)' },
    ],
    note: 'The cave moves. Ask at the Weather Institute where it is raining.',
  },
  groudon: {
    locations: [
      { where: 'Terra Cave', how: 'After the Hall of Fame (only one)' },
    ],
    note: 'The cave moves. Ask at the Weather Institute where there is a drought.',
  },
  rayquaza: {
    locations: [
      {
        where: 'Sky Pillar',
        how: 'At the top, after the Sootopolis City story (only one)',
      },
    ],
  },
  jirachi: {
    locations: [
      {
        where: 'Pokémon Colosseum Bonus Disc',
        how: 'Sends a Lv. 5 Jirachi to Ruby or Sapphire',
      },
    ],
    note: 'In Europe and Australia it came from Pokémon Channel instead.',
  },
  deoxys: {
    look: 'deoxys-speed',
    source: 'event',
    locations: [
      { where: 'Birth Island', how: 'Requires the Aurora Ticket (only one)' },
    ],
    note: 'Every Deoxys has its Speed Forme in Emerald.',
  },
};

const JOHTO_STARTER = {
  kind: 'gift',
  source: 'choice',
  level: 5,
  where: 'Littleroot Town',
  how: 'Gift from Professor Birch, after the Hall of Fame and completing the Hoenn dex',
  note: 'Jirachi and Deoxys are not needed for it. Ruby and Sapphire do not have these three, so the other two take another Emerald save.',
};

// Wild Pokémon outside the Hoenn dex
const WILD =
  'hoothoot ledyba spinarak mareep aipom sunkern wooper quagsire pineco gligar snubbull shuckle teddiursa remoraid octillery houndour stantler miltank smeargle ditto';

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  { title: 'Safari Zone and caves', entries: wild(1012, WILD) },
  {
    title: 'In-game events',
    entries: [
      {
        no: 1005,
        species: 'sudowoodo',
        level: 40,
        where: 'Battle Frontier',
        how: 'Disguised as a tree, requires the Wailmer Pail',
      },
      {
        ...JOHTO_STARTER,
        no: 1009,
        species: 'chikorita',
      },
      {
        ...JOHTO_STARTER,
        no: 1010,
        species: 'cyndaquil',
      },
      {
        ...JOHTO_STARTER,
        no: 1011,
        species: 'totodile',
      },
    ],
  },
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'seedot',
        kind: 'trade',
        where: 'Rustboro City',
        how: 'Trade a Ralts for Dots',
      },
      {
        no: 1002,
        species: 'plusle',
        kind: 'trade',
        where: 'Fortree City',
        how: 'Trade a Volbeat for Pluses',
      },
      {
        no: 1003,
        species: 'horsea',
        kind: 'trade',
        where: 'Pacifidlog Town',
        how: 'Trade a Bagon for Seasor',
      },
      {
        no: 1004,
        species: 'meowth',
        kind: 'trade',
        where: 'Battle Frontier',
        how: 'Trade a Skitty for Meowow',
      },
    ],
  },
  {
    title: 'Event-exclusive',
    entries: [
      {
        no: 1006,
        species: 'lugia',
        event: true,
        level: 70,
        where: 'Navel Rock',
        how: 'Requires the Mystic Ticket (only one)',
      },
      {
        no: 1007,
        species: 'ho-oh',
        event: true,
        level: 70,
        where: 'Navel Rock',
        how: 'Requires the Mystic Ticket (only one)',
      },
      {
        no: 1008,
        species: 'mew',
        event: true,
        level: 30,
        where: 'Faraway Island',
        how: 'Requires the Old Sea Map (only one)',
        note: 'Nintendo only gave out the Old Sea Map for Japanese games.',
      },
      colosseumCelebi(1032),
    ],
  },
];

export default {
  game: 'emerald',
  name: 'Emerald',
  dex: 'Hoenn',
  generation: 3,
  pokedex: 'hoenn',
  partners: ['ruby', 'sapphire'],
  starters: ['treecko', 'torchic', 'mudkip'],
  // Versions with the starters that are not picked
  starterTrades: ['ruby', 'sapphire'],
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
