# Arcade Games

Four small browser games built by a senior QA engineer, exploring interaction design, game state, timing, validation, and player feedback through playful experiences.

The arcade is intentionally lightweight: vanilla HTML, CSS, and JavaScript, with no build step or third-party runtime dependencies.

## Play

| **Game** | **About** |
|---|---|
| [Apothecary Rush](./apothecary-rush/index.html) | A pharmacy-themed catch-and-avoid game featuring distinct shifts, hazards, and bonus items. |
| [GrillOps: Production Feast](./grillops/index.html) | A food-meets-DevOps arcade about catching bonuses and keeping production moving. |
| [MIDNIGHT CIPHER](./midnight-cipher/index.html) | A Sudoku game with a classified archive aesthetic inspired by 1990s UFO investigations, secret government files, and conspiracy-era terminals. |
| [Feast Mahjong](./mahjong/index.html) | A 3D layered Mahjong solitaire game featuring Romanian and European feast tiles. |

## Run locally

Open `index.html` directly in a browser, or start a static server from the project root:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) to choose a game. Each game can also be opened directly from its folder.

## Project layout

```text
index.html
styles.css
landing.js
assets/
  arcade-bg.jpg
  preview.jpg

shared/
  storage.js
  utils.js
  audio.js
  nav.js
  assets/
    bgm-xmas.mp3

apothecary-rush/
  index.html
  style.css
  game.js
  assets/

grillops/
  index.html
  style.css
  game.js
  assets/

mahjong/
  index.html
  style.css
  i18n.js
  game.js
  assets/

midnight-cipher/
  index.html
  style.css
  game.js
  assets/

LICENSE
README.md
```

Built with curiosity, experimentation, and a QA mindset by Izabella Molnar · Senior QA Engineer.
