const POKESPRITE =
  'https://cdn.jsdelivr.net/gh/msikma/pokesprite@c5aaa610ff2acdf7fd8e2dccd181bca8be9fcb3e';
const SPRITES = `${POKESPRITE}/pokemon-gen7x`;

/** Address of a box sprite. */
export const spriteOf = (slug) => {
  // Shiny and female ones have a folder of their own
  const [, name, look] = slug.match(/^(.+)-(shiny|female)$/) ?? [];
  const folder = { shiny: 'shiny', female: 'regular/female' }[look];
  return `${SPRITES}/${folder ?? 'regular'}/${name ?? slug}.png`;
};

/** Address of the Cherish Ball. */
export const BALL = `${POKESPRITE}/items/ball/cherish.png`;

// Another number loads changed icons instead of old ones from the cache
const ICONS = 2;

/** Address of a game icon. */
export const iconOf = (game) => `assets/icons/${game}.png?v=${ICONS}`;

/** Games with an icon. */
export const GAMES = [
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
