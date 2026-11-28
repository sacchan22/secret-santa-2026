# How to Customize Jackjack's Secret Santa Website

Everything is controlled from the **`GIFT_CONFIG`** section at the top of `script.js`!

## 1. Music & Custom Playlist
- **Default Music (`carol: on` / ♪ button):** Plays the built-in cozy holiday music-box carol automatically (works offline too!).
- **Custom Playlist (`♪ playlist` tab):** Edit `GIFT_CONFIG.playlist` in `script.js` to add as many YouTube songs as you want! Just paste the video ID (the part after `watch?v=`) into `youtubeId`.
  - When Jack clicks **▶ play** on a playlist song, it opens the cute corner radio player and pauses the built-in carol automatically so songs never overlap.
  - Note: YouTube embeds require opening the site through a web URL (`http://localhost:8085` or a hosted link like Netlify/GitHub Pages), not by double-clicking `index.html`.

## 2. Swapping In Your Own Sketches & Extra PNGs
All 13 character PNGs/images you uploaded are saved in `assets/characters/`. You can add your own drawings right into `assets/` and update any slot in `GIFT_CONFIG`:
- `heroImage`: The main artwork on the **Press Start** screen (currently colored Falin—great spot for your own sketch later!).
- `portraits`: The `<` / `>` switchable characters on the **Letter** tab.
- `gifts`: The 4 clickable **Mini Gifts** cards (includes a Fantasy & Romance book-rec card you can fill with your own recommendations!).
- `stickers`: The 3×3 **Sticker Sheet** grid.

### Styling Tricks Built In
- **Transparent PNGs** (`isWhitePaperSketch: false`, `isPolaroid: false`) → automatically get a crisp white die-cut sticker outline & soft shadow!
- **White-paper hand sketches** (`isWhitePaperSketch: true`) → blend right into the cream stationery cards so white backgrounds disappear cleanly (already used on the manga Falin sketch!).
- **Rectangular screenshots / JPGs** (`isPolaroid: true`) → automatically framed as a cute white Polaroid photo (used on crying Stark!).

## 3. Color Themes
- Both themes are built in and switchable anytime with the **🎨** button:
  - `citrus-sherbet` (default): Orange × Lime main with tiny warm-pink accents (Jackjack's 3 favorite colors!)
  - `strawberry-matcha`: Pastel strawberry pink × matcha green
- Change `defaultTheme` at the top of `script.js` to pick which one opens first.

## 4. Sharing With Jackjack
When you're ready to send the gift, drag and drop the entire `christmas-gift-site` folder onto **Netlify Drop** (`app.netlify.com/drop`) or publish it on **GitHub Pages** for a free shareable link!
