import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, test } from 'node:test';
import { createApp } from '../src/app.js';

// Store in memory
const saved = { platinum: new Set(), emerald: new Set(), bank: new Set() };
const store = {
  list: async (game) => [...saved[game]].sort((a, b) => a - b),
  set: async (game, numbers, caught) =>
    numbers.forEach((n) =>
      caught ? saved[game].add(n) : saved[game].delete(n),
    ),
};
let server, base;

before(async () => {
  server = createApp({
    dexes: [
      {
        game: 'platinum',
        pokemon: [{ no: 1 }, { no: 2 }],
        extraBoxes: [{ pokemon: [{ no: 1001 }] }],
      },
      { game: 'emerald', pokemon: [{ no: 1 }, { no: 3 }], extraBoxes: [] },
    ],
    bank: {
      game: 'bank',
      pokemon: [{ no: 1 }],
      extraBoxes: [{ pokemon: [{ no: 51001 }] }],
    },
    store,
  }).listen(0, '127.0.0.1');
  await new Promise((ok) => server.once('listening', ok));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

/** Send a change of the caught Pokémon. */
const put = (body, game = 'platinum') =>
  fetch(`${base}/api/${game}/caught`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

test('marks and unmarks Pokemon', async () => {
  assert.deepEqual(
    await (await put({ numbers: [2, 1], caught: true })).json(),
    { caught: [1, 2] },
  );
  assert.deepEqual(await (await put({ numbers: [1], caught: false })).json(), {
    caught: [2],
  });
  assert.deepEqual(await (await fetch(`${base}/api/platinum/caught`)).json(), {
    caught: [2],
  });
});

test('answers only to localhost and never in a frame', async () => {
  const ask = (host) =>
    new Promise((ok, fail) =>
      http
        .get(`${base}/api/platinum/caught`, { headers: { host } }, (res) => {
          res.resume();
          ok(res);
        })
        .on('error', fail),
    );
  for (const host of ['localhost', 'localhost:3000', '127.0.0.1:8080']) {
    const res = await ask(host);
    assert.equal(res.statusCode, 200, host);
    assert.equal(
      res.headers['content-security-policy'],
      "frame-ancestors 'none'",
    );
  }
  for (const host of ['evil.example', 'localhost.evil.example', 'x@localhost'])
    assert.equal((await ask(host)).statusCode, 403, host);
});

test('rejects bad input', async () => {
  for (const body of [
    {},
    { numbers: [], caught: true },
    { numbers: [999], caught: true },
    { numbers: ['1'], caught: true },
    { numbers: [1] },
    '{oops',
  ]) {
    assert.equal((await put(body)).status, 400);
  }
});

test('each game keeps its own progress and its own numbers', async () => {
  const before = await (await fetch(`${base}/api/platinum/caught`)).json();
  const res = await put({ numbers: [1, 3], caught: true }, 'emerald');
  assert.deepEqual(await res.json(), { caught: [1, 3] });
  assert.deepEqual(
    await (await fetch(`${base}/api/platinum/caught`)).json(),
    before,
  );
  // Only Platinum has 2 and only Emerald has 3
  assert.equal(
    (await put({ numbers: [2], caught: true }, 'emerald')).status,
    400,
  );
  assert.equal((await put({ numbers: [3], caught: true })).status, 400);
});

test('sums up each game for the game choice', async () => {
  for (const [game, numbers] of [
    ['platinum', [1, 2, 1001]],
    ['emerald', [1, 3]],
  ])
    await put({ numbers, caught: false }, game);
  await put({ numbers: [2, 1001], caught: true });

  const { games } = await (await fetch(`${base}/api/games`)).json();
  assert.deepEqual(games, [
    {
      game: 'platinum',
      caught: { have: 1, goal: 2 },
      extras: { have: 1, goal: 1 },
    },
    {
      game: 'emerald',
      caught: { have: 0, goal: 2 },
      extras: { have: 0, goal: 0 },
    },
  ]);
});

test('Bank keeps its own progress and is not in the game choice', async () => {
  assert.deepEqual(
    await (await put({ numbers: [1, 51001], caught: true }, 'bank')).json(),
    { caught: [1, 51001] },
  );
  assert.equal((await put({ numbers: [2], caught: true }, 'bank')).status, 400);
  const { games } = await (await fetch(`${base}/api/games`)).json();
  assert.deepEqual(
    games.map((g) => g.game),
    ['platinum', 'emerald'],
  );
});

test('serves the game choice, a page per game, and nothing for unknown ones', async () => {
  const choice = await (await fetch(base)).text();
  assert.match(choice, /Use this game/);
  assert.match(choice, /href="\/bank"/);
  for (const game of ['platinum', 'emerald', 'bank']) {
    const res = await fetch(`${base}/${game}`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /html/);
  }
  for (const path of ['/ruby', '/api/ruby/dex', '/api/ruby/caught'])
    assert.equal((await fetch(base + path)).status, 404);
});
