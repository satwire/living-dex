import { fileURLToPath } from 'node:url';
import { restore } from './backup.js';
import { createStore } from './store.js';

// Settings
const FOLDER = fileURLToPath(new URL('../backups', import.meta.url));

const store = await createStore(process.env.DATABASE_URL);
try {
  const { file, count, undo } = await restore(store, FOLDER, process.argv[2]);
  console.log(`Restored ${count} caught Pokémon from ${file}.`);
  if (undo) console.log(`The progress before that is in ${undo}.`);
  console.log('Reload the page to see it.');
} catch (err) {
  console.error(`Nothing was restored. ${err.message}`);
  process.exitCode = 1;
} finally {
  await store.close();
}
