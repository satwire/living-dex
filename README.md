<p align="center"><img src="logo.svg" alt="LivingDex" width="480"></p>

<p align="center">
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-brightgreen.svg" alt="MIT license"></a>
    <img src="https://img.shields.io/badge/generations-1%E2%80%937-blue" alt="Generations 1 to 7">
</p>

This is a living dex tracker. It has 12 pages, from Yellow to Ultra Sun and Ultra Moon, each with a regional dex in boxes and its own progress, and Bank with the National Dex.

Click the LivingDex logo to open Bank, a National Dex up to Gen 7 that fills itself from the games.

**Open it at [satwire.github.io/living-dex](https://satwire.github.io/living-dex/).**

The progress is saved in the browser, so there is no login. Each browser has its own progress, and clearing the site data deletes it.

## Files

| File            | Description                                                |
| :-------------- | :--------------------------------------------------------- |
| `index.html`    | Game choice                                                |
| `dex.html`      | Boxes and list of a game, such as `dex.html?game=platinum` |
| `progress.js`   | Saves the progress in the browser                          |
| `images.js`     | Addresses of the sprites and game icons                    |
| `letters.js`    | Pixel letters of the marks                                 |
| `bulbapedia.js` | Bulbapedia pages of the places                             |
| `assets/icons/` | Game icons in 32×32, 48×48, and 96×96                      |
| `data/`         | Dex of each game and of Bank                               |
| `maps/`         | Maps of each game                                          |

There is no build step. To run it on a computer, start a web server in this folder and open http://localhost:8000:

```bash
python3 -m http.server
```

## Related projects

- **[PokéSprite](https://github.com/msikma/pokesprite)** – Pokémon sprites
- **[PokéAPI](https://pokeapi.co)** – Pokémon data, completed and checked with [PKHeX](https://github.com/kwsch/PKHeX), [pret](https://github.com/pret), and [Serebii](https://www.serebii.net)
- Game icons from [Bulbagarden Archives](https://archives.bulbagarden.net), [Nintendo](https://www.nintendo.com), and [Pokémon](https://www.pokemon.com/uk)

## License

The sprites, icons, and artwork are © Nintendo/Creatures Inc./GAME FREAK Inc. The maps and the logo were drawn for this project, based on the maps in the games and the Pokémon Bank logo. The sprites are linked from PokéSprite and not stored here. This is a fan project without any connection to these companies. The M PLUS 1p font has [its own license](fonts/LICENSE.txt).

Everything else, including the code, is under the [MIT license](LICENSE).
