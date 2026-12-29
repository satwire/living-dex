// Last National Dex number of each generation without Meltan and Melmetal, which cannot go to Bank
const GENERATIONS = [151, 251, 386, 493, 649, 721, 807];
export const LAST = GENERATIONS.at(-1);
const BOX = 30;
// Never change the order because progress is saved under numbers made from it
const ORDER = [
  'yellow',
  'crystal',
  'emerald',
  'firered',
  'platinum',
  'heartgold',
  'black',
  'black-2',
  'x',
  'omega-ruby',
  'sun',
  'ultra-sun',
];
// Pokémon that games only have in a box for something else
const PLACES = {
  phione: {
    source: 'platinum',
    locations: [{ where: 'Day Care', how: 'Breed Manaphy with Ditto' }],
    note: null,
  },
};

/** Generation that a species comes from. */
const generationOf = (nationalNo) =>
  GENERATIONS.findIndex((last) => nationalNo <= last) + 1;
/** Pokémon of a game with the ID of the game. */
const withGame = ({ game }, list) => list.map((p) => ({ game, p }));
/** Numbers in each game that fill a slot. */
const fromOf = (slots) => {
  const from = {};
  for (const { game, p } of slots) (from[game] ??= []).push(p.no);
  return from;
};

/** Bank with the National Dex and the special boxes of the games. */
export function makeBank(dexes, species) {
  /** Slots in the extra boxes with some titles. */
  const inBoxes = (titles) =>
    dexes.flatMap((dex) =>
      withGame(
        dex,
        dex.extraBoxes
          .filter((box) => titles.test(box.title))
          .flatMap((box) => box.pokemon),
      ),
    );
  /** Slot in Bank for the same Pokémon in one or more games. */
  const extra = (slots, changes = {}) => {
    const [{ game, p }] = slots;
    const { slug, types, abilities, hiddenAbility } = species[p.nationalNo - 1];
    // Forms keep their own types and abilities
    const now = p.slug.replace(/-shiny$/, '') === slug;
    return {
      ...p,
      no: (ORDER.indexOf(game) + 1) * 10000 + p.no,
      ...(now && { types, abilities, hiddenAbility }),
      from: fromOf(slots),
      ...changes,
    };
  };
  /** One slot for each look. */
  const onePerLook = (slots, changes) =>
    Object.values(Object.groupBy(slots, ({ p }) => p.slug)).map((same) =>
      extra(same, changes?.(same[0].p)),
    );
  /** Full boxes that keep the Pokémon of a game together. */
  const boxesOf = (title, titles) => {
    const boxes = [];
    for (const dex of dexes) {
      const slots = inBoxes(titles).filter(({ game }) => game === dex.game);
      if (!slots.length) continue;
      if (!boxes.length || boxes.at(-1).slots.length + slots.length > BOX)
        boxes.push({ names: [], slots: [] });
      boxes.at(-1).names.push(dex.name.split(' and ')[0]);
      boxes.at(-1).slots.push(...slots);
    }
    return boxes.map(({ names, slots }) => {
      const games = [...new Set([names[0], names.at(-1)])].join(' to ');
      return {
        title: boxes.length > 1 ? `${title}, ${games}` : title,
        pokemon: slots.map((slot) => extra([slot])),
      };
    });
  };

  const pokemon = species.map((now, i) => {
    const no = i + 1;
    const slots = dexes
      .filter((dex) => dex.generation === generationOf(no))
      .flatMap((dex) =>
        withGame(
          dex,
          [dex, ...dex.extraBoxes]
            .flatMap((box) => box.pokemon)
            .filter((p) => p.nationalNo === no),
        ),
      );
    if (!slots.length) throw new Error(`${now.slug} is in no game`);
    const { source, tradeFrom, evolution, tradeEvolution, locations, note } =
      slots[0].p;
    return {
      no,
      nationalNo: no,
      ...now,
      from: fromOf(slots),
      source,
      tradeFrom,
      evolution,
      tradeEvolution,
      locations,
      note,
      ...PLACES[now.slug],
    };
  });

  const alolan = dexes.flatMap((dex) =>
    withGame(
      dex,
      dex.pokemon.filter((p) => p.slug.endsWith('-alola')),
    ),
  );
  const extraBoxes = [
    {
      title: 'Unown',
      // Each form from the generation that it came in
      pokemon: onePerLook(
        inBoxes(/^Unown/).filter(
          ({ game, p }) =>
            dexes.find((dex) => dex.game === game).generation ===
            (p.formGeneration ?? 2),
        ),
      ),
    },
    {
      title: 'Alolan forms',
      pokemon: onePerLook(alolan, (p) => ({
        name: `Alolan ${p.name}`,
        species: p.name,
        kind: 'form',
        number: undefined,
        part: undefined,
      })).sort((a, b) => a.nationalNo - b.nationalNo),
    },
    {
      title: 'Special Pikachu and Greninja',
      pokemon: onePerLook(
        inBoxes(/^(Cosplay Pikachu|Special Pikachu|Pikachu in a cap)/),
        (p) =>
          p.formGeneration === 6 && {
            note: `${p.note} Pokémon Bank itself cannot store it.`,
          },
      ).sort((a, b) => a.nationalNo - b.nationalNo),
    },
    {
      title: 'My Pokémon Ranch and Dream Radar',
      pokemon: onePerLook(inBoxes(/^(My Pokémon Ranch|Dream Radar)$/)),
    },
    ...boxesOf('In-game trades', /^In-game trades$/),
    ...boxesOf('In-game gifts', /^In-game gifts$/),
    ...boxesOf('In-game events', /^In-game events$/),
    ...boxesOf('Event-exclusive', /^Event-exclusive$/),
    {
      title: 'Dream World promotions',
      pokemon: onePerLook(inBoxes(/^Dream World promotions$/)),
    },
  ];

  return {
    game: 'bank',
    name: 'Bank',
    dex: 'National',
    // Games that fill it
    games: Object.fromEntries(dexes.map(({ game, name }) => [game, name])),
    box: { columns: 6, rows: 5 },
    pokemon,
    extraBoxes,
  };
}
