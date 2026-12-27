import { readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';

// Constants
const DAILY = /^\d{4}-\d{2}-\d{2}\.json$/;
const KEEP = 7;

/** File content with one caught Pokémon per line. */
const toText = (rows) =>
  `[\n${rows.map((row) => JSON.stringify(row)).join(',\n')}\n]\n`;

/** Names of the daily copies from old to new. */
const dailyCopies = async (folder) =>
  (await readdir(folder)).filter((file) => DAILY.test(file)).sort();

/** Write a whole file or nothing. */
async function save(path, text) {
  await writeFile(`${path}.tmp`, text);
  await rename(`${path}.tmp`, path);
}

/** Copy the progress once a day and return the file name or null. */
export async function backUp(store, folder, now = new Date()) {
  const copies = await dailyCopies(folder);
  const file = `${now.toISOString().slice(0, 10)}.json`;
  if (copies.includes(file)) return null;

  // An empty database may be a lost one
  const rows = await store.all();
  if (!rows.length) return null;
  const text = toText(rows);
  const last = copies.at(-1);
  if (last && (await readFile(`${folder}/${last}`, 'utf8')) === text)
    return null;

  await save(`${folder}/${file}`, text);
  for (const old of [...copies, file].slice(0, -KEEP))
    await rm(`${folder}/${old}`);
  return file;
}

/** Replace the progress with a copy, by default the newest one. */
export async function restore(store, folder, name, now = new Date()) {
  const file = name
    ? `${name.replace(/\.json$/, '')}.json`
    : (await dailyCopies(folder)).at(-1);
  if (!file) throw new Error('There is no copy yet.');
  if (!/^[\w-]+\.json$/.test(file)) throw new Error(`No copy named ${name}.`);
  const text = await readFile(`${folder}/${file}`, 'utf8').catch(() => {
    throw new Error(`No copy named ${file}.`);
  });
  const rows = JSON.parse(text);
  if (!Array.isArray(rows) || !rows.length)
    throw new Error(`${file} has no caught Pokémon.`);

  // Way back to the progress of now
  const current = await store.all();
  const undo = current.length
    ? `before-restore-${now.toISOString().slice(0, 19).replaceAll(':', '-')}.json`
    : null;
  if (undo) await save(`${folder}/${undo}`, toText(current));

  await store.replace(rows);
  return { file, count: rows.length, undo };
}
