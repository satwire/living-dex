/** Wild Pokémon with numbers that count up. */
export const wild = (first, names) =>
  names
    .split(' ')
    .map((species, i) => ({ no: first + i, species, kind: 'wild' }));
