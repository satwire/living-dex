import { addressOf, pageOf } from './bulbapedia.js';
import { letterShape } from './letters.js';

const $ = (id) => document.getElementById(id);

// Constants
const GAME = location.pathname.split('/')[1];
// Bank holds the Pokémon of every game
const BANK = GAME === 'bank';
// Ways to get a Pokémon that the game does not simply have
const SOURCE = {
  starter: () => 'Starter: pick one, trade for the rest',
  pick: () => 'Pick one, trade for the other',
  single: (p) => `Only one in ${gameName(gameOf(p))}, trade for the rest`,
  choice: () => 'Pick one of three',
  region: () => 'Set by the region of the 3DS, trade for the rest',
  trade: (p) => `Trade from ${versions(p)}`,
  only: (p) => `Only in ${versions(p)}`,
  ranger: () => 'Egg from Pokémon Ranger',
  'pokemon-ranch': () => 'From My Pokémon Ranch',
  'dream-world': () => 'Needed the Pokémon Dream World',
  'dream-radar': () => 'From Pokémon Dream Radar',
  'special-demo': () => 'From the Special Demo Version',
  event: () => 'Needed a Nintendo event',
};
// Versions with a capital inside a word
const VERSIONS = {
  firered: 'FireRed',
  leafgreen: 'LeafGreen',
  heartgold: 'HeartGold',
  soulsilver: 'SoulSilver',
};
// Last National Dex number of each generation
const GENERATIONS = [
  { last: 151, mark: 'I', name: 'Gen 1 (Kanto)' },
  { last: 251, mark: 'II', name: 'Gen 2 (Johto)' },
  { last: 386, mark: 'III', name: 'Gen 3 (Hoenn)' },
  { last: 493, mark: 'IV', name: 'Gen 4 (Sinnoh)' },
  { last: 649, mark: 'V', name: 'Gen 5 (Unova)' },
  { last: 721, mark: 'VI', name: 'Gen 6 (Kalos)' },
  { last: 809, mark: 'VII', name: 'Gen 7 (Alola)' },
];
// Filters of the list
const FILTERS = {
  all: { label: 'All', test: () => true },
  missing: {
    label: 'Missing',
    test: (p) => !state.caught.has(p.no),
  },
  trade: {
    label: 'Missing, needs a trade',
    test: (p) =>
      p.source !== 'only' && p.tradeFrom.length && !state.caught.has(p.no),
  },
  only: {
    label: 'Missing, in one game only',
    test: (p) => p.source === 'only' && !state.caught.has(p.no),
  },
};

// Current state
const state = {
  dex: null,
  maps: {}, // by game
  boxes: [],
  caught: new Set(),
  filled: new Map(), // games that fill a slot in Bank
  selected: 1,
  view: 'box',
  filter: 'all',
  query: '',
  mapOpen: false,
  map: 0, // index in the window
  extras: false,
};

/** Name like "Black 2" of "black-2". */
const versionName = (version) =>
  VERSIONS[version] ??
  version
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');
/** Versions it comes from like "Diamond or Pearl". */
const versions = (p) => p.tradeFrom.map(versionName).join(' or ');
/** Initials like "B2" of "black-2". */
const initials = (version) => versionName(version).replace(/[^A-Z0-9]/g, '');
/** Pokémon in every box. */
const allPokemon = () => state.boxes.flat();
/** Pokémon in the boxes that are not hidden. */
const shown = () => allPokemon().filter((p) => state.extras || !isExtra(p));
/** Pokémon with a saved number. */
const byNo = (no) => allPokemon().find((p) => p.no === Number(no));
/** Index of the box it is in. */
const boxOf = (no) =>
  state.boxes.findIndex((box) => box.some((p) => p.no === Number(no)));
/** Whether it is in an extra box. */
const isExtra = (p) => Boolean(p.kind);
/** Name of the extra box, part of the dex, or numbers in Bank. */
const boxTitle = (i) => {
  const { extraBoxes } = state.dex;
  const extra = extraBoxes[i - (state.boxes.length - extraBoxes.length)];
  if (extra) return extra.title;
  const box = state.boxes[i];
  // Like "Dex 001–030"
  return BANK ? `Dex ${pad(box[0].no)}–${pad(box.at(-1).no)}` : box[0].part;
};
/** Game that the details of a Pokémon are from. */
const gameOf = (p) => (BANK ? Object.keys(p.from)[0] : GAME);
/** Name of a game like "Black and White". */
const gameName = (game) => (BANK ? state.dex.games[game] : state.dex.name);
/** Maps of the game that it is from. */
const mapsFor = (p) => state.maps[gameOf(p)];
/** Number in the game's own dex. */
const dexNo = (p) => p.number ?? p.no;
/** Kind of encounter in words. */
const encounter = (p) =>
  ({
    trade: 'In-game trade',
    static: `Static encounter, Lv. ${p.level}`,
    gift: `Gift, Lv. ${p.level}`,
    wild: `Wild encounter${p.level ? `, Lv. ${p.level}` : ''}`,
    fossil: `Revived fossil, Lv. ${p.level}`,
    evolution: 'Evolution',
    change: 'Form change',
    form: 'Alolan form',
  })[p.kind];
/** How to get it in a few words. */
const sourceText = (p) =>
  SOURCE[p.source]?.(p) ?? `Available in ${gameName(gameOf(p))}`;
/** Whether it is an Alolan form. */
const isAlolan = (p) => p.slug.endsWith('-alola');
/** Generation that it or its form comes from. */
const generation = (p) =>
  p.formGeneration
    ? GENERATIONS[p.formGeneration - 1]
    : GENERATIONS.find((g) => (isAlolan(p) ? 722 : p.nationalNo) <= g.last);
/** Generation of a Pokémon that is not from the game's own or null. */
const otherGen = (p) => {
  if (BANK) return null;
  const gen = generation(p);
  return GENERATIONS.indexOf(gen) + 1 === state.dex.generation ? null : gen;
};
/** Pixel letters of a mark. */
const drawLetters = (text) => {
  const { viewBox, path } = letterShape(text);
  return svg(
    'svg',
    { viewBox, role: 'img', 'aria-label': text },
    svg('path', { d: path }),
  );
};
/** Mark in the corner of a Pokémon from another generation. */
const genMark = (p) => {
  const gen = otherGen(p);
  return gen
    ? el(
        'span',
        { class: 'gen', title: `From ${gen.name}` },
        drawLetters(gen.mark),
      )
    : null;
};
/** Initials of each version, other game, or event that it needs. */
const needMark = (p) => {
  // Pairs of games have every starter and do not need a trade
  const needs =
    {
      ranger: ['ranger'],
      'pokemon-ranch': ['pokemon-ranch'],
      'dream-world': ['dream-world'],
      'dream-radar': ['dream-radar'],
      'special-demo': ['special-demo'],
      event: ['event'],
    }[p.source] ?? p.tradeFrom;
  return needs.length
    ? el(
        'span',
        { class: 'tag', title: sourceText(p) },
        ...needs.map((need) =>
          el('b', { class: need }, drawLetters(initials(need))),
        ),
      )
    : null;
};
/** List like "Gluttony, Hustle, or Thick Fat". */
const either = (list) =>
  new Intl.ListFormat('en-US', { type: 'disjunction' }).format(list);
/** List like "Platinum and Black". */
const all = (list) => new Intl.ListFormat('en-US').format(list);
const pad = (no) => String(no).padStart(3, '0');
/** Box sprite cropped to its artwork by style.css. */
const sprite = (p, props = {}) =>
  el(
    'span',
    { class: 'sprite' },
    el('img', {
      src: `/sprites/gen7/${p.slug}.png`,
      alt: '',
      draggable: false,
      ...props,
    }),
  );
/** Slot of a saved number. */
const slotOf = (no) => $('boxes').querySelector(`.slot[data-no="${no}"]`);

/** Caught and total Pokémon of a list. */
function tally(list) {
  return {
    have: list.filter((p) => state.caught.has(p.no)).length,
    goal: list.length,
  };
}

/** New element with properties and children. */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null) continue;
    if (key === 'class') node.className = value;
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else if (key in node && !key.startsWith('aria')) node[key] = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.filter((c) => c != null));
  return node;
}

/** SVG element. */
function svg(tag, attributes, ...children) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attributes))
    node.setAttribute(key, value);
  node.append(...children);
  return node;
}

// Saving

let queue = Promise.resolve();
let undoAction = null;

/** Show a change at once and then save it in order. */
function setCaught(numbers, caught, { message, undoable = false } = {}) {
  const changed = numbers.filter((no) => state.caught.has(no) !== caught);
  if (!changed.length) return;
  apply(changed, caught);
  say(
    message,
    undoable ? () => setCaught(changed, !caught, { message: 'Undone.' }) : null,
  );

  queue = queue.then(async () => {
    try {
      const res = await fetch(`/api/${GAME}/caught`, {
        method: 'PUT',
        // Finish saving even if the page closes
        keepalive: true,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ numbers: changed, caught }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      console.error(err);
      apply(changed, !caught);
      say(
        'Could not save that change. Check that the app is still running, then try again.',
      );
    }
  });
}

/** Change the caught Pokémon on screen. */
function apply(numbers, caught) {
  numbers.forEach((no) =>
    caught ? state.caught.add(no) : state.caught.delete(no),
  );
  renderCaught();
}

/** Mark or unmark one Pokémon. */
function toggle(no) {
  const p = byNo(no);
  if (state.filled.has(no)) return say(filledText(p));
  const caught = !state.caught.has(no);
  let message = caught
    ? `${p.name} is in Box ${boxOf(no) + 1}.`
    : `${p.name} was taken out.`;
  if (caught) {
    const box = tally(state.boxes[boxOf(no)]);
    const total = tally(state.dex.pokemon);
    if (!isExtra(p) && total.have + 1 === total.goal)
      message = `The ${state.dex.dex} living dex is complete!`;
    else if (box.have + 1 === box.goal)
      message = `Box ${boxOf(no) + 1} is complete!`;
  }
  setCaught([no], caught, { message });
}

/** Why a Pokémon stays in Bank. */
const filledText = (p) =>
  `${p.name} is caught in ${all(state.filled.get(p.no).map(gameName))} and can only be taken out there.`;

/** Message at the bottom with undo if given. */
function say(text, undo = null) {
  $('message').textContent = text;
  undoAction = undo;
  $('undo').hidden = !undo;
}

// Rendering

/** Draw every box with its slots. */
function renderBoxes() {
  const { columns, rows } = state.dex.box;
  $('boxes').style.setProperty('--columns', columns);
  $('boxes').style.setProperty('--rows', rows);
  $('boxes').replaceChildren(
    ...state.boxes.map((list, i) =>
      el(
        'section',
        { class: 'box', dataset: { box: i }, 'aria-labelledby': `box-${i}` },
        el(
          'header',
          { class: 'box-title' },
          el(
            'h2',
            { id: `box-${i}` },
            `Box ${i + 1}`,
            boxTitle(i)
              ? el('small', { title: boxTitle(i) }, boxTitle(i))
              : null,
          ),
          el('span', { class: 'count' }),
          el('button', { type: 'button', class: 'fill' }),
        ),
        el(
          'div',
          { class: 'box-frame' },
          el('i'),
          el('i'),
          el('i'),
          el('i'),
          el(
            'div',
            { class: 'slots' },
            ...list.map((p) =>
              el(
                'button',
                {
                  type: 'button',
                  class: `slot${otherGen(p) ? ' other' : ''}`,
                  tabIndex: -1,
                  dataset: { no: p.no },
                },
                sprite(p),
                genMark(p),
                needMark(p),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

/** Dim the Pokémon from other generations or show them in full. */
function setDim(on) {
  document.body.classList.toggle('dim', on);
  $('dim').setAttribute('aria-pressed', on);
}

/** Show the extra boxes after the dex or hide them. */
function setExtras(on) {
  state.extras = on;
  $('extras').setAttribute('aria-pressed', on);
  for (const box of $('boxes').children)
    box.hidden = !on && isExtra(state.boxes[box.dataset.box][0]);
  // Black only has other generations in the extra boxes and Yellow has none
  $('dim').disabled = !shown().some(otherGen);
  $('dim').hidden = !allPokemon().some(otherGen);
  if (!on && isExtra(byNo(state.selected))) select(1);
  if (state.view === 'list') renderList();
  else highlight();
}

/** Show every Pokémon in color or the missing ones as silhouettes. */
function setColors(on) {
  document.body.classList.toggle('colors', on);
  $('colors').setAttribute('aria-pressed', on);
}

/** Draw the sprites in the boxes at 1× or 2×. */
function setSmall(on) {
  document.body.classList.toggle('small', on);
  $('size').setAttribute('aria-pressed', on);
}

/** Update everything that depends on the caught Pokémon. */
function renderCaught() {
  const total = tally(state.dex.pokemon);
  $('total').textContent = `${total.have} / ${total.goal}`;
  const bar = $('progress');
  bar.setAttribute('aria-valuemax', total.goal);
  bar.setAttribute('aria-valuenow', total.have);
  bar.firstElementChild.style.width = `${(total.have / total.goal) * 100}%`;

  for (const box of $('boxes').children) {
    const i = Number(box.dataset.box);
    const { have, goal } = tally(state.boxes[i]);
    const full = have === goal;
    box.classList.toggle('complete', full);
    box.querySelector('.count').textContent = `${have}/${goal}`;
    const fill = box.querySelector('.fill');
    fill.textContent = full ? 'Empty' : 'Fill';
    fill.setAttribute('aria-label', `${full ? 'Empty' : 'Fill'} Box ${i + 1}`);
  }

  for (const slot of $('boxes').querySelectorAll('.slot')) {
    const p = byNo(slot.dataset.no);
    slot.setAttribute('aria-pressed', state.caught.has(p.no));
    slot.setAttribute(
      'aria-label',
      `${p.name}, ${isExtra(p) ? encounter(p) : `number ${dexNo(p)}`}${SOURCE[p.source] ? `, ${sourceText(p)}` : ''}${otherGen(p) ? `, from ${otherGen(p).name}` : ''}`,
    );
  }

  if (state.view === 'list') renderList();
  renderInfo();
}

/** Places of each way to get it. */
const byWay = (locations) => {
  const ways = new Map();
  for (const { where, how } of locations)
    ways.set(how, [...(ways.get(how) ?? []), where]);
  return [...ways];
};
/** Link to a Bulbapedia page. */
const wikiLink = (page, name, text = name) =>
  el(
    'a',
    {
      href: addressOf(page),
      target: '_blank',
      rel: 'noreferrer',
      title: `Open ${name} on Bulbapedia`,
      'aria-label': text === name ? null : name,
    },
    text,
  );
/** Place with a link if it has a page. */
const placeLink = (where, text = where) => {
  const p = byNo(state.selected);
  const page = pageOf(where, gameOf(p), mapsFor(p));
  return page ? wikiLink(page, where, text) : text;
};
/** Linked list like "Routes 1, 2, and 25, Viridian Forest". */
const placeList = (places) => {
  const route = /^Route (\d+)$/;
  const numbers = places
    .filter((where) => route.test(where))
    .map((where) => where.match(route)[1])
    .sort((a, b) => a - b);
  const others = places.filter((where) => !route.test(where));
  if (numbers.length === 1) others.unshift(`Route ${numbers[0]}`);
  const list = others.flatMap((where) => [', ', placeLink(where)]);
  if (numbers.length < 2) return list.slice(1);
  return [
    'Routes ',
    ...new Intl.ListFormat('en-US')
      .formatToParts(numbers)
      .map(({ type, value }) =>
        type === 'element' ? placeLink(`Route ${value}`, value) : value,
      ),
    ...list,
  ];
};

/** Ways to get it with their places. */
const wayList = (locations) =>
  el(
    'ul',
    { class: 'ways' },
    ...byWay(locations).map(([how, places]) =>
      el('li', {}, ...placeList(places), how ? el('small', {}, how) : null),
    ),
  );

/** All lines on how to get it. */
const howToGet = (p) =>
  [
    el('strong', { class: `source ${p.source}` }, sourceText(p)),
    p.evolution ? el('p', {}, p.evolution) : null,
    p.source === 'trade' && p.locations.length
      ? el('p', { class: 'more' }, `Where to find it in ${versions(p)}:`)
      : null,
    p.locations.length ? wayList(p.locations) : null,
    p.note ? el('p', { class: 'note' }, p.note) : null,
  ].filter(Boolean);

/** Draw the info panel of the selected Pokémon. */
function renderInfo() {
  const p = byNo(state.selected);
  const abilities = [...p.abilities];
  if (p.hiddenAbility) abilities.push(`${p.hiddenAbility} (hidden)`);
  const row = (label, ...content) =>
    el('div', { class: 'row' }, el('dt', {}, label), el('dd', {}, ...content));

  $('about').replaceChildren(
    el('div', { class: 'portrait' }, sprite(p)),
    el(
      'div',
      { class: 'facts' },
      el(
        'h2',
        {},
        wikiLink(
          `${(p.species ?? p.name).replace('’', "'")} (Pokémon)`,
          p.name,
        ),
      ),
      el('p', { class: 'brief' }, summary(p)),
      el(
        'p',
        { class: 'types' },
        ...p.types.map((t) =>
          el('span', { class: 'type', dataset: { type: t } }, t),
        ),
      ),
      el(
        'dl',
        {},
        isExtra(p)
          ? row('Encounter', encounter(p))
          : BANK
            ? row('National No.', pad(p.no))
            : row(
                `${p.part ?? state.dex.dex} / National No.`,
                `${pad(dexNo(p))} / ${pad(p.nationalNo)}`,
              ),
        BANK
          ? row('Filled by', either(Object.keys(p.from).map(gameName)))
          : null,
        row(
          'Introduced in',
          `${generation(p).name}${isAlolan(p) ? ', as a regional form' : p.formGeneration ? ', as a new form' : ''}`,
        ),
        // Abilities came in Gen 3 and hidden ones in Gen 5
        abilities.length ? row('Ability', either(abilities)) : null,
        row('How to get it', ...howToGet(p)),
      ),
    ),
  );
  renderSmallMap();
}

// Map

const MAP_HINT = 'Point at a place to see its name.';
const SQUARE = 8; // map pixels
const LARGEST = 5; // screen pixels of a map pixel
const pen = document.createElement('canvas').getContext('2d');
const narrow = window.matchMedia('(max-width: 860px)');
let marks = 0;

/** Outlines of a Pokémon on a map without those inside others. */
function outlinesOf({ places, inside, groups }, p) {
  const names = p.locations.flatMap(({ where }) => groups[where] ?? [where]);
  const own = names.filter(
    (name) => places[name] && !names.includes(inside[name]),
  );
  return [...new Set(own.map((name) => places[name]))];
}

/** Maps with a place of the Pokémon. */
const mapsOf = (p) => mapsFor(p).filter((map) => outlinesOf(map, p).length);

/** Mark with its lines inside so that neighbors only touch. */
function mark(outline) {
  const id = `mark-${(marks += 1)}`;
  const shape = () => svg('path', { d: outline });
  return svg(
    'g',
    { 'clip-path': `url(#${id})` },
    svg('clipPath', { id }, shape()),
    shape(),
    shape(),
  );
}

/** Layer over a map with marks on some places. */
const layer = (name, { columns, rows }, outlines) =>
  svg(
    'svg',
    {
      class: name,
      viewBox: `0 0 ${columns * SQUARE} ${rows * SQUARE}`,
    },
    ...outlines.map(mark),
  );

/** Draw a map with the places of a Pokémon. */
function drawMap(map, p) {
  const { region, island, picture, columns, rows } = map;
  const node = el(
    'span',
    { class: 'region' },
    el('img', {
      src: `/${picture}`,
      alt: `Map of ${island ?? region}`,
      draggable: false,
    }),
    layer('spots', map, outlinesOf(map, p)),
  );
  node.style.setProperty('--columns', columns);
  node.style.setProperty('--rows', rows);
  return node;
}

/** Columns and rows of all maps with some of them side by side. */
function gridOf(maps, across) {
  const [widths, heights] = [[], []];
  maps.forEach(({ columns, rows }, i) => {
    const [x, y] = [i % across, Math.floor(i / across)];
    widths[x] = Math.max(widths[x] ?? 0, columns);
    heights[y] = Math.max(heights[y] ?? 0, rows);
  });
  const sum = (sizes) => sizes.reduce((a, b) => a + b);
  return { across, columns: sum(widths), rows: sum(heights) };
}

/** Screen pixels of a map pixel in a space. */
const sizeIn = (width, height, { columns, rows }) =>
  Math.min(width / columns, height / rows) / SQUARE;

/** Layout with the largest maps. */
const largest = (layouts) =>
  layouts.reduce((a, b) => (b.size >= a.size ? b : a));

/** Marks of the selected Pokémon on the small maps in the panel. */
function renderSmallMap() {
  const p = byNo(state.selected);
  const button = $('show-map');
  // Phones only have room for the button
  if (narrow.matches) button.removeAttribute('aria-pressed');
  else button.setAttribute('aria-pressed', state.mapOpen);

  const view = $('small-map');
  view.hidden = narrow.matches || !state.mapOpen;
  $('info').classList.toggle('with-map', !view.hidden);
  if (view.hidden) return;
  // Pictures stay so that only the marks change
  if (view.dataset.game !== gameOf(p)) {
    view.dataset.game = gameOf(p);
    view.replaceChildren(...mapsFor(p).map((map) => drawMap(map, p)));
    fitSmallMap();
  }
  mapsFor(p).forEach((map, i) => {
    const outlines = outlinesOf(map, p);
    const region = view.children[i];
    region.classList.toggle('empty', !outlines.length);
    region.querySelector('.spots').replaceWith(layer('spots', map, outlines));
  });
}

/** Fit the small maps into the panel. */
function fitSmallMap() {
  const maps = mapsFor(byNo(state.selected));
  const height = Math.min(230, window.innerHeight * 0.21);
  // Rows of the same length
  const best = largest(
    maps
      .map((_, i) => gridOf(maps, i + 1))
      .filter(({ across }) => maps.length % across === 0)
      .map((grid) => ({
        ...grid,
        // Without the lines around the maps
        size: sizeIn(280 - 2 * grid.across, height, grid),
      })),
  );
  // Squares in whole screen pixels unless that wastes too much space
  const ratio = window.devicePixelRatio * SQUARE;
  const whole = Math.floor(best.size * ratio) / ratio;
  const size = whole > 0.8 * best.size ? whole : best.size;

  const { style } = $('info');
  style.setProperty('--m', size);
  style.setProperty('--across', best.across);
}

/** Draw each map of the open window as large as the screen allows. */
function fitMap() {
  if (!$('map').open) return;
  const maps = mapsFor(byNo(state.selected));
  const phone = window.innerWidth <= 560;
  const width = window.innerWidth - (phone ? 40 : 86);
  const height = window.innerHeight - $('map-view').offsetTop - 88;
  const under = phone ? 120 : 68; // list and button under the map

  const sizes = (...space) => maps.map((map) => sizeIn(...space, map));
  const sum = (list) => list.reduce((a, b) => a + Math.min(b, LARGEST), 0);
  const [below, beside] = [
    sizes(width, height - under),
    sizes(width - 270, height),
  ];
  const isUnder = sum(below) > sum(beside);

  // Whole screen pixels unless that wastes too much space
  const ratio = window.devicePixelRatio;
  (isUnder ? below : beside).forEach((size, i) => {
    const most = Math.min(LARGEST, size);
    const whole = (scale) => Math.floor(most * scale) / scale;
    const pixel =
      !phone && whole(ratio) > 0.8 * most
        ? whole(ratio)
        : whole(ratio * SQUARE);
    const { style } = $('map-view').children[i];
    style.setProperty('--m', pixel);
    style.setProperty('--line', pixel < 3 ? '1px' : '2px');
  });

  const { style, classList } = $('map');
  classList.toggle('under', isUnder);
  const rest = Math.floor(height - $('map-view').offsetHeight - under) + 70;
  style.setProperty('--list', `${rest}px`);
}

/** Back to the hint without a place. */
function leavePlace() {
  $('map-view')
    .querySelectorAll('.here')
    .forEach((node) => node.remove());
  $('map-view').classList.remove('on-place');
  $('map-place').textContent = MAP_HINT;
}

/** Turn to one of the maps, from the last to the first and back. */
function turnTo(i) {
  const views = [...$('map-view').children];
  state.map = (i + views.length) % views.length;
  views.forEach((view, at) =>
    view.classList.toggle('current', at === state.map),
  );
  [...$('map-dots').children].forEach((dot, at) =>
    dot.classList.toggle('current', at === state.map),
  );
  const { region, island } = mapsFor(byNo(state.selected))[state.map];
  $('map-name').textContent = island ?? region.replace('the ', '');
  leavePlace();
}

/** Open the window with a map from the panel or the first with the Pokémon. */
function showMap(region) {
  const p = byNo(state.selected);
  const maps = mapsFor(p);
  const own = mapsOf(p);
  const regions = [...new Set(own.map((map) => map.region))];
  $('map-title').textContent = own.length
    ? `${p.name} in ${regions.join(' and ')}`
    : `${p.name} is not on the map`;
  // All maps are there so that the window keeps its size
  $('map-view').replaceChildren(...maps.map((map) => drawMap(map, p)));
  $('map-dots').replaceChildren(
    ...maps.map((map) => el('i', { class: own.includes(map) ? 'found' : '' })),
  );
  $('map-turn').hidden = maps.length === 1;
  $('map-ways').replaceChildren(...howToGet(p));
  turnTo(
    region
      ? [...$('small-map').children].indexOf(region)
      : Math.max(0, maps.indexOf(own[0])),
  );
  $('map').showModal();
  fitMap();
}

/** Name the place under the pointer and how to get the Pokémon there. */
function pointAt(e) {
  leavePlace();
  const p = byNo(state.selected);
  const view = $('map-view').children[state.map];
  const map = mapsFor(p)[state.map];
  const { places, groups, columns } = map;
  const { left, top, width } = view.getBoundingClientRect();
  const scale = (columns * SQUARE) / width;
  const x = (e.clientX - left) * scale;
  const y = (e.clientY - top) * scale;
  const here = Object.keys(places).filter((name) =>
    pen.isPointInPath(new Path2D(places[name]), x, y),
  );
  if (!here.length) return;
  const found = p.locations.filter(({ where }) =>
    here.some((name) => name === where || groups[where]?.includes(name)),
  );
  // Places of the Pokémon before the town around them
  const own = here.filter((name) => found.some((l) => l.where === name));
  const names = own.length ? own : here.slice(0, 1);
  const ways = [...new Set(found.map((l) => l.how).filter(Boolean))];
  $('map-place').replaceChildren(
    ...names.flatMap((name) => [' and ', placeLink(name)]).slice(1),
    ways.length ? `: ${ways.join(', ')}` : '',
  );
  $('map-view').classList.add('on-place');
  view.append(layer('here', map, [places[names[0]]]));
}

/** Crosses and fine lines in whole screen pixels so they are even. */
function sizeCrosses() {
  const scale = window.devicePixelRatio;
  const { style } = document.documentElement;
  style.setProperty('--arm', `${Math.round(7 * scale) / scale}px`);
  style.setProperty('--bar', `${Math.max(1, Math.round(3 * scale)) / scale}px`);
  style.setProperty('--scan', `${Math.round(2 * scale) / scale}px`);
}

/** One line on how to get it. */
function summary(p) {
  if (isExtra(p) && p.kind !== 'form' && p.locations.length)
    return `${encounter(p)}, ${p.locations[0].where}`;
  if (['trade', 'only', 'ranger'].includes(p.source)) return sourceText(p);
  if (p.evolution) return p.evolution;
  const [{ where, how }] = p.locations;
  return how ? `${where}: ${how}` : where;
}

// Search

// Phones have no keys to type a name
const PHONE = matchMedia('(pointer: coarse), (max-width: 560px)').matches;
const HINT = BANK
  ? `Bank fills itself from the games. ${PHONE ? 'Tap' : 'Click'} a Pokémon to add it by hand.`
  : PHONE
    ? 'Tap a Pokémon to mark it as caught.'
    : 'Click a Pokémon to mark it as caught, or type a name to find it.';
const TYPING_PAUSE = 1500; // ms until the next letter starts a new search
let lastTyped = 0;

/** Pokémon in the current view. */
const listed = () =>
  state.view === 'list' ? shown().filter(FILTERS[state.filter].test) : shown();

/** Matches in the current view with names that start with the search first. */
function findMatches() {
  const q = state.query;
  if (!q) return [];
  // Letters and digits only so "mrmime" and "hooh" work
  const plain = (p) => p.name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const starts = (p) => plain(p).startsWith(q);
  return listed()
    .filter(
      (p) => plain(p).includes(q) || (!isExtra(p) && String(dexNo(p)) === q),
    )
    .sort((a, b) => starts(b) - starts(a));
}

/** Light up the matches and fade the rest. */
function highlight() {
  const found = new Set(findMatches().map((p) => p.no));
  document.body.classList.toggle('searching', Boolean(state.query));
  for (const item of document.querySelectorAll('.slot, .list li'))
    item.classList.toggle('match', found.has(Number(item.dataset.no)));
}

/** Search and go to the first match like a Windows folder. */
function search(query) {
  state.query = query;
  lastTyped = performance.now();
  highlight();
  if (!query) return say(HINT);

  const matches = findMatches();
  // Enter must not mark the previous match
  if (matches.length) moveTo(matches[0]);
  else document.activeElement.blur();
  const names = matches.map((p) => `${p.name} (Box ${boxOf(p.no) + 1})`);
  say(
    `“${query}”: ${
      matches.length > 3
        ? `${matches.length} matches`
        : names.join(', ') || 'no matches'
    }`,
  );
}

/** End the search. */
function clearSearch() {
  if (!state.query) return;
  // Keep a newer message
  const ours = $('message').textContent.startsWith(`“${state.query}”: `);
  state.query = '';
  highlight();
  if (ours) say(HINT);
}

/** Focus a Pokémon and scroll only if it is not well in view. */
function moveTo(p) {
  const item =
    state.view === 'list'
      ? $('list').querySelector(`[data-toggle="${p.no}"]`)
      : slotOf(p.no);
  item.focus({ preventScroll: true });
  select(p.no);
  const { top, bottom } = item.getBoundingClientRect();
  if (top < 130 || bottom > window.innerHeight - 200)
    item.scrollIntoView({ block: 'center' });
}

/** Draw the filters and the list. */
function renderList() {
  const rows = listed();

  $('filters').replaceChildren(
    ...Object.entries(FILTERS)
      // Ways that this game does not need are left out
      .filter(([key]) => !SOURCE[key] || shown().some((p) => p.source === key))
      .map(([key, f]) =>
        el(
          'button',
          {
            type: 'button',
            class: 'plate',
            dataset: { filter: key },
            'aria-pressed': key === state.filter,
          },
          `${f.label} (${shown().filter(f.test).length})`,
        ),
      ),
  );

  $('list').replaceChildren(
    ...rows.map((p) => {
      const caught = state.caught.has(p.no);
      return el(
        'li',
        { class: otherGen(p) ? 'other' : null, dataset: { no: p.no } },
        el(
          'button',
          {
            type: 'button',
            class: 'entry',
            dataset: { goto: p.no },
            'aria-label': `Go to ${p.name} in Box ${boxOf(p.no) + 1}`,
          },
          el('span', { class: 'no' }, isExtra(p) ? '' : pad(dexNo(p))),
          sprite(p, { loading: 'lazy' }),
          el(
            'span',
            { class: 'who' },
            el('b', {}, p.name, genMark(p)),
            el('small', {}, summary(p)),
          ),
        ),
        el('button', {
          type: 'button',
          class: 'check',
          dataset: { toggle: p.no },
          'aria-pressed': caught,
          'aria-label': `${p.name} caught`,
        }),
      );
    }),
  );
  if (!rows.length) {
    $('list').append(
      el('li', { class: 'empty' }, 'Nothing left on this list.'),
    );
  }
  highlight();
}

// Navigation

/** Show a Pokémon in the info panel and make its slot the Tab stop. */
function select(no) {
  slotOf(state.selected).tabIndex = -1;
  slotOf(no).tabIndex = 0;
  state.selected = no;
  renderInfo();
  $('about').scrollTop = 0;
}

let boxScroll = 0;

/** Switch between the boxes and the list. */
function setView(view) {
  if (view === state.view) return;
  if (view === 'list') boxScroll = window.scrollY;
  state.view = view;
  $('boxes').hidden = view !== 'box';
  $('list-view').hidden = view !== 'list';
  renderViewButton();
  renderCaught();
  window.scrollTo(0, view === 'list' ? 0 : boxScroll);
}

/** Name of the other view on its button. */
function renderViewButton() {
  $('toggle-view').firstElementChild.textContent =
    state.view === 'box' ? 'List' : 'Boxes';
  // The list has one size and no silhouettes
  for (const id of ['colors', 'size']) $(id).hidden = state.view === 'list';
}

/** Mark or empty a whole box. */
function fillBox(i) {
  const list = state.boxes[i];
  const { have, goal } = tally(list);
  const fill = have !== goal;
  const free = list.filter((p) => !state.filled.has(p.no));
  if (!free.length)
    return say(
      `Box ${i + 1} is filled by the games and can only be emptied there.`,
    );
  setCaught(
    free.map((p) => p.no),
    fill,
    { message: `Box ${i + 1} ${fill ? 'filled' : 'emptied'}.`, undoable: true },
  );
}

/** Mouse and keyboard. */
function listen() {
  const boxes = $('boxes');
  boxes.addEventListener('click', (e) => {
    const fill = e.target.closest('.fill');
    if (fill) return fillBox(Number(fill.closest('.box').dataset.box));
    const slot = e.target.closest('.slot');
    if (!slot) return;
    select(Number(slot.dataset.no));
    toggle(state.selected);
  });
  // Show a Pokémon once the mouse rests on it and not on the way past
  let hovered = null;
  let since = 0;
  let timer;
  boxes.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer);
    const no = Number(e.target.closest('.slot')?.dataset.no);
    if (!no || no === state.selected) {
      hovered = null;
      return;
    }
    if (no !== hovered) {
      hovered = no;
      since = performance.now();
    }
    const left = 300 - (performance.now() - since);
    timer = setTimeout(() => select(no), Math.max(0, Math.min(80, left)));
  });
  boxes.addEventListener('pointerleave', () => clearTimeout(timer));
  boxes.addEventListener('focusin', (e) => {
    const no = Number(e.target.dataset.no);
    if (no && no !== state.selected) select(no);
  });

  $('toggle-view').addEventListener('click', () =>
    setView(state.view === 'box' ? 'list' : 'box'),
  );
  $('undo').addEventListener('click', () => undoAction?.());
  $('size').addEventListener('click', () => {
    const on = !document.body.classList.contains('small');
    // Box at the top stays where it is
    const top = document
      .querySelector('.banner')
      .getBoundingClientRect().bottom;
    const box = [...$('boxes').children].find(
      (b) => b.getBoundingClientRect().bottom > top,
    );
    const before = box?.getBoundingClientRect().top;
    setSmall(on);
    if (box) window.scrollBy(0, box.getBoundingClientRect().top - before);
    localStorage.setItem('small', on);
  });
  $('colors').addEventListener('click', () => {
    const on = !document.body.classList.contains('colors');
    setColors(on);
    localStorage.setItem('colors', on);
    say(
      on
        ? 'Caught Pokémon are the ones on yellow.'
        : 'Missing Pokémon are shown as silhouettes.',
    );
  });
  $('dim').addEventListener('click', () => {
    const on = !document.body.classList.contains('dim');
    setDim(on);
    // Every game's page keeps the choice
    localStorage.setItem('dim', on);
    say(
      on
        ? 'Pokémon from other generations are dimmed.'
        : 'Pokémon from every generation are shown in full.',
    );
  });
  $('extras').addEventListener('click', () => {
    setExtras(!state.extras);
    localStorage.setItem('extras', state.extras);
    say(
      state.extras
        ? 'The extra boxes are shown after the dex.'
        : 'The extra boxes are hidden.',
    );
  });

  // List
  $('filters').addEventListener('click', (e) => {
    const button = e.target.closest('[data-filter]');
    if (!button) return;
    state.filter = button.dataset.filter;
    renderList();
    $('filters').querySelector(`[data-filter="${state.filter}"]`).focus();
  });
  $('list').addEventListener('click', (e) => {
    const go = e.target.closest('[data-goto]');
    const check = e.target.closest('[data-toggle]');
    if (go) {
      setView('box');
      const slot = slotOf(go.dataset.goto);
      slot.focus({ preventScroll: true });
      slot.scrollIntoView({ block: 'center' });
    } else if (check) {
      const no = check.dataset.toggle;
      const index = [...$('list').children].indexOf(check.parentElement);
      select(Number(no));
      toggle(state.selected);
      // Stay close if the row left the list
      const next =
        $('list').querySelector(`[data-toggle="${no}"]`) ??
        $('list').children[
          Math.min(index, $('list').children.length - 1)
        ]?.querySelector('[data-toggle]');
      next?.focus({ preventScroll: true });
    }
  });

  // Map
  $('show-map').addEventListener('click', () => {
    if (narrow.matches) return showMap();
    state.mapOpen = !state.mapOpen;
    renderSmallMap();
    localStorage.setItem('map', state.mapOpen);
  });
  $('small-map').addEventListener('click', (e) =>
    showMap(e.target.closest('.region')),
  );
  $('map-previous').addEventListener('click', () => turnTo(state.map - 1));
  $('map-next').addEventListener('click', () => turnTo(state.map + 1));
  narrow.addEventListener('change', renderSmallMap);
  $('map-view').addEventListener('pointermove', pointAt);
  let finger = false;
  $('map-view').addEventListener('pointerdown', (e) => {
    finger = e.pointerType === 'touch';
    pointAt(e);
  });
  $('map-view').addEventListener('click', () => {
    // A tap only names the place
    if (!finger) $('map-place').querySelector('a')?.click();
  });
  $('map').addEventListener('click', (e) => {
    if (e.target === $('map') || e.target.closest('#map-close'))
      $('map').close();
  });

  // Back can bring Bank back with old marks from the games
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && BANK) location.reload();
  });

  // Clicks reset the search (Enter and Space send one with detail 0)
  document.addEventListener('click', (e) => e.detail && clearSearch(), true);

  // Zoom and other monitors change the scale
  window.addEventListener('resize', () => {
    sizeCrosses();
    fitSmallMap();
    fitMap();
  });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if ($('map').open) {
      if (e.key === 'ArrowLeft') turnTo(state.map - 1);
      if (e.key === 'ArrowRight') turnTo(state.map + 1);
      return;
    }
    clearTimeout(timer);
    if (e.key === 'Escape') return state.query ? clearSearch() : setView('box');

    const typing = state.query && performance.now() - lastTyped < TYPING_PAUSE;
    if (/^[a-z0-9]$/i.test(e.key)) {
      e.preventDefault();
      return search((typing ? state.query : '') + e.key.toLowerCase());
    }
    if (e.key === 'Backspace' && state.query) {
      e.preventDefault();
      return search(state.query.slice(0, -1));
    }
    // Space inside a name like "mr mime"
    if (
      e.key === ' ' &&
      typing &&
      findMatches().some((p) => p.name.includes(' '))
    ) {
      e.preventDefault();
      lastTyped = performance.now();
      return;
    }

    const step = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -state.dex.box.columns,
      ArrowDown: state.dex.box.columns,
    }[e.key];
    if (!step) return;
    const matches = findMatches();
    if (matches.length) {
      // From match to match during a search
      e.preventDefault();
      const focused = Number(e.target.closest('[data-no]')?.dataset.no);
      const at = matches.findIndex((p) => p.no === focused);
      const next = matches[at + Math.sign(step)];
      if (next) moveTo(next);
      return;
    }
    const slot = e.target.closest('.slot');
    // From slot to slot
    if (slot) {
      e.preventDefault();
      const all = shown();
      const next = all[all.indexOf(byNo(slot.dataset.no)) + step];
      if (next) slotOf(next.no).focus();
    }
  });
}

// Start

/** Caught numbers of a game. */
const caughtIn = async (game) =>
  new Set((await getJson(`/api/${game}/caught`)).caught);
/** Results of an async function for each game. */
const byGame = async (games, fn) =>
  Object.fromEntries(
    await Promise.all(games.map(async (game) => [game, await fn(game)])),
  );

/** Mark the Pokémon in Bank that are caught in the games. */
function fillFromGames(caught) {
  for (const p of [state.dex, ...state.dex.extraBoxes].flatMap(
    (box) => box.pokemon,
  )) {
    const games = Object.keys(p.from).filter((game) =>
      p.from[game].some((no) => caught[game].has(no)),
    );
    if (!games.length) continue;
    state.filled.set(p.no, games);
    state.caught.add(p.no);
  }
}

/** JSON from the API. */
async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

try {
  const dex = await getJson(`/api/${GAME}/dex`);
  const games = BANK ? Object.keys(dex.games) : [GAME];
  const [own, caught, maps] = await Promise.all([
    caughtIn(GAME),
    byGame(BANK ? games : [], caughtIn),
    byGame(games, async (game) => (await import(`./maps/${game}.js`)).default),
  ]);
  state.dex = dex;
  state.maps = maps;
  state.caught = own;
  $('title').textContent = BANK ? dex.name : `${dex.dex} Living Dex`;
  // Two games can share a region
  document.title = `${dex.dex} Living Dex, ${dex.name}`;
  const icon = $('change-game').firstElementChild;
  icon.classList.add(GAME);
  // Same address as in games.js
  icon.append(el('img', { src: `/sprites/icons/${GAME}.png?v=6`, alt: '' }));
  if (BANK) fillFromGames(caught);
  const size = dex.box.columns * dex.box.rows;
  // Each part of the dex starts a new box
  const parts = Object.values(Object.groupBy(dex.pokemon, (p) => p.part ?? ''));
  for (const part of parts)
    for (let i = 0; i < part.length; i += size)
      state.boxes.push(part.slice(i, i + size));
  state.boxes.push(...dex.extraBoxes.map((box) => box.pokemon));
  state.mapOpen = localStorage.getItem('map') === 'true';
  sizeCrosses();
  renderBoxes();
  renderViewButton();
  renderCaught();
  select(1);
  setExtras(localStorage.getItem('extras') === 'true');
  setColors(localStorage.getItem('colors') === 'true');
  setSmall(localStorage.getItem('small') === 'true');
  setDim(localStorage.getItem('dim') === 'true');
  listen();
  document.body.classList.add('ready');
  say(HINT);
} catch (err) {
  console.error(err);
  say(
    'Could not load the boxes. Check that the app and database are running, then reload.',
  );
}
