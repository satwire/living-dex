import { cloaks, evolved, LETTERS, look, unown, wild } from './entries.js';

const STARTER_NOTE =
  'Choose one starter in Platinum. Trade for the other two from Diamond or Pearl, then breed.';
const honey = (how = 'Slather honey, then check back after 6 hours') => [
  { where: 'Honey trees', how },
];
// Shellos and Gastrodon look different on each side of Sinnoh
const WEST_SEA =
  /^(Route (205|218)|Valley Windworks|Canalave City|Fuego Ironworks)$/;
const EAST_SEA = /^(Route (212|213|224)|Pastoria City)$/;

const SPECIAL = {
  turtwig: {
    note: STARTER_NOTE,
    locations: [
      { where: 'Route 201', how: "Starter from Professor Rowan's briefcase" },
    ],
  },
  chimchar: {
    note: STARTER_NOTE,
    locations: [
      { where: 'Route 201', how: "Starter from Professor Rowan's briefcase" },
    ],
  },
  piplup: {
    note: STARTER_NOTE,
    locations: [
      { where: 'Route 201', how: "Starter from Professor Rowan's briefcase" },
    ],
  },
  cranidos: {
    locations: [
      {
        where: 'Underground',
        how: 'Skull Fossil, revived in Oreburgh City',
      },
    ],
    note: 'Platinum gives Skull Fossils to odd Trainer IDs. An even one has to trade for it.',
  },
  shieldon: {
    locations: [
      {
        where: 'Underground',
        how: 'Armor Fossil, revived in Oreburgh City',
      },
    ],
    note: 'Platinum gives Armor Fossils to even Trainer IDs. An odd one has to trade for it.',
  },
  burmy: { locations: honey() },
  combee: { locations: honey() },
  cherubi: { locations: honey() },
  aipom: { locations: honey() },
  heracross: { locations: honey() },
  munchlax: {
    locations: honey('Very rare, and only on 4 trees set by the Trainer ID'),
  },
  drifloon: {
    locations: [
      {
        where: 'Valley Windworks',
        how: 'Only on Fridays, after clearing out Team Galactic',
      },
    ],
  },
  spiritomb: {
    locations: [
      { where: 'Route 209', how: 'Hallowed Tower, requires an Odd Keystone' },
    ],
    note: 'Needs 32 conversations with other players in the Underground.',
  },
  riolu: { locations: [{ where: 'Iron Island', how: 'Egg from Riley' }] },
  togepi: { locations: [{ where: 'Eterna City', how: 'Egg from Cynthia' }] },
  eevee: {
    locations: [{ where: 'Hearthome City', how: 'Gift from Bebe' }],
    note: 'The whole family needs 8. Breed the first one with Ditto.',
  },
  porygon: { locations: [{ where: 'Veilstone City', how: 'Gift' }] },
  feebas: {
    locations: [{ where: 'Mt. Coronet', how: 'Fishing in the lake on B1F' }],
    note: 'Only four tiles have Feebas, and they move every day.',
  },
  uxie: {
    locations: [{ where: 'Lake Acuity', how: 'Acuity Cavern (only one)' }],
  },
  azelf: {
    locations: [{ where: 'Lake Valor', how: 'Valor Cavern (only one)' }],
  },
  mesprit: {
    locations: [
      {
        where: 'Roaming Sinnoh',
        how: 'After meeting it at Lake Verity (only one)',
      },
    ],
  },
  dialga: {
    locations: [
      {
        where: 'Spear Pillar',
        how: 'After the Hall of Fame, requires the Adamant Orb (only one)',
      },
    ],
  },
  palkia: {
    locations: [
      {
        where: 'Spear Pillar',
        how: 'After the Hall of Fame, requires the Lustrous Orb (only one)',
      },
    ],
  },
  giratina: {
    locations: [
      { where: 'Distortion World', how: 'Story battle (only one)' },
      {
        where: 'Turnback Cave',
        how: 'Only if not caught in the story (only one)',
      },
    ],
  },
  rotom: {
    locations: [
      { where: 'Old Chateau', how: 'Inside the TV at night (only one)' },
    ],
  },
  shellos: { places: WEST_SEA },
  gastrodon: { places: WEST_SEA },
  unown: { locations: [{ where: 'Solaceon Ruins', how: 'Any letter counts' }] },
  elekid: {
    locations: [{ where: 'Day Care', how: 'Breed Electabuzz or Electivire' }],
  },
  magby: {
    locations: [{ where: 'Day Care', how: 'Breed Magmar or Magmortar' }],
  },
  manaphy: {
    source: 'ranger',
    locations: [
      {
        where: 'Any Poké Mart',
        how: 'Collect the Manaphy Egg sent from Pokémon Ranger, then hatch it',
      },
    ],
  },
};

const REGIS =
  'Needs Regirock, Regice, and Registeel in your party. Bring them from Ruby, Sapphire, or Emerald with Pal Park.';

const EVENT_REGIGIGAS =
  'Needs the Regigigas that Nintendo gave out for the 11th movie in your party, after the Hall of Fame.';

// Wild Pokémon outside the Sinnoh dex by how they are found
const GRASS =
  'pidgey rattata raticate spearow fearow oddish gloom diglett dugtrio bellsprout weepinbell dewgong koffing weezing jynx ledian ariados slugma magcargo skarmory smoochum volbeat illumise numel camerupt cacnea cacturne banette';
const WATER =
  'poliwag poliwhirl shellder horsea seadra staryu lapras dratini dragonair chinchou qwilfish surskit masquerain carvanha wailmer wailord corphish crawdaunt sealeo relicanth luvdisc';
const SWARMS =
  'farfetchd doduo drowzee krabby voltorb cubone pinsir natu dunsparce snubbull corsola delibird phanpy larvitar zigzagoon slakoth makuhita skitty electrike spoink spinda beldum';
const RADAR =
  'nidoran-f nidorina nidoran-m nidorino venonat venomoth mankey primeape slowpoke grimer tauros sentret mareep flaaffy hoppip sunkern wobbuffet stantler smeargle tyrogue miltank poochyena swellow nincada loudred aron torkoal baltoy bagon';
const DAILY =
  'jigglypuff meowth ditto igglybuff plusle minun castform paras exeggcute kangaskhan shroomish gulpin kecleon';
const SLOT_2 =
  'caterpie metapod ekans arbok growlithe weedle kakuna sandshrew sandslash vulpix seedot nuzleaf mawile zangoose solrock lotad lombre sableye seviper lunatone pineco shuckle teddiursa ursaring';

/** Pokémon revived from a fossil. */
const revived = (no, species, fossil) => ({
  no,
  species,
  kind: 'fossil',
  level: 20,
  where: 'Underground',
  how: `${fossil} with the National Dex, revived in Oreburgh City`,
});

// Rooms of the Solaceon Ruins that only have one letter
const FRIEND = {
  F: 'first',
  R: 'second',
  I: 'third',
  E: 'fourth',
  N: 'fifth',
  D: 'last',
};
/** Room of the Solaceon Ruins with a letter of Unown. */
const room = (letter) => {
  if ('!?'.includes(letter))
    return 'Room at the end of Maniac Tunnel, after seeing 26 forms of Unown';
  return FRIEND[letter]
    ? `Only in the ${FRIEND[letter]} room of the path that spells “friend”`
    : 'In the dead ends beside the path that spells “friend”';
};
/** Pokémon that Hayley trades in My Pokémon Ranch. */
const ranch = (no, species, level, how) => ({
  no,
  species,
  source: 'pokemon-ranch',
  kind: 'gift',
  level,
  where: 'My Pokémon Ranch',
  how,
  note: 'Only the Japanese version works with Platinum. The others work with Diamond and Pearl, which can trade it over.',
});

/** Rotom inside an appliance. */
const appliance = (no, form, name) =>
  look(no, 'rotom', form, null, {
    name: `${form[0].toUpperCase()}${form.slice(1)} Rotom`,
    event: true,
    kind: 'change',
    where: 'Eterna City',
    how: `Inside the ${name} in the Team Galactic Eterna Building, requires the Secret Key`,
    note: 'Nintendo gave out the Secret Key in 2008 and 2009. Each form takes another Rotom, so breed the first one with Ditto.',
  });

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  // The order in each list must stay because the numbers count up
  { title: 'Grass and caves', entries: wild(1034, GRASS) },
  { title: 'Surfing and fishing', entries: wild(1062, WATER) },
  { title: 'Swarms', entries: wild(1083, SWARMS) },
  { title: 'Poké Radar', entries: wild(1105, RADAR) },
  {
    title: 'Daily Pokémon and fossils',
    entries: [
      ...wild(1134, DAILY),
      revived(1147, 'omanyte', 'Helix Fossil'),
      revived(1148, 'kabuto', 'Dome Fossil'),
      revived(1149, 'aerodactyl', 'Old Amber'),
      revived(1150, 'lileep', 'Root Fossil'),
      revived(1151, 'anorith', 'Claw Fossil'),
    ],
  },
  {
    title: 'Unown',
    entries: LETTERS.map((letter, i) =>
      unown(1176 + i, letter, { where: 'Solaceon Ruins', how: room(letter) }),
    ),
  },
  {
    title: 'Other forms',
    entries: [
      ...cloaks(1207),
      evolved(
        1209,
        'wormadam',
        'sandy',
        'Sandy Cloak',
        'Evolve a female Burmy (Sandy Cloak) at level 20',
      ),
      evolved(
        1210,
        'wormadam',
        'trash',
        'Trash Cloak',
        'Evolve a female Burmy (Trash Cloak) at level 20',
      ),
      look(1211, 'shellos', 'east', 'East Sea', { places: EAST_SEA }),
      look(1212, 'gastrodon', 'east', 'East Sea', {
        places: EAST_SEA,
        evolution: 'Evolve Shellos (East Sea) at level 30',
      }),
      look(1213, 'hippopotas', 'female', 'Female'),
      look(1214, 'hippowdon', 'female', 'Female', {
        evolution: 'Evolve a female Hippopotas at level 34',
      }),
      appliance(1215, 'heat', 'microwave oven'),
      appliance(1216, 'wash', 'washing machine'),
      appliance(1217, 'frost', 'refrigerator'),
      appliance(1218, 'fan', 'fan'),
      appliance(1219, 'mow', 'lawn mower'),
    ],
  },
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'abra',
        kind: 'trade',
        where: 'Oreburgh City',
        how: 'Trade a Machop for Kazza',
      },
      {
        no: 1002,
        species: 'chatot',
        kind: 'trade',
        where: 'Eterna City',
        how: 'Trade a Buizel for Charap, in the condominiums',
      },
      {
        no: 1003,
        species: 'haunter',
        kind: 'trade',
        where: 'Snowpoint City',
        how: 'Trade a Medicham for Gaspar',
        note: 'It holds an Everstone, so it does not evolve when traded.',
      },
      {
        no: 1004,
        species: 'magikarp',
        kind: 'trade',
        where: 'Route 226',
        how: 'Trade a Finneon for Foppa',
      },
    ],
  },
  {
    title: 'In-game events',
    entries: [
      {
        no: 1019,
        species: 'heatran',
        level: 50,
        where: 'Stark Mountain',
        how: 'After the Stark Mountain story with Buck (only one)',
      },
      {
        no: 1021,
        species: 'regigigas',
        level: 1,
        where: 'Snowpoint Temple',
        how: 'Bottom floor (only one)',
        note: REGIS,
      },
      {
        no: 1023,
        species: 'cresselia',
        level: 50,
        where: 'Roaming Sinnoh',
        how: 'After meeting it on Fullmoon Island (only one)',
      },
      {
        no: 1024,
        species: 'articuno',
        level: 60,
        where: 'Roaming Sinnoh',
        how: 'After seeing Professor Oak in Eterna City with the National Dex (only one)',
      },
      {
        no: 1025,
        species: 'zapdos',
        level: 60,
        where: 'Roaming Sinnoh',
        how: 'After seeing Professor Oak in Eterna City with the National Dex (only one)',
      },
      {
        no: 1026,
        species: 'moltres',
        level: 60,
        where: 'Roaming Sinnoh',
        how: 'After seeing Professor Oak in Eterna City with the National Dex (only one)',
      },
    ],
  },
  {
    title: 'Event-exclusive',
    entries: [
      {
        no: 1027,
        species: 'regirock',
        event: true,
        level: 30,
        where: 'Route 228',
        how: 'Rock Peak Ruins (only one)',
        note: EVENT_REGIGIGAS,
      },
      {
        no: 1028,
        species: 'regice',
        event: true,
        level: 30,
        where: 'Mt. Coronet',
        how: 'Iceberg Ruins, by the Route 216 exit (only one)',
        note: EVENT_REGIGIGAS,
      },
      {
        no: 1029,
        species: 'registeel',
        event: true,
        level: 30,
        where: 'Iron Island',
        how: 'Iron Ruins (only one)',
        note: EVENT_REGIGIGAS,
      },
      {
        no: 1030,
        species: 'darkrai',
        event: true,
        level: 50,
        where: 'Newmoon Island',
        how: 'Requires the Member Card from the Canalave City inn (only one)',
      },
      {
        no: 1032,
        species: 'shaymin',
        event: true,
        level: 30,
        where: 'Flower Paradise',
        how: "Requires Oak's Letter from Route 224 (only one)",
      },
      {
        no: 1033,
        species: 'arceus',
        event: true,
        level: 80,
        where: 'Hall of Origin',
        how: 'Requires the Azure Flute at Spear Pillar (only one)',
        note: 'Nintendo never gave out the Azure Flute, so this one was never officially available.',
      },
    ],
  },
  {
    title: 'My Pokémon Ranch',
    entries: [
      ranch(1204, 'wynaut', 1, 'Trade a Pokémon that Hayley wants'),
      ranch(
        1205,
        'phione',
        50,
        'Trade a Leafeon to Hayley once the ranch has 250 Pokémon',
      ),
      ranch(
        1206,
        'mew',
        50,
        'Trade an Egg to Hayley once the ranch has 999 Pokémon',
      ),
    ],
  },
  { title: 'Game Boy Advance slot', entries: wild(1152, SLOT_2) },
];

export default {
  game: 'platinum',
  name: 'Platinum',
  dex: 'Sinnoh',
  generation: 4,
  pokedex: 'extended-sinnoh',
  partners: ['diamond', 'pearl'],
  starters: ['turtwig', 'chimchar', 'piplup'],
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
  // The game only has 18 boxes
  merge: {
    'In-game trades and events': ['In-game trades', 'In-game events'],
    'Ranch and Game Boy Advance slot': [
      'My Pokémon Ranch',
      'Game Boy Advance slot',
    ],
  },
};
