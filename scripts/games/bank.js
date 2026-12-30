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
// Boxes with other looks that do not count for the National Dex
const FORM_BOXES = /^(Other forms|Vivillon)$/;
export const isFormBox = ({ title }) => FORM_BOXES.test(title);
// What the National Dex does not take from the games
const CHANGES = {
  deoxys: {
    note: 'Only Ruby and Sapphire have its Normal Forme in Gen 3, so any Forme counts here.',
  },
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
const isDeoxys = (p) => p.nationalNo === 386;
const isVivillon = (p) => p.nationalNo === 666;
/** Numbers in each game that fill a slot. */
const fromOf = (slots) => {
  const from = {};
  for (const { game, p } of slots) (from[game] ??= []).push(p.no);
  return from;
};

/** Bank with the National Dex and the special boxes of the games. */
export function makeBank(dexes, species, looks) {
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
  /** Slots in the dexes for a look. */
  const inDexes = (test) =>
    dexes.flatMap((dex) =>
      withGame(
        dex,
        dex.pokemon.filter((p) => test.test(p.slug)),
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
      const slots = inBoxes(titles).filter(
        ({ game, p }) => game === dex.game && !isDeoxys(p),
      );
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
          [dex, ...dex.extraBoxes.filter((box) => !isFormBox(box))]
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
      ...CHANGES[now.slug],
    };
  });

  // Deoxys has one look in each game of Gen 3
  const deoxys = [
    ...inBoxes(/^Event-exclusive$/).filter(({ p }) => isDeoxys(p)),
    ...inDexes(/^deoxys-/),
  ];
  const forms = [
    ...onePerLook(deoxys, (p) => ({
      name: `Deoxys (${p.slug[7].toUpperCase()}${p.slug.slice(8)} Forme)`,
      species: p.species ?? p.name,
      kind: 'static',
      level: 30,
      number: undefined,
      part: undefined,
    })),
    ...onePerLook(inBoxes(FORM_BOXES), (p) => looks.get(p.slug)),
  ].sort((a, b) => a.nationalNo - b.nationalNo);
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
      title: 'Other forms, Hoenn to Unova',
      pokemon: forms.filter((p) => generationOf(p.nationalNo) < 6),
    },
    {
      title: 'Vivillon',
      pokemon: forms.filter(isVivillon),
    },
    {
      title: 'Other forms, Kalos to Alola',
      pokemon: forms.filter(
        (p) => generationOf(p.nationalNo) > 5 && !isVivillon(p),
      ),
    },
    {
      title: 'Alolan forms',
      pokemon: onePerLook(inDexes(/-alola$/), (p) => ({
        name: `Alolan ${p.name}`,
        species: p.name,
        kind: 'form',
        number: undefined,
        part: undefined,
      })).sort((a, b) => a.nationalNo - b.nationalNo),
    },
    ...boxesOf('In-game gifts', /^In-game gifts$/),
    ...boxesOf('In-game events', /^(In-game events|Pokémon Ranger)$/),
    ...boxesOf('In-game trades', /^In-game trades$/),
    ...boxesOf('Event-exclusive', /^Event-exclusive$/),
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
      title: 'Dream World promotions',
      pokemon: onePerLook(inBoxes(/^Dream World promotions$/)),
    },
    {
      title: 'My Pokémon Ranch and Dream Radar',
      pokemon: onePerLook(inBoxes(/^(My Pokémon Ranch|Dream Radar)$/)),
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
