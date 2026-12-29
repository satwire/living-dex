import { access, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { setTimeout as wait } from 'node:timers/promises';

// Constants
const OUT = new URL('../public/sprites/', import.meta.url);
const POKESPRITE =
  'https://cdn.jsdelivr.net/gh/msikma/pokesprite@c5aaa610ff2acdf7fd8e2dccd181bca8be9fcb3e/';
const CONCURRENCY = 8;
const TRIES = 4;

const DATA = new URL('../data/', import.meta.url);
// Dexes in data/
const dexes = await Promise.all(
  (await readdir(DATA))
    .filter((file) => file.endsWith('.json'))
    .map(async (file) =>
      JSON.parse(await readFile(new URL(file, DATA), 'utf8')),
    ),
);
await mkdir(new URL('gen7/', OUT), { recursive: true });

const slugs = new Set(
  dexes
    .flatMap((dex) => [dex, ...dex.extraBoxes])
    .flatMap((box) => box.pokemon)
    .map((p) => p.slug),
);
/** File of a sprite and its place in PokéSprite. */
const spriteFile = (slug) => {
  // Shiny and female ones have a folder of their own
  const [, name, look] = slug.match(/^(.+)-(shiny|female)$/) ?? [];
  const folder = { shiny: 'shiny', female: 'regular/female' }[look];
  return [
    `gen7/${slug}.png`,
    `pokemon-gen7x/${folder ?? 'regular'}/${name ?? slug}.png`,
  ];
};
const queue = [
  ['cherish-ball.png', 'items/ball/cherish.png'],
  ...[...slugs].map(spriteFile),
];
const total = queue.length;
let downloaded = 0;

/** Download a file and try again after an error. */
async function download(source) {
  for (let left = TRIES - 1; ; left--) {
    try {
      const res = await fetch(POKESPRITE + source, {
        signal: AbortSignal.timeout(30_000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (cause) {
      if (!left) throw new Error(`${source} failed`, { cause });
      await wait(1000);
    }
  }
}

/** Download sprites from the queue that do not exist yet. */
async function worker() {
  for (let next = queue.shift(); next; next = queue.shift()) {
    const [file, source] = next;
    const target = new URL(file, OUT);
    if (
      await access(target).then(
        () => true,
        () => false,
      )
    )
      continue;
    await writeFile(target, await download(source));
    downloaded++;
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));
console.log(
  `Sprites ready: ${downloaded} downloaded, ${total - downloaded} already there.`,
);
