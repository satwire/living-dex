import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { backUp } from './backup.js';
import { createStore } from './store.js';

// Settings
const { DATABASE_URL, PORT = 3000 } = process.env;
if (!DATABASE_URL) throw new Error('DATABASE_URL is not set');
const BACKUPS = fileURLToPath(new URL('../backups', import.meta.url));
const HOUR = 60 * 60 * 1000;

/** Dex in data/. */
const load = async (game) =>
  JSON.parse(
    await readFile(new URL(`../data/${game}.json`, import.meta.url), 'utf8'),
  );

// Games
const dexes = await Promise.all(
  // Oldest generation first
  [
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
  ].map(load),
);
const bank = await load('bank');

// Server
const store = await createStore(DATABASE_URL);
const server = createApp({ dexes, bank, store }).listen(PORT, () =>
  console.log(`Living dex listening on port ${PORT}`),
);

/** Save a daily copy and keep running if that fails. */
async function saveCopy() {
  try {
    const file = await backUp(store, BACKUPS);
    if (file) console.log(`Saved the progress in backups/${file}`);
  } catch (err) {
    console.error('Could not save a copy of the progress:', err.message);
  }
}
// Every hour because the computer may be off at midnight
await saveCopy();
setInterval(saveCopy, HOUR);

// Finish open requests before stopping
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () =>
    server.close(() => store.close().then(() => process.exit(0))),
  );
}
