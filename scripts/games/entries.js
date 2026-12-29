/** Wild Pokémon with numbers that count up. */
export const wild = (first, names) =>
  names
    .split(' ')
    .map((species, i) => ({ no: first + i, species, kind: 'wild' }));

/** Every letter of Unown and the two marks that came in Gen 3. */
export const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ!?'];
// The plain sprite is the A
const SPRITES = { A: '', '!': '-exclamation', '?': '-question' };
/** Form of Unown with its place. */
export const unown = (no, letter, place) => ({
  no,
  species: 'unown',
  sprite: `unown${SPRITES[letter] ?? `-${letter.toLowerCase()}`}`,
  letter,
  formGeneration: '!?'.includes(letter) ? 3 : undefined,
  kind: 'wild',
  ...place,
});

const CLOSED = 'The Dream World closed in January 2014.';
// Levels in the Dream World other than 10
const LEVELS = { staravia: 14, wobbuffet: 15 };
/** Pokémon of some Dream World areas with numbers that count up. */
export const dreamWorld = (first, areas) =>
  Object.entries(areas)
    .flatMap(([area, names]) => names.split(' ').map((name) => [area, name]))
    .map(([area, species], i) => ({
      no: first + i,
      species,
      source: 'dream-world',
      kind: 'wild',
      level: LEVELS[species] ?? 10,
      where: 'Entree Forest',
      how: `After meeting it in the ${area} of the Dream World`,
      note: CLOSED,
    }));
/** Pokémon that the Pokémon Global Link gave out. */
export const promotion = (no, species, level, years) => ({
  no,
  species,
  event: true,
  kind: 'wild',
  level,
  where: 'Entree Forest',
  how: `Given out on the Pokémon Global Link ${years}`,
  note: CLOSED,
});

/** Celebi from Pokémon Colosseum. */
export const colosseumCelebi = (no) => ({
  no,
  species: 'celebi',
  event: true,
  kind: 'gift',
  level: 10,
  where: 'Pokémon Colosseum Bonus Disc',
  how: 'Sends one to a Japanese game in the Hall of Fame, after purifying all 48 Shadow Pokémon in Pokémon Colosseum',
  note: 'The disc came with early orders of Pokémon Colosseum in Japan. The American one only has Jirachi for Ruby and Sapphire.',
});
