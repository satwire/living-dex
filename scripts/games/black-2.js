import { dreamWorld, look, promotion, seasons, wild } from './entries.js';

const starter = {
  locations: [{ where: 'Aspertia City', how: 'Starter from Bianca' }],
  note: 'Each game gives one of the three. The third takes another save, then breed.',
};
const fossil = (name) => ({
  source: 'pick',
  locations: [
    {
      where: 'Nacrene City',
      how: `${name} Fossil from Lenora in the museum, after the Hall of Fame`,
    },
  ],
  note: 'Lenora gives only one of the two fossils, so take the other in the second game.',
});
const event = (where, how) => ({
  source: 'event',
  locations: [{ where, how }],
});
const online = event(
  'Nintendo events in 2012 and 2013',
  'Given out in shops or online',
);
const roaming = (game) => ({
  source: 'trade',
  tradeFrom: [game],
  locations: [
    {
      where: 'Roaming Unova',
      how: 'After the storm at the house on Route 7 (only one)',
    },
  ],
  note: 'Pokémon Dream Radar can send one too.',
});
const tower = {
  locations: [
    {
      where: 'Dragonspiral Tower',
      how: "After beating N at N's Castle (only one)",
    },
  ],
};

const SPECIAL = {
  snivy: starter,
  tepig: starter,
  oshawott: starter,
  tirtouga: fossil('Cover'),
  carracosta: { source: 'pick' },
  archen: fossil('Plume'),
  archeops: { source: 'pick' },
  jellicent: { days: 'On Mondays (Black 2 only)' },
  zorua: {
    locations: [
      { where: 'Driftveil City', how: "N's Zorua, a gift from Rood" },
    ],
  },
  volcarona: {
    locations: [
      { where: 'Relic Castle', how: 'Static encounter, after the Quake Badge' },
    ],
  },
  cobalion: { locations: [{ where: 'Route 13', how: 'Static encounter' }] },
  virizion: { locations: [{ where: 'Route 11', how: 'Static encounter' }] },
  terrakion: { locations: [{ where: 'Route 22', how: 'Static encounter' }] },
  zekrom: { only: 'black-2', ...tower },
  reshiram: { only: 'white-2', ...tower },
  kyurem: {
    locations: [
      {
        where: 'Giant Chasm',
        how: 'After catching Zekrom in Black 2 or Reshiram in White 2 (only one)',
      },
    ],
  },
  tornadus: roaming('black'),
  thundurus: roaming('white'),
  landorus: {
    source: 'trade',
    tradeFrom: ['black', 'white'],
    locations: [
      {
        where: 'Abundant Shrine',
        how: 'Requires both Tornadus and Thundurus in the party (only one)',
      },
    ],
    note: 'Pokémon Dream Radar can send one too.',
  },
  victini: event(
    'Liberty Garden',
    'Only in Black or White, requires the Liberty Pass (only one)',
  ),
  keldeo: online,
  meloetta: online,
  genesect: online,
};

const HALL_OF_FAME = 'After the Hall of Fame (only one)';
const TRIO = 'after a visit to the Cave of Being on Route 20 (only one)';
const HIDDEN = 'It has its Hidden Ability.';
// Yancy calls male players and Curtis calls female ones
const calls = (no, names, species, sprite) => ({
  no,
  species,
  sprite,
  kind: 'trade',
  where: 'Nimbasa City',
  how: `Trade any Pokémon with ${names}, after about 50 Xtransceiver calls`,
  note: HIDDEN,
});
const EITHER = 'Yancy or Curtis';

// Wild Pokémon outside the Unova dex by how they are found
const GROTTOES =
  'butterfree beedrill nidoran-f nidoran-m venonat dragonite murkrow granbull lombre breloom hariyama medicham manectric bagon bibarel pachirisu chatot';
const PRESERVE = 'gyarados noctowl girafarig nuzleaf shiftry kecleon';
const FISHING =
  'poliwag poliwhirl poliwrath shellder cloyster krabby kingler horsea seadra goldeen seaking dragonair chinchou lanturn politoed qwilfish kingdra carvanha sharpedo barboach whiscash feebas milotic clamperl huntail gorebyss relicanth luvdisc finneon lumineon';
const SWARMS =
  'fearow slowpoke farfetchd doduo hypno mr-mime furret ledian ariados natu sudowoodo hoppip quagsire pineco swellow masquerain plusle minun volbeat illumise swalot cacturne hippowdon';
// PokeAPI is missing these
const missing = {
  'route-1': { swarm: 'farfetchd 40' },
  'route-3': { swarm: 'volbeat 40 B2, illumise 40 W2' },
  'route-5': { swarm: 'natu 40' },
  'route-6': { swarm: 'plusle 40 B2, minun 40 W2' },
  'route-7': { swarm: 'furret 40' },
  'route-8': { swarm: 'quagsire 40' },
  'route-9': { swarm: 'swalot 40' },
  'route-11': { swarm: 'masquerain 40' },
  'route-12': { swarm: 'doduo 40' },
  'route-13': { swarm: 'swellow 40' },
  'route-15': { swarm: 'fearow 40' },
  'route-16': { swarm: 'pineco 40' },
  'route-18': { swarm: 'hoppip 40' },
  'route-20': { swarm: 'sudowoodo 40 B2, mr-mime 40 W2' },
  'route-22': { swarm: 'ariados 40 B2, ledian 40 W2' },
  'abundant-shrine': { swarm: 'slowpoke 40' },
  'desert-resort': { swarm: 'hippowdon 40' },
  dreamyard: { swarm: 'hypno 40' },
  'reversal-mountain': { swarm: 'cacturne 40' },
};
/** Pokémon that fill the Hidden Grottoes in a Funfest Mission. */
const funfest = (no, species, only, mission) => ({
  no,
  species,
  only,
  kind: 'wild',
  where: 'Hidden Grottoes',
  how: `During the Funfest Mission “${mission}”`,
  note: 'The mission opens after the one called “Search Hidden Grottoes!”.',
});
/** Pokémon revived from a fossil. */
const revived = (no, species, name) => ({
  no,
  species,
  kind: 'fossil',
  level: 25,
  where: 'Twist Mountain',
  how: `${name} with the National Dex, revived in Nacrene City`,
  note: 'A worker there gives one random fossil a day.',
});

// Pokémon without a slot elsewhere by the area of the Dream World
const DREAM_1 = {
  'Pleasant Forest':
    'oddish bellsprout ponyta exeggcute kangaskhan sentret stantler poochyena surskit bidoof shinx scyther tauros miltank zigzagoon',
  'Windswept Sky': 'pidgey spearow ledyba taillow staravia',
  'Sparkling Sea': 'wooper tentacool',
  'Rugged Mountain': 'machop slugma torkoal cacnea burmy hippopotas tyrogue',
};
const DREAM_2 = {
  'Spooky Manor':
    'gastly drowzee spinarak misdreavus houndour duskull chimecho snubbull smeargle abra',
  'Icy Cave': 'geodude voltorb cubone whismur snover diglett snorunt',
  'Dream Park':
    'paras wurmple seedot nincada gulpin kricketot cherubi ekans aipom shroomish chansey',
};
/** Pokémon that Pokémon Dream Radar sends over. */
const radar = (no, species, how) => ({
  no,
  species,
  source: 'dream-radar',
  kind: 'wild',
  where: 'Pokémon Dream Radar',
  how,
  note: 'Its level depends on the number of Badges, from 5 up to 40. The Nintendo eShop no longer sells the app.',
});

/** One of the three from the sky as it is in Pokémon Dream Radar. */
const therian = (no, species, how) =>
  look(no, species, 'therian', 'Therian Forme', {
    source: 'dream-radar',
    where: 'Pokémon Dream Radar',
    how,
    note: 'The Nintendo eShop no longer sells the app. The Reveal Glass changes the form too, but only the Landorus from the app unlocks it.',
  });

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  // The order in each list must stay because the numbers count up
  {
    title: 'Hidden Grottoes and Nature Preserve',
    entries: [
      ...wild(1047, GROTTOES),
      funfest(1064, 'glameow', 'white-2', 'Quiet Hidden Grottoes!'),
      funfest(1065, 'stunky', 'black-2', 'Noisy Hidden Grottoes!'),
      ...wild(1066, PRESERVE),
    ],
  },
  { title: 'Fishing', entries: wild(1072, FISHING) },
  {
    title: 'Swarms and fossils',
    entries: [
      ...wild(1102, SWARMS),
      revived(1125, 'omanyte', 'Helix Fossil'),
      revived(1126, 'kabuto', 'Dome Fossil'),
      revived(1127, 'aerodactyl', 'Old Amber'),
      revived(1128, 'lileep', 'Root Fossil'),
      revived(1129, 'anorith', 'Claw Fossil'),
    ],
  },
  {
    title: 'In-game events',
    entries: [
      {
        no: 1031,
        species: 'happiny',
        kind: 'gift',
        level: 1,
        where: 'Nacrene City',
        how: 'Egg from the Pokémon Breeder at the gate',
      },
      {
        no: 1032,
        species: 'magikarp',
        kind: 'gift',
        level: 5,
        where: 'Marvelous Bridge',
        how: 'Sold by a man there for ₽500',
      },
      {
        no: 1033,
        species: 'gible',
        shiny: true,
        only: 'black-2',
        kind: 'gift',
        level: 1,
        where: 'Floccesy Town',
        how: 'Gift from Benga, after beating him in the Black Tower',
        note: 'It is always shiny.',
      },
      {
        no: 1034,
        species: 'dratini',
        shiny: true,
        only: 'white-2',
        kind: 'gift',
        level: 1,
        where: 'Floccesy Town',
        how: 'Gift from Benga, after beating him in the White Treehollow',
        note: 'It is always shiny.',
      },
      {
        no: 1035,
        species: 'haxorus',
        shiny: true,
        level: 60,
        where: 'Nature Preserve',
        how: 'After seeing the whole Unova dex, requires the Permit (only one)',
        note: 'It is always shiny.',
      },
      {
        no: 1036,
        species: 'latios',
        only: 'black-2',
        level: 68,
        where: 'Dreamyard',
        how: HALL_OF_FAME,
      },
      {
        no: 1037,
        species: 'latias',
        only: 'white-2',
        level: 68,
        where: 'Dreamyard',
        how: HALL_OF_FAME,
      },
      {
        no: 1038,
        species: 'uxie',
        level: 65,
        where: 'Nacrene City',
        how: `Outside the museum, ${TRIO}`,
      },
      {
        no: 1039,
        species: 'mesprit',
        level: 65,
        where: 'Celestial Tower',
        how: `On the roof, ${TRIO}`,
      },
      {
        no: 1040,
        species: 'azelf',
        level: 65,
        where: 'Route 23',
        how: 'After a visit to the Cave of Being on Route 20 (only one)',
      },
      {
        no: 1041,
        species: 'heatran',
        level: 68,
        where: 'Reversal Mountain',
        how: 'Requires the Magma Stone from Route 18 (only one)',
      },
      {
        no: 1042,
        species: 'cresselia',
        level: 68,
        where: 'Marvelous Bridge',
        how: 'Requires the Lunar Wing from the Strange House (only one)',
      },
      {
        no: 1043,
        species: 'regirock',
        level: 65,
        where: 'Underground Ruins',
        how: HALL_OF_FAME,
      },
      {
        no: 1044,
        species: 'registeel',
        level: 65,
        where: 'Underground Ruins',
        how: 'Requires the Iron Key (only one)',
        note: 'Regirock gives this key in Black 2, and Unova Link sends it to White 2.',
      },
      {
        no: 1045,
        species: 'regice',
        level: 65,
        where: 'Underground Ruins',
        how: 'Requires the Iceberg Key (only one)',
        note: 'Regirock gives this key in White 2, and Unova Link sends it to Black 2.',
      },
      {
        no: 1046,
        species: 'regigigas',
        level: 68,
        where: 'Twist Mountain',
        how: 'Requires Regirock, Regice, and Registeel in the party (only one)',
      },
    ],
  },
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'petilil',
        only: 'black-2',
        kind: 'trade',
        where: 'Route 4',
        how: 'Trade a Cottonee for Petulia',
      },
      {
        no: 1002,
        species: 'cottonee',
        only: 'white-2',
        kind: 'trade',
        where: 'Route 4',
        how: 'Trade a Petilil for Fluffee',
      },
      {
        no: 1003,
        species: 'gigalith',
        kind: 'trade',
        where: 'Route 7',
        how: 'Trade an Emolga, in the house',
      },
      {
        no: 1004,
        species: 'tangrowth',
        kind: 'trade',
        where: 'Humilau City',
        how: 'Trade a Mantine for Tangles',
      },
      {
        no: 1005,
        species: 'rotom',
        kind: 'trade',
        where: 'Route 15',
        how: 'Trade a Ditto for Bucky',
      },
      {
        no: 1006,
        species: 'ambipom',
        kind: 'trade',
        where: 'Accumula Town',
        how: 'Trade an Excadrill for Ambidexter',
      },
      {
        no: 1007,
        species: 'alakazam',
        kind: 'trade',
        where: 'Accumula Town',
        how: 'Trade a Hippowdon for Beardy, after the trade for Ambidexter',
      },
      calls(1008, 'Yancy', 'meowth'),
      calls(1009, 'Curtis', 'mankey'),
      calls(1010, EITHER, 'wobbuffet'),
      calls(1011, EITHER, 'ralts'),
      calls(1012, 'Yancy', 'shieldon'),
      calls(1013, 'Curtis', 'cranidos'),
      calls(1014, EITHER, 'rhyhorn'),
      calls(1015, 'Yancy', 'shellos'),
      calls(1016, 'Curtis', 'shellos', 'shellos-east'),
      calls(1017, 'Yancy', 'mawile'),
      calls(1018, 'Curtis', 'sableye'),
      calls(1019, EITHER, 'spiritomb'),
      calls(1020, EITHER, 'snorlax'),
      calls(1021, 'Yancy', 'teddiursa'),
      calls(1022, 'Curtis', 'phanpy'),
      calls(1023, EITHER, 'spinda'),
      calls(1024, EITHER, 'togepi'),
    ],
  },
  {
    title: 'Other forms',
    entries: [
      look(1201, 'unfezant', 'female', 'Female', {
        evolution: 'Evolve a female Tranquill at level 32',
      }),
      look(1202, 'basculin', 'blue-striped', 'Blue-Striped Form'),
      ...seasons(1203),
      look(1209, 'frillish', 'female', 'Female'),
      look(1210, 'jellicent', 'female', 'Female', {
        days: 'On Thursdays (White 2 only)',
        evolution: 'Evolve a female Frillish at level 40',
      }),
      look(1214, 'keldeo', 'resolute', 'Resolute Form', {
        event: true,
        kind: 'change',
        where: 'Floccesy Town',
        how: 'Let Keldeo learn Secret Sword at the rock in the Pledge Grove',
        note: 'Keldeo itself needed a Nintendo event in 2012 and 2013.',
      }),
      therian(1211, 'tornadus', 'After collecting 400 Dream Orbs'),
      therian(1212, 'thundurus', 'After catching Tornadus'),
      therian(1213, 'landorus', 'After catching Thundurus'),
    ],
  },
  {
    title: 'Dream World promotions',
    entries: [
      promotion(1195, 'pikachu', 10, 'in 2012 and 2013'),
      promotion(1196, 'turtwig', 10, 'in 2012 and 2013'),
      promotion(1197, 'chimchar', 10, 'in 2012 and 2013'),
      promotion(1198, 'piplup', 10, 'in 2012 and 2013'),
      promotion(1199, 'scizor', 10, 'in 2012 and 2013'),
      promotion(1200, 'garchomp', 48, 'in 2013'),
    ],
  },
  { title: 'Dream World 1', entries: dreamWorld(1130, DREAM_1) },
  { title: 'Dream World 2', entries: dreamWorld(1159, DREAM_2) },
  {
    title: 'Dream Radar',
    entries: [
      radar(1187, 'porygon', 'Sent over with Nintendo 3DS Link'),
      radar(
        1188,
        'hoothoot',
        'With Special Extension C, which a button code opens',
      ),
      radar(1189, 'smoochum', 'Sent over with Nintendo 3DS Link'),
      radar(
        1190,
        'lugia',
        'With a SoulSilver cartridge in the Nintendo 3DS, after catching Landorus',
      ),
      radar(
        1191,
        'ho-oh',
        'With a HeartGold cartridge in the Nintendo 3DS, after catching Landorus',
      ),
      radar(
        1192,
        'dialga',
        'With a Diamond cartridge in the Nintendo 3DS, after catching Landorus',
      ),
      radar(
        1193,
        'palkia',
        'With a Pearl cartridge in the Nintendo 3DS, after catching Landorus',
      ),
      radar(
        1194,
        'giratina',
        'With a Platinum cartridge in the Nintendo 3DS, after catching Landorus',
      ),
    ],
  },
];

export default {
  game: 'black-2',
  name: 'Black 2 and White 2',
  versions: ['black-2', 'white-2'],
  versionGroup: 'black-2-white-2',
  dex: 'Unova',
  generation: 5,
  pokedex: 'updated-unova',
  starters: ['snivy', 'tepig', 'oshawott'],
  missing,
  // Places after the Pokémon League
  late: (where) =>
    /^(Route (1|2|3|8|15|17|18)$|Pinwheel|Wellspring|Dreamyard|Twist|Icirrus|Moor of|Dragonspiral|P2|Nature|Clay|Underground|Marvelous|Striaton|Nacrene)/.test(
      where,
    ),
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
