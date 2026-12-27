import wild from './omega-ruby-wild.js';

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

// Never reuse or change a number because progress is saved under it
const EXTRA_BOXES = [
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
      {
        no: 1021,
        species: 'pikachu',
        form: 'pikachu-cosplay',
        kind: 'gift',
        level: 20,
        where: 'Contest Halls',
        how: 'Gift after a first contest',
        note: 'Cosplay Pikachu cannot evolve or breed.',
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
];

export default {
  game: OR,
  name: 'Omega Ruby and Alpha Sapphire',
  versions: [OR, AS],
  versionGroup: 'omega-ruby-alpha-sapphire',
  dex: 'Hoenn',
  generation: 6,
  // Hoenn is Gen 3 so only other Pokémon get a generation mark
  home: 3,
  pokedex: 'updated-hoenn',
  starters: ['treecko', 'torchic', 'mudkip'],
  // PokeAPI is missing most of these two games
  wild,
  // Places after the Pokémon League
  late: (where) => /^(Sky Pillar|Victory Road|Ever Grande)/.test(where),
  special: SPECIAL,
  extraBoxes: EXTRA_BOXES,
};
