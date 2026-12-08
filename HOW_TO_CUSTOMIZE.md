# How to Customize Jackjack's Secret Santa Website

Everything is controlled from the **`GIFT_CONFIG`** section at the top of `script.js`!

## 1. Music & Custom Playlist
- **Default Music (`carol: on` / ♪ button):** Plays the built-in cozy holiday music-box carol automatically (works offline too!).
- **Custom Playlist (`♪ playlist` tab):** Edit `GIFT_CONFIG.playlist` in `script.js` to add as many YouTube songs as you want! Just paste the video ID (the part after `watch?v=`) into `youtubeId`.
  - When Jack clicks **▶ play** on a playlist song, it opens the cute corner radio player and pauses the built-in carol automatically so songs never overlap.
  - Note: YouTube embeds require opening the site through a web URL (`http://localhost:8085` or a hosted link like Netlify/GitHub Pages), not by double-clicking `index.html`.

## 2. Swapping In Your Own Sketches & Extra PNGs
All 13 character PNGs/images you uploaded are saved in `assets/characters/`. You can add your own drawings right into `assets/` and update any slot in `GIFT_CONFIG`:
- `heroImage`: The main artwork on the **Press Start** screen (Jackjack's avatar by default; switching portraits on the Letter tab changes it).
- `portraits`: The `<` / `>` switchable characters on the **Letter** tab. The first one (Jackjack's avatar) is the default profile.
- `gifts`: The 4 clickable **Mini Gifts** cards (includes a Fantasy & Romance book-rec card you can fill with your own recommendations!).
- `stickers`: The **Sticker Sheet** grid (Jackjack's avatar first). These also fill the wallpaper sticker tray, and Jackjack is the default wallpaper character.

### Styling Tricks Built In
- **Transparent PNGs** (`isWhitePaperSketch: false`, `isPolaroid: false`) → automatically get a crisp white die-cut sticker outline & soft shadow!
- **White-paper hand sketches** (`isWhitePaperSketch: true`) → blend right into the cream stationery cards so white backgrounds disappear cleanly (already used on the manga Falin sketch!).
- **Rectangular screenshots / JPGs** (`isPolaroid: true`) → automatically framed as a cute white Polaroid photo (used on crying Stark!).

### Player Name
- Changing the **player name** on the Letter tab's profile card (✎ edit) renames everything at once: the letter greeting and text, the start screen tag, the address bar, the footer, the sticker sheet title, the wallpaper calendar, and download filenames.

## 3. Color Themes
- Both themes are built in and switchable anytime with the **🎨** button:
  - `citrus-sherbet` (default): Orange × Lime main with tiny warm-pink accents (Jackjack's 3 favorite colors!)
  - `strawberry-matcha`: Pastel strawberry pink × matcha green
- Change `defaultTheme` at the top of `script.js` to pick which one opens first.
- **Custom themes:** in the 🎨 theme studio, mix your own colors and tap **+ save theme**. It recolors the whole site *and* gets added to the wallpaper **palette** list. On the wallpaper tab, pick **🎨 + make my own palette…** (or the dashed button under the palette) to jump straight into the theme studio.

## 4. Wallpaper Studio Extras (📅 wallpaper tab)
- **Character frames:** Dimitri, Laios and the chibis sit flush on the bottom of the circle / heart / star / square frame, in both the preview and the downloaded PNG.
- **Scrapbook shapes:** polka / layered / burst stars, sparkles, gingham & polka hearts, pixel heart, gingham & polka bows, gingham ribbon, gingham & polka washi, clear washi (like the letter-tab tape, pink or matcha), glitch arrows (left/right), torn notebook page, polka-dot torn page, torn polka scrap, torn gingham scrap and scalloped paper strip. Everything is drawn in the selected palette and recolors when you switch themes, including shapes already on the wallpaper. Paper pieces have no dark outline, and shapes have no drop shadow.
- **Alphabet beads A–Z:** flat white beads with cute Gaegu lettering in the theme accent colour. Letters tapped one after another line up so you can spell names.
- **Months & years:** pick the month, type any year (1900–2200), ◀ ▶ beside the year box change the year, and ◀ ▶ above the preview step month by month. It opens on the current month, and today's date gets a ring.
- **Calendar size:** tap the calendar, then drag its corner dot, pinch, use the mouse wheel, or **− / +**. It adapts as it shrinks: full card → medium (no footer, holiday labels become dots) → a compact mini grid with S M T W T F S.
- **Frame:** the character frame (circle / heart / star / square) moves, resizes and layers just like the calendar: tap it, drag it, use its corner dot, pinch, the mouse wheel or − / +. "Reset" puts it back.
- **Mark dates:** tap a date to add a ♥ ★ ✿ ● and/or a tiny label like "bday!". Marks are saved in the browser and show up in the download. ✕ clears a date.
- **Centre guides:** while dragging anything (calendar, stickers, shapes, beads) dashed centre lines appear and the item snaps to the centre, lines its edge up with the left / right / top / bottom margin, or lines up with other items (same height, same column, or centred on the calendar) when it gets close. Item-to-item guides only draw between the two items.
- **🔍 zoom:** enlarges the preview; editing still works while zoomed.
- **Layering:** tap a sticker or shape to bring it to the front. Tap the calendar to bring the calendar in front of everything; tap a sticker again (on a part that's still showing) to pull it back on top.
- **Editing on the preview:** drag to move. Resize with the **corner dot**, a **two-finger pinch**, the **mouse wheel**, or **− / +**. Rotate with the **top round handle**, a **two-finger twist**, **Shift + wheel**, or **↺ / ↻**. Remove an item with the **× on its top-left corner** or the **🗑** button. Everything exports into the downloaded PNG.

## 5. Mini Game Controls
- **Dungeon Maze:** 3 dark floors (Dim Corridors → Lantern Light → Pitch Dark) with lantern fog of war and a scrolling camera. Find the stairs on floors 1 & 2 (a heart compass points the way), then rescue Falin on floor 3. Arrow keys, WASD, or hold the D-pad. **Drag Laios** to walk him along lit corridors (the view holds still while you drag, then catches up). Tap the **🗺 map** button on the board to zoom out and see every part of the floor you've lit up (the rest stays dark); tap a lit tile there to walk to it, or tap ✕ to go back. **Tap a revealed tile** to auto-walk there, only through corridors you've already lit up; taps into the dark or on walls show a little message. Pink dots are your current route, grey dots are steps you've already explored.
- **Sliding Puzzle:** tap a tile next to the empty square, or **swipe toward the gap** to slide the neighbouring tile in.

## 6. Sharing With Jackjack
When you're ready to send the gift, drag and drop the entire `christmas-gift-site` folder onto **Netlify Drop** (`app.netlify.com/drop`) or publish it on **GitHub Pages** for a free shareable link!

## Memory match (Fruits Basket zodiac)

Each card pair is a Sohma and the zodiac animal they turn into (Yuki ↔ Rat, Kyo ↔ Cat…).
Images live in `assets/memory/` as `<name>.png` and `<name>-<animal>.png`; the list is
`SOHMA_ZODIAC` at the top of `script.js`. The same list also adds all 26 pictures to
★ stickers and the 📅 wallpaper sticker tray, so adding a Sohma there updates both. The deck-size dropdown picks 6, 8 or all 13 pairs (a random
subset each new deck) and is remembered per browser. Clearing any deck unlocks the bonus sticker.

## Maze prize sticker

Beating the Dungeon Maze also adds the prize drawing to ★ stickers and the wallpaper tray
(marked "★ won!"). The sticker uses a lighter copy, `assets/prizes/maze-dunmeshi-sticker.jpg`;
the download button still gives the full-size `assets/prizes/maze-dunmeshi.png`.

- **Secret Blood Moon mode (`☾` lower-right):** A subtle crescent-moon button sits in the lower-right corner. Clicking it transforms the whole site into a gothic / werewolf / romantasy theme (`BLOOD MOON NOEL`, dark crimson-plum plaid, gilded borders, Cinzel + Cormorant Garamond book serif fonts, fluttering pixel bats & crimson/gold stardust, a mystical chime, plus a hidden **Blood Moon** wallpaper palette and 8 unlockable **moonlit romantasy** scrapbook shapes). Clicking it again returns to your previous daylight theme.

## Scrapbook shapes

All shapes live in `SCRAP_SHAPES` in `script.js` and are drawn in code, so they recolor with
the palette. Each has a `group` that sets its section in the wallpaper tray (stars, hearts &
bows / washi & paper / swashes & doodles / frames & clips / pixel cute / moonlit romantasy ☾).
Frames (polaroid, scalloped, lace doily, postage stamp, coquette heart, vintage cameo
oval, retro filmstrip, vintage ticket, kawaii memo window) have a see-through window: tapping
inside it grabs the sticker underneath without lifting it over the frame, and you move the frame
itself by its border.
