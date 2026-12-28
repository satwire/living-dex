// Names of places in several regions
const SHARED = [
  'Battle Frontier',
  'Berry fields',
  'Pokémon League',
  'Pokémon Mansion',
  'Safari Zone',
  "Trainers' School",
  'Victory Road',
];
// Pages with another name
const PAGES = {
  'Any Poké Mart': 'Poké Mart',
  'Berry Fields': 'Berry fields',
  'Contest Halls': 'Contest Hall',
  'Honey trees': 'Honey Tree',
  Hotels: 'Hotel',
  // Cosmog is there in Ultra Sun
  'Lake of the Sunne or Moone': 'Lake of the Sunne',
  'Magma Hideout': 'Magma Hideout (Jagged Pass)',
  'Power Plant': 'Kanto Power Plant',
  'Safari Zone extension': 'Safari Zone',
  'Sky near Dewford Town': 'Soaring in the sky',
  'Sky near Fortree City': 'Soaring in the sky',
  'Thrifty Megamart Abandoned Site': 'Thrifty Megamart (Abandoned Site)',
};
// Unova has two of them
const VICTORY_ROADS = {
  black: 'Victory Road (Black and White)',
  'black-2': 'Victory Road (Black 2 and White 2)',
};
// Events and names without a single place
const NO_PAGE =
  /^(Any water$|Nintendo (events|Wi-Fi)|Club Nintendo|Pokémon Colosseum)/;

/** Address of a Bulbapedia page. */
export const addressOf = (page) =>
  `https://bulbapedia.bulbagarden.net/wiki/${encodeURIComponent(page.replaceAll(' ', '_'))}`;

/** Bulbapedia page of a place in a game or null. */
export function pageOf(where, game, maps) {
  if (NO_PAGE.test(where)) return null;
  if (where.startsWith('Roaming ')) return 'Roaming Pokémon';
  if (where === 'Victory Road' && VICTORY_ROADS[game])
    return VICTORY_ROADS[game];
  // Route 27 is on two maps and belongs to Kanto
  const region = maps.findLast((map) => map.places[where])?.region;
  if (/^Route \d+$/.test(where)) return `${region} ${where}`;
  const page = PAGES[where] ?? where;
  return SHARED.includes(page) ? `${page} (${region})` : page;
}
