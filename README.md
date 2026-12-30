<p align="center"><img src="public/logo.svg" alt="LivingDex" width="480"></p>

<p align="center">
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-brightgreen.svg" alt="MIT license"></a>
    <img src="https://img.shields.io/badge/generations-1%E2%80%937-blue" alt="Generations 1 to 7">
</p>

This is a local living dex tracker. It has 12 pages, from Yellow to Ultra Sun and Ultra Moon, each with a regional dex in boxes and its own progress, and Bank with the National Dex.

<p align="center"><img src="resources/images/screenshot.webp" alt="Boxes, details, and map on the Platinum page" width="830"></p>

## Games

| Page          |                                                Icon                                                 | Dex    | Pokémon | Games                                                 |
| :------------ | :-------------------------------------------------------------------------------------------------: | :----- | :------ | :---------------------------------------------------- |
| `/yellow`     |              <img src="public/sprites/icons/yellow.png" width="32" alt="Yellow icon">               | Kanto  | 151     | Yellow, with trades from Red and Blue                 |
| `/crystal`    |             <img src="public/sprites/icons/crystal.png" width="32" alt="Crystal icon">              | Johto  | 234     | Crystal, with trades from Gold and Silver             |
| `/emerald`    |             <img src="public/sprites/icons/emerald.png" width="32" alt="Emerald icon">              | Hoenn  | 202     | Emerald, with trades from Ruby and Sapphire           |
| `/firered`    |      <img src="public/sprites/icons/firered.png" width="32" alt="FireRed and LeafGreen icon">       | Kanto  | 151     | FireRed and LeafGreen                                 |
| `/platinum`   |            <img src="public/sprites/icons/platinum.png" width="32" alt="Platinum icon">             | Sinnoh | 210     | Platinum, with trades from Diamond and Pearl          |
| `/heartgold`  |    <img src="public/sprites/icons/heartgold.png" width="32" alt="HeartGold and SoulSilver icon">    | Johto  | 256     | HeartGold and SoulSilver                              |
| `/black`      |          <img src="public/sprites/icons/black.png" width="32" alt="Black and White icon">           | Unova  | 156     | Black and White                                       |
| `/black-2`    |       <img src="public/sprites/icons/black-2.png" width="32" alt="Black 2 and White 2 icon">        | Unova  | 301     | Black 2 and White 2, with trades from Black and White |
| `/x`          |                <img src="public/sprites/icons/x.png" width="32" alt="X and Y icon">                 | Kalos  | 457     | X and Y                                               |
| `/omega-ruby` | <img src="public/sprites/icons/omega-ruby.png" width="32" alt="Omega Ruby and Alpha Sapphire icon"> | Hoenn  | 211     | Omega Ruby and Alpha Sapphire                         |
| `/sun`        |             <img src="public/sprites/icons/sun.png" width="32" alt="Sun and Moon icon">             | Alola  | 302     | Sun and Moon                                          |
| `/ultra-sun`  |    <img src="public/sprites/icons/ultra-sun.png" width="32" alt="Ultra Sun and Ultra Moon icon">    | Alola  | 403     | Ultra Sun and Ultra Moon                              |

In-game trades, special encounters, event Pokémon, the forms of Unown, other forms such as the patterns of Vivillon, the special Pikachu, and the other Pokémon that a game has outside its dex have their own boxes after the dex, shown with **Extras**. The ones from the game itself come first, then the event Pokémon, and then the ones that need another game. No page has more boxes than the game itself.

Click the LivingDex logo above the games to open Bank at `/bank`. It has the National Dex up to Gen 7, and a Pokémon that is caught in a game of its own generation is already marked there. Others can be marked by hand. Its extra boxes have the forms of Unown, Vivillon, and other Pokémon, the Alolan forms, the special Pikachu, the in-game trades, the in-game events, and the event Pokémon of all games.

## Usage

```bash
docker compose up -d --build
```

Then open http://localhost:3000. The first build downloads the sprites, and after that everything works offline. To use another port, set `PORT` in a `.env` file.

- Click a Pokémon to mark it as caught, or **Fill** to mark a whole box.
- Type a name to find it, and press Escape to reset.
- Click **Show on map** to see where it is, and the small map to open the large one.
- Click a route or another place, in the panel or on the large map, to open its page on Bulbapedia.
- Click the red ball to show every Pokémon in color, with the caught ones on yellow.
- Click **1×** or **2×** to change the size, and **Dim other gens** to darken Pokémon from older generations.
- Click **Extras** to show or hide the boxes after the dex.

| Mark           | Meaning                                                           |
| :------------- | :---------------------------------------------------------------- |
| Letters        | The versions that have it                                         |
| **E**          | It needed a Nintendo event                                        |
| Roman numerals | The older generation it comes from, shown with **Dim other gens** |

### Backups

The progress is in a Docker volume, which `docker compose down -v` deletes. The app also saves it in `backups/` once a day and keeps the newest seven copies. To use another folder that already exists, set `BACKUPS` in `.env`.

Restore the newest copy, or add a date like `2026-12-25` for an older one:

```bash
docker compose exec app node src/restore.js
```

This replaces the progress of all games, and saves the current progress in the same folder first.

## Development

| Command           | Description                                        |
| :---------------- | :------------------------------------------------- |
| `npm install`     | Installs the libraries                             |
| `npm test`        | Runs the tests                                     |
| `npm run data`    | Rebuilds `data/` from PokéAPI and `scripts/games/` |
| `npm run sprites` | Downloads the sprites, which the tests need        |

## Related projects

- **[PokéSprite](https://github.com/msikma/pokesprite)** – Pokémon sprites
- **[PokéAPI](https://pokeapi.co)** – Pokémon data, completed and checked with [PKHeX](https://github.com/kwsch/PKHeX), [pret](https://github.com/pret), and [Serebii](https://www.serebii.net)
- Game icons from [Bulbagarden Archives](https://archives.bulbagarden.net), [Nintendo](https://www.nintendo.com), and [Pokémon](https://www.pokemon.com/uk)

## License

The sprites, icons, and artwork are © Nintendo/Creatures Inc./GAME FREAK Inc. The maps and the logo were drawn for this project, based on the maps in the games and the Pokémon Bank logo. The sprites are downloaded from PokéSprite and not stored here. This is a fan project without any connection to these companies. The M PLUS 1p font has [its own license](public/fonts/LICENSE.txt).

Everything else, including the code, is under the [MIT license](LICENSE).
