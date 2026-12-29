const $ = (id) => document.getElementById(id);

// Constants
const PROMPT = 'Please choose the Pokémon title you would like to use.';
const form = $('choose');
let games = [];
/** Game with an ID. */
const find = (game) => games.find((g) => g.game === game);

/** Load the games with their progress. */
async function load() {
  const res = await fetch('/api/games');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  ({ games } = await res.json());
}

/** Icon to choose a game with. */
function icon({ game, name }) {
  const label = document.createElement('label');
  label.innerHTML = `
    <input type="radio" name="game" />
    <span class="game-icon"><img alt="" draggable="false" /></span>`;
  const input = label.querySelector('input');
  input.value = game;
  input.setAttribute('aria-label', `Pokémon ${name}`);
  label.querySelector('.game-icon').classList.add(game);
  // New number when an icon changes because browsers keep them
  label.querySelector('img').src = `/sprites/icons/${game}.png?v=6`;
  return label;
}

/** Show the chosen game's name and progress. */
function show() {
  const { name, dex, generation, caught, extras } = find(
    form.elements.game.value,
  );
  $('name').textContent = `Pokémon ${name}`;
  $('facts').replaceChildren(
    ...[
      `${dex} Living Dex`,
      `Generation ${generation}`,
      `Caught: ${caught.have} / ${caught.goal}`,
      `Extra boxes: ${extras.have} / ${extras.goal}`,
    ].map((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }),
  );
}

// Back can bring this page back with old counts
window.addEventListener('pageshow', (e) => {
  if (e.persisted) load().then(show, console.error);
});

try {
  await load();

  // Start on the game of the last page or else the last one used
  const { origin, pathname } = new URL(document.referrer || location.href);
  const page = origin === location.origin && pathname.slice(1);
  const from = find(page);
  const start = from || find(localStorage.getItem('game')) || games[0];

  $('games').append(...games.map(icon));
  form.elements.game.value = start.game;
  show();
  const back = from || page === 'bank';
  if (back) {
    $('back').href = `/${page}`;
    $('back').hidden = false;
  }

  // Mouse and keyboard
  form.addEventListener('change', show);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const game = form.elements.game.value;
    localStorage.setItem('game', game);
    location.assign(`/${game}`);
  });
  $('games').addEventListener('dblclick', () => form.requestSubmit());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && back) $('back').click();
  });

  $('message').textContent = PROMPT;
  document.body.classList.add('ready');
  // Arrows and Enter work at once
  form.querySelector('input:checked').focus();
} catch (err) {
  console.error(err);
  $('message').textContent =
    'Could not load the games. Check that the app and database are running, then reload.';
  form.replaceChildren($('message'));
  document.body.classList.add('ready');
}
