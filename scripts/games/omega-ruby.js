import { LETTERS, unown, wild } from './entries.js';
import table from './omega-ruby-wild.js';

const starter = {
  locations: [
    { where: 'Route 101', how: "Starter from Professor Birch's bag" },
  ],
  note: 'Each game gives one of the three. The third takes another save, then breed.',
};
const fossil = (name) => ({
  source: 'pick',
  locations: [
    {
      where: 'Route 111',
      how: `${name} Fossil from the desert, revived in Rustboro City`,
    },
  ],
  note: 'Each game gives only one of the two fossils, so take the other in the second game.',
});
const incense = (parent, name) => ({
  locations: [
    { where: 'Day Care', how: `Breed ${parent} holding ${name} Incense` },
  ],
});
const golem = (where) => ({
  locations: [
    {
      where,
      how: 'After opening the Sealed Chamber with Relicanth and Wailord (only one)',
    },
  ],
});
const eon = (only) => ({
  only,
  locations: [{ where: 'Southern Island', how: 'Gift during the story' }],
});
const primal = (only) => ({
  only,
  locations: [{ where: 'Cave of Origin', how: 'Static encounter' }],
});
const delta = {
  locations: [
    { where: 'Sky Pillar', how: 'During the Delta Episode (only one)' },
  ],
};

const SPECIAL = {
  treecko: starter,
  torchic: starter,
  mudkip: starter,
  lileep: fossil('Root'),
  cradily: { source: 'pick' },
  anorith: fossil('Claw'),
  armaldo: { source: 'pick' },
  azurill: incense('Marill', 'Sea'),
  budew: incense('Roselia', 'Rose'),
  chingling: incense('Chimecho', 'Pure'),
  wynaut: {
    locations: [
      { where: 'Lavaridge Town', how: 'Egg from the woman at the hot springs' },
    ],
  },
  castform: {
    locations: [{ where: 'Route 119', how: 'Gift at the Weather Institute' }],
  },
  beldum: {
    locations: [
      {
        where: 'Mossdeep City',
        how: "Gift at Steven's house, after the Delta Episode",
      },
    ],
  },
  regirock: golem('Desert Ruins'),
  regice: golem('Island Cave'),
  registeel: golem('Ancient Tomb'),
  latios: eon('omega-ruby'),
  latias: eon('alpha-sapphire'),
  groudon: primal('omega-ruby'),
  kyogre: primal('alpha-sapphire'),
  rayquaza: delta,
  deoxys: delta,
  jirachi: {
    source: 'event',
    locations: [
      {
        where: 'Nintendo events from 2014 to 2016',
        how: 'Given out in shops or online',
      },
    ],
  },
};

const TRIO = 'Each game gives one of the three.';
/** Starters of another region from Professor Birch. */
const birch = (no, list, when) =>
  list.map((species, i) => ({
    no: no + i,
    species,
    kind: 'gift',
    source: 'choice',
    level: 5,
    where: 'Route 101',
    how: `Gift from Professor Birch, after ${when}`,
    note: TRIO,
  }));
/** Legendary Pokémon at level 50. */
const portal = (no, species, where, how, only) => ({
  no,
  species,
  only,
  level: 50,
  where,
  how: `${how} (only one)`,
});
const [OR, AS] = ['omega-ruby', 'alpha-sapphire'];
const BEAST = 'requires Ho-Oh or Lugia in the party';
const LAKE = 'requires three Pokémon at full friendship in the party';
const SWORD = 'requires three Pokémon with full effort values in the party';

// Wild Pokémon outside the Hoenn dex by how they are found
const DEXNAV_1 =
  'kakuna pidgeotto rattata raticate clefairy paras diglett mankey growlithe ponyta seel dewgong hypno krabby eevee aipom misdreavus remoraid octillery delibird mantine tyrogue luxio shellos buneary bronzor chatot gible skorupi finneon';
const DEXNAV_2 =
  'mantyke lillipup pidove roggenrola timburr tympole throh sawk sewaddle cottonee sandile dwebble scraggy trubbish zorua gothita deerling frillish alomomola joltik elgyem axew cubchoo druddigon bouffalant deino skrelp clauncher klefki phantump';
const MIRAGE_1 = 'venomoth persian slowpoke onix tangela ditto porygon sunkern';
const MIRAGE_2 =
  'forretress stantler elekid magby kricketune cherrim glameow purugly happiny';
const MIRAGE_3 =
  'munna zebstrika boldore excadrill audino petilil darmanitan maractus crustle cofagrigus minccino klink tynamo rufflet vullaby larvesta binacle';
/** Flock in the sky. */
const flock = (no, species) => ({
  no,
  species,
  kind: 'wild',
  level: 45,
  where: 'Sky over Hoenn',
  how: 'In a flock while soaring with the Eon Flute',
});
/** Pokémon revived from a fossil. */
const revived = (no, species, name, only) => ({
  no,
  species,
  only,
  kind: 'fossil',
  level: 20,
  where: 'Mirage spots',
  how: `${name} from Rock Smash, revived in Rustboro City`,
});
/** Cosplay Pikachu in a costume. */
const costume = (no, form, name) => ({
  no,
  species: 'pikachu',
  form: `pikachu-${form}`,
  name,
  formGeneration: 6,
  kind: 'gift',
  level: 20,
  where: 'Contest Halls',
  how: 'Cosplay Pikachu in this costume from the green room',
  note: 'Each game has one Cosplay Pikachu, which can change its costume at any time. It cannot evolve or breed.',
});

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
  // The order in each list must stay because the numbers count up
  { title: 'DexNav 1', entries: wild(1055, DEXNAV_1) },
  { title: 'DexNav 2', entries: wild(1085, DEXNAV_2) },
  {
    title: 'Mirage spots 1',
    entries: [...wild(1115, MIRAGE_1), ...wild(1124, MIRAGE_2)],
  },
  { title: 'Mirage spots 2', entries: wild(1133, MIRAGE_3) },
  {
    title: 'Unown',
    entries: LETTERS.map((letter, i) =>
      // The A had its number before the others
      unown(letter === 'A' ? 1123 : 1165 + i, letter, {
        where: 'Mirage Cave south of Route 107',
        how: 'Every form is as common as the others',
      }),
    ),
  },
  {
    title: 'Sky and fossils',
    entries: [
      ...wild(1150, 'ariados'),
      flock(1151, 'murkrow'),
      flock(1152, 'drifloon'),
      flock(1153, 'braviary'),
      revived(1154, 'omanyte', 'Helix Fossil', AS),
      revived(1155, 'kabuto', 'Dome Fossil', OR),
      revived(1156, 'aerodactyl', 'Old Amber'),
      revived(1157, 'cranidos', 'Skull Fossil', AS),
      revived(1158, 'shieldon', 'Armor Fossil', OR),
      revived(1159, 'tirtouga', 'Cover Fossil', AS),
      revived(1160, 'archen', 'Plume Fossil', OR),
    ],
  },
  {
    title: 'Cosplay Pikachu',
    entries: [
      {
        no: 1021,
        species: 'pikachu',
        form: 'pikachu-cosplay',
        formGeneration: 6,
        kind: 'gift',
        level: 20,
        where: 'Contest Halls',
        how: 'Gift after a first contest',
        note: 'It comes in a costume, which the green room takes off. Cosplay Pikachu cannot evolve or breed.',
      },
      costume(1161, 'rock-star', 'Pikachu Rock Star'),
      costume(1162, 'belle', 'Pikachu Belle'),
      costume(1163, 'pop-star', 'Pikachu Pop Star'),
      costume(1164, 'phd', 'Pikachu, Ph.D.'),
      costume(1165, 'libre', 'Pikachu Libre'),
    ],
  },
  {
    title: 'In-game gifts',
    entries: [
      ...birch(
        1011,
        ['chikorita', 'cyndaquil', 'totodile'],
        'the Hall of Fame',
      ),
      ...birch(1014, ['snivy', 'tepig', 'oshawott'], 'the Delta Episode'),
      ...birch(
        1017,
        ['turtwig', 'chimchar', 'piplup'],
        'beating the Elite Four again',
      ),
      {
        no: 1020,
        species: 'togepi',
        kind: 'gift',
        level: 1,
        where: 'Lavaridge Town',
        how: 'Egg from the woman at the hot springs, after Groudon or Kyogre',
      },
    ],
  },
  {
    title: 'In-game events',
    entries: [
      portal(
        1031,
        'ho-oh',
        'Sea Mauville',
        'On the deck, requires the Clear Bell',
        OR,
      ),
      portal(
        1032,
        'lugia',
        'Sea Mauville',
        'Underwater, requires the Tidal Bell',
        AS,
      ),
      portal(
        1033,
        'raikou',
        'Trackless Forest',
        `Minutes 0 to 19 of an hour, ${BEAST}`,
      ),
      portal(
        1034,
        'entei',
        'Trackless Forest',
        `Minutes 20 to 39 of an hour, ${BEAST}`,
      ),
      portal(
        1035,
        'suicune',
        'Trackless Forest',
        `Minutes 40 to 59 of an hour, ${BEAST}`,
      ),
      portal(
        1036,
        'spiritomb',
        'Sea Mauville',
        'Locked storage room, requires an Odd Keystone',
      ),
      portal(1037, 'uxie', 'Nameless Cavern', `20:00 to 20:59, ${LAKE}`),
      portal(1038, 'mesprit', 'Nameless Cavern', `4:00 to 19:59, ${LAKE}`),
      portal(1039, 'azelf', 'Nameless Cavern', `21:00 to 3:59, ${LAKE}`),
      portal(
        1040,
        'palkia',
        'Sky near Dewford Town',
        'Requires Uxie, Mesprit, and Azelf in the party',
        OR,
      ),
      portal(
        1041,
        'dialga',
        'Sky near Dewford Town',
        'Requires Uxie, Mesprit, and Azelf in the party',
        AS,
      ),
      portal(
        1042,
        'giratina',
        'Sky near Dewford Town',
        'Requires Dialga and Palkia in the party',
      ),
      portal(1043, 'heatran', 'Scorched Slab', 'After Groudon or Kyogre'),
      portal(
        1044,
        'regigigas',
        'Island Cave',
        'During the day, requires the three golems in the party, with a nickname and an icy item for Regice',
      ),
      portal(1045, 'cresselia', 'Crescent Isle', 'Mirage spot of the day'),
      portal(
        1046,
        'cobalion',
        'Pathless Plain',
        `Only on Sundays, Wednesdays, and Fridays, ${SWORD}`,
      ),
      portal(
        1047,
        'terrakion',
        'Pathless Plain',
        `Only on Tuesdays and Saturdays, ${SWORD}`,
      ),
      portal(
        1048,
        'virizion',
        'Pathless Plain',
        `Only on Mondays and Thursdays, ${SWORD}`,
      ),
      portal(
        1049,
        'tornadus',
        'Sky near Fortree City',
        'Requires Castform in the party',
        OR,
      ),
      portal(
        1050,
        'thundurus',
        'Sky near Fortree City',
        'Requires Castform in the party',
        AS,
      ),
      portal(
        1051,
        'landorus',
        'Sky near Fortree City',
        'Requires Tornadus and Thundurus in the party',
      ),
      portal(
        1052,
        'reshiram',
        'Fabled Cave',
        'Requires a Lv. 100 Pokémon in the party',
        OR,
      ),
      portal(
        1053,
        'zekrom',
        'Fabled Cave',
        'Requires a Lv. 100 Pokémon in the party',
        AS,
      ),
      portal(
        1054,
        'kyurem',
        'Gnarled Den',
        'Requires Reshiram and Zekrom in the party',
      ),
    ],
  },
  {
    title: 'In-game trades',
    entries: [
      {
        no: 1001,
        species: 'makuhita',
        kind: 'trade',
        where: 'Rustboro City',
        how: 'Trade a Slakoth for Makit',
      },
      {
        no: 1002,
        species: 'skitty',
        kind: 'trade',
        where: 'Fortree City',
        how: 'Trade a Spinda for Skitit',
      },
      {
        no: 1003,
        species: 'corsola',
        kind: 'trade',
        where: 'Pacifidlog Town',
        how: 'Trade a Bellossom for Coroso',
      },
    ],
  },
];

export default {
  game: OR,
  name: 'Omega Ruby and Alpha Sapphire',
  versions: [OR, AS],
  versionGroup: 'omega-ruby-alpha-sapphire',
  dex: 'Hoenn',
  generation: 6,
  pokedex: 'updated-hoenn',
  starters: ['treecko', 'torchic', 'mudkip'],
  // PokeAPI is missing most of these two games
  wild: table,
  // Places after the Pokémon League
  late: (where) => /^(Sky Pillar|Victory Road|Ever Grande)/.test(where),
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
