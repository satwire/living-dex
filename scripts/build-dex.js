import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { LAST, isFormBox, makeBank } from './games/bank.js';
import black from './games/black.js';
import black2 from './games/black-2.js';
import crystal from './games/crystal.js';
import emerald from './games/emerald.js';
import fireRed from './games/firered.js';
import heartGold from './games/heartgold.js';
import omegaRuby from './games/omega-ruby.js';
import platinum from './games/platinum.js';
import sun from './games/sun.js';
import ultraSun from './games/ultra-sun.js';
import x from './games/x.js';
import yellow from './games/yellow.js';

// Constants
const API = 'https://pokeapi.co/api/v2/';
const CACHE = new URL('../.cache/', import.meta.url);
await mkdir(CACHE, { recursive: true });

/** PokeAPI response from the cache or the network. */
async function get(path) {
  const key = path.replace(API, '').replace(/\/$/, '');
  const file = new URL(key.replaceAll('/', '_') + '.json', CACHE);
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    const res = await fetch(API + key, { signal: AbortSignal.timeout(60_000) });
    if (!res.ok) throw new Error(`${key}: HTTP ${res.status}`);
    const json = await res.json();
    await writeFile(file, JSON.stringify(json));
    return json;
  }
}

/** Results of an async function over a list with a limited number at once. */
async function mapLimit(items, limit, fn) {
  const out = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i], i);
      }
    }),
  );
  return out;
}

// Words that need more than a capital letter
const WORDS = {
  of: 'of',
  mt: 'Mt.',
  hq: 'HQ',
  pokemon: 'Pokémon',
  digletts: "Diglett's",
  dragons: "Dragon's",
  kings: "King's",
  ns: "N's",
  challengers: "Challenger's",
  trainers: "Trainers'",
  spirits: "Spirit's",
  hauoli: "Hau'oli",
  ulaula: "Ula'ula",
  kalae: "Kala'e",
  poke: 'Poké',
  ss: 'S.S.',
  firered: 'FireRed',
  leafgreen: 'LeafGreen',
  heartgold: 'HeartGold',
  soulsilver: 'SoulSilver',
  the: 'the',
  north: 'north',
  east: 'east',
  south: 'south',
  west: 'west',
  northeast: 'northeast',
  southeast: 'southeast',
};
/** Slug as words with capitals. */
const title = (slug) =>
  slug
    .split('-')
    .map((w) => WORDS[w] ?? w[0].toUpperCase() + w.slice(1))
    .join(' ');

/** Initials of a version like "OR" of "omega-ruby". */
const initials = (version) =>
  version
    .split('-')
    .map((w) => w[0].toUpperCase())
    .join('');

// Evolution

// Version groups of each generation
const GAMES = {
  1: ['red-blue', 'yellow'],
  2: ['gold-silver', 'crystal'],
  3: ['ruby-sapphire', 'emerald', 'firered-leafgreen'],
  4: ['diamond-pearl', 'platinum', 'heartgold-soulsilver'],
  5: ['black-white'],
  6: ['x-y'],
  7: ['sun-moon'],
};
// Words for times and seasons
const TIMES = {
  morning: 'in the morning',
  day: 'during the day',
  night: 'at night',
};
// Days of the Bug-Catching Contest
const DAYS = {
  tuesday: 'on Tuesdays',
  thursday: 'on Thursdays',
  saturday: 'on Saturdays',
};
const SEASONS = {
  spring: 'in spring',
  summer: 'in summer',
  autumn: 'in autumn',
  winter: 'in winter',
};
const ITEMS = { 'up-grade': 'Up-Grade' };
const item = (slug) => ITEMS[slug] ?? title(slug);

/** Name with "a" or "an" in front. */
const an = (name) => `${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name}`;

/** Evolution in words like "Evolve Turtwig at level 18". */
function describeEvolution(d, from, target) {
  const gender = { 1: 'a female ', 2: 'a male ' }[d.gender] ?? '';
  const evolve = `Evolve ${gender}${from}`;
  const when = d.time_of_day ? ` ${TIMES[d.time_of_day]}` : '';
  const levelUp = `${evolve} by leveling it up`;
  const atLevel = `${evolve} at level ${d.min_level}`;
  const held = d.held_item && an(item(d.held_item.name));
  if (d.trade_species)
    return `${evolve} by trading it for ${an(title(d.trade_species.name))}`;
  if (d.trigger.name === 'trade')
    return `${evolve} by trading it${held ? ` while it holds ${held}` : ''}`;
  if (d.trigger.name === 'shed')
    return `${evolve} with a free slot in the party`;
  if (d.item) return `${evolve} with ${an(item(d.item.name))}`;
  if (target === 'leafeon')
    return `${levelUp} near the Moss Rock ${at(d.location)}`;
  if (target === 'glaceon')
    return `${levelUp} near the Ice Rock ${at(d.location)}`;
  if (d.location) return `${levelUp} ${at(d.location)}`;
  if (d.known_move)
    return `${levelUp} while it knows ${title(d.known_move.name)}`;
  if (d.held_item) return `${levelUp}${when} while it holds ${held}`;
  if (d.party_species)
    return `${levelUp} with ${an(title(d.party_species.name))} in the party`;
  if (d.known_move_type)
    return `${levelUp} with 2 hearts of affection and ${an(title(d.known_move_type.name))} move`;
  if (d.party_type)
    return `${atLevel} with ${an(title(d.party_type.name))}-type in the party`;
  if (d.turn_upside_down) return `${atLevel} while holding the 3DS upside down`;
  if (d.needs_overworld_rain) return `${atLevel} while it rains`;
  if (d.min_beauty) return `${levelUp} with high Beauty`;
  if (d.min_happiness) return `${levelUp} with high friendship${when}`;
  if (d.relative_physical_stats != null) {
    const attack = { 1: 'higher than', 0: 'equal to', '-1': 'lower than' };
    return `${atLevel} with Attack ${attack[d.relative_physical_stats]} Defense`;
  }
  if (d.min_level) return `${atLevel}${when}`;
  throw new Error(`Unhandled evolution into ${target}`);
}

/** Place with the preposition it takes. */
function at(location) {
  const name = place(location.name);
  const word = /^Route/.test(name)
    ? 'on'
    : /Mt\.|Mount/.test(name)
      ? 'at'
      : 'in';
  return `${word} ${name}`;
}

// Wild encounters

// Words for each encounter method
const METHODS = {
  walk: 'Walking',
  surf: 'Surfing',
  'old-rod': 'Fishing with the Old Rod',
  'good-rod': 'Fishing with the Good Rod',
  'super-rod': 'Fishing with the Super Rod',
  'honey-tree': 'Slather honey, then check back after 6 hours',
  static: 'Static encounter',
  'rock-smash': 'Breaking rocks with Rock Smash',
  'headbutt-low': 'Shaking trees with Headbutt',
  'headbutt-normal': 'Shaking trees with Headbutt',
  'headbutt-high': 'Shaking trees with Headbutt',
  headbutt: 'Shaking trees with Headbutt',
  seaweed: 'Underwater seaweed, requires Dive',
  'devon-scope': 'Invisible, requires the Devon Scope',
  swarm: 'During a swarm',
  // Gen 5
  'dark-grass': 'Dark grass',
  'grass-spots': 'Rustling grass',
  'cave-spots': 'Dust cloud',
  'surf-spots': 'Surfing in rippling water',
  'super-rod-spots': 'Fishing in rippling water with the Super Rod',
  'bridge-spots': 'Shadow on the bridge',
  'hidden-grotto': 'Hidden Grotto',
  // Gen 6
  'red-flowers': 'Red flowers',
  'yellow-flowers': 'Yellow flowers',
  'purple-flowers': 'Purple flowers',
  'rough-terrain': 'Rough terrain',
  horde: 'Horde Encounter',
  'berry-trees': 'Berry tree',
  'rustling-bush-ambush': 'Ambush from a rustling bush',
  'ceiling-ambush': 'Ambush from the ceiling',
  'ground-ambush': 'Ambush from the ground',
  'sky-ambush': 'Ambush from the sky',
  dexnav: 'With the DexNav, after Groudon or Kyogre',
  'trash-can-ambush': 'Trash can',
  // Gen 7
  'bubbling-spots': 'Fishing at a bubbling spot',
  sos: 'Called for help in an SOS Battle',
  'sos-from-bubbling-spot': 'Called for help in an SOS Battle',
};
// Gifts and trades that the older games describe in scripts/games
const GIFTS = {
  gift: 'Gift',
  'gift-egg': 'Gift, as an Egg',
  'npc-trade': 'In-game trade',
};
// Methods found by just walking
const WALKING =
  /^(Walking|Dark grass|(Red|Yellow|Purple) flowers|Rough terrain)$/;
// Methods listed after all others
const RARE =
  /^(Called for help|Trade (a|an|any) |In-game trade|Visits|Game Corner|Bug-Catching)/;

// Places listed without their floors and corners
const PLACES = [
  // Sinnoh
  'mt-coronet',
  'lake-verity',
  'lake-valor',
  'lake-acuity',
  'great-marsh',
  'pokemon-league',
  'ruin-maniac-cave',
  'maniac-tunnel',
  'turnback-cave',
  'oreburgh-mine',
  'oreburgh-gate',
  'iron-island',
  'old-chateau',
  'lost-tower',
  'wayward-cave',
  'solaceon-ruins',
  'snowpoint-temple',
  'stark-mountain',
  'ravaged-path',
  // Hoenn
  'mt-pyre',
  'safari-zone',
  'granite-cave',
  'meteor-falls',
  'shoal-cave',
  'cave-of-origin',
  'sky-pillar',
  'new-mauville',
  // Johto
  'mt-mortar',
  'mt-silver',
  'dark-cave',
  'sprout-tower',
  'ruins-of-alph',
  'union-cave',
  'slowpoke-well',
  'burned-tower',
  'bell-tower',
  'whirl-islands',
  'team-rocket-hq',
  'ice-path',
  // Kanto
  'mt-moon',
  'rock-tunnel',
  'pokemon-tower',
  'seafoam-islands',
  'pokemon-mansion',
  'cerulean-cave',
  // Sevii Islands
  'mt-ember',
  'icefall-cave',
  'lost-cave',
  'altering-cave',
  // Unova
  'dreamyard',
  'wellspring-cave',
  'pinwheel-forest',
  'relic-castle',
  'desert-resort',
  'chargestone-cave',
  'celestial-tower',
  'twist-mountain',
  'dragonspiral-tower',
  'giant-chasm',
  'challengers-cave',
  'liberty-garden',
  'ns-castle',
  'castelia-sewers',
  'relic-passage',
  'floccesy-ranch',
  'virbank-complex',
  'lostlorn-forest',
  'strange-house',
  'reversal-mountain',
  'abundant-shrine',
  'seaside-cave',
  // Kalos
  'glittering-cave',
  'connecting-cave',
  'reflection-cave',
  'frost-cavern',
  'terminus-cave',
  // Alola
  'poke-pelago',
  'verdant-cavern',
  'ten-carat-hill',
  'brooklet-hill',
  'lush-jungle',
  'mount-hokulani',
  'mount-lanakila',
  'vast-poni-canyon',
  'poni-plains',
  'aether-paradise',
  'seafolk-village',
  // More than one region
  'victory-road',
];

function place(area) {
  const s = area
    .replace(/^(sinnoh|hoenn|johto|kanto|unova|kalos|alola)-/, '')
    .replace(/-area$/, '');
  if (s.startsWith('safari-zone-expansion')) return 'Safari Zone extension';
  // Three chambers with names of their own in PokeAPI
  if (/^(glacier|iron|rocky-mountain)-room/.test(s)) return 'Underground Ruins';
  if (s === 'nature-sanctuary') return 'Nature Preserve';
  if (s === 'route-47-inside-cave') return 'Cliff Cave';
  if (s === 'route-47-cave-gate') return 'Cliff Edge Gate';
  const route = s.match(/^(?:sea-)?route-(\d+)/);
  if (route) return `Route ${route[1]}`;
  const town = s.match(/^.+-(?:city|town)(?=-)/)?.[0];
  return title(PLACES.find((p) => s.startsWith(p)) ?? town ?? s);
}

// Words for conditions
const EXTRAS = {
  'weekday-friday': 'on Fridays',
  'defeated-ghetsis': 'after the credits',
  'trash-can-type-tuesday': 'on Tuesdays',
  'trash-can-type-thursday': 'on Thursdays',
  'other-correct-password': 'with a password',
  'headbutt-tree-rare': '(only some trees)',
  'headbutt-tree-secret': '(only a few special trees)',
  'story-progress-hall-of-fame': 'after the Hall of Fame',
  'radio-hoenn': 'with the Hoenn Sound on the radio on Wednesdays',
  'radio-sinnoh': 'with the Sinnoh Sound on the radio on Thursdays',
};

/** Conditions that ask something extra of the player. */
function extras(names) {
  const out = [];
  if (names.includes('radar-on')) out.push('with the Poké Radar');
  if (names.includes('swarm-yes')) out.push('during a swarm');
  if (names.some((n) => /^johto-safari-blocks-.+-min/.test(n)))
    out.push('with the right blocks');
  if (names.some((n) => /^(great-marsh-daily|backlot-mentioned)/.test(n)))
    out.push('in the daily rotation');
  if (names.includes('story-progress-national-dex'))
    out.push('with the National Dex');
  // Game Boy Advance game next to the DS game
  const slot2 = names.find((n) => n.startsWith('slot2-'))?.slice(6);
  if (slot2 && slot2 !== 'none')
    out.push(`with ${title(slot2)} in slot 2 and the National Dex`);
  for (const [name, text] of Object.entries(EXTRAS))
    if (names.includes(name)) out.push(text);
  return out;
}

/** Encounter methods in an area. */
const methodsIn = (area) =>
  area.version_details.flatMap((v) =>
    v.encounter_details.map((d) => d.method.name),
  );

/** Encounters in the shape of PokeAPI from a table in scripts/games. */
const encountersIn = (table, slug, versions) =>
  Object.entries(table).flatMap(([area, methods]) => {
    const found = versions.map((version) => ({
      version: { name: version },
      encounter_details: Object.entries(methods).flatMap(([method, list]) =>
        list
          .split(', ')
          // Name with a chance and a game that may be left out
          .map((entry) =>
            entry.match(/^(\S+)(?: (\d+))?(?: (\D\S*))?$/).slice(1),
          )
          .filter(
            ([name, , only]) =>
              name === slug && (!only || only === initials(version)),
          )
          .map(([, chance = 0]) => ({
            method: { name: method },
            chance: Number(chance),
            condition_values: [],
          })),
      ),
    }));
    const version_details = found.filter((v) => v.encounter_details.length);
    return version_details.length
      ? [{ location_area: { name: area }, version_details }]
      : [];
  });

/** Encounters from PokeAPI and the tables in scripts/games. */
async function encountersOf(species, id, { wild, missing, versions, skip }) {
  const found = wild
    ? encountersIn(wild, species.name, versions)
    : [
        ...(await get(`pokemon/${id}/encounters`)),
        ...encountersIn(missing ?? {}, species.name, versions),
      ];
  return found.filter(
    (area) => !skip?.(area.location_area.name, methodsIn(area), species.name),
  );
}

/** Trade in words like "trade an Emolga". */
const tradeFor = (slug) =>
  `Trade ${slug.startsWith('any-') ? title(slug).replace('Any', 'any') : an(title(slug))}`;

/** Places in one game from easy to hard and then from early to late. */
function wildLocations(
  encounters,
  game,
  { late = () => false, renamed = {}, versions },
) {
  // Every way to find it by place and method
  const spots = new Map();
  for (const area of encounters) {
    const version = area.version_details.find((v) => v.version.name === game);
    for (const d of version?.encounter_details ?? []) {
      const method =
        METHODS[d.method.name] ?? (versions && GIFTS[d.method.name]);
      if (!method) continue;
      const visitor = area.location_area.name.startsWith('poke-pelago');
      const names = d.condition_values.map((c) => c.name);
      // Second chance at a legendary that got away
      if (names.some((n) => n.endsWith('couldnt-capture-before'))) continue;
      const extra = extras(names);
      if (d.method.name === 'headbutt-high') extra.push('(only some trees)');
      const wanted = names.find((n) => n.startsWith('trade-'));
      const coins = names.find((n) => n.startsWith('coins-'))?.slice(6);
      const name = place(area.location_area.name);
      const where =
        d.method.name === 'honey-tree'
          ? 'Honey trees'
          : (renamed[name] ?? name);
      const contest = names.includes('bug-catching-contest-yes');
      const key = `${where}|${contest ? 'contest' : method}`;
      const spot = spots.get(key) ?? {
        where,
        method: contest
          ? 'Bug-Catching Contest'
          : wanted
            ? tradeFor(wanted.slice(6))
            : coins
              ? `Game Corner prize for ${Number(coins).toLocaleString('en')} coins`
              : visitor
                ? 'Visits Isle Abeens and may stay'
                : method,
        variants: [],
      };
      // The National Dex changes the contest on two of its days
      const daily = contest && names.includes('story-progress-national-dex');
      spot.variants.push({
        extra,
        chance: d.chance,
        times: names
          .filter((n) => (daily ? /^weekday-/ : /^(time|season)-/).test(n))
          .map((n) => n.replace(/^\w+-/, '')),
      });
      spots.set(key, spot);
    }
  }
  // Least demanding way at each place and method
  const ranked = [...spots.values()].map(({ where, method, variants }) => {
    const fewest = Math.min(...variants.map((v) => v.extra.length));
    const easiest = variants.filter((v) => v.extra.length === fewest);
    const anytime = easiest.some((v) => v.times.length === 0);
    const during = (all) => {
      const some = Object.keys(all).filter((t) =>
        easiest.some((v) => v.times.includes(t)),
      );
      return some.length < Object.keys(all).length
        ? some.map((t) => all[t])
        : [];
    };
    const times = anytime ? [] : [TIMES, DAYS, SEASONS].flatMap(during);
    // Several games in slot 2 become one text
    const extra = easiest[0].extra.map((text) =>
      easiest.every((v) => v.extra.includes(text))
        ? text
        : text.replace(
            /^with \w+(?= in slot 2)/,
            'with a Game Boy Advance game',
          ),
    );
    const notes = [
      ...extra,
      ...(times.length === 3
        ? ['except in winter']
        : times.length
          ? [times.join(' or ')]
          : []),
    ];
    return {
      where,
      how: [method, ...notes].join(' '),
      fewest: fewest + RARE.test(method),
      late: late(where, method),
      walk: WALKING.test(method),
      chance: Math.max(...easiest.map((v) => v.chance)),
    };
  });
  ranked.sort(
    (a, b) =>
      a.fewest - b.fewest ||
      a.late - b.late ||
      b.walk - a.walk ||
      b.chance - a.chance,
  );
  const easy = ranked.filter((r) => r.fewest === ranked[0]?.fewest);
  // Best method of each place
  const seen = new Set();
  return easy
    .filter((r) => !seen.has(r.where) && seen.add(r.where))
    .map(({ where, how }) => ({ where, how }));
}

/** Text with a capital in front. */
const capital = (text) => text && text[0].toUpperCase() + text.slice(1);

/** Way to get it without the word for walking and with "only one" for legendaries. */
function tidy(how, species, days) {
  if (how === 'Static encounter' && days) return days;
  const [, still] = how.match(/^Static encounter,? ?(.*)$/) ?? [];
  if (still !== undefined && species.is_legendary)
    return still ? `${capital(still)} (only one)` : 'Only one';
  // Both games need a word if they differ
  if (/\), /.test(how)) return how;
  return capital(how.replace(/^Walking ?(\((.+)\)$)?/, '$2'));
}

/** Places in a pair of games with a note on those only one game has. */
function pairLocations(encounters, config, single) {
  const lists = config.versions.map((v) =>
    wildLocations(encounters, v, config),
  );
  const name = (i) => title(config.versions[i]);
  const all = lists.flatMap((list, i) =>
    list.map(({ where, how }) => {
      const hows = lists.map((l) => l.find((x) => x.where === where)?.how);
      const both = single || hows.every(Boolean);
      if (!both) how = `${how} (${name(i)} only)`;
      // Same place but found in another way
      else if (!single && new Set(hows).size > 1)
        how = hows.map((h, j) => `${h} (${name(j)})`).join(', ');
      return { where, how, both };
    }),
  );
  const seen = new Set();
  return all
    .sort((a, b) => b.both - a.both)
    .filter((l) => !seen.has(l.where) && seen.add(l.where))
    .map(({ where, how }) => ({ where, how }));
}

// Build

/** Write a file in data/. */
async function save(dex) {
  await writeFile(
    new URL(`../data/${dex.game}.json`, import.meta.url),
    JSON.stringify(dex, null, 1) + '\n',
  );
  console.log(
    `Wrote ${dex.pokemon.length} Pokémon and ${dex.extraBoxes.flatMap((b) => b.pokemon).length} encounters to data/${dex.game}.json`,
  );
}

/** Save the dex and the extra boxes of one game or pair and return them. */
async function build(config) {
  const {
    game,
    generation,
    versions,
    partners,
    starters,
    leaveOut = [],
  } = config;
  const overrides = config.special;
  // Kalos has three dexes that each start at 1
  const parts = [config.pokedex].flat();
  const entries = await mapLimit(parts, 1, async (part) => {
    const dex = await get(`pokedex/${part}`);
    return dex.pokemon_entries
      .sort((a, b) => a.entry_number - b.entry_number)
      .map((entry) => ({ ...entry, part }));
  });
  const raw = await mapLimit(entries.flat(), 6, async (entry, i) => {
    const species = await get(entry.pokemon_species.url);
    const form = config.form && `${species.name}-${config.form}`;
    const id = species.varieties.some((v) => v.pokemon.name === form)
      ? (await get(`pokemon/${form}`)).id
      : species.id;
    const [pokemon, encounters, chain] = await Promise.all([
      get(`pokemon/${id}`),
      encountersOf(species, id, config),
      get(species.evolution_chain.url),
    ]);
    return {
      // Numbers keep counting across the three because progress is saved under them
      no: versions ? i + 1 : entry.entry_number,
      number: entry.entry_number,
      part: config.parts?.[entry.part],
      slug: id === species.id ? species.name : form,
      species,
      pokemon,
      encounters,
      chain,
    };
  });

  // Families
  const names = new Map(
    raw.map((r) => [r.species.name, englishName(r.species)]),
  );
  const evolutions = findEvolutions(raw, names, config);
  const root = (slug) =>
    evolutions.has(slug) ? root(evolutions.get(slug).from) : slug;
  const family = (slug) =>
    raw.filter((r) => root(r.species.name) === root(slug));

  // Dex
  const kept = raw.filter((r) => !leaveOut.includes(root(r.species.name)));
  const pokemon = kept.map((r) => {
    const slug = r.species.name;
    const special = overrides[slug] ?? {};
    const relatives = family(slug);
    const hasFamily = (version) =>
      relatives.some((x) => {
        const { source, only, locations } = overrides[x.species.name] ?? {};
        const given = versions && !source && locations;
        return (
          seenIn(x, version) ||
          source === version ||
          (given && (only ?? version) === version)
        );
      });
    // Games it comes from
    let source = special.source ?? (hasFamily(game) ? game : 'trade');
    let tradeFrom = [];
    if (starters.includes(root(slug))) {
      source = 'starter';
      tradeFrom = config.starterTrades ?? [];
    } else if (special.tradeFrom) tradeFrom = special.tradeFrom;
    else if (versions && !special.source) {
      // Fossils of one game keep that for what they evolve into
      const only = special.only ?? overrides[root(slug)]?.only;
      const has = only
        ? [only]
        : versions.filter((v) => special.locations || hasFamily(v));
      source = has.length === 1 ? 'only' : game;
      if (has.length === 1) tradeFrom = has;
      if (!has.length) throw new Error(`${slug} has no source`);
    } else if (source === 'trade') {
      tradeFrom = partners.filter(hasFamily);
      if (!tradeFrom.length) throw new Error(`${slug} has no source`);
    }
    const locations =
      special.locations ??
      (versions
        ? pairLocations(r.encounters, config, source === 'only')
        : wildLocations(
            r.encounters,
            source === 'trade' ? tradeFrom[0] : game,
            config,
          )
      ).filter(({ where }) => !special.places || special.places.test(where));
    return {
      no: r.no,
      number: r.number === r.no ? undefined : r.number,
      part: r.part,
      nationalNo: r.species.id,
      slug: special.look ?? r.slug,
      name: names.get(slug),
      types: typesIn(generation, r.pokemon),
      abilities: abilitiesIn(generation, r.pokemon),
      hiddenAbility: hiddenAbilityIn(generation, r.pokemon),
      source,
      tradeFrom,
      evolution: special.evolution ?? evolutions.get(slug)?.text ?? null,
      tradeEvolution: evolutions.get(slug)?.trade ?? false,
      // Places in the partner's game for trades
      locations: locations.map(({ where, how }) => ({
        where,
        how: tidy(
          special.how ?? config.reword?.(how, r) ?? how,
          r.species,
          special.days,
        ),
      })),
      note: special.note ?? null,
    };
  });
  pokemon.sort((a, b) => a.no - b.no);
  // Eggs for whatever is never met
  for (const p of versions ? pokemon : []) {
    if (p.evolution || p.locations.length) continue;
    const { species } = raw.find((r) => r.no === p.no);
    const parents = family(species.name)
      .filter((r) => r.no !== p.no)
      .map((r) => names.get(r.species.name));
    const ditto = species.gender_rate === -1 ? ' with Ditto' : '';
    p.locations = [
      {
        where: config.dayCare ?? 'Day Care',
        how: `Breed ${parents.join(' or ')}${ditto}`,
      },
    ];
  }

  // Extra boxes
  const extraBoxes = await mapLimit(config.extraBoxes, 1, async (box) => ({
    title: box.title,
    pokemon: await mapLimit(box.entries, 6, (e) => buildEncounter(e, config)),
  }));

  // Save
  const out = {
    game,
    name: config.name,
    versions,
    dex: config.dex,
    generation,
    box: config.box ?? { columns: 6, rows: 5 },
    pokemon,
    extraBoxes,
  };
  await save({ ...out, extraBoxes: mergeBoxes(extraBoxes, config.merge) });
  // Bank needs each kind on its own
  return out;
}

/** Extra boxes with the small ones put together. */
const mergeBoxes = (boxes, merge = {}) =>
  Object.entries(
    Object.groupBy(
      boxes,
      ({ title }) =>
        Object.keys(merge).find((name) => merge[name].includes(title)) ?? title,
    ),
  ).map(([title, same]) => ({
    title,
    pokemon: same.flatMap((box) => box.pokemon),
  }));

/** Evolution into each species with where it starts and whether it is a trade. */
function findEvolutions(raw, names, { generation, versions, versionGroup }) {
  const games = new Set(
    Object.entries(GAMES).flatMap(([gen, list]) =>
      gen <= generation ? list : [],
    ),
  );
  const evolutions = new Map();
  function walk(node, parent) {
    const slug = node.species.name;
    if (parent && names.has(parent) && names.has(slug)) {
      const from = (list) =>
        node.evolution_details.filter((x) => list.has(x.version_group?.name));
      // Own way of the pair first because places and items change
      const ways =
        [[versionGroup], versions ? GAMES[generation] : [], games]
          .map((list) => from(new Set(list)))
          .find((list) => list.length) ?? [];
      const [d] = ways;
      // Both genders evolve and only look different
      const anyGender = new Set(ways.map((x) => x.gender)).size > 1;
      if (d)
        evolutions.set(slug, {
          from: parent,
          text: describeEvolution(
            anyGender && versions ? { ...d, gender: null } : d,
            names.get(parent),
            slug,
          ),
          trade: d.trigger.name === 'trade',
        });
    }
    node.evolves_to.forEach((child) => walk(child, slug));
  }
  raw.forEach((r) => walk(r.chain.chain, null));
  return evolutions;
}

/** Whether it can be met in a game. */
const seenIn = (r, version) =>
  r.encounters.some((a) =>
    a.version_details.some((v) => v.version.name === version),
  );

/** English name of a species. */
function englishName(species) {
  return species.names.find((n) => n.language.name === 'en').name;
}

/** Types in that generation (Fairy came in Gen 6). */
function typesIn(generation, pokemon) {
  const past = pokemon.past_types.find(
    (t) => romanGen(t.generation.name) >= generation,
  );
  return (past ?? pokemon).types.map((t) => t.type.name);
}

/** Abilities in that generation by slot. */
function abilitySlots(generation, pokemon) {
  const slots = new Map(pokemon.abilities.map((a) => [a.slot, a]));
  // Slots that were different up to that generation
  const past = pokemon.past_abilities
    .filter((p) => romanGen(p.generation.name) >= generation)
    .sort((a, b) => romanGen(b.generation.name) - romanGen(a.generation.name));
  for (const { abilities } of past)
    for (const a of abilities) slots.set(a.slot, a);
  return [...slots.values()]
    .filter((a) => a.ability)
    .sort((a, b) => a.slot - b.slot);
}

/** Regular abilities in that generation (they came in Gen 3). */
function abilitiesIn(generation, pokemon) {
  if (generation < 3) return [];
  return abilitySlots(generation, pokemon)
    .filter((a) => !a.is_hidden)
    .map((a) => title(a.ability.name));
}

/** Hidden ability in that generation (they came in Gen 5). */
function hiddenAbilityIn(generation, pokemon) {
  if (generation < 5) return undefined;
  const hidden = abilitySlots(generation, pokemon).find((a) => a.is_hidden);
  return hidden && title(hidden.ability.name);
}

/** Number of a generation like "generation-iv". */
function romanGen(name) {
  return { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9 }[
    name.replace('generation-', '')
  ];
}

/** Name in PokeAPI of a form or the number of a species if it only looks different. */
const formOf = (species, slug) =>
  species.varieties.some((v) => v.pokemon.name === slug) ? slug : species.id;

/** What a Pokémon is like in Gen 7. */
const inGen7 = (pokemon) => ({
  types: typesIn(7, pokemon),
  abilities: abilitiesIn(7, pokemon),
  hiddenAbility: hiddenAbilityIn(7, pokemon),
});

/** Entry of an extra box. */
async function buildEncounter(e, config) {
  const { game, generation, versions } = config;
  const species = await get(`pokemon-species/${e.species}`);
  const pokemon = await get(`pokemon/${e.form ?? formOf(species, e.sprite)}`);
  // Places from PokeAPI unless the entry has its own
  const own = e.locations ?? (e.where && [{ where: e.where, how: e.how }]);
  const encounters = own ? [] : await encountersOf(species, pokemon.id, config);
  const found = (versions ?? [game]).filter(
    (v) => wildLocations(encounters, v, config).length,
  );
  const only = e.only ?? (found.length < versions?.length ? found[0] : null);
  const places = versions
    ? pairLocations(encounters, config, Boolean(only))
    : wildLocations(encounters, game, config);
  const locations =
    own ??
    places
      .filter(({ where }) => !e.places || e.places.test(where))
      .map(({ where, how }) => ({
        where,
        how: capital(
          [tidy(how, species, e.days), e.when].filter(Boolean).join(' '),
        ),
      }));
  if (!locations.length && !e.evolution)
    throw new Error(`${e.species} has no place`);
  const plain = englishName(species);
  const label = e.letter ?? (e.label && `(${e.label})`);
  const name = e.name ?? [plain, label].filter(Boolean).join(' ');
  return {
    no: e.no,
    nationalNo: species.id,
    slug: e.shiny ? `${e.species}-shiny` : (e.sprite ?? e.form ?? e.species),
    name,
    // Name without the letter or form
    species: name === plain ? undefined : plain,
    formGeneration: e.formGeneration,
    types: typesIn(generation, pokemon),
    abilities: abilitiesIn(generation, pokemon),
    hiddenAbility: hiddenAbilityIn(generation, pokemon),
    source: e.event ? 'event' : only ? 'only' : (e.source ?? game),
    tradeFrom: only ? [only] : [],
    kind: e.kind ?? 'static',
    level: e.level ?? null,
    evolution: e.evolution ?? null,
    tradeEvolution: false,
    locations,
    note: e.note ?? null,
  };
}

const dexes = await mapLimit(
  [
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
  ],
  1,
  build,
);

// Every species as it is in Gen 7
const species = await mapLimit(
  Array.from({ length: LAST }, (_, i) => i + 1),
  6,
  async (no) => {
    const [species, pokemon] = await Promise.all([
      get(`pokemon-species/${no}`),
      get(`pokemon/${no}`),
    ]);
    return {
      slug: species.name,
      name: englishName(species),
      ...inGen7(pokemon),
    };
  },
);
const looks = new Map(
  await mapLimit(
    dexes
      .flatMap((dex) => dex.extraBoxes.filter(isFormBox))
      .flatMap((box) => box.pokemon),
    6,
    async ({ nationalNo, slug }) => {
      const species = await get(`pokemon-species/${nationalNo}`);
      return [slug, inGen7(await get(`pokemon/${formOf(species, slug)}`))];
    },
  ),
);
await save(makeBank(dexes, species, looks));
