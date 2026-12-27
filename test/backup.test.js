import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';
import { backUp, restore } from '../src/backup.js';

// Store in memory
let rows, folder;
const store = {
  all: async () => rows,
  replace: async (next) => {
    rows = next;
  },
};

/** Caught Pokémon of Platinum with these numbers. */
const caught = (...numbers) =>
  numbers.map((dex_no) => ({
    game: 'platinum',
    dex_no,
    caught_at: '2026-12-26 19:10:33.097316+00',
  }));
/** Noon on a day of January 2027. */
const day = (n) => new Date(Date.UTC(2027, 0, n, 12));
const files = async () => (await readdir(folder)).sort();

beforeEach(async () => {
  rows = caught(1, 2);
  folder = await mkdtemp(join(tmpdir(), 'living-dex-'));
});
afterEach(() => rm(folder, { recursive: true }));

test('saves one copy a day and leaves it alone', async () => {
  assert.equal(await backUp(store, folder, day(1)), '2027-01-01.json');
  rows = caught(1, 2, 3);
  assert.equal(await backUp(store, folder, day(1)), null);
  const text = await readFile(join(folder, '2027-01-01.json'), 'utf8');
  assert.deepEqual(JSON.parse(text), caught(1, 2));
  assert.equal(await backUp(store, folder, day(2)), '2027-01-02.json');
});

test('skips days without changes and an empty database', async () => {
  await backUp(store, folder, day(1));
  assert.equal(await backUp(store, folder, day(2)), null);
  rows = [];
  assert.equal(await backUp(store, folder, day(3)), null);
  assert.deepEqual(await files(), ['2027-01-01.json']);
});

test('keeps the newest seven copies and every other file', async () => {
  await writeFile(join(folder, 'before-restore-x.json'), '[]');
  for (let n = 1; n <= 9; n++) {
    rows = caught(n);
    await backUp(store, folder, day(n));
  }
  assert.deepEqual(await files(), [
    ...[3, 4, 5, 6, 7, 8, 9].map((n) => `2027-01-0${n}.json`),
    'before-restore-x.json',
  ]);
});

test('restores the newest copy or a chosen one', async () => {
  await backUp(store, folder, day(1));
  rows = caught(1, 2, 3);
  await backUp(store, folder, day(2));

  rows = [];
  assert.deepEqual(await restore(store, folder), {
    file: '2027-01-02.json',
    count: 3,
    undo: null,
  });
  assert.deepEqual(rows, caught(1, 2, 3));

  const { undo } = await restore(store, folder, '2027-01-01', day(3));
  assert.deepEqual(rows, caught(1, 2));
  assert.equal(undo, 'before-restore-2027-01-03T12-00-00.json');
  await restore(store, folder, undo, day(4));
  assert.deepEqual(rows, caught(1, 2, 3));
});

test('changes nothing without a good copy', async () => {
  await assert.rejects(restore(store, folder), /no copy yet/);
  await writeFile(join(folder, 'broken.json'), '[{"game":');
  await writeFile(join(folder, 'empty.json'), '[]');
  for (const name of ['2020-01-01', '../package', 'broken', 'empty'])
    await assert.rejects(restore(store, folder, name));
  assert.deepEqual(rows, caught(1, 2));
  assert.deepEqual(await files(), ['broken.json', 'empty.json']);
});
