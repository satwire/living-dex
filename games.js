import { iconOf } from './images.js';
import { load, PREFIX } from './progress.js';

const $ = (id) => document.getElementById(id);

// Constants
const PROMPT = 'Please choose the Pokémon title you would like to use.';
const form = $('choose');
let games = [];
/** Game with an ID. */
const find = (game) => games.find((g) => g.game === game);

/** Caught Pokémon of a game in the dex and in the extra boxes. */
function tally(game) {
  const caught = load(game);
  // Numbers of the extra boxes start at 1001
  const extras = caught.filter((no) => no > 1000).length;
  return { caught: caught.length - extras, extras };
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
  label.querySelector('img').src = iconOf(game);
  return label;
}

/** Show the chosen game's name and progress. */
function show() {
  const { game, name, dex, generation, pokemon, extras } = find(
    form.elements.game.value,
  );
  const have = tally(game);
  $('name').textContent = `Pokémon ${name}`;
  $('facts').replaceChildren(
    ...[
      `${dex} Living Dex`,
      `Generation ${generation}`,
      `Caught: ${have.caught} / ${pokemon}`,
      `Extra boxes: ${have.extras} / ${extras}`,
    ].map((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }),
  );
}

// Back can bring this page back with old counts
window.addEventListener('pageshow', (e) => {
  if (e.persisted) show();
});

try {
  const res = await fetch('data/games.json');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  games = await res.json();

  // Start on the game of the last page or else the last one used
  const { origin, searchParams } = new URL(document.referrer || location.href);
  const page = origin === location.origin && searchParams.get('game');
  const from = find(page);
  const start = from || find(localStorage.getItem(`${PREFIX}last`)) || games[0];

  $('games').append(...games.map(icon));
  form.elements.game.value = start.game;
  show();
  const back = from || page === 'bank';
  if (back) {
    $('back').href = `dex.html?game=${page}`;
    $('back').hidden = false;
  }

  // Mouse and keyboard
  form.addEventListener('change', show);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const game = form.elements.game.value;
    localStorage.setItem(`${PREFIX}last`, game);
    location.assign(`dex.html?game=${game}`);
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
    'Could not load the games. Check the connection and that the browser may save data, then reload.';
  form.replaceChildren($('message'));
  document.body.classList.add('ready');
}
