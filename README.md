# ★ Jackjack's Christmas Gift ★

A cozy pastel scrapbook-style Secret Santa website, made as a Christmas 2026 gift.

## What's inside

- **✉ Letter** – a holiday letter with switchable character portraits and an editable profile card
- **🎮 Mini games** – a 3-floor dark dungeon maze, memory match, and a sliding picture puzzle, each unlocking a prize
- **★ Stickers** – a die-cut sticker sheet you can add your own images to
- **♪ Playlist** – a YouTube playlist with a little corner radio player
- **📅 Wallpaper studio** – build a calendar wallpaper with characters, stickers, scrapbook shapes and alphabet beads, then download it as a PNG

Two colour themes (Citrus Sherbet and Strawberry Matcha) plus custom palettes, all switchable with the 🎨 button.

## Opening it

Visit the hosted page (GitHub Pages / Netlify), or serve the folder locally:

```
python -m http.server 8085
```

Then open `http://localhost:8085`. Opening `index.html` directly works too, but the YouTube playlist and PNG downloads need it served over http.

## Customizing

Everything is set in `GIFT_CONFIG` at the top of `script.js`. See [HOW_TO_CUSTOMIZE.md](HOW_TO_CUSTOMIZE.md) for details.
