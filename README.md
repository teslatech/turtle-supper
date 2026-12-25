# Turtle Supper


Play it at **https://teslatech.github.io/turtle-supper/**
A clean mahjong solitaire game with no ads, no tracking and no accounts. It's a single web page that
installs like an app on Android tablets and Windows PCs and works offline.

## Play
- Match pairs of identical tiles. A tile is free when nothing is on top of it and its left or right side is open.
- Any flower matches any flower; any season matches any season.
- Every deal is generated to be solvable. If you paint yourself into a corner, Shuffle re-deals the remaining
  tiles into a new solvable arrangement.
- New players get an illustrated "How to play" guide on first launch; reopen it any time with the Help button (or ?).
- Keys: H hint, U or Ctrl+Z undo, S shuffle, N new game, M music, ? help.

Layouts: Turtle (classic, 144), Twin Peaks (144), Pyramid (144), Teahouse (quick, 72), Fortress (144),
Butterfly (128), Crossroads (144).

- **Daily puzzle**: a fresh deal each day (seeded from the date, layout rotates), with a streak counter.
- **Tile styles**: Classic, Large print (big numerals and letters), Modern, and Pictures (fruit, animals, things that go, weather and gems instead of Chinese characters and numbers; easier for newcomers and for colour-blind players).
- **Background music**: soft, endless pentatonic music generated live in the browser (off by default).
- **Seasonal tables**: Snow, Blossom, Meadow (fireflies) and Maple, each with gentle falling snow, petals, fireflies or leaves behind the board, or Seasons, which follows the calendar. The motion can be switched off.
- Tables: Jade, Lacquer, Midnight. Progress, settings, best times and daily results are saved on the device.

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole game: HTML, CSS, JS and all tile art as inline SVG |
| `manifest.webmanifest`, `icon*.{svg,png}` | Makes it installable (home-screen icon, full screen) |
| `sw.js` | Service worker: offline play after first visit |

## Run locally
```
python3 -m http.server 8000
```
then open http://localhost:8000. (Opening `index.html` directly also works, minus offline/install.)

## Install on a tablet or PC
Host the folder on any HTTPS static host (GitHub Pages, Netlify, Cloudflare Pages), open it in
Chrome on Android → menu → **Add to Home screen**, or Chrome/Edge on Windows → **Install app** in the address bar.

## Credits
Modern tile style artwork: [riichi-mahjong-tiles](https://github.com/FluffyStuff/riichi-mahjong-tiles) by FluffyStuff,
public domain (CC0). Editor metadata was stripped from the SVGs; the artwork is unchanged. 
Pictures tile style artwork: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) by Microsoft, MIT License
(see `tiles/pics/LICENSE`). All other art is original to this project.

## License
Turtle Supper is released under the [MIT License](LICENSE). Copyright (c) 2026 teslatech.
The Modern tile artwork in `tiles/modern/` is public domain (CC0), and the Pictures artwork in `tiles/pics/` is
© Microsoft under its own MIT License; neither is covered by the copyright above.
