
# Izabella Molnar · QA Arcade

Two small browser games built by a senior QA engineer, bringing a playful
perspective to interaction design, game state, timing, and player feedback.

The arcade is intentionally lightweight: vanilla HTML, CSS, and JavaScript,
with no build step or third-party runtime dependencies.

## Play

| Game | About |
| --- | --- |
| [Farmacia Diana](./farmacia-diana/) | A pharmacy-themed catch-and-avoid game with distinct shifts, hazards, and bonus items. |
| [GrillOps: Production Feast](./grillops/) | A food-meets-DevOps arcade about catching bonuses and keeping production moving. |

## Run locally

From the project root, start a static server:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) to choose a game. Each
game can also be opened directly from its folder.

## QA perspective

The games explore familiar quality themes through play:

- Clear interaction states and timely player feedback
- Pointer and touch input, pause/resume, and changing game modes
- Responsive presentation and readable game status

Manual browser smoke checks cover game startup, common controls, language
switching, and loading the external image assets. There is no automated test
runner or build pipeline in this repository.

## Project layout

```text
index.html                 Portfolio-style game selector
styles.css                 Selector styles
farmacia-diana/
  index.html               Game markup
  styles.css               Game styles
  game.js                  Game logic
  assets/                  Background artwork
grillops/
  index.html               Game markup
  styles.css               Game styles
  game.js                  Game logic
  assets/                  Backgrounds and cursor artwork
```

Built by Izabella Molnar · Senior QA Engineer.
