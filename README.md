
# Arcade Games

Three small browser games built by a senior QA engineer, exploring interaction design, game state, timing, validation, and player feedback through playful experiences.

The arcade is intentionally lightweight: vanilla HTML, CSS, and JavaScript, with no build step or third-party runtime dependencies.

## Play

| **Game** | **About** |
|---|---|
| [Apothecary Rush](./apothecary-rush/) | A pharmacy-themed catch-and-avoid game featuring distinct shifts, hazards, and bonus items. |
| [GrillOps: Production Feast](./grillops/) | A food-meets-DevOps arcade about catching bonuses and keeping production moving. |
| [MIDNIGHT CIPHER](./midnight-cipher/) | A Sudoku game with a classified archive aesthetic inspired by 1990s UFO investigations, secret government files, and conspiracy-era terminals. |

## Run locally

From the project root, start a static server:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) to choose a game. Each game can also be opened directly from its folder.

## QA perspective

The games explore familiar quality themes through play:

- Clear interaction states and timely player feedback
- Keyboard, pointer, and touch input handling
- Game state, validation, and changing conditions
- Pause/resume and game-flow behaviour
- Responsive presentation and readable game status
- Visual consistency and usability across interfaces

Manual browser smoke checks cover game startup, common controls, language switching, and loading external image assets where applicable.

There is no automated test runner or build pipeline in this repository.

## Project layout

```text
index.html
styles.css

apothecary-rush/
  index.html
  styles.css
  game.js
  assets/
    bg-cnas.jpg
    bg-day.jpg
    bg-menu.jpg
    bg-night.jpg

grillops/
  index.html
  styles.css
  game.js
  assets/
    bg-cnas.jpg
    bg-day.jpg
    bg-night.jpg
    bg-xmas.jpg
    cursor-engineer.png
    cursor-engineer-xmas.png

midnight-cipher/
  index.html
  style.css
  game.js
  game_theme_addons.js
  assets/

LICENSE
README.md
```

Built with curiosity, experimentation, and a QA mindset by Izabella Molnar · Senior QA Engineer.
