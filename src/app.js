import express from 'express';
import { fileURLToPath } from 'node:url';

const PUBLIC = fileURLToPath(new URL('../public', import.meta.url));
const HOSTS = ['localhost', '127.0.0.1'];

/** Server of the game choice at / and one page for Bank and each game at /<game>. */
export function createApp({ dexes, bank, store }) {
  const app = express();
  // Dex and known numbers of each game
  const games = new Map(
    [...dexes, bank].map((dex) => [
      dex.game,
      {
        dex,
        known: new Set(
          [dex, ...dex.extraBoxes]
            .flatMap((box) => box.pokemon)
            .map((p) => p.no),
        ),
      },
    ]),
  );

  // Other websites cannot pose as this server or show it in a frame
  app.use((req, res, next) => {
    if (!HOSTS.includes(req.hostname))
      return res.status(403).json({ error: 'Only open on localhost.' });
    res.set('Content-Security-Policy', "frame-ancestors 'none'");
    next();
  });

  // Pages and files
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));
  app.use('/sprites', express.static(`${PUBLIC}/sprites`, { maxAge: '30d' }));
  app.get('/', (req, res) => res.sendFile('games.html', { root: PUBLIC }));
  app.use(express.static(PUBLIC));

  app.param('game', (req, res, next, game) =>
    // Unknown games go to the 404
    next(games.has(game) ? undefined : 'route'),
  );
  app.get('/:game', (req, res) => res.sendFile('index.html', { root: PUBLIC }));

  // Games with their progress for the game choice, which has no Bank
  app.get('/api/games', async (req, res) => {
    const summary = async (dex) => {
      const caught = new Set(await store.list(dex.game));
      const tally = (list) => ({
        have: list.filter((p) => caught.has(p.no)).length,
        goal: list.length,
      });
      return {
        game: dex.game,
        name: dex.name,
        dex: dex.dex,
        generation: dex.generation,
        caught: tally(dex.pokemon),
        extras: tally(dex.extraBoxes.flatMap((box) => box.pokemon)),
      };
    };
    res.json({ games: await Promise.all(dexes.map(summary)) });
  });

  // Dex
  app.get('/api/:game/dex', (req, res) =>
    res.json(games.get(req.params.game).dex),
  );

  // Progress
  app.get('/api/:game/caught', async (req, res) => {
    res.json({ caught: await store.list(req.params.game) });
  });

  // Body like { numbers: [1, 2, 3], caught: true }
  app.put('/api/:game/caught', async (req, res) => {
    const { game } = req.params;
    const { numbers, caught } = req.body ?? {};
    if (
      !Array.isArray(numbers) ||
      !numbers.length ||
      !numbers.every((n) => games.get(game).known.has(n)) ||
      typeof caught !== 'boolean'
    ) {
      return res.status(400).json({
        error: 'Send { numbers: [dex numbers], caught: true | false }.',
      });
    }
    await store.set(game, numbers, caught);
    res.json({ caught: await store.list(game) });
  });

  // Errors
  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

  app.use((err, req, res, next) => {
    const status = err.status ?? 500;
    if (status >= 500) console.error(err);
    res.status(status).json({
      error:
        status >= 500 ? 'Something went wrong on the server.' : err.message,
    });
  });

  return app;
}
