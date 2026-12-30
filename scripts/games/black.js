import { dreamWorld, look, promotion, seasons, wild } from './entries.js';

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

// Wild Pokémon outside the Unova dex by how they are found
const GRASS_1 =
  'metapod kakuna raticate fearow sandslash clefairy vulpix jigglypuff golbat venomoth golduck graveler rapidash onix marowak lickitung tangela kangaskhan jynx pinsir ditto noctowl ledian ariados sunkern murkrow misdreavus dunsparce';
const GRASS_2 =
  'gligar shuckle heracross sneasel piloswine delibird stantler pupitar swellow sableye mawile altaria zangoose seviper lunatone solrock claydol tropius chimecho absol metang bibarel kricketune combee cherrim drifblim bronzong riolu';
const RUSTLING =
  'butterfree beedrill clefable ninetales wigglytuff crobat sunflora tyranitar metagross vespiquen mismagius honchkrow tangrowth gliscor mamoswine';
const SURFING =
  'slowpoke slowbro seel dewgong staryu starmie lapras slowking corsola mantine wingull pelipper wailmer wailord spheal sealeo walrein buizel floatzel mantyke';
const FISHING =
  'poliwag shellder krabby horsea goldeen dratini chinchou remoraid carvanha barboach clamperl finneon';
const RIPPLES =
  'poliwhirl poliwrath cloyster kingler seadra seaking dragonair dragonite lanturn politoed qwilfish octillery kingdra sharpedo whiscash feebas milotic huntail gorebyss relicanth luvdisc lumineon';
const SWARMS =
  'paras mankey farfetchd doduo exeggcute sentret yanma pineco houndour smeargle tyrogue poochyena shroomish plusle minun volbeat illumise shuppet wynaut hippopotas croagunk';
// PokeAPI is missing these
const missing = {
  'route-1': { swarm: 'farfetchd 40' },
  'route-2': { swarm: 'wynaut 40' },
  'route-3': { swarm: 'volbeat 40 B, illumise 40 W' },
  'route-4': { swarm: 'hippopotas 40' },
  'route-5': { swarm: 'smeargle 40' },
  'route-6': { swarm: 'plusle 40 B, minun 40 W' },
  'route-7': { swarm: 'sentret 40' },
  'route-8': { swarm: 'croagunk 40' },
  'route-9': { swarm: 'houndour 40 B, poochyena 40 W' },
  'route-10': { swarm: 'tyrogue 40' },
  'route-11': { swarm: 'shroomish 40 B, paras 40 W' },
  'route-12': { swarm: 'doduo 40' },
  'route-13': { swarm: 'shuppet 40' },
  'route-14': { swarm: 'yanma 40' },
  'route-15': { swarm: 'mankey 40' },
  'route-16': { swarm: 'pineco 40' },
  'route-18': { swarm: 'exeggcute 40' },
};
// Residents of White Forest who bring a Pokémon
const RESIDENTS = {
  pidgey: 'Leo',
  'nidoran-f': 'Jacques',
  'nidoran-m': 'Ken',
  oddish: 'Lynette',
  abra: 'Collin',
  machop: 'Ryder',
  bellsprout: 'Piper',
  magnemite: 'Marie',
  gastly: 'Dave',
  rhyhorn: 'Shane',
  porygon: 'Herman',
  togepi: 'Miki',
  mareep: 'Pierce',
  hoppip: 'Britney',
  elekid: 'Robbie',
  magby: 'Vincent',
  wurmple: 'Silvia',
  lotad: 'Ralph',
  seedot: 'Miho',
  ralts: 'Lena',
  slakoth: 'Karenna',
  whismur: 'Rosa',
  azurill: 'Molly',
  aron: 'Gene',
  trapinch: 'Eliza',
  bagon: 'Grace',
  starly: 'Carlos',
  shinx: 'Doug',
  budew: 'Frederic',
  happiny: 'Emi',
};
/** Pokémon that only White Forest has. */
const forest = (no, species, how) => ({
  no,
  species,
  only: 'white',
  kind: 'wild',
  level: 5,
  where: 'White Forest',
  how,
  note: 'Only up to 10 of the residents are there at once. The others come from a Black City through the Entralink.',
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
    'rattata ponyta bidoof glameow psyduck growlithe scyther tauros marill sudowoodo girafarig miltank zigzagoon buneary natu skitty igglybuff electrike castform pachirisu',
  'Pleasant Forest or Windswept Sky': 'taillow',
  'Windswept Sky':
    'spearow zubat ledyba staravia skarmory hoothoot swablu drifloon chatot',
};
const DREAM_2 = {
  'Sparkling Sea': 'tentacool shellos',
  'Spooky Manor':
    'drowzee mr-mime spinarak spoink duskull stunky snubbull wobbuffet smoochum meditite bronzor meowth spiritomb',
  'Rugged Mountain':
    'koffing slugma larvitar torkoal cacnea burmy numel phanpy skorupi teddiursa makuhita spinda beldum',
};
const DREAM_3 = {
  'Icy Cave':
    'sandshrew geodude voltorb cubone baltoy snover diglett snorunt swinub gible cleffa nosepass',
  'Dream Park':
    'nincada gulpin kecleon kricketot cherubi carnivine ekans aipom roselia chansey eevee snorlax venonat grimer',
};

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  // The order in each list must stay because the numbers count up
  { title: 'Grass and caves 1', entries: wild(1009, GRASS_1) },
  { title: 'Grass and caves 2', entries: wild(1037, GRASS_2) },
  { title: 'Rustling grass', entries: wild(1065, RUSTLING) },
  {
    title: 'Surfing',
    entries: [
      ...wild(1080, SURFING),
      forest(1100, 'wooper', 'Surfing with some of the residents'),
      forest(1101, 'surskit', 'Surfing with some of the residents'),
      forest(1102, 'corphish', 'Surfing with some of the residents'),
    ],
  },
  { title: 'Fishing', entries: wild(1103, FISHING) },
  { title: 'Fishing in rippling water', entries: wild(1115, RIPPLES) },
  {
    title: 'White Forest',
    entries: Object.entries(RESIDENTS).map(([species, name], i) =>
      forest(1137 + i, species, `With ${name} as a resident`),
    ),
  },
  {
    title: 'Swarms and fossils',
    entries: [
      ...wild(1167, SWARMS),
      revived(1188, 'omanyte', 'Helix Fossil'),
      revived(1189, 'kabuto', 'Dome Fossil'),
      revived(1190, 'aerodactyl', 'Old Amber'),
      revived(1191, 'lileep', 'Root Fossil'),
      revived(1192, 'anorith', 'Claw Fossil'),
      revived(1193, 'cranidos', 'Skull Fossil'),
      revived(1194, 'shieldon', 'Armor Fossil'),
    ],
  },
  {
    title: 'Other forms',
    entries: [
      look(1304, 'unfezant', 'female', 'Female', {
        evolution: 'Evolve a female Tranquill at level 32',
      }),
      look(1305, 'basculin', 'blue-striped', 'Blue-Striped Form'),
      ...seasons(1306),
      look(1312, 'frillish', 'female', 'Female'),
      look(1313, 'jellicent', 'female', 'Female', {
        evolution: 'Evolve a female Frillish at level 40',
      }),
    ],
  },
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
  {
    title: 'Dream World promotions',
    entries: [
      promotion(1279, 'vaporeon', 10, 'in 2010 and 2011'),
      promotion(1280, 'jolteon', 10, 'in 2010 and 2011'),
      promotion(1281, 'flareon', 10, 'in 2010 and 2011'),
      promotion(1282, 'espeon', 10, 'in 2010 and 2011'),
      promotion(1283, 'umbreon', 10, 'in 2010 and 2011'),
      promotion(1284, 'leafeon', 10, 'in 2010 and 2011'),
      promotion(1285, 'glaceon', 10, 'in 2010 and 2011'),
      promotion(1286, 'bulbasaur', 10, 'from 2010 to 2013'),
      promotion(1287, 'charmander', 10, 'from 2010 to 2013'),
      promotion(1288, 'squirtle', 10, 'from 2010 to 2013'),
      promotion(1289, 'turtwig', 10, 'from 2010 to 2013'),
      promotion(1290, 'chimchar', 10, 'from 2010 to 2013'),
      promotion(1291, 'piplup', 10, 'from 2010 to 2013'),
      promotion(1292, 'arceus', 100, 'from 2010 to 2012'),
      promotion(1293, 'treecko', 10, 'in 2010 and 2011'),
      promotion(1294, 'torchic', 10, 'in 2010 and 2011'),
      promotion(1295, 'mudkip', 10, 'in 2010 and 2011'),
      promotion(1296, 'togekiss', 10, 'from 2010 to 2012'),
      promotion(1297, 'rayquaza', 50, 'in 2011, only in South Korea'),
      promotion(1298, 'banette', 37, 'in 2011 and 2012'),
      promotion(1299, 'blissey', 10, 'in 2011 and 2012'),
      promotion(1300, 'lucario', 10, 'in 2011 and 2012'),
      promotion(1301, 'jumpluff', 27, 'in 2012 and 2013, only in South Korea'),
      promotion(1302, 'scizor', 10, 'in 2012 and 2013'),
      promotion(1303, 'garchomp', 48, 'in 2013'),
    ],
  },
  { title: 'Dream World 1', entries: dreamWorld(1195, DREAM_1) },
  { title: 'Dream World 2', entries: dreamWorld(1225, DREAM_2) },
  { title: 'Dream World 3', entries: dreamWorld(1253, DREAM_3) },
];

export default {
  game: 'black',
  name: 'Black and White',
  versions: ['black', 'white'],
  dex: 'Unova',
  generation: 5,
  pokedex: 'original-unova',
  starters: ['snivy', 'tepig', 'oshawott'],
  missing,
  // Places after the Pokémon League
  late: (where) =>
    /^(Route 1[1-6]|Trial Chamber|Victory Road|Giant Chasm|Challenger's Cave|Undella|Lacunosa|Black City|White Forest|Village Bridge|Marvelous Bridge)/.test(
      where,
    ),
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
