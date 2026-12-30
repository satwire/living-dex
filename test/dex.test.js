import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { addressOf, pageOf } from '../public/bulbapedia.js';

/** Dex of a game. */
const load = async (game) =>
  JSON.parse(
    await readFile(new URL(`../data/${game}.json`, import.meta.url), 'utf8'),
  );
const platinum = await load('platinum');
const emerald = await load('emerald');
const crystal = await load('crystal');
const yellow = await load('yellow');
const fireRed = await load('firered');
const heartGold = await load('heartgold');
const black = await load('black');
const x = await load('x');
const sun = await load('sun');
const black2 = await load('black-2');
const omegaRuby = await load('omega-ruby');
const ultraSun = await load('ultra-sun');
const bank = await load('bank');
const GAMES = [
  yellow,
  crystal,
  emerald,
  fireRed,
  platinum,
  heartGold,
  black,
  black2,
  x,
  omegaRuby,
  sun,
  ultraSun,
];

// Boxes that needed a Nintendo event
const EVENT_BOXES = [
  'Event-exclusive',
  'Pikachu in a cap',
  'Special Pikachu and Greninja',
  'Dream World promotions',
];
// Boxes for Pokémon outside the dex of each game
const WILD_BOXES = {
  emerald: ['Safari Zone and caves'],
  firered: ['Sevii Islands'],
  platinum: [
    'Grass and caves',
    'Surfing and fishing',
    'Swarms',
    'Poké Radar',
    'Daily Pokémon and fossils',
    'Unown',
  ],
  heartgold: [
    'Swarms, Headbutt, and Bug Contest',
    'Hoenn and Sinnoh Sounds',
    'Safari Zone 1',
    'Safari Zone 2',
    'Pokéwalker and fossils',
    'Unown',
  ],
  black: [
    'Grass and caves 1',
    'Grass and caves 2',
    'Rustling grass',
    'Surfing',
    'Fishing',
    'Fishing in rippling water',
    'White Forest',
    'Swarms and fossils',
  ],
  'black-2': [
    'Hidden Grottoes and Nature Preserve',
    'Fishing',
    'Swarms and fossils',
  ],
  x: [
    'Friend Safari, first slot',
    'Friend Safari, second slot',
    'Friend Safari, third slot',
    'Fossils',
  ],
  'omega-ruby': [
    'DexNav 1',
    'DexNav 2',
    'Mirage spots 1',
    'Mirage spots 2',
    'Unown',
    'Sky and fossils',
  ],
};

// Boxes with other looks of Pokémon in the dex
const FORM_BOXES = ['Other forms', 'Vivillon'];
// Boxes that a game has in all
const LIMITS = {
  yellow: 12,
  crystal: 14,
  emerald: 14,
  firered: 14,
  platinum: 18,
  heartgold: 18,
  black: 24,
  'black-2': 24,
  x: 31,
  'omega-ruby': 31,
  sun: 32,
  'ultra-sun': 32,
  bank: 100,
};

/** Maps of a game. */
const loadMaps = async (game) =>
  (await import(`../public/maps/${game}.js`)).default;

/** Names of the Pokémon with a source. */
const named = (dex, source) =>
  dex.pokemon.filter((p) => p.source === source).map((p) => p.name);
/** Versions to trade with for each Pokémon that needs it. */
const trades = (dex) =>
  Object.fromEntries(
    dex.pokemon
      .filter((p) => p.source === 'trade')
      .map((p) => [p.name, p.tradeFrom.join()]),
  );

test('Platinum: only the missing families need a trade, from the right version', () =>
  assert.deepEqual(trades(platinum), {
    Misdreavus: 'pearl',
    Mismagius: 'pearl',
    Murkrow: 'diamond',
    Honchkrow: 'diamond',
    Glameow: 'pearl',
    Purugly: 'pearl',
    Stunky: 'diamond',
    Skuntank: 'diamond',
  }));

test('Emerald: only the missing families and Jirachi need a trade, from the right version', () =>
  assert.deepEqual(trades(emerald), {
    Surskit: 'ruby,sapphire',
    Masquerain: 'ruby,sapphire',
    Meditite: 'ruby,sapphire',
    Medicham: 'ruby,sapphire',
    Roselia: 'ruby,sapphire',
    Zangoose: 'ruby',
    Lunatone: 'sapphire',
    Jirachi: 'ruby,sapphire',
  }));

test('Yellow, Crystal, and Emerald: the ones that one save cannot have need a trade too', () => {
  const others = (dex) =>
    Object.fromEntries(
      dex.pokemon
        .filter((p) => p.source !== 'trade' && p.tradeFrom.length)
        .map((p) => [p.name, p.tradeFrom.join()]),
    );
  const from = (versions, names) =>
    Object.fromEntries(names.split(' ').map((name) => [name, versions]));
  assert.deepEqual(others(yellow), {
    ...from(
      'red,blue',
      'Ivysaur Venusaur Charmeleon Charizard Wartortle Blastoise Hitmonlee Hitmonchan',
    ),
    'Mr. Mime': 'red,blue',
    ...from(
      'red,blue',
      'Vaporeon Jolteon Flareon Omanyte Omastar Kabuto Kabutops',
    ),
  });
  assert.deepEqual(
    others(crystal),
    from(
      'gold,silver',
      'Chikorita Bayleef Meganium Cyndaquil Quilava Typhlosion Totodile Croconaw Feraligatr',
    ),
  );
  assert.deepEqual(others(emerald), {
    ...from(
      'ruby,sapphire',
      'Treecko Grovyle Sceptile Torchic Combusken Blaziken Mudkip Marshtomp Swampert Huntail Gorebyss',
    ),
    Latias: 'sapphire',
    Latios: 'ruby',
  });
});

test('Crystal: only the missing families need a trade, from the right version', () =>
  assert.deepEqual(trades(crystal), {
    Mareep: 'gold,silver',
    Flaaffy: 'gold,silver',
    Ampharos: 'gold,silver',
    Girafarig: 'gold,silver',
    Remoraid: 'gold,silver',
    Octillery: 'gold,silver',
    Mankey: 'gold',
    Primeape: 'gold',
    Vulpix: 'silver',
    Ninetales: 'silver',
  }));

test('Yellow: only the missing families need a trade, from the right version', () =>
  assert.deepEqual(trades(yellow), {
    Weedle: 'red,blue',
    Kakuna: 'red,blue',
    Beedrill: 'red,blue',
    Ekans: 'red',
    Arbok: 'red',
    // The starter Pikachu refuses the Thunder Stone
    Raichu: 'red,blue',
    Meowth: 'blue',
    Persian: 'blue',
    Koffing: 'red,blue',
    Weezing: 'red,blue',
    Jynx: 'red,blue',
    Electabuzz: 'red',
    Magmar: 'blue',
  }));

/** First of each family that only one game of the pair has. */
const exclusives = (dex) =>
  Object.fromEntries(
    dex.versions.map((v) => [
      v,
      dex.pokemon
        .filter((p) => p.source === 'only' && p.tradeFrom.join() === v)
        .filter((p) => !p.evolution)
        .map((p) => p.name),
    ]),
  );

test('FireRed and LeafGreen: the ones that only one game has', () => {
  assert.deepEqual(exclusives(fireRed), {
    firered: [
      'Ekans',
      'Oddish',
      'Psyduck',
      'Growlithe',
      'Shellder',
      'Scyther',
      'Electabuzz',
    ],
    leafgreen: [
      'Sandshrew',
      'Vulpix',
      'Bellsprout',
      'Slowpoke',
      'Staryu',
      'Magmar',
      'Pinsir',
    ],
  });
  assert.deepEqual(trades(fireRed), {});
});

test('HeartGold and SoulSilver: the ones that only one game has', () => {
  assert.deepEqual(exclusives(heartGold), {
    heartgold: [
      'Spinarak',
      'Growlithe',
      'Mankey',
      'Gligar',
      'Phanpy',
      'Mantine',
      'Omanyte',
    ],
    soulsilver: [
      'Ledyba',
      'Vulpix',
      'Meowth',
      'Delibird',
      'Teddiursa',
      'Skarmory',
      'Kabuto',
    ],
  });
  assert.deepEqual(trades(heartGold), {});
});

test('Black and White: the ones that only one game has', () =>
  assert.deepEqual(exclusives(black), {
    // An in-game trade gives Cottonee and Petilil in the other game
    black: ['Gothita', 'Vullaby', 'Tornadus', 'Reshiram'],
    white: ['Solosis', 'Rufflet', 'Thundurus', 'Zekrom'],
  }));

test('X and Y: the ones that only one game has', () =>
  assert.deepEqual(exclusives(x), {
    x: [
      'Swirlix',
      'Clauncher',
      'Staryu',
      'Houndour',
      'Sawk',
      'Pinsir',
      'Poochyena',
      'Aron',
      'Xerneas',
    ],
    y: [
      'Spritzee',
      'Skrelp',
      'Shellder',
      'Electrike',
      'Throh',
      'Heracross',
      'Purrloin',
      'Larvitar',
      'Yveltal',
    ],
  }));

test('Sun and Moon: the ones that only one game has', () => {
  assert.deepEqual(exclusives(sun), {
    sun: [
      'Rufflet',
      'Cottonee',
      'Passimian',
      'Cranidos',
      'Tirtouga',
      'Turtonator',
      'Vulpix',
      'Buzzwole',
      'Kartana',
    ],
    moon: [
      'Vullaby',
      'Petilil',
      'Oranguru',
      'Shieldon',
      'Archen',
      'Drampa',
      'Sandshrew',
      'Pheromosa',
      'Celesteela',
    ],
  });
  // Both evolve from Cosmoem
  assert.deepEqual(
    ['Solgaleo', 'Lunala'].map(
      (name) => sun.pokemon.find((p) => p.name === name).tradeFrom[0],
    ),
    ['sun', 'moon'],
  );
});

test('Black 2 and White 2: the ones that only one game has', () => {
  assert.deepEqual(exclusives(black2), {
    'black-2': ['Magby', 'Buneary', 'Vullaby', 'Gothita', 'Spoink', 'Zekrom'],
    'white-2': ['Elekid', 'Skitty', 'Rufflet', 'Solosis', 'Numel', 'Reshiram'],
  });
  // Neither game has the three from the sky
  assert.deepEqual(trades(black2), {
    Tornadus: 'black',
    Thundurus: 'white',
    Landorus: 'black,white',
  });
});

test('Omega Ruby and Alpha Sapphire: the ones that only one game has', () =>
  assert.deepEqual(exclusives(omegaRuby), {
    'omega-ruby': [
      'Seedot',
      'Mawile',
      'Zangoose',
      'Solrock',
      'Latios',
      'Groudon',
    ],
    'alpha-sapphire': [
      'Lotad',
      'Sableye',
      'Seviper',
      'Lunatone',
      'Latias',
      'Kyogre',
    ],
  }));

test('Ultra Sun and Ultra Moon: the ones that only one game has', () => {
  assert.deepEqual(exclusives(ultraSun), {
    'ultra-sun': [
      'Rufflet',
      'Cottonee',
      'Passimian',
      'Omanyte',
      'Anorith',
      'Cranidos',
      'Tirtouga',
      'Tyrunt',
      'Turtonator',
      'Houndour',
      'Golett',
      'Vulpix',
      'Clauncher',
      'Blacephalon',
      'Buzzwole',
      'Kartana',
    ],
    'ultra-moon': [
      'Vullaby',
      'Petilil',
      'Oranguru',
      'Kabuto',
      'Lileep',
      'Shieldon',
      'Archen',
      'Amaura',
      'Electrike',
      'Baltoy',
      'Drampa',
      'Sandshrew',
      'Skrelp',
      'Stakataka',
      'Pheromosa',
      'Celesteela',
    ],
  });
  // What a fossil evolves into is in the same game
  assert.deepEqual(
    ['Rampardos', 'Aurorus', 'Solgaleo', 'Lunala'].map((name) =>
      ultraSun.pokemon.find((p) => p.name === name).tradeFrom.join(),
    ),
    ['ultra-sun', 'ultra-moon', 'ultra-sun', 'ultra-moon'],
  );
});

test('the special sources are the expected ones', () => {
  assert.deepEqual(named(platinum, 'ranger'), ['Manaphy']);
  assert.deepEqual(named(platinum, 'event'), []);
  assert.deepEqual(named(emerald, 'pick'), [
    'Huntail',
    'Gorebyss',
    'Latias',
    'Latios',
  ]);
  assert.deepEqual(named(emerald, 'event'), ['Deoxys']);
  assert.deepEqual(named(crystal, 'event'), ['Mew', 'Celebi']);
  assert.deepEqual(named(yellow, 'event'), ['Mew']);
  assert.deepEqual(named(fireRed, 'event'), ['Mew']);
  assert.deepEqual(named(heartGold, 'event'), ['Mew', 'Celebi']);
  assert.deepEqual(named(black, 'event'), [
    'Victini',
    'Zorua',
    'Zoroark',
    'Keldeo',
    'Meloetta',
    'Genesect',
  ]);
  assert.deepEqual(named(x, 'event'), ['Diancie', 'Hoopa', 'Volcanion']);
  assert.deepEqual(named(x, 'choice'), ['Articuno', 'Zapdos', 'Moltres']);
  assert.deepEqual(named(sun, 'event'), ['Magearna', 'Marshadow']);
  // Zorua is a gift in Black 2 and Deoxys is in the story of Omega Ruby
  assert.deepEqual(named(black2, 'event'), [
    'Victini',
    'Keldeo',
    'Meloetta',
    'Genesect',
  ]);
  assert.deepEqual(named(omegaRuby, 'event'), ['Jirachi']);
  assert.deepEqual(named(ultraSun, 'event'), [
    'Magearna',
    'Marshadow',
    'Zeraora',
  ]);
  assert.deepEqual(named(black2, 'pick'), [
    'Tirtouga',
    'Carracosta',
    'Archen',
    'Archeops',
  ]);
  assert.deepEqual(named(omegaRuby, 'pick'), [
    'Lileep',
    'Cradily',
    'Anorith',
    'Armaldo',
  ]);
  assert.deepEqual(named(yellow, 'pick'), [
    'Hitmonlee',
    'Hitmonchan',
    'Omanyte',
    'Omastar',
    'Kabuto',
    'Kabutops',
  ]);
  assert.deepEqual(
    emerald.extraBoxes[1].pokemon
      .filter((p) => p.kind === 'gift' && p.source === 'choice')
      .map((p) => p.name),
    ['Chikorita', 'Cyndaquil', 'Totodile'],
  );
});

test('abilities are the ones from that generation', () => {
  const of = (dex, name) => dex.pokemon.find((p) => p.name === name).abilities;
  // Super Luck came in Gen 4
  assert.deepEqual(of(emerald, 'Absol'), ['Pressure']);
  assert.deepEqual(of(platinum, 'Absol'), ['Pressure', 'Super Luck']);
  // Feebas gained Oblivious in Gen 5
  assert.deepEqual(of(platinum, 'Feebas'), ['Swift Swim']);
  for (const dex of [platinum, fireRed, emerald, heartGold])
    for (const p of [dex, ...dex.extraBoxes].flatMap((b) => b.pokemon))
      assert.ok([1, 2].includes(p.abilities.length), p.name);
  // Gengar lost Levitate in Gen 7
  assert.deepEqual(of(x, 'Gengar'), ['Levitate']);
  assert.deepEqual(of(sun, 'Gengar'), ['Cursed Body']);
  assert.equal(x.pokemon[0].hiddenAbility, 'Bulletproof');
  for (const dex of [black, black2, x, omegaRuby, sun, ultraSun])
    for (const p of dex.pokemon) {
      assert.ok([1, 2].includes(p.abilities.length), p.name);
      assert.ok(!p.abilities.includes(p.hiddenAbility), p.name);
    }
  // Abilities came in Gen 3
  for (const dex of [yellow, crystal])
    assert.ok(dex.pokemon.every((p) => p.abilities.length === 0));
});

test('evolutions are the ones from that generation', () => {
  const of = (dex, name) => dex.pokemon.find((p) => p.name === name).evolution;
  assert.equal(
    of(crystal, 'Hitmonlee'),
    'Evolve Tyrogue at level 20 with Attack higher than Defense',
  );
  assert.equal(
    of(crystal, 'Slowking'),
    "Evolve Slowpoke by trading it while it holds a King's Rock",
  );
  assert.equal(of(crystal, 'Magneton'), 'Evolve Magnemite at level 30');
  // Omega Ruby has a place of its own
  assert.equal(
    of(x, 'Magnezone'),
    'Evolve Magneton by leveling it up on Route 13',
  );
  assert.equal(
    of(omegaRuby, 'Magnezone'),
    'Evolve Magneton by leveling it up in New Mauville',
  );
});

test('Crystal: follows the original Johto dex, from Chikorita to Celebi', () => {
  const at = (no) => crystal.pokemon.find((p) => p.no === no)?.name;
  assert.equal(crystal.pokemon[0].name, 'Chikorita');
  assert.deepEqual([1, 10, 22, 100, 152, 219, 224, 238, 251].map(at), [
    'Chikorita',
    'Pidgey',
    'Pikachu',
    'Nidoking',
    'Smoochum',
    'Lapras',
    'Aerodactyl',
    'Raikou',
    'Celebi',
  ]);
});

test('FireRed and LeafGreen: numbers are the National ones', () =>
  assert.ok(fireRed.pokemon.every((p) => p.no === p.nationalNo)));

test('FireRed and LeafGreen: trades and starters differ between the two', () => {
  const extra = (slug) =>
    fireRed.extraBoxes.flatMap((b) => b.pokemon).find((p) => p.slug === slug);
  for (const slug of ['nidoran-f', 'nidorina'])
    assert.deepEqual(extra(slug).tradeFrom, ['firered'], slug);
  for (const slug of ['nidoran-m', 'nidorino'])
    assert.deepEqual(extra(slug).tradeFrom, ['leafgreen'], slug);
  for (const [slug, starter] of [
    ['raikou', 'Squirtle'],
    ['entei', 'Bulbasaur'],
    ['suicune', 'Charmander'],
  ])
    assert.ok(extra(slug).note.includes(`comes with ${starter}`), slug);
  // Each game has one Forme
  for (const [slug, game] of [
    ['deoxys-attack', 'FireRed'],
    ['deoxys-defense', 'LeafGreen'],
  ])
    assert.ok(extra(slug).note.includes(`Forme in ${game}.`), slug);
});

test('HeartGold and SoulSilver: follows the updated Johto dex', () => {
  const at = (no) => heartGold.pokemon.find((p) => p.no === no).name;
  assert.deepEqual([1, 102, 124, 181, 183, 197, 256].map(at), [
    'Chikorita',
    'Yanmega',
    'Ambipom',
    'Lickilicky',
    'Tangrowth',
    'Mamoswine',
    'Celebi',
  ]);
});

test('HeartGold and SoulSilver: places have the names of these games', () => {
  const places = (dex, name) =>
    dex.pokemon.find((p) => p.name === name).locations.map((l) => l.where);
  assert.ok(places(heartGold, 'Gastly').includes('Bell Tower'));
  assert.ok(places(crystal, 'Gastly').includes('Tin Tower'));
  assert.ok(places(heartGold, 'Onix').includes('Cliff Cave'));
  // PokeAPI wrongly puts both in the Safari Zone
  for (const name of ['Golem', 'Pidgeotto'])
    assert.ok(!places(heartGold, name).includes('Safari Zone'), name);
});

test('HeartGold and SoulSilver: has the ones that look different', () => {
  const slugs = heartGold.extraBoxes.flatMap((b) =>
    b.pokemon.map((p) => p.slug),
  );
  for (const slug of ['gyarados-shiny', 'pichu-spiky-eared', 'giratina-origin'])
    assert.ok(slugs.includes(slug), slug);
});

test('Yellow: follows the Kanto dex, with the types from before Steel', () => {
  const at = (no) => yellow.pokemon.find((p) => p.no === no);
  assert.deepEqual(
    [1, 25, 81, 151].map((no) => at(no).name),
    ['Bulbasaur', 'Pikachu', 'Magnemite', 'Mew'],
  );
  assert.ok(yellow.pokemon.every((p) => p.no === p.nationalNo));
  assert.deepEqual(at(81).types, ['electric']);
});

test('Black and White: follows the Unova dex, from Victini at 0', () => {
  assert.deepEqual(
    [0, 1, 75, 155].map((i) => [
      black.pokemon[i].name,
      black.pokemon[i].number ?? black.pokemon[i].no,
    ]),
    [
      ['Victini', 0],
      ['Snivy', 1],
      ['Garbodor', 75],
      ['Genesect', 155],
    ],
  );
});

test('X and Y: follows the three Kalos dexes, each from its own number 1', () => {
  const parts = Map.groupBy(x.pokemon, (p) => p.part);
  assert.deepEqual(
    [...parts].map(([part, list]) => [part, list.length]),
    [
      ['Central Kalos', 153],
      ['Coastal Kalos', 153],
      ['Mountain Kalos', 151],
    ],
  );
  for (const list of parts.values())
    assert.deepEqual(
      list.map((p) => p.number ?? p.no),
      list.map((_, i) => i + 1),
    );
  assert.deepEqual(
    [...parts.values()].map((list) => list[0].name),
    ['Chespin', 'Drifloon', 'Diglett'],
  );
});

test('Sun and Moon: follows the Alola dex, in the forms of Alola', () => {
  const at = (no) => sun.pokemon.find((p) => p.no === no);
  assert.deepEqual(
    [1, 15, 26, 302].map((no) => at(no).slug),
    ['rowlet', 'rattata-alola', 'raichu-alola', 'marshadow'],
  );
  assert.deepEqual(at(15).types, ['dark', 'normal']);
  assert.equal(at(25).slug, 'pikachu');
});

test('Black 2, Omega Ruby, and Ultra Sun: follow the updated dexes', () => {
  const ends = (dex) =>
    [dex.pokemon[0], dex.pokemon.at(-1)].map((p) => [p.slug, p.number ?? p.no]);
  assert.deepEqual(ends(black2), [
    ['victini', 0],
    ['genesect', 300],
  ]);
  assert.deepEqual(ends(omegaRuby), [
    ['treecko', 1],
    ['deoxys', 211],
  ]);
  assert.deepEqual(ends(ultraSun), [
    ['rowlet', 1],
    ['zeraora', 403],
  ]);
  assert.equal(ultraSun.pokemon[14].slug, 'rattata-alola');
});

test('Omega Ruby: places come from its own table', () => {
  const places = (name) =>
    omegaRuby.pokemon.find((p) => p.name === name).locations;
  assert.deepEqual(places('Skarmory'), [{ where: 'Route 113', how: '' }]);
  assert.deepEqual(places('Relicanth')[0], {
    where: 'Route 107',
    how: 'Underwater seaweed, requires Dive',
  });
  // Each game has its own hideout
  assert.deepEqual(
    places('Staryu').map((l) => `${l.where}: ${l.how}`),
    [
      'Lilycove City: Fishing with the Super Rod',
      'Team Magma Hideout: Fishing with the Super Rod (Omega Ruby only)',
      'Team Aqua Hideout: Fishing with the Super Rod (Alpha Sapphire only)',
    ],
  );
});

test('Black 2: a place says so if the two games differ there', () =>
  assert.deepEqual(
    black2.pokemon.find((p) => p.name === 'Heracross').locations[0],
    {
      where: 'Lostlorn Forest',
      how: 'Dark grass (Black 2), Hidden Grotto (White 2)',
    },
  ));

test('Black 2 and Omega Ruby: have the ones that look different', () => {
  const has = (dex, slug) =>
    dex.extraBoxes.flatMap((b) => b.pokemon).some((p) => p.slug === slug);
  for (const slug of ['haxorus-shiny', 'gible-shiny', 'dratini-shiny'])
    assert.ok(has(black2, slug), slug);
  assert.ok(has(omegaRuby, 'pikachu-cosplay'));
});

test('Crystal: has the Red Gyarados next to the ordinary one', () => {
  const red = crystal.extraBoxes
    .at(-1)
    .pokemon.find((p) => p.kind === 'static');
  assert.deepEqual(
    [red.slug, red.level, red.locations[0].where],
    ['gyarados-shiny', 30, 'Lake of Rage'],
  );
  assert.ok(crystal.pokemon.some((p) => p.slug === 'gyarados'));
});

test('Crystal: has every letter of Unown with the right puzzle', () => {
  const unown = crystal.extraBoxes
    .flatMap((b) => b.pokemon)
    .filter((p) => p.nationalNo === 201);
  assert.equal(
    unown.map((p) => p.name.replace('Unown ', '')).join(''),
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  );
  const puzzles = Object.groupBy(unown, (p) => p.locations[0].how);
  assert.deepEqual(
    Object.entries(puzzles).map(([how, list]) => [how, list.length]),
    [
      ['After solving the Kabuto puzzle', 11],
      ['After solving the Omanyte puzzle', 7],
      ['After solving the Aerodactyl puzzle', 5],
      ['After solving the Ho-Oh puzzle', 3],
    ],
  );
});

test('FireRed and LeafGreen: have every form of Unown in its chamber', () => {
  const { pokemon } = fireRed.extraBoxes.find((b) => b.title === 'Unown');
  assert.equal(
    pokemon.map((p) => p.name.replace('Unown ', '')).join(''),
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ!?',
  );
  // Only the two marks are new in Gen 3
  assert.deepEqual(
    pokemon.filter((p) => p.formGeneration).map((p) => [p.no, p.slug]),
    [
      [1019, 'unown-exclamation'],
      [1020, 'unown-question'],
    ],
  );
  const chambers = Object.groupBy(
    pokemon,
    (p) => p.locations[0].how.split(' ')[0],
  );
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(chambers).map(([chamber, forms]) => [
        chamber,
        forms.map((p) => p.name.at(-1)).join(''),
      ]),
    ),
    {
      Monean: 'A?',
      Rixy: 'BMVWX',
      Liptoo: 'CDHOU',
      Weepth: 'EINS',
      Scufib: 'FGKTY',
      Dilford: 'JLPQR',
      Viapois: 'Z!',
    },
  );
});

test('remakes count as their own generation instead of their region', () =>
  assert.deepEqual(
    [fireRed, heartGold, omegaRuby].map((dex) => dex.generation),
    [3, 4, 6],
  ));

test('the Spiky-eared Pichu and the special Pikachu are new forms', () => {
  const forms = (dex) =>
    dex.extraBoxes
      .flatMap((b) => b.pokemon)
      .filter((p) => p.formGeneration && p.nationalNo !== 201)
      .map((p) => [p.slug, p.formGeneration]);
  // Zygarde is from Gen 6
  const zygarde = ['zygarde-10', 7];
  assert.deepEqual(forms(heartGold), [['pichu-spiky-eared', 4]]);
  assert.deepEqual(
    forms(omegaRuby),
    ['cosplay', 'rock-star', 'belle', 'pop-star', 'phd', 'libre'].map(
      (costume) => [`pikachu-${costume}`, 6],
    ),
  );
  const caps = ['original', 'hoenn', 'sinnoh', 'unova', 'kalos', 'alola'].map(
    (cap) => [`pikachu-${cap}-cap`, 7],
  );
  assert.deepEqual(forms(sun), [zygarde, ...caps, ['greninja-ash', 7]]);
  assert.deepEqual(forms(ultraSun), [
    zygarde,
    ...caps,
    ['pikachu-partner-cap', 7],
  ]);
});

const GBA_SLOT =
  /^With (Ruby|Sapphire|Emerald|FireRed|LeafGreen) in slot 2 and the National Dex$/;

test('Platinum: has the wild Pokémon outside the Sinnoh dex by how they are found', () => {
  const boxes = platinum.extraBoxes.slice(0, WILD_BOXES.platinum.length);
  // The last box ends with the ones from My Pokémon Ranch
  boxes.push({ pokemon: platinum.extraBoxes.at(-1).pokemon.slice(0, -3) });
  assert.deepEqual(
    boxes.map((b) => b.pokemon.length),
    [28, 21, 22, 29, 18, 28, 24],
  );
  const ways = [
    /^$|^(In the morning|At night)/,
    /^(Surfing|Fishing with the (Good|Super) Rod)$/,
    /^During a swarm$/,
    /^With the Poké Radar$/,
    /^In the daily rotation with the National Dex$|, revived in Oreburgh City$/,
    /^(Only in the \w+ room of|In the dead ends beside|Room at the end of Maniac Tunnel)/,
    GBA_SLOT,
  ];
  boxes.forEach((box, i) => {
    for (const p of box.pokemon)
      for (const { how } of p.locations) assert.match(how, ways[i], p.name);
  });
  assert.deepEqual(
    boxes
      .find((b) => b.title === 'Daily Pokémon and fossils')
      .pokemon.filter((p) => p.kind === 'fossil')
      .map((p) => p.name),
    ['Omanyte', 'Kabuto', 'Aerodactyl', 'Lileep', 'Anorith'],
  );
});

test('boxes outside the dex: have every way to find a Pokémon', () => {
  const count = (dex) =>
    dex.extraBoxes
      .filter((b) => WILD_BOXES[dex.game].includes(b.title))
      .flatMap((b) => b.pokemon).length;
  assert.deepEqual(
    [emerald, fireRed, platinum, heartGold, black, black2, x, omegaRuby].map(
      count,
    ),
    [20, 24, 146, 141, 186, 83, 62, 133],
  );
});

test('Unown: every form has its own slot in the games that have them', () => {
  const ways = (dex) => {
    const { pokemon } = dex.extraBoxes.find((b) => b.title === 'Unown');
    assert.deepEqual(
      pokemon.filter((p) => p.formGeneration === 3).map((p) => p.slug),
      ['unown-exclamation', 'unown-question'],
    );
    const letters = {};
    for (const p of pokemon)
      letters[p.locations[0].how] =
        (letters[p.locations[0].how] ?? '') + p.name.at(-1);
    return Object.values(letters);
  };
  assert.deepEqual(ways(platinum), [
    'ABCGHJKLMOPQSTUVWXYZ',
    'D',
    'E',
    'F',
    'I',
    'N',
    'R',
    '!?',
  ]);
  assert.deepEqual(ways(heartGold), [
    'ABCDEFGHIJ',
    'KLMNOPQ',
    'RSTUV',
    'WXYZ',
    '!?',
  ]);
  assert.deepEqual(ways(omegaRuby), ['ABCDEFGHIJKLMNOPQRSTUVWXYZ!?']);
});

/** Pokémon in the boxes with other forms. */
const formsOf = (dex) =>
  dex.extraBoxes
    .filter((b) => FORM_BOXES.includes(b.title.split(',')[0]))
    .flatMap((b) => b.pokemon)
    // HeartGold has its events and trades in the same box
    .filter((p) => dex !== heartGold || ['wild', 'change'].includes(p.kind));

test('other forms: the games have the ones from their generation', () => {
  const slugs = (dex) => formsOf(dex).map((p) => p.slug);
  /** Slugs of a species like "burmy-sandy". */
  const of = (species, ...looks) => looks.map((look) => `${species}-${look}`);
  const unova = [
    'unfezant-female',
    'basculin-blue-striped',
    ...of('deerling', 'summer', 'autumn', 'winter'),
    ...of('sawsbuck', 'summer', 'autumn', 'winter'),
    'frillish-female',
    'jellicent-female',
  ];
  const alola = [
    ...of('oricorio', 'pom-pom', 'pau', 'sensu'),
    'lycanroc-midnight',
    'zygarde-10',
  ];
  assert.deepEqual(slugs(platinum), [
    ...of('burmy', 'sandy', 'trash'),
    ...of('wormadam', 'sandy', 'trash'),
    ...of('shellos', 'east'),
    ...of('gastrodon', 'east'),
    'hippopotas-female',
    'hippowdon-female',
    ...of('rotom', 'heat', 'wash', 'frost', 'fan', 'mow'),
  ]);
  assert.deepEqual(slugs(heartGold), [
    ...of('burmy', 'sandy', 'trash'),
    'hippopotas-female',
  ]);
  assert.deepEqual(slugs(black), unova);
  assert.deepEqual(slugs(black2), [
    ...unova,
    'keldeo-resolute',
    'tornadus-therian',
    'thundurus-therian',
    'landorus-therian',
  ]);
  const flowers = ['yellow', 'orange', 'blue', 'white'];
  const sizes = ['small', 'large', 'super'];
  assert.deepEqual(slugs(x).slice(19), [
    ...of('flabebe', ...flowers),
    ...of('floette', ...flowers),
    ...of('florges', ...flowers),
    'pyroar-female',
    'meowstic-female',
    ...of('pumpkaboo', ...sizes),
    ...of('gourgeist', ...sizes),
  ]);
  assert.ok(
    slugs(x)
      .slice(0, 19)
      .every((slug) => slug.startsWith('vivillon-')),
  );
  assert.deepEqual(slugs(sun), alola);
  assert.deepEqual(slugs(ultraSun), [...alola, 'lycanroc-dusk']);
  for (const dex of [yellow, crystal, emerald, fireRed, omegaRuby])
    assert.deepEqual(slugs(dex), []);
});

test('other forms: each one is told apart and next to its species', () => {
  for (const dex of GAMES) {
    const names = new Set(dex.extraBoxes.flatMap((b) => b.pokemon));
    const known = new Set([
      ...dex.pokemon.map((p) => p.name),
      ...[...names].map((p) => p.name),
    ]);
    for (const p of formsOf(dex)) {
      assert.match(p.name, /^(.+ \(.+\)|(Heat|Wash|Frost|Fan|Mow) Rotom)$/);
      assert.ok(known.has(p.species), p.name);
      assert.ok(
        ['wild', 'gift', 'evolution', 'change'].includes(p.kind),
        p.name,
      );
    }
  }
});

test('other forms: the ones that needed an event or the right 3DS', () => {
  const from = (dex, source) =>
    formsOf(dex)
      .filter((p) => p.source === source)
      .map((p) => p.slug);
  assert.equal(from(platinum, 'event').length, 5);
  assert.deepEqual(from(black2, 'event'), ['keldeo-resolute']);
  assert.equal(from(black2, 'dream-radar').length, 3);
  assert.deepEqual(from(x, 'event'), ['vivillon-fancy', 'vivillon-poke-ball']);
  assert.equal(from(x, 'region').length, 17);
  assert.deepEqual(from(ultraSun, 'event'), ['lycanroc-dusk']);
});

test('other forms: places and types are the ones of the form', () => {
  const find = (dex, slug) =>
    [dex, ...dex.extraBoxes]
      .flatMap((b) => b.pokemon)
      .find((p) => p.slug === slug);
  // Mt. Coronet parts the two seas
  for (const species of ['shellos', 'gastrodon']) {
    const [west, east] = [species, `${species}-east`].map((slug) =>
      find(platinum, slug).locations.map((l) => l.where),
    );
    assert.ok(west.includes('Route 218') && east.includes('Route 213'));
    assert.ok(!west.some((where) => east.includes(where)), species);
    for (const dex of [sun, ultraSun])
      assert.ok(dex.pokemon.some((p) => p.slug === `${species}-east`));
  }
  assert.ok(emerald.pokemon.some((p) => p.slug === 'deoxys-speed'));
  // Rotom got new types in Gen 5
  assert.deepEqual(find(platinum, 'rotom-heat').types, ['electric', 'ghost']);
  assert.deepEqual(find(platinum, 'wormadam-trash').types, ['bug', 'steel']);
  assert.deepEqual(
    find(black, 'basculin-blue-striped').locations[0].how,
    'Surfing in rippling water (Black), Surfing (White)',
  );
  assert.equal(find(black, 'sawsbuck-winter').locations.length, 1);
  assert.equal(
    find(black2, 'jellicent-female').locations[0].how,
    'On Thursdays (White 2 only)',
  );
  assert.equal(find(x, 'meowstic-female').hiddenAbility, 'Competitive');
});

test('other games: Pokémon that they send say where they are from', () => {
  const from = (dex, source) =>
    dex.extraBoxes
      .flatMap((b) => b.pokemon)
      .filter((p) => p.source === source)
      .map((p) => p.name);
  assert.deepEqual(from(platinum, 'pokemon-ranch'), [
    'Wynaut',
    'Phione',
    'Mew',
  ]);
  assert.deepEqual(from(sun, 'special-demo'), ['Ash-Greninja']);
  assert.deepEqual(from(black2, 'dream-radar'), [
    'Tornadus (Therian Forme)',
    'Thundurus (Therian Forme)',
    'Landorus (Therian Forme)',
    'Porygon',
    'Hoothoot',
    'Smoochum',
    'Lugia',
    'Ho-Oh',
    'Dialga',
    'Palkia',
    'Giratina',
  ]);
  assert.equal(from(black, 'dream-world').length, 84);
  assert.equal(from(black2, 'dream-world').length, 57);
  for (const dex of [emerald, fireRed])
    assert.ok(from(dex, 'event').includes('Celebi'));
});

test('boxes outside the dex: the ones that only one game has', () => {
  const only = (dex) =>
    Object.fromEntries(
      dex.versions.map((version) => [
        version,
        dex.extraBoxes
          .filter((b) => WILD_BOXES[dex.game].includes(b.title))
          .filter((b) => b.title !== 'White Forest')
          .flatMap((b) => b.pokemon)
          .filter((p) => p.source === 'only' && p.tradeFrom[0] === version)
          .map((p) => p.name)
          .join(' '),
      ]),
    );
  assert.deepEqual(only(fireRed), {
    firered: 'Wooper Murkrow Qwilfish Delibird Skarmory',
    leafgreen: 'Marill Misdreavus Sneasel Remoraid Mantine',
  });
  assert.deepEqual(only(heartGold), {
    heartgold: 'Sableye Baltoy Anorith',
    soulsilver: 'Mawile Gulpin Lileep',
  });
  assert.deepEqual(only(black), {
    black:
      'Kakuna Murkrow Beedrill Honchkrow Huntail Houndour Shroomish Plusle Volbeat',
    white:
      'Metapod Misdreavus Butterfree Mismagius Wooper Surskit Corphish Gorebyss Paras Poochyena Minun Illumise',
  });
  assert.deepEqual(only(black2), {
    'black-2': 'Beedrill Stunky Huntail Ariados Sudowoodo Plusle Volbeat',
    'white-2': 'Butterfree Glameow Gorebyss Mr. Mime Ledian Minun Illumise',
  });
  assert.deepEqual(only(x), { x: 'Lileep Anorith', y: 'Omanyte Kabuto' });
  assert.deepEqual(only(omegaRuby), {
    'omega-ruby': 'Throh Skrelp Kabuto Shieldon Archen',
    'alpha-sapphire': 'Sawk Clauncher Omanyte Cranidos Tirtouga',
  });
});

test('Crystal: places in Johto come before the ones that open late', () => {
  const first = (name) =>
    crystal.pokemon.find((p) => p.name === name).locations[0];
  assert.equal(first('Onix').where, 'Union Cave');
  // The Super Rod is in Kanto
  assert.deepEqual(first('Dratini'), {
    where: "Dragon's Den",
    how: 'Fishing with the Good Rod',
  });
});

// Johto numbers of families that only Red, Blue, and Yellow have
const RED_BLUE_YELLOW = [
  220, 221, 222, 223, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236,
  237, 249,
];

// Places that are not on a map
const EVENTS =
  /^(Nintendo (events|Wi-Fi Connection)|Club Nintendo|Pokémon Colosseum)/;
const OFF_MAP = {
  emerald: ['Birth Island', 'Faraway Island', 'Navel Rock'],
  platinum: ['My Pokémon Ranch', 'Underground'],
  heartgold: ['Pokéwalker', 'Sinjoh Ruins'],
  black: ['Entree Forest'],
  'black-2': ['Entree Forest', 'Nature Preserve', 'Pokémon Dream Radar'],
  'omega-ruby': ['Mirage spots', 'Sky over Hoenn'],
  sun: ['Special Demo Version'],
  'ultra-sun': [
    'Ultra Crater',
    'Ultra Deep Sea',
    'Ultra Desert',
    'Ultra Forest',
    'Ultra Jungle',
    'Ultra Megalopolis',
    'Ultra Plant',
    'Ultra Ruin',
    'Ultra Space Wilds',
  ],
};
// The 32 that come and go
const MIRAGE_SPOT = /^Mirage (Cave|Forest|Island|Mountain) \w+ of /;
/** Corners of each part of an outline. */
const partsOf = (outline) =>
  outline
    .split('M')
    .slice(1)
    .map((part) => {
      const numbers = part.match(/-?[\d.]+/g).map(Number);
      if (!part.includes('a'))
        return Array.from({ length: numbers.length / 2 }, (_, i) =>
          numbers.slice(2 * i, 2 * i + 2),
        );
      const [x, y, radius] = numbers;
      return Array.from({ length: 60 }, (_, i) => [
        x + radius - radius * Math.cos((i * Math.PI) / 30),
        y + radius * Math.sin((i * Math.PI) / 30),
      ]);
    });
/** Whether a point is inside some closed lines. */
const isIn = (parts, x, y) =>
  parts
    .flatMap((part) => part.map((corner, i) => [part.at(i - 1), corner]))
    .filter(
      ([[a, b], [c, d]]) =>
        b > y !== d > y && x < a + ((y - b) / (d - b)) * (c - a),
    ).length %
    2 ===
  1;
/** Map pixels of a place. */
function pixelsOf(parts) {
  const corners = parts.flat();
  const [left, top] = [0, 1].map((i) =>
    Math.floor(Math.min(...corners.map((c) => c[i]))),
  );
  const [right, bottom] = [0, 1].map((i) =>
    Math.ceil(Math.max(...corners.map((c) => c[i]))),
  );
  const pixels = [];
  for (let y = top; y < bottom; y += 1)
    for (let x = left; x < right; x += 1)
      if (isIn(parts, x + 0.5, y + 0.5)) pixels.push(`${x},${y}`);
  return pixels;
}
/** Places of all Pokémon in a game. */
const wheres = (dex) =>
  [...dex.pokemon, ...dex.extraBoxes.flatMap((b) => b.pokemon)].flatMap((p) =>
    p.locations.map((l) => l.where),
  );

for (const dex of GAMES) {
  const { game } = dex;
  const maps = await loadMaps(game);

  test(`${dex.name}: every place is on a map`, () => {
    const off = OFF_MAP[game] ?? [];
    for (const where of wheres(dex))
      if (!EVENTS.test(where))
        assert.equal(
          maps.some((m) => m.places[where] || m.groups[where]),
          !off.includes(where) && !MIRAGE_SPOT.test(where),
          where,
        );
    for (const { places, groups } of maps)
      for (const place of Object.values(groups).flat())
        assert.ok(places[place], place);
  });

  test(`${dex.name}: every place has a page on Bulbapedia`, () => {
    const places = maps.flatMap((m) => Object.keys(m.places));
    for (const where of [...wheres(dex), ...places]) {
      const page = pageOf(where, game, maps);
      if (EVENTS.test(where) || where === 'Any water')
        assert.equal(page, null, where);
      else assert.doesNotMatch(page, /^Route|undefined/, where);
    }
  });

  test(`${dex.name}: places are inside the map and only touch`, () => {
    for (const { places, inside, columns, rows } of maps) {
      const taken = new Map();
      for (const [place, outline] of Object.entries(places)) {
        const parts = partsOf(outline);
        for (const [x, y] of parts.flat()) {
          assert.ok(x >= 0 && x <= columns * 8, place);
          assert.ok(y >= 0 && y <= rows * 8, place);
        }
        const own = pixelsOf(parts);
        assert.ok(own.length >= 32, place);
        // Either all or none of it is inside another place
        for (const pixel of own) {
          assert.equal(taken.get(pixel), inside[place], place);
          if (!inside[place]) taken.set(pixel, place);
        }
      }
    }
  });

  test(`${dex.name}: pictures have the size of the map`, async () => {
    for (const { picture, columns, rows } of maps) {
      const url = new URL(`../public/${picture}`, import.meta.url);
      const size = `viewBox="0 0 ${columns * 8} ${rows * 8}"`;
      assert.ok((await readFile(url, 'utf8')).includes(size), picture);
    }
  });
}

for (const [game, dex] of Object.entries({ yellow, firered: fireRed }))
  test(`${dex.name}: any water has every place to fish in`, async () => {
    const water = (await loadMaps(game)).flatMap((m) => m.groups['Any water']);
    for (const p of dex.pokemon)
      for (const { where, how } of p.locations)
        if (how.startsWith('Fishing') && where !== 'Any water')
          assert.ok(water.includes(where), where);
  });

for (const game of ['crystal', 'heartgold'])
  test(`${game}: only Route 27 is on both maps`, async () => {
    const [johto, kanto] = (await loadMaps(game)).map((m) =>
      Object.keys(m.places),
    );
    assert.deepEqual(
      johto.filter((name) => kanto.includes(name)),
      ['Route 27'],
    );
  });

test('places of several regions open the page of the right one', async () => {
  for (const [game, where, page] of [
    ['yellow', 'Route 1', 'Kanto Route 1'],
    ['yellow', 'Power Plant', 'Kanto Power Plant'],
    ['crystal', 'Route 29', 'Johto Route 29'],
    ['crystal', 'Route 27', 'Kanto Route 27'],
    ['heartgold', 'Safari Zone', 'Safari Zone (Johto)'],
    ['firered', 'Safari Zone', 'Safari Zone (Kanto)'],
    ['emerald', 'Safari Zone extension', 'Safari Zone (Hoenn)'],
    ['emerald', 'Magma Hideout', 'Magma Hideout (Jagged Pass)'],
    ['platinum', 'Victory Road', 'Victory Road (Sinnoh)'],
    ['platinum', 'Roaming Sinnoh', 'Roaming Pokémon'],
    ['black', 'Victory Road', 'Victory Road (Black and White)'],
    ['black-2', 'Victory Road', 'Victory Road (Black 2 and White 2)'],
    ['x', 'Berry Fields', 'Berry fields (Kalos)'],
    [
      'omega-ruby',
      'Mirage Cave south of Route 107',
      'Mirage Cave (south of Route 107)',
    ],
    ['omega-ruby', 'Mirage spots', 'Mirage spot'],
    [
      'sun',
      'Special Demo Version',
      'Pokémon Sun and Pokémon Moon Special Demo Version',
    ],
    ['sun', 'Berry Fields', 'Berry fields (Alola)'],
  ])
    assert.equal(pageOf(where, game, await loadMaps(game)), page);
  assert.equal(
    addressOf('Pokémon League (Sinnoh)'),
    'https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_League_(Sinnoh)',
  );
});

// Rules for every game
const BOXES = ['In-game events', 'In-game trades', 'Event-exclusive'];
for (const [dex, last, titles, tradeCount, repeatedTrades, leftOut = []] of [
  [
    platinum,
    210,
    [
      ...WILD_BOXES.platinum,
      'Other forms',
      'In-game events and trades',
      'Event-exclusive',
      'Game Boy Advance slot and Ranch',
    ],
    4,
    ['Abra', 'Chatot', 'Haunter', 'Magikarp'],
  ],
  // The fourth trade is Meowth from outside the Hoenn dex
  [
    emerald,
    202,
    [...WILD_BOXES.emerald, ...BOXES],
    4,
    ['Seedot', 'Plusle', 'Horsea'],
  ],
  // The Johto dex has every event except the Red Gyarados
  [
    crystal,
    251,
    ['Unown A–T', 'Unown U–Z, events, and trades'],
    7,
    ['Onix', 'Machop', 'Voltorb', 'Dodrio', 'Magneton', 'Aerodactyl', 'Xatu'],
    RED_BLUE_YELLOW,
  ],
  // The Kanto dex has every event
  [
    yellow,
    151,
    ['In-game trades'],
    7,
    ['Machamp', 'Mr. Mime', 'Dugtrio', 'Parasect', 'Rhydon', 'Dewgong', 'Muk'],
  ],
  [
    fireRed,
    151,
    [...WILD_BOXES.firered, 'Unown', ...BOXES],
    11,
    [
      'Mr. Mime',
      'Nidoran♀',
      'Nidoran♂',
      'Jynx',
      'Farfetch’d',
      'Nidorina',
      'Nidorino',
      'Lickitung',
      'Electrode',
      'Tangela',
      'Seel',
    ],
  ],
  [
    heartGold,
    256,
    [
      ...WILD_BOXES.heartgold,
      'Other forms, events, and trades',
      'Event-exclusive',
    ],
    10,
    [
      'Onix',
      'Machop',
      'Voltorb',
      'Dodrio',
      'Magneton',
      'Xatu',
      'Pikachu',
      'Rhyhorn',
      'Steelix',
    ],
  ],
  [
    black,
    156,
    [
      ...WILD_BOXES.black,
      'Other forms',
      ...BOXES.slice(0, 2),
      'Dream World promotions',
      'Dream World 1',
      'Dream World 2',
      'Dream World 3',
    ],
    7,
    ['Petilil', 'Cottonee', 'Basculin', 'Emolga'],
  ],
  [
    x,
    457,
    [...WILD_BOXES.x, 'Vivillon', 'Other forms', 'In-game trades'],
    9,
    [
      'Farfetch’d',
      'Steelix',
      'Bisharp',
      'Magikarp',
      'Eevee',
      'Ralts',
      'Chespin',
      'Fennekin',
      'Froakie',
    ],
  ],
  [
    sun,
    302,
    [
      'Island Scan',
      'Other forms',
      'In-game trades',
      'Special Pikachu and Greninja',
    ],
    7,
    [
      'Machop',
      'Bounsweet',
      'Poliwhirl',
      'Happiny',
      'Golem',
      'Steenee',
      'Talonflame',
    ],
  ],
  [
    black2,
    301,
    [
      ...WILD_BOXES['black-2'],
      'Other forms',
      ...BOXES.slice(0, 2),
      'Dream World promotions',
      'Dream World 1',
      'Dream World 2',
      'Dream Radar',
    ],
    24,
    ['Petilil', 'Cottonee', 'Gigalith', 'Tangrowth'],
  ],
  [
    omegaRuby,
    211,
    [
      ...WILD_BOXES['omega-ruby'],
      'Cosplay Pikachu',
      'In-game gifts',
      'In-game events',
      'In-game trades',
    ],
    3,
    ['Makuhita', 'Skitty', 'Corsola'],
  ],
  [
    ultraSun,
    403,
    [
      'Island Scan',
      'Red and Blue Ultra Wormholes',
      'Green and Yellow Ultra Wormholes',
      'Other forms',
      'In-game events',
      'In-game trades',
      'Pikachu in a cap',
    ],
    7,
    ['Hawlucha', 'Noibat', 'Barboach', 'Arbok', 'Trevenant', 'Tauros'],
  ],
]) {
  const extras = dex.extraBoxes.flatMap((b) => b.pokemon);

  const size = last - leftOut.length;
  test(`${dex.name}: has all ${size} dex entries, in order and with their own numbers`, () => {
    assert.deepEqual(
      dex.pokemon.map((p) => p.no),
      Array.from({ length: last }, (_, i) => i + 1).filter(
        (no) => !leftOut.includes(no),
      ),
    );
    assert.equal(new Set(dex.pokemon.map((p) => p.slug)).size, size);
  });

  // Yellow only has Pikachu and two pairs also have the Kanto starters
  const choices = { yellow: 0, heartgold: 18, x: 18 }[dex.game] ?? 9;
  test(`${dex.name}: ${choices} Pokemon are marked as a starter choice`, () =>
    assert.equal(named(dex, 'starter').length, choices));

  test(`${dex.name}: ways to get it start with a capital`, () => {
    for (const p of [...dex.pokemon, ...extras])
      for (const { how } of p.locations)
        assert.match(how, /^([A-Z\d]|$)/, p.name);
  });

  test(`${dex.name}: every Pokemon says how to get it`, () => {
    for (const p of [...dex.pokemon, ...extras])
      assert.ok(p.evolution || p.locations.length, p.name);
  });

  test(`${dex.name}: has no types or Pokemon from later games`, () => {
    const last = [0, 151, 251, 386, 493, 649, 721, 809][dex.generation];
    for (const p of [...dex.pokemon, ...extras]) {
      assert.ok(p.types.length, p.name);
      // Fairy came in Gen 6
      assert.ok(dex.generation > 5 || !p.types.includes('fairy'), p.name);
      assert.ok(p.nationalNo <= last, p.name);
    }
  });

  test(`${dex.name}: the extra boxes fit, and their numbers never clash with the dex`, () => {
    const room = dex.box.columns * dex.box.rows;
    assert.ok(dex.extraBoxes.every((b) => b.pokemon.length <= room));
    assert.ok(extras.every((p) => p.no > 1000));
    assert.equal(new Set(extras.map((p) => p.no)).size, extras.length);
  });

  test(`${dex.name}: encounters are listed once, and only trades repeat a dex slot`, () => {
    // Slugs tell shiny ones and forms apart
    const inDex = new Set(dex.pokemon.map((p) => p.slug));
    // Any letter counts in the dex and the A has its own slot too
    const repeats = extras.filter(
      (p) => inDex.has(p.slug) && p.name !== 'Unown A',
    );
    // A traded one can be a form that has a slot too
    const own = extras.filter((p) => p.kind !== 'trade');
    assert.equal(new Set(own.map((p) => p.slug)).size, own.length);
    assert.deepEqual(
      repeats.map((p) => p.name),
      repeatedTrades,
    );
    assert.ok(repeats.every((p) => p.kind === 'trade'));
    assert.equal(extras.filter((p) => p.kind === 'trade').length, tradeCount);
  });

  test(`${dex.name}: each extra box holds only its own kind`, () => {
    assert.deepEqual(
      dex.extraBoxes.map((b) => b.title),
      titles,
    );
    for (const box of dex.extraBoxes)
      for (const p of box.pokemon) {
        const { title } = box;
        if (p.kind === 'trade') assert.match(title, /trades/, p.name);
        if (title === 'In-game trades') assert.equal(p.kind, 'trade', p.name);
        if (!FORM_BOXES.includes(title))
          assert.equal(
            p.source === 'event',
            EVENT_BOXES.includes(title) && p.source !== 'special-demo',
            p.name,
          );
        if (WILD_BOXES[dex.game]?.includes(title))
          assert.ok(['wild', 'fossil'].includes(p.kind), p.name);
        if (titles.includes('In-game gifts'))
          assert.equal(
            p.kind === 'gift',
            ['In-game gifts', 'Cosplay Pikachu'].includes(title),
            p.name,
          );
      }
  });
}

test('no page has more boxes than the game', () => {
  for (const dex of [...GAMES, bank]) {
    const room = dex.box.columns * dex.box.rows;
    // Each part of the Kalos dex starts a new box
    const parts = Object.values(Object.groupBy(dex.pokemon, (p) => p.part));
    const boxes =
      parts.reduce((sum, part) => sum + Math.ceil(part.length / room), 0) +
      dex.extraBoxes.length;
    assert.ok(boxes <= LIMITS[dex.game], `${dex.name} has ${boxes} boxes`);
  }
});

test('extras from the game come first, then events, and then other games', () => {
  const OTHERS = [
    'ranger',
    'pokemon-ranch',
    'dream-world',
    'dream-radar',
    'special-demo',
  ];
  const rank = (p) => {
    if (p.source === 'event') return 1;
    const other =
      OTHERS.includes(p.source) ||
      p.locations.some(({ how }) => GBA_SLOT.test(how));
    return other ? 2 : 0;
  };
  const rising = (ranks) => ranks.every((r, i) => !i || r >= ranks[i - 1]);
  for (const dex of GAMES) {
    const boxes = dex.extraBoxes.map((b) => b.pokemon.map(rank));
    boxes.forEach((ranks, i) =>
      assert.ok(rising(ranks), `${dex.name} ${dex.extraBoxes[i].title}`),
    );
    assert.ok(rising(boxes.map(([first]) => first)), dex.name);
  }
});

test('every Pokemon and game has its picture', async () => {
  const files = async (folder) =>
    new Set(
      await readdir(new URL(`../public/sprites/${folder}/`, import.meta.url)),
    );
  const [sprites, icons] = await Promise.all(['gen7', 'icons'].map(files));
  const games = (await readdir(new URL('../data/', import.meta.url))).map(
    (file) => file.replace('.json', ''),
  );
  for (const dex of await Promise.all(games.map(load))) {
    assert.ok(icons.has(`${dex.game}.png`), dex.game);
    for (const p of [dex, ...dex.extraBoxes].flatMap((box) => box.pokemon))
      assert.ok(sprites.has(`${p.slug}.png`), p.slug);
  }
});

// Bank

/** Pokémon in the dex and the extra boxes. */
const slotsOf = (dex) => [dex, ...dex.extraBoxes].flatMap((box) => box.pokemon);
/** Slots of the games that fill a slot in Bank. */
const fillers = (p) =>
  Object.entries(p.from).flatMap(([game, numbers]) => {
    const dex = GAMES.find((d) => d.game === game);
    return numbers.map((no) => ({
      dex,
      slot: slotsOf(dex).find((s) => s.no === no),
    }));
  });
/** Pokémon in the boxes of Bank with a title. */
const inBank = (title) =>
  bank.extraBoxes
    .filter((box) => box.title.startsWith(title))
    .flatMap((box) => box.pokemon);

test('Bank: has the National Dex up to Gen 7 in order', () => {
  assert.deepEqual(
    bank.pokemon.map((p) => p.no),
    Array.from({ length: 807 }, (_, i) => i + 1),
  );
  for (const p of bank.pokemon) {
    assert.equal(p.nationalNo, p.no);
    assert.ok(p.types.length && p.abilities.length, p.name);
    assert.ok(p.locations.length || p.evolution, p.name);
  }
  assert.deepEqual(
    Object.keys(bank.games),
    GAMES.map((d) => d.game),
  );
});

test('Bank: each Pokémon is filled by every game of its own generation', () => {
  const LAST = [151, 251, 386, 493, 649, 721, 807];
  // Other forms only fill their own slots
  const forms = new Set(GAMES.flatMap(formsOf));
  for (const p of bank.pokemon) {
    const generation = LAST.findIndex((last) => p.no <= last) + 1;
    const own = GAMES.filter((dex) => dex.generation === generation).flatMap(
      (dex) =>
        slotsOf(dex)
          .filter((s) => s.nationalNo === p.no && !forms.has(s))
          .map((s) => `${dex.game} ${s.no}`),
    );
    assert.ok(own.length, p.name);
    assert.deepEqual(
      fillers(p).map(({ dex, slot }) => `${dex.game} ${slot.no}`),
      own,
      p.name,
    );
  }
});

test('Bank: has the special boxes of every game and not the ones for catching', () => {
  const SPECIAL =
    /^(Unown|Other forms|Vivillon|Cosplay Pikachu|Special Pikachu|Pikachu in a cap|Game Boy Advance slot and Ranch|Dream Radar|In-game|Event-exclusive|Dream World promotions)/;
  const slot2 = (p) => p.locations.some(({ how }) => GBA_SLOT.test(how));
  const filled = new Set(
    bank.extraBoxes
      .flatMap((box) => box.pokemon)
      .flatMap(fillers)
      .map(({ dex, slot }) => `${dex.game} ${slot.no}`),
  );
  const looks = new Set(inBank('Unown').map((p) => p.slug));
  for (const dex of GAMES)
    for (const { title, pokemon } of dex.extraBoxes)
      for (const p of pokemon) {
        // Unown only fills from the generation that a form came in
        const has =
          p.nationalNo === 201
            ? looks.has(p.slug)
            : filled.has(`${dex.game} ${p.no}`);
        assert.equal(
          has,
          SPECIAL.test(title) && !slot2(p),
          `${dex.game} ${title} ${p.name}`,
        );
      }
});

test('Bank: the forms have one slot each', () => {
  const unown = inBank('Unown');
  assert.equal(
    unown.map((p) => p.name.at(-1)).join(''),
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ!?',
  );
  assert.deepEqual(
    [...new Set(unown.map((p) => Object.keys(p.from).join()))],
    ['crystal', 'firered'],
  );
  assert.equal(inBank('Alolan forms').length, 18);
  for (const p of inBank('Alolan forms')) {
    assert.ok(p.slug.endsWith('-alola'), p.name);
    assert.deepEqual(Object.keys(p.from), ['sun', 'ultra-sun']);
  }
  assert.deepEqual(
    inBank('Special Pikachu').map((p) => p.formGeneration),
    [...Array(6).fill(6), ...Array(8).fill(7)],
  );
  for (const title of ['Special Pikachu', 'Dream World promotions'])
    assert.equal(
      new Set(inBank(title).map((p) => p.slug)).size,
      inBank(title).length,
    );
});

test('Bank: the other forms have three boxes and what they are like in Gen 7', () => {
  const all = [...inBank('Other forms'), ...inBank('Vivillon')];
  const titles = ['Other forms, Hoenn to Unova', 'Vivillon'];
  assert.deepEqual(
    [...titles, 'Other forms, Kalos to Alola'].map((t) => inBank(t).length),
    [30, 19, 26],
  );
  const slugs = new Set(all.map((p) => p.slug));
  assert.equal(slugs.size, all.length);
  // Every form of the games has a slot that fills from all of them
  for (const dex of GAMES)
    for (const p of formsOf(dex))
      assert.ok(
        all.find((slot) => slot.slug === p.slug).from[dex.game].includes(p.no),
        p.name,
      );
  assert.deepEqual(
    all.filter((p) => p.nationalNo === 386).map((p) => [p.name, p.from]),
    [
      ['Deoxys (Attack Forme)', { firered: [1018] }],
      ['Deoxys (Defense Forme)', { firered: [1072] }],
      ['Deoxys (Speed Forme)', { emerald: [202] }],
    ],
  );
  const of = (slug) => all.find((p) => p.slug === slug);
  assert.deepEqual(of('rotom-heat').types, ['electric', 'fire']);
  assert.equal(of('hippowdon-female').hiddenAbility, 'Sand Force');
  assert.ok(!inBank('Event-exclusive').some((p) => p.nationalNo === 386));
});

test('Bank: the boxes are not too full and keep each game together', () => {
  for (const { title, pokemon } of bank.extraBoxes)
    assert.ok(pokemon.length <= 30, title);
  for (const title of ['In-game trades', 'In-game events']) {
    const games = bank.extraBoxes
      .filter((box) => box.title.startsWith(title))
      .flatMap((box) => [
        ...new Set(box.pokemon.flatMap((p) => Object.keys(p.from))),
      ]);
    assert.equal(new Set(games).size, games.length, title);
  }
});

test('Bank: numbers come from the game and never change', () => {
  const all = slotsOf(bank);
  assert.equal(new Set(all.map((p) => p.no)).size, all.length);
  for (const p of bank.extraBoxes.flatMap((box) => box.pokemon)) {
    const [{ dex, slot }] = fillers(p);
    assert.equal(p.no, (GAMES.indexOf(dex) + 1) * 10000 + slot.no, p.name);
  }
});

test('Bank: places are the ones of the game that the details are from', () => {
  for (const p of slotsOf(bank)) {
    const [{ dex }] = fillers(p);
    const places = new Set(wheres(dex));
    for (const { where } of p.locations)
      assert.ok(places.has(where), `${p.name} ${where}`);
  }
});
