/* =========================================================
   EASY CUSTOMIZATION CONFIG — EDIT EVERYTHING RIGHT HERE!
   Drop any extra sketches or PNGs into assets/ and update
   the file paths below.
   ========================================================= */

// Fruits Basket zodiac: each Sohma + the animal they turn into.
// Used for the Memory Match pairs AND the ★ stickers / 📅 wallpaper tray.
// Images live in assets/memory/<id>.png and assets/memory/<id>-<animal>.png
const SOHMA_ZODIAC = [
  ["yuki", "Yuki", "Rat"],
  ["hatsuharu", "Hatsuharu", "Ox"],
  ["kisa", "Kisa", "Tiger"],
  ["momiji", "Momiji", "Rabbit"],
  ["hatori", "Hatori", "Seahorse"],
  ["ayame", "Ayame", "Snake"],
  ["isuzu", "Isuzu", "Horse"],
  ["hiro", "Hiro", "Sheep"],
  ["ritsu", "Ritsu", "Monkey"],
  ["kureno", "Kureno", "Rooster"],
  ["shigure", "Shigure", "Dog"],
  ["kagura", "Kagura", "Boar"],
  ["kyo", "Kyo", "Cat"]
].map(([id, name, animal]) => ({
  id,
  name,
  animal,
  img: `assets/memory/${id}.png`,
  animalImg: `assets/memory/${id}-${animal.toLowerCase()}.png`
}));

const SOHMA_STICKERS = SOHMA_ZODIAC.flatMap((c, i) => [
  {
    name: c.name,
    image: c.img,
    isWhitePaperSketch: false,
    isPolaroid: false,
    tilt: i % 2 ? "2deg" : "-2deg",
    caption: `${c.name} Sohma — the ${c.animal} of the zodiac ♡ Fruits Basket`
  },
  {
    name: c.animal,
    image: c.animalImg,
    isWhitePaperSketch: false,
    isPolaroid: false,
    tilt: i % 2 ? "-3deg" : "3deg",
    caption: `${c.name}'s zodiac form — the ${c.animal} ★ Fruits Basket`
  }
]);

const GIFT_CONFIG = {
  // Color theme shown first: "strawberry-matcha" or "citrus-sherbet"
  // (You can also force one with a link like index.html?theme=citrus-sherbet)
  defaultTheme: "citrus-sherbet",

  // Names & labels
  friendName: "Jackjack",
  playerDisplay: "Jackjack",
  senderName: "from your secret santa macchan ♡",
  faveSummary: "cozy & warm ♡",
  statusTag: "SECRET SANTA VIP ★",
  moodText: "winter 2026",
  addressBarText: "merry-christmas/jackjack",
  dateLabel: "dec 21, 2026",
  yearLabel: "dec 2026",

  // Start Screen text & hero artwork
  // (Swap heroImage to your own sketch file later whenever it's ready!)
  startEyebrow: "a little holiday gift for you",
  startTitle: "MERRY CHRISTMAS!",
  startSubtitle: "press start to open your card & little surprises!",
  heroImage: "assets/characters/jackjack.png",
  heroIsWhitePaperSketch: false,
  heroCropFace: false,

  // Switchable character portraits on the Letter tab!
  portraits: [
    { name: "Jackjack", image: "assets/characters/jackjack.png", crop: false },
    { name: "Falin", image: "assets/characters/chibi-falin.png", crop: false },
    { name: "Laios", image: "assets/characters/laios-pan.png", crop: true },
    { name: "Hatsune Miku", image: "assets/characters/chibi-miku.png", crop: false },
    { name: "Fern & Stark", image: "assets/characters/chibi-fern-stark.png", crop: false },
    { name: "Fruits Basket", image: "assets/characters/fruits-basket.jpg", crop: true },
    { name: "Laios (Portrait)", image: "assets/characters/laios-portrait.jpg", crop: true },
    { name: "Falin (Sketch)", image: "assets/characters/falin-sketch.png", crop: true },
    { name: "Dimitri", image: "assets/characters/dimitri.png", crop: true },
    { name: "Fern", image: "assets/characters/fern.png", crop: true }
  ],

  // Main Letter tab text (replace these paragraphs with your own message!)
  // Letter greeting — {name} is swapped for the player name
  letterGreeting: "Merry Christmas, {name}!",
  letterSignoffLine: "Warm holiday wishes,",
  letterParagraphs: [
    "I hope you have a wonderful Christmas with your friends and loved ones ♡",
    "I haven't been active in the serv this year and haven't had the chance to chat with you yet, but I hope we get to talk more and become friends, and I'm looking forward to chatting more with everyone too!",
    "Feel free to check out the mini games and the other tabs too. There are a few little surprises waiting for you!"
  ],

  // Optional local MP3 override for the default music button (leave "" for built-in cozy holiday carol!)
  customMusicFile: "",

  // Tab 4: Custom Playlist (YouTube tracks!)
  // Edit any title/subtitle or swap youtubeId (the part after "watch?v=") anytime.
  playlist: [
    {
      id: "track-lilas",
      title: "LilaS",
      subtitle: "SawanoHiroyuki[nZk]:Honoka Takahashi",
      tag: "86",
      youtubeId: "-0zm4E1bbBY",
      startSeconds: 0,
      volume: 45
    },
    {
      id: "track-avid",
      title: "Avid",
      subtitle: "SawanoHiroyuki[nZk]:mizuki",
      tag: "86",
      youtubeId: "u0CqY27IFyo",
      startSeconds: 0,
      volume: 45
    },
    {
      id: "track-anytime-anywhere",
      title: "Anytime Anywhere",
      subtitle: "milet",
      tag: "Frieren",
      youtubeId: "lv5R6C3hz54",
      startSeconds: 0,
      volume: 45
    },
    {
      id: "track-crier",
      title: "Crier (クライヤ)",
      subtitle: "feat. Hatsune Miku",
      tag: "Vocaloid",
      youtubeId: "3QYmLnOBi94",
      startSeconds: 0,
      volume: 45
    },
    {
      id: "track-miku-anamanaguchi",
      title: "Miku",
      subtitle: "Anamanaguchi feat. Hatsune Miku",
      tag: "Vocaloid",
      youtubeId: "_-2dIuV34cs",
      startSeconds: 0,
      volume: 45
    }
  ],

  // Tab 2: Mini Gifts (replace titles & messages with your own notes!)
  gifts: [
    {
      id: "gift-1",
      tag: "GIFT #1",
      label: "note #1",
      theme: "strawberry",
      image: "assets/characters/laios-pan.png",
      isWhitePaperSketch: false,
      isPolaroid: false,
      title: "Gift #1 Title",
      message: "Write your first gift message or holiday wish here in script.js!"
    },
    {
      id: "gift-2",
      tag: "GIFT #2",
      label: "note #2",
      theme: "matcha",
      image: "assets/characters/falin-sketch.png",
      isWhitePaperSketch: true,
      isPolaroid: false,
      title: "Gift #2 Title",
      message: "Write your second note (or book/manga recs!) here in script.js!"
    },
    {
      id: "gift-3",
      tag: "GIFT #3",
      label: "note #3",
      theme: "butter",
      image: "assets/characters/fruits-basket.jpg",
      isWhitePaperSketch: false,
      isPolaroid: true,
      title: "Gift #3 Title",
      message: "Write your third note here in script.js!"
    },
    {
      id: "gift-4",
      tag: "GIFT #4",
      label: "note #4",
      theme: "cream",
      image: "assets/characters/chibi-fern-stark.png",
      isWhitePaperSketch: false,
      isPolaroid: false,
      title: "Gift #4 Title",
      message: "Write your fourth note (or add your own sketch!) here in script.js!"
    }
  ],

  // Tab 3: Sticker Sheet (edit any caption in script.js!)
  stickers: [
    {
      name: "Jackjack",
      image: "assets/characters/jackjack.png",
      isWhitePaperSketch: false,
      isPolaroid: false,
      tilt: "2deg",
      caption: "Jackjack ♡ the star of the show!"
    },
    {
      name: "Falin",
      image: "assets/characters/chibi-falin.png",
      isWhitePaperSketch: false,
      isPolaroid: false,
      tilt: "-3deg",
      caption: "Falin — Dungeon Meshi ♡"
    },
    {
      name: "Laios",
      image: "assets/characters/laios-pan.png",
      isWhitePaperSketch: false,
      isPolaroid: false,
      tilt: "3deg",
      caption: "Laios — Dungeon Meshi ★"
    },
    {
      name: "Hatsune Miku",
      image: "assets/characters/chibi-miku.png",
      isWhitePaperSketch: false,
      isPolaroid: false,
      tilt: "-2deg",
      caption: "Hatsune Miku ♪"
    },
    {
      name: "Fern & Stark",
      image: "assets/characters/chibi-fern-stark.png",
      isWhitePaperSketch: false,
      isPolaroid: false,
      tilt: "3deg",
      caption: "Fern & Stark — Frieren ♡"
    },
    {
      name: "Fruits Basket",
      image: "assets/characters/fruits-basket.jpg",
      isWhitePaperSketch: false,
      isPolaroid: true,
      tilt: "-3deg",
      caption: "Tohru, Yuki & Kyo — Fruits Basket ♡"
    },
    {
      name: "Laios",
      image: "assets/characters/laios-portrait.jpg",
      isWhitePaperSketch: false,
      isPolaroid: true,
      tilt: "2deg",
      caption: "Laios — Dungeon Meshi ★"
    },
    {
      name: "Falin",
      image: "assets/characters/falin-sketch.png",
      isWhitePaperSketch: true,
      isPolaroid: false,
      tilt: "-2deg",
      caption: "Falin — Dungeon Meshi ♡"
    },
    {
      name: "Dimitri",
      image: "assets/characters/dimitri.png",
      isWhitePaperSketch: false,
      isPolaroid: false,
      tilt: "3deg",
      caption: "Dimitri — Fire Emblem: Three Houses ★"
    },
    {
      name: "Fern",
      image: "assets/characters/fern.png",
      isWhitePaperSketch: false,
      isPolaroid: false,
      tilt: "-3deg",
      caption: "Fern — Frieren ♡"
    },
    // All 13 Sohmas + their zodiac animals (see SOHMA_ZODIAC above)
    ...SOHMA_STICKERS
  ],

  // Tab 2: Mini Games Prizes!
  // Swap mazePrize.image to your finished drawing anytime — and you can optionally set
  // customImage on memory/puzzle too (leave "" to use the built-in collectible die-cut stickers!).
  mazePrize: {
    title: "Ice Cream Picnic ♡",
    image: "assets/prizes/maze-dunmeshi.png",
    downloadName: "jackjack-dunmeshi-picnic.png",
    message: "You helped Laios rescue Falin! Now she's treating him to ice cream ♡ Your secret drawing is saved in the Prize Gallery."
  },
  gamePrizes: {
    memory: {
      ribbon: "★ MEMORY MATCH CLEAR! ★",
      title: "Bonus Sticker: Cozy Duo ★",
      stickerName: "Cozy Duo ★",
      customImage: "",
      downloadName: "jackjack-cozy-duo-sticker.png",
      message: "You matched every pair! This secret bonus sticker has been added to ★ stickers, 📅 wallpaper, & your Prize Gallery!"
    },
    puzzle: {
      ribbon: "★ SLIDING PUZZLE CLEAR! ★",
      title: "Bonus Sticker: Dungeon Chef ♡",
      stickerName: "Dungeon Chef ♡",
      customImage: "",
      downloadName: "jackjack-dungeon-chef-sticker.png",
      message: "You unscrambled the picture! This secret bonus sticker has been added to ★ stickers, 📅 wallpaper, & your Prize Gallery!"
    }
  }
};

/* Color themes (presets live in styles.css; custom colors are applied dynamically) */
const THEMES = {
  "strawberry-matcha": {
    label: "strawberry matcha",
    fruit: "🍓",
    editionText: "strawberry × matcha edition",
    footerText: "made with love, strawberries & matcha ♡",
    snow: ["#ffffff", "#fffdf6", "#ffe3ec", "#e5f4d6"],
    seed: { main: "#eb7896", secondary: "#8fb86e", accent: "#ff9eb5" }
  },
  "citrus-sherbet": {
    label: "citrus sherbet",
    fruit: "🍊",
    editionText: "orange × lime × pink edition",
    footerText: "made with love, oranges & sherbet ♡",
    snow: ["#ffffff", "#fff4e6", "#ffe1e4", "#effad0"],
    seed: { main: "#e87234", secondary: "#a8d848", accent: "#f06d88" }
  },
  "blood-moon": {
    label: "blood moon",
    fruit: "🐺",
    editionText: "werewolf × gothic romantasy edition",
    footerText: "bound by moonlight, fangs & forbidden love 🥀",
    snow: ["#f486a0", "#d9ad68", "#d94b6b", "#b89ce6"],
    seed: { main: "#b8324f", secondary: "#7e60b0", accent: "#d9ad68" }
  },
  custom: {
    label: "custom",
    fruit: "★",
    editionText: "custom color edition",
    footerText: "made with love & custom colors ♡",
    snow: ["#ffffff", "#fffdf6", "#ffe9f0", "#eef9d8"],
    seed: { main: "#e87234", secondary: "#a8d848", accent: "#f06d88" }
  }
};

/* Helpers to turn any 3 picked colors into soft pastel tints */
const parseHex = (hex) => {
  const clean = (hex || "#e87234").replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
};

const rgbToHex = (r, g, b) =>
  "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");

const mixWithWhite = (hex, whiteRatio) => {
  const { r, g, b } = parseHex(hex);
  return rgbToHex(
    r + (255 - r) * whiteRatio,
    g + (255 - g) * whiteRatio,
    b + (255 - b) * whiteRatio
  );
};

const hexToRgba = (hex, alpha) => {
  const { r, g, b } = parseHex(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

/* =========================================================
   COZY SOUND EFFECTS, DEFAULT CAROL & PLAYLIST YOUTUBE ENGINE
   ========================================================= */

class CozyAudioEngine {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.carolEnabled = false;
    this.musicTimer = null;
    this.stepIndex = 0;
    this.customAudio = document.getElementById("custom-bgm");

    // YouTube playlist state
    this.ytPlayer = null;
    this.ytPromise = null;
    this.ytReady = false;
    this.cuedVideoId = null;
    this.activeTrackId = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.14, type = "triangle", volume = 0.09, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx || !freq) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    if (!this.sfxEnabled) return;
    this.playTone(660, 0.07, "sine", 0.08);
    this.playTone(880, 0.08, "triangle", 0.05, 0.03);
  }

  playBoop() {
    if (!this.sfxEnabled) return;
    this.playTone(520, 0.08, "sine", 0.08);
    this.playTone(784, 0.11, "triangle", 0.07, 0.045);
  }

  playStartChime() {
    if (!this.sfxEnabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      this.playTone(n, 0.24, "triangle", 0.09, i * 0.07);
    });
  }

  playGiftChime() {
    if (!this.sfxEnabled) return;
    [587.33, 739.99, 880.0, 1174.66].forEach((n, i) => {
      this.playTone(n, 0.22, "sine", 0.08, i * 0.06);
    });
  }

  // Mystical gothic minor harp + soft distant wolf-howl glide for Blood Moon mode
  playMoonHowl() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    // Enchanted D-minor / Phrygian arpeggio
    [293.66, 349.23, 440.0, 554.37, 587.33].forEach((n, i) => {
      this.playTone(n, 0.36, "triangle", 0.075, i * 0.065);
    });
    // Ethereal soft howling glide
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(310, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.48);
    osc.frequency.exponentialRampToValueAtTime(390, now + 0.88);
    gain.gain.setValueAtTime(0.0001, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.36);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.92);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + 0.14);
    osc.stop(now + 0.95);
  }

  setDockPlaying(on) {
    const dock = document.getElementById("music-dock");
    if (dock) dock.classList.toggle("is-playing", Boolean(on));
  }

  ensureYouTubePlayer(initialVideoId) {
    if (this.ytPromise) return this.ytPromise;

    this.ytPromise = new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("YouTube timed out")), 10000);

      const create = () => {
        this.ytPlayer = new YT.Player("yt-player", {
          width: 202,
          height: 120,
          videoId: initialVideoId,
          playerVars: {
            playsinline: 1,
            rel: 0
          },
          events: {
            onReady: () => {
              clearTimeout(timeout);
              this.ytReady = true;
              this.cuedVideoId = initialVideoId;
              resolve(this.ytPlayer);
            },
            onStateChange: (event) => {
              // If a track has no custom title, fill it automatically from YouTube's metadata
              if (this.ytPlayer && this.ytPlayer.getVideoData) {
                const data = this.ytPlayer.getVideoData();
                if (data && data.title && typeof this.onYouTubeMetadata === "function") {
                  this.onYouTubeMetadata(this.activeTrackId, data.title, data.author || "");
                }
              }
              // Auto-advance & loop to the next playlist track when a video ends (state 0 = ENDED)
              if (event && event.data === 0 && this.activeTrackId && typeof this.onTrackEnded === "function") {
                this.onTrackEnded();
              }
            },
            onError: () => {
              clearTimeout(timeout);
              const status = document.getElementById("dock-status");
              if (status) status.textContent = "video unavailable";
            }
          }
        });
      };

      if (window.YT && window.YT.Player) {
        create();
        return;
      }

      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof previousReady === "function") previousReady();
        create();
      };

      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = () => {
        clearTimeout(timeout);
        reject(new Error("YouTube API failed to load"));
      };
      document.head.appendChild(script);
    });

    return this.ytPromise;
  }

  playPlaylistTrack(track, onStateChange) {
    if (!track || !track.youtubeId) return;

    // Clicking the already-playing track stops it
    if (this.activeTrackId === track.id) {
      this.stopPlaylistTrack();
      if (onStateChange) onStateChange(null);
      return;
    }

    this.activeTrackId = track.id;
    this.setDockPlaying(true);

    if (onStateChange) onStateChange(track.id);

    // Trigger playback SYNCHRONOUSLY inside the user's tap when player is already preloaded
    // (critical for instant playback & iOS Safari / Android Chrome autoplay policies!)
    if (this.ytReady && this.ytPlayer && typeof this.ytPlayer.playVideo === "function") {
      this.ytPlayer.setVolume(track.volume ?? 45);
      if (this.cuedVideoId === track.youtubeId && !track.startSeconds) {
        this.ytPlayer.playVideo();
      } else {
        this.cuedVideoId = track.youtubeId;
        this.ytPlayer.loadVideoById({
          videoId: track.youtubeId,
          startSeconds: track.startSeconds || 0
        });
      }
      return;
    }

    const status = document.getElementById("dock-status");
    if (status) status.textContent = "loading ♪";

    this.ensureYouTubePlayer(track.youtubeId)
      .then((player) => {
        if (this.activeTrackId !== track.id) return;
        player.setVolume(track.volume ?? 45);
        this.cuedVideoId = track.youtubeId;
        player.loadVideoById({
          videoId: track.youtubeId,
          startSeconds: track.startSeconds || 0
        });
        if (status) status.textContent = "playing ♪";
      })
      .catch(() => {
        if (status) status.textContent = "couldn't load YouTube";
      });
  }

  stopPlaylistTrack() {
    this.activeTrackId = null;
    if (this.ytPlayer && typeof this.ytPlayer.pauseVideo === "function") {
      this.ytPlayer.pauseVideo();
    }
    this.setDockPlaying(false);
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    if (this.sfxEnabled) this.playClick();
    return this.sfxEnabled;
  }
}

/* =========================================================
   FALLING PIXEL SNOW CANVAS
   ========================================================= */

class PixelSnow {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.enabled = true;
    this.flakes = [];
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.initFlakes();

    if (!this.reducedMotion) {
      this.loop();
    }
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  initFlakes() {
    const count = Math.min(60, Math.max(28, Math.floor(this.width / 22)));
    const colors = ["#ffffff", "#fffdf6", "#ffe3ec", "#e5f4d6"];
    this.mode = "snow";
    this.flakes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      size: Math.random() > 0.72 ? 6 : 4,
      speedY: 0.45 + Math.random() * 0.9,
      drift: (Math.random() - 0.5) * 0.45,
      phase: Math.random() * Math.PI * 2,
      isBat: idx % 7 === 0,
      isSparkle: Math.random() > 0.75,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
  }

  setMode(mode) {
    this.mode = mode === "blood-moon" ? "blood-moon" : "snow";
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) this.ctx.clearRect(0, 0, this.width, this.height);
  }

  loop() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    if (this.enabled) {
      const gothic = this.mode === "blood-moon";
      for (const f of this.flakes) {
        if (gothic && f.isBat) {
          // Tiny silhouetted pixel bats gliding across the moonlit screen
          f.x += (f.drift >= 0 ? 0.65 : -0.65) + Math.sin(f.phase * 1.4) * 0.4;
          f.y += Math.sin(f.phase * 2.2) * 0.45;
          f.phase += 0.04;
          if (f.x > this.width + 18) f.x = -18;
          if (f.x < -18) f.x = this.width + 18;
          if (f.y > this.height + 18) f.y = -18;
          if (f.y < -18) f.y = this.height + 18;

          const px = Math.round(f.x);
          const py = Math.round(f.y);
          const flap = Math.sin(f.phase * 3.5) > 0 ? -2 : 2;
          this.ctx.fillStyle = "rgba(217, 173, 104, 0.75)";
          this.ctx.fillRect(px - 2, py - 1, 4, 3);
          this.ctx.fillStyle = "rgba(184, 50, 79, 0.85)";
          this.ctx.fillRect(px - 6, py + flap - 1, 4, 2);
          this.ctx.fillRect(px + 2, py + flap - 1, 4, 2);
          this.ctx.fillRect(px - 8, py + flap, 2, 2);
          this.ctx.fillRect(px + 6, py + flap, 2, 2);
          continue;
        }

        f.y += f.speedY;
        f.phase += 0.015;
        f.x += f.drift + Math.sin(f.phase) * 0.35;

        if (f.y > this.height + 10) {
          f.y = -10;
          f.x = Math.random() * this.width;
        }
        if (f.x > this.width + 10) f.x = -10;
        if (f.x < -10) f.x = this.width + 10;

        this.ctx.fillStyle = f.color;
        const px = Math.round(f.x);
        const py = Math.round(f.y);
        if (gothic && f.isSparkle) {
          // Tiny twinkling gold/rose stardust cross
          this.ctx.fillRect(px, py - 2, 2, 6);
          this.ctx.fillRect(px - 2, py, 6, 2);
        } else {
          this.ctx.fillRect(px, py, f.size, gothic ? Math.max(3, f.size - 1) : f.size);
        }
      }
    }

    requestAnimationFrame(() => this.loop());
  }
}

/* =========================================================
   APP INITIALIZATION & INTERACTIONS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const audio = new CozyAudioEngine();
  const snow = new PixelSnow(document.getElementById("snow-canvas"));
  const openedGifts = new Set();

  let bloodMoonUnlocked = false;
  try {
    bloodMoonUnlocked = localStorage.getItem("gift-blood-moon-unlocked") === "1";
  } catch (e) {}
  const isBloodMoonUnlocked = () =>
    bloodMoonUnlocked || document.documentElement.dataset.theme === "blood-moon";

  const applyImageStyle = (imgEl, src, { isWhitePaper = false, isPolaroid = false, cropFace = false } = {}) => {
    imgEl.src = src;
    imgEl.classList.toggle("sketch-paper", Boolean(isWhitePaper));
    imgEl.classList.toggle("sticker-cutout", !isWhitePaper && !isPolaroid);
    imgEl.classList.toggle("polaroid-photo", Boolean(isPolaroid));
    imgEl.classList.toggle("crop-face", Boolean(cropFace));
  };

  // Populate text & artwork from GIFT_CONFIG
  document.getElementById("start-eyebrow").textContent = GIFT_CONFIG.startEyebrow;
  document.getElementById("start-title").textContent = GIFT_CONFIG.startTitle;
  document.getElementById("start-subtitle").textContent = GIFT_CONFIG.startSubtitle;
  document.getElementById("hero-tag").textContent = `to: ${GIFT_CONFIG.friendName} ♡`;
  document.getElementById("start-year").textContent = GIFT_CONFIG.yearLabel;
  document.getElementById("address-text").textContent = GIFT_CONFIG.addressBarText;
  document.getElementById("status-tag").textContent = GIFT_CONFIG.statusTag;
  document.getElementById("stat-player").textContent = GIFT_CONFIG.playerDisplay;
  document.getElementById("stat-fave").textContent = GIFT_CONFIG.faveSummary;
  document.getElementById("stat-mood").textContent = GIFT_CONFIG.moodText;
  document.getElementById("letter-greeting").textContent = `Dear ${GIFT_CONFIG.friendName},`;
  document.getElementById("letter-date").textContent = GIFT_CONFIG.dateLabel;
  document.getElementById("letter-signoff-line").textContent = GIFT_CONFIG.letterSignoffLine;
  document.getElementById("letter-sender").textContent = GIFT_CONFIG.senderName;

  applyImageStyle(document.getElementById("hero-image"), GIFT_CONFIG.heroImage, {
    isWhitePaper: GIFT_CONFIG.heroIsWhitePaperSketch,
    cropFace: GIFT_CONFIG.heroCropFace
  });

  // Editable Profile Card + Switchable Character Portraits on Letter tab
  const defaultProfile = {
    player: GIFT_CONFIG.playerDisplay,
    badge: GIFT_CONFIG.statusTag,
    mood: GIFT_CONFIG.faveSummary,
    season: GIFT_CONFIG.moodText,
    portraitIndex: 0,
    customAvatar: null
  };

  let profileState = { ...defaultProfile };
  try {
    const savedProfile = JSON.parse(localStorage.getItem("gift-profile-custom") || "null");
    if (savedProfile && typeof savedProfile === "object") {
      profileState = { ...defaultProfile, ...savedProfile };
    }
  } catch (e) {}

  const saveProfileState = () => {
    try {
      localStorage.setItem("gift-profile-custom", JSON.stringify(profileState));
    } catch (e) {}
  };

  // The player name from the profile card drives every place the friend's name
  // appears (greeting, letter text, address bar, footer, wallpaper, filenames...).
  const getPlayerName = () =>
    String(profileState.player || defaultProfile.player || GIFT_CONFIG.friendName).trim();
  const getPlayerSlug = () =>
    getPlayerName().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "friend";
  const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const friendNameRe = new RegExp(escapeRegExp(GIFT_CONFIG.friendName), "gi");
  // Swap the configured friend name for the current player name, keeping lowercase spots lowercase
  const withPlayerName = (text) =>
    String(text).replace(friendNameRe, (m) => (m === m.toLowerCase() ? getPlayerName().toLowerCase() : getPlayerName()));
  const withPlayerSlug = (text) => String(text).replace(friendNameRe, getPlayerSlug());
  let onPlayerNameUpdated = null;

  const applyPlayerName = () => {
    const name = getPlayerName();
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setText("letter-greeting", (GIFT_CONFIG.letterGreeting || "Dear {name},").split("{name}").join(name));
    setText("hero-tag", `to: ${name} ♡`);
    setText("address-text", withPlayerSlug(GIFT_CONFIG.addressBarText));
    setText("footer-right", `merry christmas ${name.toLowerCase()}!`);
    setText("sticker-sheet-title", `★ ${name.toLowerCase()}'s fave sticker sheet ★`);
    document.title = `Merry Christmas ${name}! ★ Cozy Gift`;

    const letterBody = document.getElementById("letter-body");
    if (letterBody) {
      letterBody.innerHTML = "";
      GIFT_CONFIG.letterParagraphs.forEach((text) => {
        const para = document.createElement("p");
        para.textContent = withPlayerName(text);
        letterBody.appendChild(para);
      });
    }
    if (typeof onPlayerNameUpdated === "function") onPlayerNameUpdated();
  };

  const getAllPortraits = () => {
    const list = GIFT_CONFIG.portraits.map((p) => ({ ...p }));
    if (isBloodMoonUnlocked()) {
      list.push({ name: "Blood Moon Werewolf 🐺", image: "assets/characters/werewolf.png", isWhitePaperSketch: false, crop: false });
    }
    if (profileState.customAvatar) {
      list.push({ name: profileState.player || "My Avatar", image: profileState.customAvatar, crop: true, isCustom: true });
    }
    return list;
  };

  const profileImg = document.getElementById("profile-image");
  const heroImgEl = document.getElementById("hero-image");
  const heroTagEl = document.getElementById("hero-tag");
  const portraitCaption = document.getElementById("portrait-caption");
  const statusTagEl = document.getElementById("status-tag");
  const statPlayerEl = document.getElementById("stat-player");
  const statFaveEl = document.getElementById("stat-fave");
  const statMoodEl = document.getElementById("stat-mood");

  const renderProfileCard = () => {
    const portraits = getAllPortraits();
    if (profileState.portraitIndex >= portraits.length || profileState.portraitIndex < 0) {
      profileState.portraitIndex = 0;
    }
    const item = portraits[profileState.portraitIndex];
    if (item) {
      profileImg.src = item.image;
      profileImg.alt = item.name;
      profileImg.classList.toggle("portrait-img--crop", Boolean(item.crop));
      portraitCaption.textContent = `★ ${item.name} ★`;

      // Mirror the selected portrait (or custom avatar) onto the Home / Start Screen hero ring!
      if (heroImgEl) {
        applyImageStyle(heroImgEl, item.image, {
          isWhitePaper: item.image.includes("falin-sketch"),
          cropFace: Boolean(item.crop)
        });
        heroImgEl.alt = item.name;
      }
    }
    const activePlayer = profileState.player || defaultProfile.player;
    statusTagEl.textContent = profileState.badge || defaultProfile.badge;
    statPlayerEl.textContent = activePlayer;
    statFaveEl.textContent = profileState.mood || defaultProfile.mood;
    statMoodEl.textContent = profileState.season || defaultProfile.season;
    if (heroTagEl) heroTagEl.textContent = `to: ${activePlayer} ♡`;
    applyPlayerName();
  };

  renderProfileCard();

  const stepPortrait = (delta) => {
    audio.playBoop();
    const total = getAllPortraits().length;
    profileState.portraitIndex = (profileState.portraitIndex + delta + total) % total;
    saveProfileState();
    renderProfileCard();
  };

  document.getElementById("portrait-prev").addEventListener("click", () => stepPortrait(-1));
  document.getElementById("portrait-next").addEventListener("click", () => stepPortrait(1));
  document.getElementById("portrait-frame").addEventListener("click", () => stepPortrait(1));

  // Profile Editor Modal
  const profileModal = document.getElementById("profile-modal");
  const profileEditForm = document.getElementById("profile-edit-form");
  const profPlayerInput = document.getElementById("prof-player-input");
  const profBadgeInput = document.getElementById("prof-badge-input");
  const profMoodInput = document.getElementById("prof-mood-input");
  const profSeasonInput = document.getElementById("prof-season-input");
  const profAvatarInput = document.getElementById("prof-avatar-input");
  const profAvatarClear = document.getElementById("prof-avatar-clear");
  const profileModalNote = document.getElementById("profile-modal-note");

  const openProfileModal = () => {
    audio.playClick();
    profPlayerInput.value = profileState.player;
    profBadgeInput.value = profileState.badge;
    profMoodInput.value = profileState.mood;
    profSeasonInput.value = profileState.season;
    profAvatarClear.hidden = !profileState.customAvatar;
    profileModalNote.textContent = "saved right in your browser ♡";
    profileModal.hidden = false;
  };

  const closeProfileModal = () => {
    audio.playClick();
    profileModal.hidden = true;
  };

  document.getElementById("profile-edit-btn").addEventListener("click", openProfileModal);
  document.getElementById("profile-modal-close").addEventListener("click", closeProfileModal);
  profileModal.addEventListener("click", (e) => {
    if (e.target === profileModal) closeProfileModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !profileModal.hidden) closeProfileModal();
  });

  profileEditForm.addEventListener("submit", (e) => {
    e.preventDefault();
    audio.playGiftChime();
    profileState.player = profPlayerInput.value.trim() || defaultProfile.player;
    profileState.badge = profBadgeInput.value.trim() || defaultProfile.badge;
    profileState.mood = profMoodInput.value.trim() || defaultProfile.mood;
    profileState.season = profSeasonInput.value.trim() || defaultProfile.season;
    saveProfileState();
    renderProfileCard();
    profileModal.hidden = true;
  });

  // Resize uploaded custom avatar lightly so it stores cleanly in localStorage
  profAvatarInput.addEventListener("change", () => {
    const file = profAvatarInput.files && profAvatarInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 260;
        const c = document.createElement("canvas");
        c.width = size;
        c.height = size;
        const ctx = c.getContext("2d");
        const scale = Math.max(size / img.width, size / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
        profileState.customAvatar = c.toDataURL("image/png");
        profileState.portraitIndex = GIFT_CONFIG.portraits.length;
        saveProfileState();
        renderProfileCard();
        profAvatarClear.hidden = false;
        audio.playBoop();
        profileModalNote.textContent = "added your custom avatar ★";
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  profAvatarClear.addEventListener("click", () => {
    audio.playClick();
    profileState.customAvatar = null;
    profileState.portraitIndex = 0;
    profAvatarInput.value = "";
    profAvatarClear.hidden = true;
    saveProfileState();
    renderProfileCard();
    profileModalNote.textContent = "removed custom avatar";
  });

  document.getElementById("profile-reset-btn").addEventListener("click", () => {
    audio.playClick();
    profileState = { ...defaultProfile };
    profAvatarInput.value = "";
    profAvatarClear.hidden = true;
    profPlayerInput.value = profileState.player;
    profBadgeInput.value = profileState.badge;
    profMoodInput.value = profileState.mood;
    profSeasonInput.value = profileState.season;
    saveProfileState();
    renderProfileCard();
    profileModalNote.textContent = "restored default profile ★";
  });

  // Letter paragraphs are rendered by applyPlayerName() so the name stays in sync

  // Render Sticker Sheet (permanent defaults + unlocked mini-game reward stickers + user-uploaded custom stickers!)
  const stickerSheet = document.getElementById("sticker-sheet");
  const captionText = document.getElementById("sticker-caption-text");
  const stickerUploadInput = document.getElementById("sticker-upload-input");
  let onStickersUpdated = null;
  let unlockedRewardStickers = [];

  let customStickers = [];
  try {
    const savedStks = JSON.parse(localStorage.getItem("gift-custom-stickers") || "null");
    if (Array.isArray(savedStks)) {
      customStickers = savedStks.filter((s) => s && typeof s.image === "string");
    }
  } catch (e) {}

  const saveCustomStickers = () => {
    try {
      localStorage.setItem("gift-custom-stickers", JSON.stringify(customStickers));
    } catch (e) {}
  };

  const getAllStickers = () => [
    ...GIFT_CONFIG.stickers.map((s, idx) => ({ ...s, id: `default-stk-${idx}`, isDefault: true, isReward: false })),
    ...(isBloodMoonUnlocked()
      ? [{
          id: "secret-werewolf-stk",
          name: "Werewolf 🐺",
          image: "assets/characters/werewolf.png",
          isWhitePaperSketch: false,
          isPolaroid: false,
          tilt: "-2deg",
          caption: "Blood Moon guardian 🐺☾ — unlocked from the secret moon!",
          isDefault: true,
          isReward: true
        }]
      : []),
    ...unlockedRewardStickers.map((s) => ({ ...s, isDefault: true, isReward: true })),
    ...customStickers.map((s) => ({ ...s, isDefault: false, isReward: false }))
  ];

  const renderStickerSheet = () => {
    stickerSheet.innerHTML = "";
    getAllStickers().forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-item";
      btn.style.position = "relative";
      btn.style.setProperty("--tilt", item.tilt || "0deg");
      const imgClass = item.isPolaroid
        ? "polaroid-photo"
        : item.isWhitePaperSketch
          ? "sketch-paper"
          : "sticker-cutout";

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name || "Sticker";
      img.className = imgClass;

      const label = document.createElement("span");
      label.className = "sticker-item__name";
      label.textContent = item.name || "Custom";

      btn.append(img, label);
      if (item.isReward) {
        const badge = document.createElement("span");
        badge.className = "sticker-reward-tag";
        badge.textContent = "★ won!";
        btn.appendChild(badge);
      }

      btn.addEventListener("click", () => {
        audio.playBoop();
        btn.classList.remove("is-booping");
        void btn.offsetWidth;
        btn.classList.add("is-booping");
        captionText.textContent = item.caption || `${item.name} ★`;
      });

      if (item.isDefault) {
        stickerSheet.appendChild(btn);
      } else {
        const wrap = document.createElement("div");
        wrap.className = "sticker-card-wrap";

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "sticker-remove-badge";
        delBtn.textContent = "×";
        delBtn.title = `Remove ${item.name}`;
        delBtn.setAttribute("aria-label", `Remove ${item.name}`);
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          audio.playClick();
          customStickers = customStickers.filter((s) => s.id !== item.id);
          saveCustomStickers();
          renderStickerSheet();
          if (typeof onStickersUpdated === "function") onStickersUpdated();
          captionText.textContent = `removed "${item.name}"`;
        });

        wrap.append(btn, delBtn);
        stickerSheet.appendChild(wrap);
      }
    });
  };

  renderStickerSheet();

  if (stickerUploadInput) {
    stickerUploadInput.addEventListener("change", () => {
      const file = stickerUploadInput.files && stickerUploadInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 300;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const dw = Math.max(1, Math.round(img.width * scale));
          const dh = Math.max(1, Math.round(img.height * scale));
          const c = document.createElement("canvas");
          c.width = dw;
          c.height = dh;
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, dw, dh);
          const dataUrl = c.toDataURL("image/png");

          const rawName = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
          const niceName = (rawName || "my sticker").slice(0, 18);
          const tilts = ["-3deg", "2deg", "-2deg", "3deg"];
          const tilt = tilts[customStickers.length % tilts.length];

          customStickers.push({
            id: `custom-stk-${Date.now()}`,
            name: niceName,
            image: dataUrl,
            isWhitePaperSketch: false,
            isPolaroid: false,
            tilt,
            caption: `${niceName} — custom sticker ★`
          });
          saveCustomStickers();
          renderStickerSheet();
          if (typeof onStickersUpdated === "function") onStickersUpdated();
          audio.playGiftChime();
          captionText.textContent = `added "${niceName}" to your stickers & wallpaper tray ★`;
          stickerUploadInput.value = "";
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Render Editable Custom Playlist Tab + Synced Embedded Mini Player
  const trackListEl = document.getElementById("track-list");
  const playlistAddForm = document.getElementById("playlist-add-form");
  const plUrlInput = document.getElementById("pl-url-input");
  const plTitleInput = document.getElementById("pl-title-input");
  const plFeedback = document.getElementById("pl-feedback");
  const plResetBtn = document.getElementById("pl-reset-btn");

  const trackButtons = new Map();
  let customTracks = [];
  try {
    const savedCustom = JSON.parse(localStorage.getItem("gift-custom-tracks") || "null");
    if (Array.isArray(savedCustom)) {
      customTracks = savedCustom;
    }
  } catch (e) {}

  let selectedTrackIndex = 0;

  const dockTitleEl = document.getElementById("dock-track-title");
  const dockSubEl = document.getElementById("dock-track-sub");
  const dockStatusEl = document.getElementById("dock-status");
  const dockPlayBtn = document.getElementById("dock-play-btn");
  const dockCover = document.getElementById("dock-cover");
  let syncGlobalMusicUI = null;

  // Default gift tracks are always kept; user-added tracks append cleanly after them
  const getAllTracks = () => [
    ...GIFT_CONFIG.playlist.map((t) => ({ ...t, isDefault: true })),
    ...customTracks.map((t) => ({ ...t, isDefault: false }))
  ];

  const getPlayableTracks = () => getAllTracks().filter((t) => Boolean(t.youtubeId));

  const saveCustomTracks = () => {
    try {
      localStorage.setItem("gift-custom-tracks", JSON.stringify(customTracks));
    } catch (e) {}
  };

  const extractYouTubeId = (raw) => {
    const text = (raw || "").trim();
    if (!text) return "";
    if (/^[A-Za-z0-9_-]{11}$/.test(text)) return text;
    try {
      const url = new URL(text.startsWith("http") ? text : `https://${text}`);
      const host = url.hostname.replace(/^www\./, "");
      if (host === "youtu.be") {
        const id = url.pathname.split("/").filter(Boolean)[0];
        return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
      }
      if (host.endsWith("youtube.com")) {
        const v = url.searchParams.get("v");
        if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
        const parts = url.pathname.split("/").filter(Boolean);
        if ((parts[0] === "shorts" || parts[0] === "embed") && parts[1] && /^[A-Za-z0-9_-]{11}$/.test(parts[1])) {
          return parts[1];
        }
      }
    } catch (e) {}
    const match = text.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
    return match ? match[1] : "";
  };

  const updateDockDisplay = (track, isPlaying) => {
    if (!track) {
      dockTitleEl.textContent = "No songs yet";
      dockSubEl.textContent = "paste a YouTube link to add one ♪";
      dockStatusEl.textContent = "ready";
      dockPlayBtn.textContent = "▶ play";
      return;
    }
    dockTitleEl.textContent = track.title || "YouTube Track";
    dockSubEl.textContent = track.subtitle || "YouTube";
    dockStatusEl.textContent = isPlaying ? "playing ♪" : "ready to play";
    dockPlayBtn.textContent = isPlaying ? "■ stop" : "▶ play";
  };

  const syncPlaylistUI = (activeId) => {
    const playable = getPlayableTracks();
    trackButtons.forEach((playBtn, id) => {
      const card = playBtn.closest(".track-card");
      const isPlaying = id === activeId;
      card.classList.toggle("is-playing", isPlaying);
      if (!playBtn.disabled) {
        playBtn.textContent = isPlaying ? "■ stop" : "▶ play";
      }
    });

    if (activeId) {
      const idx = playable.findIndex((t) => t.id === activeId);
      if (idx >= 0) selectedTrackIndex = idx;
      updateDockDisplay(playable[selectedTrackIndex], true);
    } else {
      if (selectedTrackIndex >= playable.length) selectedTrackIndex = 0;
      updateDockDisplay(playable[selectedTrackIndex], false);
    }

    if (typeof syncGlobalMusicUI === "function") {
      syncGlobalMusicUI();
    }
  };

  const triggerTrack = (track) => {
    audio.playClick();
    const playable = getPlayableTracks();
    const idx = playable.findIndex((t) => t.id === track.id);
    if (idx >= 0) selectedTrackIndex = idx;
    audio.playPlaylistTrack(track, (newActiveId) => {
      syncPlaylistUI(newActiveId);
    });
  };

  const renderPlaylist = () => {
    const allTracks = getAllTracks();
    trackListEl.innerHTML = "";
    trackButtons.clear();

    if (plResetBtn) {
      plResetBtn.hidden = customTracks.length === 0;
    }

    allTracks.forEach((track, idx) => {
      const card = document.createElement("div");
      card.className = "track-card";
      const hasLink = Boolean(track.youtubeId);

      const numEl = document.createElement("div");
      numEl.className = "track-num";
      numEl.textContent = String(idx + 1).padStart(2, "0");

      const metaEl = document.createElement("div");
      metaEl.className = "track-meta";

      const titleRow = document.createElement("div");
      titleRow.className = "track-title-row";

      const titleSpan = document.createElement("span");
      titleSpan.className = "track-title";
      titleSpan.textContent = track.title || "YouTube Track";

      const tagSpan = document.createElement("span");
      tagSpan.className = "track-tag";
      tagSpan.textContent = track.tag || "Added";

      titleRow.append(titleSpan, tagSpan);

      const subSpan = document.createElement("span");
      subSpan.className = "track-sub";
      subSpan.textContent = track.subtitle || "YouTube";

      metaEl.append(titleRow, subSpan);

      const actionsEl = document.createElement("div");
      actionsEl.className = "track-actions";

      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "track-play-btn";
      playBtn.disabled = !hasLink;
      playBtn.textContent = hasLink ? "▶ play" : "soon ♪";
      if (hasLink) {
        playBtn.addEventListener("click", () => triggerTrack(track));
      }
      actionsEl.append(playBtn);

      // Only user-added tracks can be removed (default gift tracks stay protected!)
      if (!track.isDefault) {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "track-remove-btn";
        removeBtn.title = "Remove added song";
        removeBtn.setAttribute("aria-label", `Remove ${track.title || "song"}`);
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", () => {
          audio.playClick();
          if (audio.activeTrackId === track.id) {
            audio.stopPlaylistTrack();
          }
          customTracks = customTracks.filter((t) => t.id !== track.id);
          saveCustomTracks();
          renderPlaylist();
          if (plFeedback) plFeedback.textContent = "removed added song";
        });
        actionsEl.append(removeBtn);
      }

      card.append(numEl, metaEl, actionsEl);
      trackButtons.set(track.id, playBtn);
      trackListEl.appendChild(card);
    });

    syncPlaylistUI(audio.activeTrackId);
  };

  // Auto-update custom track title from YouTube metadata when played if left blank
  audio.onYouTubeMetadata = (trackId, ytTitle, ytAuthor) => {
    const track = customTracks.find((t) => t.id === trackId);
    if (!track || !track.autoTitle) return;
    track.title = ytTitle;
    track.subtitle = ytAuthor || "YouTube";
    track.autoTitle = false;
    saveCustomTracks();
    renderPlaylist();
  };

  // Auto-advance to the next track (and loop back to track #1 after the last song!)
  audio.onTrackEnded = () => {
    const playable = getPlayableTracks();
    if (!playable.length) return;
    if (playable.length === 1) {
      audio.activeTrackId = null;
      triggerTrack(playable[0]);
      return;
    }
    selectedTrackIndex = (selectedTrackIndex + 1) % playable.length;
    triggerTrack(playable[selectedTrackIndex]);
  };

  renderPlaylist();

  // Pre-warm the YouTube player quietly on load so mobile & desktop taps play immediately with zero gesture delay!
  const firstPlayable = getPlayableTracks()[0];
  if (firstPlayable && firstPlayable.youtubeId) {
    audio.ensureYouTubePlayer(firstPlayable.youtubeId).catch(() => {});
  }

  if (playlistAddForm) {
    playlistAddForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const videoId = extractYouTubeId(plUrlInput.value);
      if (!videoId) {
        if (plFeedback) plFeedback.textContent = "please paste a valid YouTube link!";
        return;
      }
      audio.playBoop();
      const customTitle = plTitleInput.value.trim();
      const newTrack = {
        id: `custom-${Date.now()}`,
        title: customTitle || "YouTube Track (press play)",
        subtitle: customTitle ? "added by you ♪" : "title fills automatically on play ♪",
        tag: "Added",
        youtubeId: videoId,
        startSeconds: 0,
        volume: 45,
        autoTitle: !customTitle
      };
      customTracks.push(newTrack);
      saveCustomTracks();
      renderPlaylist();
      plUrlInput.value = "";
      plTitleInput.value = "";
      if (plFeedback) plFeedback.textContent = "added to playlist ♪";
    });
  }

  if (plResetBtn) {
    plResetBtn.addEventListener("click", () => {
      audio.playClick();
      const removedActive = customTracks.some((t) => t.id === audio.activeTrackId);
      if (removedActive) audio.stopPlaylistTrack();
      customTracks = [];
      selectedTrackIndex = 0;
      saveCustomTracks();
      renderPlaylist();
      if (plFeedback) plFeedback.textContent = "cleared added songs ★";
    });
  }

  // Mini Player Buttons (Prev / Play-Stop / Next / Cover click)
  document.getElementById("dock-prev-btn").addEventListener("click", () => {
    const playable = getPlayableTracks();
    if (!playable.length) return;
    selectedTrackIndex = (selectedTrackIndex - 1 + playable.length) % playable.length;
    if (audio.activeTrackId) {
      triggerTrack(playable[selectedTrackIndex]);
    } else {
      audio.playClick();
      updateDockDisplay(playable[selectedTrackIndex], false);
    }
  });

  document.getElementById("dock-next-btn").addEventListener("click", () => {
    const playable = getPlayableTracks();
    if (!playable.length) return;
    selectedTrackIndex = (selectedTrackIndex + 1) % playable.length;
    if (audio.activeTrackId) {
      triggerTrack(playable[selectedTrackIndex]);
    } else {
      audio.playClick();
      updateDockDisplay(playable[selectedTrackIndex], false);
    }
  });

  dockPlayBtn.addEventListener("click", () => {
    const playable = getPlayableTracks();
    if (!playable.length) return;
    triggerTrack(playable[selectedTrackIndex]);
  });

  dockCover.addEventListener("click", () => {
    const playable = getPlayableTracks();
    if (!playable.length) return;
    triggerTrack(playable[selectedTrackIndex]);
  });

  // Screen switching: Start Screen <-> Main Window
  const startScreen = document.getElementById("start-screen");
  const mainScreen = document.getElementById("main-screen");
  const startControls = document.getElementById("start-controls");

  document.getElementById("press-start-btn").addEventListener("click", () => {
    audio.playStartChime();
    startScreen.hidden = true;
    startControls.hidden = true;
    mainScreen.hidden = false;
    mainScreen.classList.remove("screen--entering");
    void mainScreen.offsetWidth;
    mainScreen.classList.add("screen--entering");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("home-btn").addEventListener("click", () => {
    audio.playClick();
    mainScreen.hidden = true;
    startScreen.hidden = false;
    startControls.hidden = false;
    startScreen.classList.remove("screen--entering");
    void startScreen.offsetWidth;
    startScreen.classList.add("screen--entering");
  });

  // Folder Tabs switching
  const tabs = document.querySelectorAll(".folder-tab");
  const panels = document.querySelectorAll(".tab-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      audio.playClick();
      const target = tab.dataset.tab;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      panels.forEach((panel) => {
        const match = panel.id === `panel-${target}`;
        panel.hidden = !match;
        panel.classList.toggle("is-active", match);
      });
    });
  });

  // Synchronized Playlist Music, SFX, and Snow Controls
  const startMusicBtn = document.getElementById("start-music-btn");
  const mainMusicBtn = document.getElementById("main-music-btn");
  const widgetMusicBtn = document.getElementById("widget-music-btn");
  const widgetMusicTitle = document.getElementById("widget-music-title");
  const musicDisc = document.getElementById("music-disc");
  const musicStatusText = document.getElementById("music-status-text");

  const startSfxBtn = document.getElementById("start-sfx-btn");
  const mainSfxBtn = document.getElementById("main-sfx-btn");

  const startSnowBtn = document.getElementById("start-snow-btn");
  const mainSnowBtn = document.getElementById("main-snow-btn");

  syncGlobalMusicUI = () => {
    const playable = getPlayableTracks();
    const currentTrack = playable[selectedTrackIndex] || playable[0] || null;
    const isPlaying = Boolean(audio.activeTrackId);

    startMusicBtn.setAttribute("aria-pressed", String(isPlaying));
    startMusicBtn.querySelector(".pill-label").textContent = `music: ${isPlaying ? "on" : "off"}`;
    mainMusicBtn.setAttribute("aria-pressed", String(isPlaying));
    mainMusicBtn.classList.toggle("is-on", isPlaying);
    widgetMusicBtn.textContent = isPlaying ? "pause" : "play";
    musicDisc.classList.toggle("is-spinning", isPlaying);

    if (widgetMusicTitle) {
      widgetMusicTitle.textContent = currentTrack ? currentTrack.title : "playlist";
    }
    musicStatusText.textContent = isPlaying ? "playing ♪" : "paused";
    if (!isPlaying) dockStatusEl.textContent = "ready to play";
  };

  const syncSfxUI = (isOn) => {
    startSfxBtn.setAttribute("aria-pressed", String(isOn));
    startSfxBtn.querySelector(".pill-label").textContent = `sfx: ${isOn ? "on" : "off"}`;
    mainSfxBtn.setAttribute("aria-pressed", String(isOn));
    mainSfxBtn.classList.toggle("is-on", isOn);
  };

  const syncSnowUI = (isOn) => {
    startSnowBtn.setAttribute("aria-pressed", String(isOn));
    startSnowBtn.querySelector(".pill-label").textContent = `snow: ${isOn ? "on" : "off"}`;
    mainSnowBtn.setAttribute("aria-pressed", String(isOn));
    mainSnowBtn.classList.toggle("is-on", isOn);
  };

  // Top ♪ button & Letter sidebar player: play/pause the current playlist track!
  const handleTopMusicToggle = () => {
    if (audio.activeTrackId) {
      audio.playClick();
      audio.stopPlaylistTrack();
      syncPlaylistUI(null);
      syncGlobalMusicUI();
      return;
    }
    const playable = getPlayableTracks();
    if (playable.length) {
      triggerTrack(playable[selectedTrackIndex] || playable[0]);
    }
  };

  startMusicBtn.addEventListener("click", handleTopMusicToggle);
  mainMusicBtn.addEventListener("click", handleTopMusicToggle);
  widgetMusicBtn.addEventListener("click", handleTopMusicToggle);

  syncGlobalMusicUI();

  startSfxBtn.addEventListener("click", () => syncSfxUI(audio.toggleSfx()));
  mainSfxBtn.addEventListener("click", () => syncSfxUI(audio.toggleSfx()));

  const handleSnowToggle = () => {
    audio.playClick();
    snow.setEnabled(!snow.enabled);
    syncSnowUI(snow.enabled);
  };
  startSnowBtn.addEventListener("click", handleSnowToggle);
  mainSnowBtn.addEventListener("click", handleSnowToggle);

  // Color Theme Switcher & Saveable Custom Themes
  const startThemeBtn = document.getElementById("start-theme-btn");
  const mainThemeBtn = document.getElementById("main-theme-btn");
  const themeModal = document.getElementById("theme-modal");
  const themePresetsWrap = document.getElementById("theme-presets");
  const themeSaveForm = document.getElementById("theme-save-form");
  const themeNameInput = document.getElementById("theme-name-input");
  const themeModalNote = document.getElementById("theme-modal-note");
  const pickMain = document.getElementById("pick-main");
  const pickSecondary = document.getElementById("pick-secondary");
  const pickAccent = document.getElementById("pick-accent");

  const CUSTOM_CSS_VARS = [
    "--strawberry", "--strawberry-soft", "--strawberry-deep",
    "--accent-pink", "--accent-pink-soft", "--accent-pink-deep",
    "--matcha", "--matcha-soft", "--matcha-deep",
    "--wall-bg", "--plaid-1", "--plaid-2",
    "--gingham-base", "--gingham-stripe", "--title-shadow",
    "--btn-grad-top", "--btn-grad-bottom", "--line-tint",
    "--sheet-bg", "--caption-bg", "--env-1", "--env-2", "--env-3", "--env-4"
  ];

  let customColors = { ...THEMES["citrus-sherbet"].seed };
  let savedThemes = [];
  try {
    const savedColors = JSON.parse(localStorage.getItem("gift-custom-colors") || "null");
    if (savedColors && savedColors.main && savedColors.secondary && savedColors.accent) {
      customColors = savedColors;
    }
    const loadedThemes = JSON.parse(localStorage.getItem("gift-saved-themes") || "null");
    if (Array.isArray(loadedThemes)) {
      savedThemes = loadedThemes.filter(
        (t) => t && t.id && t.name && t.colors && t.colors.main && t.colors.secondary && t.colors.accent
      );
    }
  } catch (e) {}

  let activeThemeKey = GIFT_CONFIG.defaultTheme;
  let onThemeUpdated = () => {};

  const saveThemesToStorage = () => {
    try {
      localStorage.setItem("gift-saved-themes", JSON.stringify(savedThemes));
      localStorage.setItem("gift-custom-colors", JSON.stringify(customColors));
    } catch (e) {}
  };

  const applyCustomCssVars = (colors) => {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--strawberry", mixWithWhite(colors.main, 0.22));
    rootStyle.setProperty("--strawberry-soft", mixWithWhite(colors.main, 0.72));
    rootStyle.setProperty("--strawberry-deep", colors.main);
    rootStyle.setProperty("--accent-pink", mixWithWhite(colors.accent, 0.18));
    rootStyle.setProperty("--accent-pink-soft", mixWithWhite(colors.accent, 0.75));
    rootStyle.setProperty("--accent-pink-deep", colors.accent);
    rootStyle.setProperty("--matcha", mixWithWhite(colors.secondary, 0.3));
    rootStyle.setProperty("--matcha-soft", mixWithWhite(colors.secondary, 0.78));
    rootStyle.setProperty("--matcha-deep", colors.secondary);
    rootStyle.setProperty("--wall-bg", mixWithWhite(colors.main, 0.94));
    rootStyle.setProperty("--plaid-1", hexToRgba(colors.main, 0.24));
    rootStyle.setProperty("--plaid-2", hexToRgba(colors.secondary, 0.28));
    rootStyle.setProperty("--gingham-base", mixWithWhite(colors.main, 0.72));
    rootStyle.setProperty("--gingham-stripe", hexToRgba(colors.main, 0.36));
    rootStyle.setProperty("--title-shadow", hexToRgba(colors.secondary, 0.75));
    rootStyle.setProperty("--btn-grad-top", mixWithWhite(colors.main, 0.74));
    rootStyle.setProperty("--btn-grad-bottom", mixWithWhite(colors.main, 0.24));
    rootStyle.setProperty("--line-tint", hexToRgba(colors.secondary, 0.36));
    rootStyle.setProperty("--sheet-bg", mixWithWhite(colors.secondary, 0.91));
    rootStyle.setProperty("--caption-bg", mixWithWhite(colors.accent, 0.91));
    rootStyle.setProperty("--env-1", mixWithWhite(colors.accent, 0.9));
    rootStyle.setProperty("--env-2", mixWithWhite(colors.secondary, 0.88));
    rootStyle.setProperty("--env-3", mixWithWhite(colors.main, 0.88));
    rootStyle.setProperty("--env-4", "#fff8ec");
  };

  const clearCustomCssVars = () => {
    const rootStyle = document.documentElement.style;
    CUSTOM_CSS_VARS.forEach((v) => rootStyle.removeProperty(v));
  };

  const syncPickers = (colors) => {
    if (pickMain) pickMain.value = colors.main;
    if (pickSecondary) pickSecondary.value = colors.secondary;
    if (pickAccent) pickAccent.value = colors.accent;
  };

  const secretMoonBtn = document.getElementById("secret-moon-btn");
  const bloodMoonVeil = document.getElementById("blood-moon-veil");
  const secretMoonToast = document.getElementById("secret-moon-toast");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  let lastDaylightTheme = GIFT_CONFIG.defaultTheme;
  try {
    const storedDaylight = localStorage.getItem("gift-daylight-theme");
    if (storedDaylight && storedDaylight !== "blood-moon") lastDaylightTheme = storedDaylight;
  } catch (e) {}

  let moonToastTimer = null;
  const showMoonToast = (msg) => {
    if (!secretMoonToast) return;
    secretMoonToast.textContent = msg;
    secretMoonToast.hidden = false;
    requestAnimationFrame(() => secretMoonToast.classList.add("is-show"));
    clearTimeout(moonToastTimer);
    moonToastTimer = setTimeout(() => {
      secretMoonToast.classList.remove("is-show");
      setTimeout(() => {
        if (!secretMoonToast.classList.contains("is-show")) secretMoonToast.hidden = true;
      }, 260);
    }, 2800);
  };

  const flashBloodMoonVeil = () => {
    if (!bloodMoonVeil || snow.reducedMotion) return;
    bloodMoonVeil.classList.add("is-flash");
    setTimeout(() => bloodMoonVeil.classList.remove("is-flash"), 360);
  };

  const applyRomantasyFlavor = (isGothic) => {
    const startBadge = document.querySelector(".start-card__ribbon .pixel-badge");
    const startEyebrow = document.getElementById("start-eyebrow");
    const startTitle = document.getElementById("start-title");
    const startSubtitle = document.getElementById("start-subtitle");
    const startBtnLabel = document.querySelector("#press-start-btn span:nth-child(2)");
    const addressEl = document.getElementById("address-text");
    const footerRight = document.getElementById("footer-right");
    const heroImgEl = document.getElementById("hero-image");

    if (heroImgEl) {
      if (isGothic) {
        applyImageStyle(heroImgEl, "assets/characters/werewolf.png", { isWhitePaper: false, cropFace: false });
        heroImgEl.alt = "Blood Moon werewolf guardian";
        heroImgEl.classList.add("is-werewolf");
      } else {
        applyImageStyle(heroImgEl, GIFT_CONFIG.heroImage, {
          isWhitePaper: GIFT_CONFIG.heroIsWhitePaperSketch,
          cropFace: GIFT_CONFIG.heroCropFace
        });
        heroImgEl.alt = "Festive holiday character artwork";
        heroImgEl.classList.remove("is-werewolf");
      }
    }

    if (startBadge) startBadge.textContent = isGothic ? "☾ FORBIDDEN CHAPTER • SECRET SANTA ☾" : "★ SECRET SANTA SPECIAL ★";
    if (startEyebrow) startEyebrow.textContent = isGothic ? "a moonlit romantasy secret santa tale for you" : GIFT_CONFIG.startEyebrow;
    if (startTitle) startTitle.textContent = isGothic ? "BLOOD MOON NOEL" : GIFT_CONFIG.startTitle;
    if (startSubtitle) {
      startSubtitle.textContent = isGothic
        ? "enter the forbidden chapter: fangs, spells, characters & playlist…"
        : GIFT_CONFIG.startSubtitle;
    }
    if (startBtnLabel) startBtnLabel.textContent = isGothic ? "ENTER THE NIGHT" : "PRESS START";
    if (addressEl) addressEl.textContent = isGothic ? "blood-moon/jackjack" : "merry-christmas/jackjack";
    if (footerRight) footerRight.textContent = isGothic ? "howl at the moon, jackjack! 🐺" : "merry christmas jackjack!";
    if (themeColorMeta) themeColorMeta.setAttribute("content", isGothic ? "#120b16" : "#e4e3ad");

    if (secretMoonBtn) {
      secretMoonBtn.setAttribute("aria-pressed", String(isGothic));
      secretMoonBtn.title = isGothic ? "Return to cozy daylight ☀" : "psst… howl at the moon? ☾";
      secretMoonBtn.setAttribute("aria-label", isGothic ? "Return to cozy daylight theme" : "Unlock secret Blood Moon romantasy theme");
      const glyph = secretMoonBtn.querySelector(".secret-moon-btn__glyph");
      if (glyph) glyph.textContent = isGothic ? "🐺" : "☾";
    }
  };

  const renderThemePills = () => {
    if (!themePresetsWrap) return;
    themePresetsWrap.innerHTML = "";

    // 2 permanent default themes (+ secret Blood Moon once discovered!)
    const defaults = [
      { key: "citrus-sherbet", label: "🍊 Citrus Sherbet" },
      { key: "strawberry-matcha", label: "🍓 Strawberry Matcha" }
    ];
    if (bloodMoonUnlocked || activeThemeKey === "blood-moon") {
      defaults.push({ key: "blood-moon", label: "🐺 Blood Moon (Gothic)" });
    }
    defaults.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `theme-preset-btn${activeThemeKey === item.key ? " is-active" : ""}`;
      btn.textContent = item.label;
      btn.addEventListener("click", () => {
        if (item.key === "blood-moon") audio.playMoonHowl();
        else audio.playBoop();
        applyTheme(item.key);
      });
      themePresetsWrap.appendChild(btn);
    });

    // User-saved custom themes (removable with ×!)
    savedThemes.forEach((t) => {
      const wrap = document.createElement("div");
      wrap.className = `theme-pill-wrap${activeThemeKey === t.id ? " is-active" : ""}`;

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "theme-pill-select";

      const swatches = document.createElement("span");
      swatches.className = "theme-swatches";
      [t.colors.main, t.colors.secondary, t.colors.accent].forEach((hex) => {
        const dot = document.createElement("span");
        dot.className = "theme-swatch-dot";
        dot.style.backgroundColor = hex;
        swatches.appendChild(dot);
      });

      const nameSpan = document.createElement("span");
      nameSpan.textContent = t.name;

      selectBtn.append(swatches, nameSpan);
      selectBtn.addEventListener("click", () => {
        audio.playBoop();
        applyTheme(t.id);
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "theme-pill-remove";
      removeBtn.title = `Remove ${t.name}`;
      removeBtn.setAttribute("aria-label", `Remove ${t.name}`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => {
        audio.playClick();
        savedThemes = savedThemes.filter((item) => item.id !== t.id);
        saveThemesToStorage();
        if (activeThemeKey === t.id) {
          applyTheme(GIFT_CONFIG.defaultTheme);
        } else {
          renderThemePills();
          onThemeUpdated(activeThemeKey);
        }
        if (themeModalNote) themeModalNote.textContent = `removed "${t.name}"`;
      });

      wrap.append(selectBtn, removeBtn);
      themePresetsWrap.appendChild(wrap);
    });
  };

  const applyTheme = (key) => {
    const savedMatch = savedThemes.find((t) => t.id === key);
    const isBuiltIn = key === "citrus-sherbet" || key === "strawberry-matcha" || key === "blood-moon";
    const isLiveCustom = key === "custom";

    let safeKey = "citrus-sherbet";
    if (isBuiltIn || isLiveCustom) safeKey = key;
    else if (savedMatch) safeKey = savedMatch.id;

    activeThemeKey = safeKey;
    const isGothic = safeKey === "blood-moon";
    if (isGothic) {
      bloodMoonUnlocked = true;
    } else {
      lastDaylightTheme = safeKey;
    }

    let label = "";
    let fruit = "★";
    let editionText = "";
    let footerText = "";
    let snowColors = [];

    if (isBuiltIn) {
      const theme = THEMES[safeKey];
      document.documentElement.dataset.theme = safeKey;
      clearCustomCssVars();
      syncPickers(theme.seed);
      label = theme.label;
      fruit = theme.fruit;
      editionText = theme.editionText;
      footerText = theme.footerText;
      snowColors = theme.snow;
    } else {
      const cols = savedMatch ? savedMatch.colors : customColors;
      customColors = { ...cols };
      document.documentElement.dataset.theme = "custom";
      applyCustomCssVars(cols);
      syncPickers(cols);
      label = savedMatch ? savedMatch.name : "custom";
      fruit = "★";
      editionText = `${label} edition`;
      footerText = `made with love & ${label} ♡`;
      snowColors = [
        "#ffffff",
        mixWithWhite(cols.main, 0.8),
        mixWithWhite(cols.accent, 0.8),
        mixWithWhite(cols.secondary, 0.8)
      ];
    }

    document.querySelectorAll(".theme-fruit").forEach((el) => {
      el.textContent = fruit;
    });
    document.getElementById("edition-text").textContent = editionText;
    document.getElementById("footer-left").textContent = footerText;
    startThemeBtn.querySelector(".pill-label").textContent = `theme: ${label}`;
    mainThemeBtn.title = `Theme: ${label} (click to customize)`;

    snow.setMode(isGothic ? "blood-moon" : "snow");
    snow.flakes.forEach((f, i) => {
      f.color = snowColors[i % snowColors.length];
    });
    applyRomantasyFlavor(isGothic);

    try {
      localStorage.setItem("gift-theme", safeKey);
      if (bloodMoonUnlocked) localStorage.setItem("gift-blood-moon-unlocked", "1");
      if (!isGothic) localStorage.setItem("gift-daylight-theme", lastDaylightTheme);
      saveThemesToStorage();
    } catch (e) {}

    renderThemePills();
    renderStickerSheet();
    if (typeof onStickersUpdated === "function") onStickersUpdated();
    onThemeUpdated(safeKey);
  };

  if (secretMoonBtn) {
    secretMoonBtn.addEventListener("click", () => {
      const enteringGothic = activeThemeKey !== "blood-moon";
      flashBloodMoonVeil();
      if (enteringGothic) {
        const firstTime = !bloodMoonUnlocked;
        audio.playMoonHowl();
        applyTheme("blood-moon");
        showMoonToast(
          firstTime
            ? "☾ secret unlocked: blood moon romantasy + gothic shapes! 🐺🥀"
            : "☾ blood moon rising… welcome back to the night 🐺🥀"
        );
      } else {
        audio.playStartChime();
        applyTheme(lastDaylightTheme || GIFT_CONFIG.defaultTheme);
        showMoonToast("☀ returning to cozy daylight…");
      }
    });
  }

  const openThemeModal = () => {
    audio.playClick();
    renderThemePills();
    if (themeModal) themeModal.hidden = false;
  };

  const closeThemeModal = () => {
    audio.playClick();
    if (themeModal) themeModal.hidden = true;
  };

  startThemeBtn.addEventListener("click", openThemeModal);
  mainThemeBtn.addEventListener("click", openThemeModal);
  document.getElementById("theme-modal-close").addEventListener("click", closeThemeModal);
  document.getElementById("theme-done-btn").addEventListener("click", closeThemeModal);
  themeModal.addEventListener("click", (e) => {
    if (e.target === themeModal) closeThemeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !themeModal.hidden) closeThemeModal();
  });

  const handleColorInput = () => {
    customColors = {
      main: pickMain.value,
      secondary: pickSecondary.value,
      accent: pickAccent.value
    };
    applyTheme("custom");
    if (themeModalNote) {
      themeModalNote.textContent = "click '+ save theme' to keep this palette!";
    }
  };

  [pickMain, pickSecondary, pickAccent].forEach((input) => {
    input.addEventListener("input", handleColorInput);
  });

  if (themeSaveForm) {
    themeSaveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      audio.playGiftChime();
      const rawName = (themeNameInput.value || "").trim();
      const name = rawName || `Custom #${savedThemes.length + 1}`;
      const newTheme = {
        id: `saved-${Date.now()}`,
        name,
        colors: {
          main: pickMain.value,
          secondary: pickSecondary.value,
          accent: pickAccent.value
        }
      };
      savedThemes.push(newTheme);
      saveThemesToStorage();
      themeNameInput.value = "";
      applyTheme(newTheme.id);
      if (themeModalNote) {
        themeModalNote.textContent = `saved "${name}"! also ready in 📅 wallpaper ★`;
      }
    });
  }

  let initialTheme = GIFT_CONFIG.defaultTheme;
  try {
    initialTheme = localStorage.getItem("gift-theme") || initialTheme;
  } catch (e) {}
  const urlTheme = new URLSearchParams(window.location.search).get("theme");
  if (urlTheme && (urlTheme === "citrus-sherbet" || urlTheme === "strawberry-matcha" || urlTheme === "blood-moon")) {
    initialTheme = urlTheme;
  }
  applyTheme(initialTheme);

  // Character Art Filter Preview Toggle (lets you compare natural vs soft pastel vs warm glow vs retro print!)
  const artFilters = [
    { key: "pastel", label: "soft pastel" },
    { key: "warm", label: "warm glow" },
    { key: "riso", label: "retro tint" },
    { key: "original", label: "original" }
  ];
  let artFilterIndex = 0;
  const artFilterBtn = document.getElementById("art-filter-btn");

  const applyArtFilter = (index) => {
    const item = artFilters[index] || artFilters[0];
    document.documentElement.dataset.artFilter = item.key;
    if (artFilterBtn) {
      artFilterBtn.textContent = `✨ art look: ${item.label}`;
    }
  };

  applyArtFilter(artFilterIndex);

  if (artFilterBtn) {
    artFilterBtn.addEventListener("click", () => {
      audio.playBoop();
      artFilterIndex = (artFilterIndex + 1) % artFilters.length;
      applyArtFilter(artFilterIndex);
    });
  }

  /* =========================================================
     INTERACTIVE CALENDAR WALLPAPER STUDIO (DRAG CALENDAR & STICKERS!)
     ========================================================= */
  const wpCanvas = document.getElementById("wp-canvas");
  const wpMonthEl = document.getElementById("wp-month");
  const wpYearEl = document.getElementById("wp-year");
  const wpNavLabel = document.getElementById("wp-nav-label");
  const wpDayTools = document.getElementById("wp-day-tools");
  const wpDayLabel = document.getElementById("wp-day-label");
  const wpDayText = document.getElementById("wp-day-text");
  const wpDayClear = document.getElementById("wp-day-clear");
  const wpToolsLabel = document.getElementById("wp-tools-label");
  const wpSizeEl = document.getElementById("wp-size");
  const wpCustomSizeWrap = document.getElementById("wp-custom-size");
  const wpCustomW = document.getElementById("wp-custom-w");
  const wpCustomH = document.getElementById("wp-custom-h");
  const wpThemeEl = document.getElementById("wp-theme");
  const wpShapeEl = document.getElementById("wp-shape");
  const wpCharField = document.getElementById("wp-char-field");
  const wpCharEl = document.getElementById("wp-char");
  const wpUploadedOpt = document.getElementById("wp-char-uploaded-opt");
  const wpUploadInput = document.getElementById("wp-upload-input");
  const wpUploadClear = document.getElementById("wp-upload-clear");
  const wpUploadRow = wpUploadInput ? wpUploadInput.closest(".wp-upload-row") : null;
  const wpDownloadBtn = document.getElementById("wp-download-btn");
  const wpResetLayoutBtn = document.getElementById("wp-reset-layout");
  const wpStatusEl = document.getElementById("wp-status");
  const wpStickerTray = document.getElementById("wp-sticker-tray");
  const wpStickerTools = document.getElementById("wp-sticker-tools");
  const wpStkSmaller = document.getElementById("wp-stk-smaller");
  const wpStkBigger = document.getElementById("wp-stk-bigger");
  const wpStkRotL = document.getElementById("wp-stk-rot-l");
  const wpStkRotR = document.getElementById("wp-stk-rot-r");
  const wpStkDelete = document.getElementById("wp-stk-delete");

  let getMazePalette = null;
  let renderMazeCallback = null;

  if (wpCanvas) {
    const wpCtx = wpCanvas.getContext("2d");
    const imgCache = new Map();
    let uploadedCharImg = null;

    // Month + year pickers start on today's month; the year box accepts any year
    const wpToday = new Date();
    if (wpMonthEl) wpMonthEl.value = String(wpToday.getMonth());
    if (wpYearEl) wpYearEl.value = String(wpToday.getFullYear());
    const getYM = () => {
      let year = parseInt(wpYearEl ? wpYearEl.value : "", 10);
      if (!Number.isFinite(year)) year = wpToday.getFullYear();
      year = Math.max(1900, Math.min(2200, year));
      let monthIdx = parseInt(wpMonthEl ? wpMonthEl.value : "", 10);
      if (!Number.isFinite(monthIdx)) monthIdx = wpToday.getMonth();
      monthIdx = Math.max(0, Math.min(11, monthIdx));
      return { year, monthIdx };
    };
    const ymKey = (year, monthIdx) => `${year}-${String(monthIdx + 1).padStart(2, "0")}`;

    // Interactive layout state: draggable calendar offset + placed stickers!
    let calOffset = { dx: 0, dy: 0 };
    let lastCalRect = { x: 0, y: 0, w: 0, h: 0 };
    let placedStickers = [];
    // Layer order: stickers with index < calZ sit underneath the calendar card
    let calZ = 0;
    // Calendar size (1 = default card), selection, day marks and drag guides
    const CAL_MIN = 0.42;
    let calScale = 1;
    let calMaxScale = 1.1;
    let calSelected = false;
    let lastDayCells = [];
    let selectedDay = null;
    let dayMarks = {};
    try {
      const savedMarks = JSON.parse(localStorage.getItem("gift-wp-day-marks") || "null");
      if (savedMarks && typeof savedMarks === "object") dayMarks = savedMarks;
    } catch (e) {}
    const saveDayMarks = () => {
      try {
        localStorage.setItem("gift-wp-day-marks", JSON.stringify(dayMarks));
      } catch (e) {}
    };
    // Snap guides: x = vertical line position, y = horizontal line position (null = not snapped)
    // The character frame is a movable layer too (blank-top wallpapers have none)
    const FRAME_MIN = 0.35;
    const FRAME_MAX = 1.45;
    let frameOffset = { dx: 0, dy: 0 };
    let frameScale = 1;
    let frameZ = 0;
    let frameSelected = false;
    let lastFrame = null; // { cx, cy, r, shape, pillH, rect: { x, y, w, h } }
    // When the calendar and frame share a layer slot, the higher rank draws on top
    let rankSeq = 1;
    let calRank = 1;
    let frameRank = 0;
    const guides = { active: false, x: null, y: null }; // x / y = { line, from, to } when snapped
    const guideMargin = () => Math.round(Math.min(wpCanvas.width, wpCanvas.height) * 0.05);
    // Snap solver: lines the moving box up with the canvas centre, the side margins,
    // and the edges / centres of every other item (stickers, shapes, beads, calendar)
    const boxFrom = (cx, cy, hw, hh) => ({ l: cx - hw, r: cx + hw, t: cy - hh, b: cy + hh, cx, cy });
    const itemBounds = (stk, w, h) => {
      const bx = getStickerDrawBox(stk, w, h);
      const rot = stk.rot || 0;
      const hw = Math.abs((bx.dw / 2) * Math.cos(rot)) + Math.abs((bx.dh / 2) * Math.sin(rot));
      const hh = Math.abs((bx.dw / 2) * Math.sin(rot)) + Math.abs((bx.dh / 2) * Math.cos(rot));
      return boxFrom(bx.cx, bx.cy, hw, hh);
    };
    const frameBounds = () => {
      const fr = lastFrame.rect;
      return boxFrom(fr.x + fr.w / 2, fr.y + fr.h / 2, fr.w / 2, fr.h / 2);
    };
    const calBounds = () =>
      boxFrom(lastCalRect.x + lastCalRect.w / 2, lastCalRect.y + lastCalRect.h / 2, lastCalRect.w / 2, lastCalRect.h / 2);
    const solveSnap = (box, others, w, h, tol) => {
      const m = guideMargin();
      const pick = (cands) => {
        let best = null;
        cands.forEach((c) => {
          if (Math.abs(c.diff) < tol && (!best || Math.abs(c.diff) < Math.abs(best.diff) - 0.01)) best = c;
        });
        return best;
      };
      const xc = [
        { diff: w / 2 - box.cx, line: w / 2 },
        { diff: m - box.l, line: m },
        { diff: w - m - box.r, line: w - m }
      ];
      const yc = [
        { diff: h / 2 - box.cy, line: h / 2 },
        { diff: m - box.t, line: m },
        { diff: h - m - box.b, line: h - m }
      ];
      others.forEach((o) => {
        [o.l, o.cx, o.r].forEach((t) => [box.l, box.cx, box.r].forEach((av) => xc.push({ diff: t - av, line: t, other: o })));
        [o.t, o.cy, o.b].forEach((t) => [box.t, box.cy, box.b].forEach((av) => yc.push({ diff: t - av, line: t, other: o })));
      });
      const bx = pick(xc);
      const by = pick(yc);
      const dx = bx ? bx.diff : 0;
      const dy = by ? by.diff : 0;
      const moved = boxFrom(box.cx + dx, box.cy + dy, (box.r - box.l) / 2, (box.b - box.t) / 2);
      const pad = Math.round(14 * getCssScale());
      // Item-to-item guides only span the two items; canvas guides span the whole wallpaper
      const gx = bx
        ? { line: bx.line, from: bx.other ? Math.min(bx.other.t, moved.t) - pad : 0, to: bx.other ? Math.max(bx.other.b, moved.b) + pad : h }
        : null;
      const gy = by
        ? { line: by.line, from: by.other ? Math.min(by.other.l, moved.l) - pad : 0, to: by.other ? Math.max(by.other.r, moved.r) + pad : w }
        : null;
      return { dx, dy, gx, gy };
    };
    let selectedStickerId = null;
    let dragState = null;
    let lastLoadedMainImgs = [];
    let lastLoadedCharList = [];

    const WP_SIZES = {
      mobile: { w: 1170, h: 2532 },
      desktop: { w: 1920, h: 1080 }
    };

    const getCanvasDimensions = () => {
      if (wpSizeEl.value === "custom") {
        const w = Math.max(480, Math.min(3840, Number(wpCustomW.value) || 1170));
        const h = Math.max(480, Math.min(3840, Number(wpCustomH.value) || 2532));
        return { w, h };
      }
      return WP_SIZES[wpSizeEl.value] || WP_SIZES.mobile;
    };

    const WP_PALETTES = {
      "citrus-sherbet": {
        bg: "#fff7ee",
        plaid1: "rgba(255, 168, 88, 0.25)",
        plaid2: "rgba(190, 228, 90, 0.28)",
        ginghamBase: "#ffe2c6",
        ginghamStripe: "rgba(255, 152, 64, 0.38)",
        accent: "#e87234",
        accentSoft: "#ffe2c6",
        pink: "#f06d88",
        pinkSoft: "#ffdce3",
        lime: "#c6e86a",
        limeSoft: "#eef9cc",
        limeDeep: "#7eb01e",
        cream: "#fffcf3",
        cocoa: "#6b4232",
        cocoaSoft: "#9a6c55",
        badgeText: "ORANGE × LIME × PINK ★"
      },
      "strawberry-matcha": {
        bg: "#fff8f2",
        plaid1: "rgba(255, 174, 198, 0.26)",
        plaid2: "rgba(184, 216, 158, 0.32)",
        ginghamBase: "#ffd6e2",
        ginghamStripe: "rgba(255, 158, 181, 0.42)",
        accent: "#eb7896",
        accentSoft: "#ffd6e2",
        pink: "#eb7896",
        pinkSoft: "#ffd6e2",
        lime: "#b8d89e",
        limeSoft: "#e2f1d2",
        limeDeep: "#8fb86e",
        cream: "#fffdf6",
        cocoa: "#6b4e3d",
        cocoaSoft: "#967764",
        badgeText: "STRAWBERRY × MATCHA ★"
      },
      "blood-moon": {
        bg: "#160d1c",
        plaid1: "rgba(176, 40, 74, 0.3)",
        plaid2: "rgba(116, 82, 168, 0.28)",
        ginghamBase: "#351526",
        ginghamStripe: "rgba(196, 56, 88, 0.42)",
        accent: "#b52b4c",
        accentSoft: "#421b2c",
        pink: "#d94b6b",
        pinkSoft: "#4a1f32",
        lime: "#9d7ed4",
        limeSoft: "#2d1f42",
        limeDeep: "#8a68c4",
        gold: "#e3b566",
        cream: "#f8ede3",
        cocoa: "#381829",
        cocoaSoft: "#73425a",
        badgeText: "BLOOD MOON × ROMANTASY ☾"
      }
    };

    const WP_CHARACTERS = {
      jackjack: [{ src: "assets/characters/jackjack.png", isChibi: true }],
      "chibi-fern-stark": [{ src: "assets/characters/chibi-fern-stark.png", isChibi: true }],
      "chibi-falin": [{ src: "assets/characters/chibi-falin.png", isChibi: true }],
      "chibi-miku": [{ src: "assets/characters/chibi-miku.png", isChibi: true }],
      "laios-pan": [{ src: "assets/characters/laios-pan.png", isChibi: true }],
      "falin-sketch": [{ src: "assets/characters/falin-sketch.png", isChibi: true }],
      "laios-portrait": [{ src: "assets/characters/laios-portrait.jpg", isFullBg: true }],
      "fruits-basket": [{ src: "assets/characters/fruits-basket.jpg", isFullBg: true }],
      dimitri: [{ src: "assets/characters/dimitri.png", isChibi: true }],
      fern: [{ src: "assets/characters/fern.png", isChibi: true }],
      werewolf: [{ src: "assets/characters/werewolf.png", isChibi: true }],
      "chibi-collage": [
        { src: "assets/characters/laios-pan.png" },
        { src: "assets/characters/chibi-falin.png" },
        { src: "assets/characters/chibi-miku.png" },
        { src: "assets/characters/chibi-fern-stark.png" },
        { src: "assets/characters/falin-sketch.png" }
      ]
    };

    const MONTH_NAMES = [
      "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
      "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
    ];
    const DAY_NAMES = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

    const loadImg = (src) => {
      if (imgCache.has(src)) return imgCache.get(src);
      const p = new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });
      imgCache.set(src, p);
      return p;
    };

    const roundRectPath = (ctx, x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const drawPlaidBackground = (ctx, w, h, pal) => {
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const unit = Math.max(76, Math.round(Math.min(w, h) * 0.095));
      const band = Math.max(14, Math.round(unit * 0.2));
      ctx.fillStyle = pal.plaid1;
      for (let x = 0; x < w; x += unit) ctx.fillRect(x, 0, band, h);
      for (let y = 0; y < h; y += unit) ctx.fillRect(0, y, w, band);

      const offset = Math.round(unit * 0.5);
      ctx.fillStyle = pal.plaid2;
      for (let x = offset; x < w; x += unit) ctx.fillRect(x, 0, band, h);
      for (let y = offset; y < h; y += unit) ctx.fillRect(0, y, w, band);
    };

    // Rows of fully transparent pixels under the art (e.g. Fern & Stark, Miku) would
    // float the character above the frame rim, so measure and skip them.
    const bottomPadCache = new WeakMap();
    const getBottomPad = (img) => {
      if (!img) return 0;
      if (bottomPadCache.has(img)) return bottomPadCache.get(img);
      let pad = 0;
      try {
        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        const probe = document.createElement("canvas");
        probe.width = iw;
        probe.height = ih;
        const pctx = probe.getContext("2d", { willReadFrequently: true });
        pctx.drawImage(img, 0, 0);
        const data = pctx.getImageData(0, 0, iw, ih).data;
        outer: for (let y = ih - 1; y >= 0; y--) {
          const row = y * iw * 4;
          for (let x = 0; x < iw; x++) {
            if (data[row + x * 4 + 3] > 12) break outer;
          }
          pad++;
        }
        if (pad >= ih) pad = 0;
      } catch (e) {
        pad = 0; // tainted canvas (file://) — just draw as-is
      }
      bottomPadCache.set(img, pad);
      return pad;
    };

    const drawStickerImage = (ctx, img, cx, bottomY, maxW, maxH, rotation = 0, flushBottom = false) => {
      if (!img) return;
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const srcH = ih - (flushBottom ? getBottomPad(img) : 0);
      const scale = Math.min(maxW / iw, maxH / srcH);
      const dw = iw * scale;
      const dh = srcH * scale;

      ctx.save();
      ctx.translate(cx, bottomY - dh / 2);
      ctx.rotate(rotation);
      ctx.drawImage(img, 0, 0, iw, srcH, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    };

    /* ---------- Scrapbook vector shapes + alphabet beads ----------
       Every shape is drawn live from the current wallpaper palette, so shapes
       already placed on the wallpaper recolor when the theme changes. Shapes are
       flat paper — no drop shadow. */
    const seededRandom = (seed) => {
      let s = seed >>> 0;
      return () => {
        s = (s + 0x6d2b79f5) >>> 0;
        let t = s;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    };

    const toHex = (c, fallback) => (typeof c === "string" && c.startsWith("#") ? c : fallback);
    const shapeColors = (pal) => {
      const pink = toHex(pal.pink, "#eb7896");
      const accent = toHex(pal.accent, "#e87234");
      const green = toHex(pal.limeDeep, "#8fb86e");
      // Tints are built from the theme's base colours but kept deeper than the
      // wallpaper's own pale tones (bg, plaid, gingham), so stickers stay in the
      // theme without melting into the background.
      return {
        pink,
        pinkSoft: mixWithWhite(pink, 0.56),
        pinkMid: mixWithWhite(pink, 0.24),
        accent,
        accentSoft: mixWithWhite(accent, 0.56),
        accentMid: mixWithWhite(accent, 0.24),
        green,
        greenSoft: mixWithWhite(green, 0.58),
        greenMid: mixWithWhite(green, 0.26),
        butter: mixWithWhite(accent, 0.66),
        gold: toHex(pal.gold, mixWithWhite(accent, 0.22)),
        cream: toHex(pal.cream, "#fffdf6"),
        cocoa: toHex(pal.cocoa, "#6b4e3d"),
        cocoaSoft: toHex(pal.cocoaSoft, "#967764")
      };
    };

    // Fill the current clip region (box w x h centred on the origin) with a pattern
    const fillPolka = (ctx, w, h, base, dot, step, rad) => {
      ctx.fillStyle = base;
      ctx.fillRect(-w, -h, w * 2, h * 2);
      ctx.fillStyle = dot;
      let row = 0;
      for (let y = -h; y <= h; y += step, row++) {
        const off = row % 2 ? step / 2 : 0;
        for (let x = -w + off; x <= w; x += step) {
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    const fillGingham = (ctx, w, h, base, stripeA, stripeB, step) => {
      ctx.fillStyle = base;
      ctx.fillRect(-w, -h, w * 2, h * 2);
      ctx.fillStyle = stripeA;
      for (let x = -w; x <= w; x += step * 2) ctx.fillRect(x, -h, step, h * 2);
      ctx.fillStyle = stripeB || stripeA;
      for (let y = -h; y <= h; y += step * 2) ctx.fillRect(-w, y, w * 2, step);
    };
    const fillDiagonal = (ctx, w, h, base, stripe, step, angle = Math.PI / 4) => {
      ctx.fillStyle = base;
      ctx.fillRect(-w, -h, w * 2, h * 2);
      ctx.save();
      ctx.rotate(angle);
      ctx.fillStyle = stripe;
      const span = (w + h) * 2;
      for (let x = -span; x <= span; x += step * 2) ctx.fillRect(x, -span, step, span * 2);
      ctx.restore();
    };
    const withClip = (ctx, tracePath, paint, rule = "nonzero") => {
      ctx.save();
      tracePath();
      ctx.clip(rule);
      paint();
      ctx.restore();
    };

    const tracePolygon = (ctx, pts) => {
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
    };
    const starPoints = (points, outer, inner, rot = -Math.PI / 2, cx = 0, cy = 0) => {
      const pts = [];
      for (let i = 0; i < points * 2; i++) {
        const a = rot + (i * Math.PI) / points;
        const r = i % 2 === 0 ? outer : inner;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      return pts;
    };
    const traceHeartSubpath = (ctx, s, cx = 0, cy = 0) => {
      ctx.moveTo(cx, cy + s * 0.9);
      ctx.bezierCurveTo(cx - s * 1.3, cy + s * 0.05, cx - s * 0.82, cy - s * 1.05, cx, cy - s * 0.45);
      ctx.bezierCurveTo(cx + s * 0.82, cy - s * 1.05, cx + s * 1.3, cy + s * 0.05, cx, cy + s * 0.9);
      ctx.closePath();
    };
    const traceHeart = (ctx, s, cx = 0, cy = 0) => {
      ctx.beginPath();
      traceHeartSubpath(ctx, s, cx, cy);
    };
    const traceSparkle = (ctx, cx, cy, r) => {
      const k = r * 0.16;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.quadraticCurveTo(cx + k, cy - k, cx + r, cy);
      ctx.quadraticCurveTo(cx + k, cy + k, cx, cy + r);
      ctx.quadraticCurveTo(cx - k, cy + k, cx - r, cy);
      ctx.quadraticCurveTo(cx - k, cy - k, cx, cy - r);
      ctx.closePath();
    };
    // Jagged torn line between two points (deterministic per seed)
    const tornLine = (x1, y1, x2, y2, rand, amp, segs, wave = 0, waves = 1) => {
      const pts = [];
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const nx = -(y2 - y1) / len;
      const ny = (x2 - x1) / len;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const edge = i === 0 || i === segs ? 0 : 1;
        const j = (rand() - 0.5) * 2 * amp * edge + Math.sin(t * Math.PI * waves) * wave;
        pts.push([x1 + (x2 - x1) * t + nx * j, y1 + (y2 - y1) * t + ny * j]);
      }
      return pts;
    };
    const drawPixelGrid = (ctx, rows, w, h, colorFor) => {
      const cols = rows[0].length;
      const cell = Math.min(w / cols, h / rows.length);
      const ox = (-cols * cell) / 2;
      const oy = (-rows.length * cell) / 2;
      rows.forEach((row, ry) => {
        for (let rx = 0; rx < cols; rx++) {
          const col = colorFor(row[rx], rx, ry);
          if (!col) continue;
          ctx.fillStyle = col;
          ctx.fillRect(ox + rx * cell - 0.4, oy + ry * cell - 0.4, cell + 0.8, cell + 0.8);
        }
      });
    };
    // Grow a pixel mask by one cell so it gets a soft outline ring
    const outlinePixels = (rows) => {
      const H = rows.length + 2;
      const W = rows[0].length + 2;
      const filled = (x, y) => y >= 1 && y <= rows.length && x >= 1 && x <= rows[0].length && rows[y - 1][x - 1] !== ".";
      const out = [];
      for (let y = 0; y < H; y++) {
        let line = "";
        for (let x = 0; x < W; x++) {
          if (filled(x, y)) line += rows[y - 1][x - 1];
          else if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) line += "o";
          else line += ".";
        }
        out.push(line);
      }
      return out;
    };

    const PIXEL_HEART = outlinePixels([
      ".##.##.",
      "#hh####",
      "#h#####",
      "#######",
      ".#####.",
      "..###..",
      "...#..."
    ]);
    const PIXEL_ARROW = outlinePixels([
      "......#.....",
      "......##....",
      "......###...",
      "##########..",
      "###########.",
      "############",
      "###########.",
      "##########..",
      "......###...",
      "......##....",
      "......#....."
    ]);

    const PIXEL_WINGS = outlinePixels([
      ".####.......####.",
      "######.....######",
      "#######...#######",
      ".#######.#######.",
      "..######.######..",
      "...##.##.##.##...",
      "....#..#.#..#...."
    ]);
    const PIXEL_ENVELOPE = outlinePixels([
      "#############",
      "#o#########o#",
      "##o#######o##",
      "###o##a##o###",
      "####o#a#o####",
      "###o#o#o#o###",
      "##o#######o##",
      "#o#########o#",
      "#############"
    ]);
    const PIXEL_CROWN = outlinePixels([
      ".#...#...#.",
      ".##.###.##.",
      ".##a###a##.",
      ".#########.",
      ".#a##a##a#.",
      ".#########."
    ]);
    const PIXEL_BOW = outlinePixels([
      ".###.....###.",
      "#####...#####",
      "###h##a##h###",
      "#####aaa#####",
      "###h##a##h###",
      ".###..#..###.",
      ".....#.#.....",
      "....##.##...."
    ]);
    const PIXEL_SAKURA = outlinePixels([
      "....##.##....",
      "...#######...",
      ".###########.",
      "#####aaa#####",
      ".####aaa####.",
      "..#########..",
      "..####.####..",
      "...##...##..."
    ]);
    const PIXEL_BOBA = outlinePixels([
      "......##....",
      ".....##.....",
      "..########..",
      ".#hhhhhhhh#.",
      "############",
      ".#hhhhhhhh#.",
      ".#hhaaahhh#.",
      ".#hhaaahhh#.",
      ".#hhhaahhh#.",
      "..##hhhh##..",
      "..########..",
      "...######..."
    ]);
    const PIXEL_GIFT = outlinePixels([
      "..##...##..",
      "...##.##...",
      "####aaa####",
      "####aaa####",
      ".###aaa###.",
      ".##h#a#h##.",
      ".###aaa###.",
      ".###aaa###.",
      ".#########."
    ]);
    const PIXEL_CAKE = outlinePixels([
      ".....aa.....",
      "....aaaa....",
      "...hhhhhh...",
      "..hhhhhhhh..",
      ".##hhhhhh##.",
      ".##########.",
      ".hhhhhhhhhh.",
      ".##########.",
      ".##########."
    ]);
    const PIXEL_GHOST = outlinePixels([
      "...#####...",
      "..#######..",
      ".#########.",
      ".###o#o###.",
      ".##a###a##.",
      ".#########.",
      ".#########.",
      ".##.###.##.",
      "..#..#..#.."
    ]);
    const PIXEL_CAT = outlinePixels([
      ".##.....##.",
      ".###...###.",
      ".#########.",
      "###########",
      "##o#####o##",
      "#a###a###a#",
      ".#########.",
      "..##aaa##..",
      "...##y##..."
    ]);
    const PIXEL_HEARTS = outlinePixels([
      ".##.##.......",
      "#hh###.......",
      "#####..22.22.",
      ".###..2hh2222",
      "..#...2222222",
      ".......22222.",
      "........222..",
      ".........2..."
    ]);

    const drawPixelSticker = (ctx, rows, w, h, c, map = null) => {
      const palette = map || ((ch) => {
        if (ch === "o") return c.cocoa;
        if (ch === "h") return "#fffefb";
        if (ch === "#") return c.pinkSoft;
        if (ch === "2") return c.greenSoft;
        if (ch === "a") return c.pink;
        if (ch === "y") return c.accent;
        return null;
      });
      drawPixelGrid(ctx, rows, w * 0.94, h * 0.94, palette);
    };

    const drawPixelBubble = (ctx, w, h, c, label, fillCol, textCol) => {
      const p = Math.max(2, Math.round(h * 0.075));
      const bw = Math.round((w * 0.9) / p) * p;
      const bh = Math.round((h * 0.68) / p) * p;
      const x0 = -bw / 2;
      const y0 = -h * 0.44;
      // Crisp stepped pixel-corner speech box
      const fillBlock = (x, y, rw, rh, col) => {
        ctx.fillStyle = col;
        ctx.fillRect(x, y, rw, rh);
      };
      // Outer pixel border (1 pixel thick in soft cocoa/accent)
      fillBlock(x0 + p, y0, bw - p * 2, p, c.cocoa);
      fillBlock(x0 + p, y0 + bh - p, bw - p * 2, p, c.cocoa);
      fillBlock(x0, y0 + p, p, bh - p * 2, c.cocoa);
      fillBlock(x0 + bw - p, y0 + p, p, bh - p * 2, c.cocoa);
      // Inner fill
      fillBlock(x0 + p, y0 + p, bw - p * 2, bh - p * 2, fillCol);
      // Top highlight pixel strip inside
      fillBlock(x0 + p * 2, y0 + p, bw - p * 4, p * 0.7, "rgba(255,255,255,0.55)");
      // Stepped pixel tail at bottom-left/center
      const tx = -p * 2;
      const ty = y0 + bh - p;
      fillBlock(tx, ty, p * 3, p, fillCol);
      fillBlock(tx - p, ty + p, p, p, c.cocoa);
      fillBlock(tx, ty + p, p * 2, p, fillCol);
      fillBlock(tx + p * 2, ty + p, p, p, c.cocoa);
      fillBlock(tx - p, ty + p * 2, p * 2, p, c.cocoa);
      // Crisp centered text
      ctx.save();
      ctx.fillStyle = textCol;
      ctx.font = `700 ${Math.round(bh * 0.56)}px ${BEAD_FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 0, y0 + bh * 0.52);
      ctx.restore();
    };

    // Repeating tiny coquette bow print on cream paper (inspired by torn bow-print scraps)
    const fillBowPrint = (ctx, w, h, base, bowCol, step) => {
      ctx.fillStyle = base;
      ctx.fillRect(-w, -h, w * 2, h * 2);
      let row = 0;
      for (let y = -h; y <= h; y += step, row++) {
        const off = row % 2 ? step * 0.5 : 0;
        for (let x = -w + off; x <= w; x += step) {
          const s = step * 0.24;
          ctx.save();
          ctx.translate(x, y);
          ctx.fillStyle = bowCol;
          [-1, 1].forEach((sx) => {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(sx * s * 0.9, -s * 0.8, sx * s, 0);
            ctx.quadraticCurveTo(sx * s * 0.9, s * 0.7, 0, s * 0.12);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(0, s * 0.1);
            ctx.lineTo(sx * s * 0.72, s * 1.15);
            ctx.lineTo(sx * s * 0.35, s * 0.82);
            ctx.lineTo(sx * s * 0.15, s * 1.15);
            ctx.closePath();
            ctx.fill();
          });
          ctx.beginPath();
          ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    };

    // Soft brushed pastel plaid fill (pink + matcha woven bands)
    const fillSoftPlaid = (ctx, w, h, c, step) => {
      ctx.fillStyle = c.cream;
      ctx.fillRect(-w, -h, w * 2, h * 2);
      for (let x = -w; x <= w; x += step * 2) {
        ctx.fillStyle = hexToRgba(c.pink, 0.34);
        ctx.fillRect(x, -h, step * 0.72, h * 2);
        ctx.fillStyle = hexToRgba(c.greenMid, 0.36);
        ctx.fillRect(x + step, -h, step * 0.72, h * 2);
      }
      for (let y = -h; y <= h; y += step * 2) {
        ctx.fillStyle = hexToRgba(c.pink, 0.28);
        ctx.fillRect(-w, y, w * 2, step * 0.72);
        ctx.fillStyle = hexToRgba(c.greenMid, 0.3);
        ctx.fillRect(-w, y + step, w * 2, step * 0.72);
      }
    };

    // Puffy rounded 5-point star (soft rounded tips like kawaii gingham stickers)
    const tracePuffyStar = (ctx, outer, inner, cx = 0, cy = 0) => {
      const pts = starPoints(5, outer, inner, -Math.PI / 2, cx, cy);
      ctx.beginPath();
      const n = pts.length;
      for (let i = 0; i < n; i++) {
        const p0 = pts[(i - 1 + n) % n];
        const p1 = pts[i];
        const p2 = pts[(i + 1) % n];
        const mx0 = (p0[0] + p1[0]) / 2;
        const my0 = (p0[1] + p1[1]) / 2;
        const mx1 = (p1[0] + p2[0]) / 2;
        const my1 = (p1[1] + p2[1]) / 2;
        if (i === 0) ctx.moveTo(mx0, my0);
        ctx.quadraticCurveTo(p1[0], p1[1], mx1, my1);
      }
      ctx.closePath();
    };

    const drawBow = (ctx, w, h, c, style) => {
      const outline = style === "accent" ? c.accent : c.pink;
      const paint = () => {
        if (style === "gingham") {
          fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.46), hexToRgba(c.pink, 0.34), Math.max(2, w * 0.058));
        } else if (style === "satin") {
          ctx.fillStyle = c.pinkMid;
          ctx.fillRect(-w, -h, w * 2, h * 2);
          ctx.fillStyle = hexToRgba("#ffffff", 0.28);
          ctx.fillRect(-w, -h * 0.42, w * 2, h * 0.24);
        } else if (style === "accent") {
          ctx.fillStyle = c.accentMid;
          ctx.fillRect(-w, -h, w * 2, h * 2);
          ctx.fillStyle = hexToRgba("#ffffff", 0.26);
          ctx.fillRect(-w, -h * 0.42, w * 2, h * 0.22);
        } else {
          fillPolka(ctx, w, h, c.pinkSoft, c.cream, Math.max(3, w * 0.08), Math.max(1, w * 0.02));
        }
      };
      const lw = Math.max(1.2, w * 0.026);
      const tail = (sx) => () => {
        ctx.beginPath();
        ctx.moveTo(sx * w * 0.02, h * 0.02);
        ctx.bezierCurveTo(sx * w * 0.14, h * 0.18, sx * w * 0.28, h * 0.34, sx * w * 0.35, h * 0.48);
        ctx.lineTo(sx * w * 0.2, h * 0.39);
        ctx.lineTo(sx * w * 0.12, h * 0.52);
        ctx.bezierCurveTo(sx * w * 0.07, h * 0.34, sx * w * 0.01, h * 0.18, -sx * w * 0.04, h * 0.06);
        ctx.closePath();
      };
      // Outer folded back-loop lip (gives the lush double-pleated gingham bow silhouette!)
      const backLip = (sx) => () => {
        ctx.beginPath();
        ctx.moveTo(sx * w * 0.34, -h * 0.38);
        ctx.bezierCurveTo(sx * w * 0.52, -h * 0.4, sx * w * 0.55, h * 0.16, sx * w * 0.36, h * 0.2);
        ctx.quadraticCurveTo(sx * w * 0.41, -h * 0.08, sx * w * 0.34, -h * 0.38);
        ctx.closePath();
      };
      const loop = (sx) => () => {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(sx * w * 0.11, -h * 0.56, sx * w * 0.48, -h * 0.48, sx * w * 0.45, -h * 0.05);
        ctx.bezierCurveTo(sx * w * 0.42, h * 0.32, sx * w * 0.15, h * 0.21, 0, h * 0.04);
        ctx.closePath();
      };
      const knot = () => roundRectPath(ctx, -w * 0.088, -h * 0.145, w * 0.176, h * 0.27, Math.max(2, w * 0.055));

      const part = (trace, tint = null) => {
        withClip(ctx, trace, () => {
          paint();
          if (tint) {
            ctx.fillStyle = tint;
            ctx.fillRect(-w, -h, w * 2, h * 2);
          }
        });
        trace();
        ctx.lineWidth = lw;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = outline;
        ctx.stroke();
      };
      part(tail(-1));
      part(tail(1));
      part(backLip(-1), hexToRgba(outline, 0.14));
      part(backLip(1), hexToRgba(outline, 0.14));
      [-1, 1].forEach((sx) => {
        part(loop(sx));
        ctx.beginPath();
        ctx.moveTo(sx * w * 0.07, -h * 0.02);
        ctx.quadraticCurveTo(sx * w * 0.22, -h * 0.14, sx * w * 0.32, -h * 0.05);
        ink(ctx, hexToRgba(outline, 0.5), Math.max(0.8, lw * 0.58));
      });
      part(knot);
      ctx.beginPath();
      ctx.ellipse(-w * 0.022, -h * 0.05, w * 0.022, h * 0.045, -0.3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
      ctx.fill();
    };

    const drawWashi = (ctx, w, h, c, style, seed) => {
      const rand = seededRandom(seed);
      const teeth = 7;
      const left = tornLine(-w / 2, -h / 2, -w / 2, h / 2, rand, w * 0.012, teeth);
      const right = tornLine(w / 2, h / 2, w / 2, -h / 2, rand, w * 0.012, teeth);
      const pts = [...left, ...right];
      const trace = () => tracePolygon(ctx, pts);
      ctx.save();
      if (style === "clear-pink" || style === "clear-green") {
        // Translucent letter-tab tape: see-through stripes + faint dashed edge
        const tint = style === "clear-pink" ? c.pinkSoft : c.greenSoft;
        ctx.globalAlpha = 0.62;
        withClip(ctx, trace, () =>
          fillDiagonal(ctx, w, h, "rgba(255, 253, 246, 0.55)", tint, Math.max(2, h * 0.36), style === "clear-pink" ? Math.PI / 4 : -Math.PI / 4)
        );
        ctx.globalAlpha = 0.5;
        trace();
        ctx.setLineDash([Math.max(2, h * 0.14), Math.max(2, h * 0.1)]);
        ctx.lineWidth = Math.max(1, h * 0.05);
        ctx.strokeStyle = hexToRgba(c.cocoa, 0.5);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        ctx.globalAlpha = 0.92;
        withClip(ctx, trace, () => {
          if (style === "gingham") {
            fillGingham(ctx, w, h, c.cream, hexToRgba(c.accent, 0.36), hexToRgba(c.accent, 0.28), Math.max(2, h * 0.2));
          } else {
            fillPolka(ctx, w, h, c.pinkSoft, c.cream, Math.max(3, h * 0.3), Math.max(1, h * 0.075));
          }
        });
      }
      ctx.restore();
    };

    const drawGlitchArrow = (ctx, w, h, c, dir) => {
      ctx.save();
      if (dir === "left") ctx.scale(-1, 1);
      const aw = w * 0.84;
      const ah = h * 0.84;
      const split = w * 0.04;
      const solid = (col) => (ch) => (ch !== "." ? col : null);
      const body = (ch) => (ch === "o" ? c.accent : ch === "#" ? c.accentMid : null);
      // RGB-split ghosts behind the arrow
      ctx.save();
      ctx.globalAlpha = 0.8;
      ctx.translate(-split, -h * 0.015);
      drawPixelGrid(ctx, PIXEL_ARROW, aw, ah, solid(c.pinkMid));
      ctx.translate(split * 2, h * 0.03);
      drawPixelGrid(ctx, PIXEL_ARROW, aw, ah, solid(c.greenMid));
      ctx.restore();
      // Main arrow, with two thin slices slipping sideways like a glitch
      const bands = [[-0.5, -0.12, 0], [-0.12, -0.03, w * 0.07], [-0.03, 0.16, 0], [0.16, 0.24, -w * 0.05], [0.24, 0.5, 0]];
      bands.forEach(([y0, y1, dx]) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(-w, y0 * h, w * 2, (y1 - y0) * h);
        ctx.clip();
        ctx.translate(dx, 0);
        drawPixelGrid(ctx, PIXEL_ARROW, aw, ah, body);
        ctx.restore();
      });
      ctx.restore();
    };

    const drawTornPaper = (ctx, w, h, c, kind, seed) => {
      const rand = seededRandom(seed);
      let pts;
      if (kind === "notebook") {
        const top = tornLine(-w / 2, -h * 0.44, w / 2, -h * 0.47, rand, h * 0.022, 26);
        pts = [...top, [w / 2, h / 2], [-w / 2, h / 2]];
      } else if (kind === "polka-page") {
        const torn = tornLine(w / 2, -h * 0.02, -w / 2, h / 2, rand, w * 0.018, 30, w * 0.02, 2);
        pts = [[-w / 2, -h / 2], [w / 2, -h / 2], ...torn];
      } else if (kind === "polka-scrap") {
        const torn = tornLine(-w / 2, -h / 2, w / 2, h * 0.2, rand, w * 0.012, 34, -w * 0.07, 2);
        pts = [...torn, [w / 2, h / 2], [-w / 2, h / 2]];
      } else if (kind === "bow-scrap") {
        const torn = tornLine(-w * 0.15, -h / 2, w / 2, h * 0.42, rand, w * 0.014, 34, w * 0.075, 2);
        pts = [[-w / 2, -h / 2], ...torn, [w / 2, h / 2], [-w / 2, h / 2]];
      } else if (kind === "cocoa-scrap") {
        const torn = tornLine(-w * 0.45, -h / 2, w / 2, h * 0.35, rand, w * 0.013, 34, -w * 0.08, 3);
        pts = [...torn, [w / 2, -h / 2]];
      } else if (kind === "plaid-scrap") {
        const torn = tornLine(-w * 0.1, -h / 2, w / 2, h * 0.18, rand, w * 0.012, 30, -w * 0.06, 2);
        pts = [[-w / 2, -h / 2], ...torn, [w / 2, h / 2], [-w / 2, h / 2]];
      } else {
        pts = [[-w / 2, -h / 2], [w / 2, -h / 2], ...tornLine(w / 2, -h * 0.1, -w / 2, h / 2, rand, w * 0.012, 34, w * 0.07, 2)];
      }
      const trace = () => tracePolygon(ctx, pts);
      const m = Math.min(w, h);

      if (kind === "notebook") {
        // Punched holes are real holes (even-odd clip), so the wallpaper shows through
        const holes = [];
        for (let y = -h * 0.3; y < h * 0.45; y += h * 0.19) holes.push([-w * 0.39, y]);
        const traceWithHoles = () => {
          trace();
          holes.forEach(([hx, hy]) => {
            ctx.moveTo(hx + m * 0.045, hy);
            ctx.arc(hx, hy, m * 0.045, 0, Math.PI * 2);
          });
        };
        withClip(ctx, traceWithHoles, () => {
          ctx.fillStyle = c.cream;
          ctx.fillRect(-w, -h, w * 2, h * 2);
          ctx.fillStyle = hexToRgba(c.green, 0.38);
          for (let y = -h * 0.3; y < h / 2; y += h * 0.085) ctx.fillRect(-w / 2, y, w, Math.max(1, h * 0.008));
          ctx.fillStyle = hexToRgba(c.pink, 0.6);
          ctx.fillRect(-w * 0.28, -h, Math.max(1, w * 0.011), h * 2);
        }, "evenodd");
        return;
      }

      withClip(ctx, trace, () => {
        if (kind === "polka-page") {
          fillPolka(ctx, w, h, c.pinkSoft, c.cocoaSoft, m * 0.1, Math.max(1, m * 0.016));
        } else if (kind === "polka-scrap") {
          fillPolka(ctx, w, h, c.green, c.pinkSoft, m * 0.13, Math.max(1, m * 0.03));
        } else if (kind === "bow-scrap") {
          fillBowPrint(ctx, w, h, c.cream, hexToRgba(c.pink, 0.46), Math.max(10, m * 0.24));
        } else if (kind === "cocoa-scrap") {
          fillPolka(ctx, w, h, c.cocoaSoft, c.cream, m * 0.14, Math.max(1.2, m * 0.032));
        } else if (kind === "plaid-scrap") {
          fillSoftPlaid(ctx, w, h, c, Math.max(4, m * 0.13));
        } else {
          fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.36), hexToRgba(c.green, 0.32), Math.max(2, m * 0.07));
        }
      });
    };

    const drawScallopStrip = (ctx, w, h, c) => {
      const r = w * 0.14;
      const trace = () => {
        ctx.beginPath();
        const iw = w / 2 - r;
        const ih = h / 2 - r;
        const n = Math.max(4, Math.round((ih * 2) / (r * 1.55)));
        const stepY = (ih * 2) / n;
        ctx.moveTo(-iw, -ih);
        ctx.arc(0, -ih, iw, Math.PI, 0, false);
        for (let i = 0; i < n; i++) ctx.arc(iw, -ih + stepY * (i + 0.5), stepY / 2, -Math.PI / 2, Math.PI / 2, false);
        ctx.arc(0, ih, iw, 0, Math.PI, false);
        for (let i = n - 1; i >= 0; i--) ctx.arc(-iw, -ih + stepY * (i + 0.5), stepY / 2, Math.PI / 2, Math.PI * 1.5, false);
        ctx.closePath();
      };
      withClip(ctx, trace, () => fillDiagonal(ctx, w, h, c.accentSoft, "rgba(255, 255, 255, 0.48)", Math.max(2, w * 0.13), -Math.PI / 4));
      // Soft stationery stitch inside (no dark outline)
      const iw = w / 2 - r * 1.15;
      const ih = h / 2 - r * 1.3;
      [-iw, iw].forEach((x) => {
        ctx.beginPath();
        ctx.moveTo(x, -ih);
        ctx.lineTo(x, ih);
        ctx.setLineDash([Math.max(2, w * 0.09), Math.max(1.5, w * 0.07)]);
        ink(ctx, "rgba(255, 255, 255, 0.85)", Math.max(1, w * 0.025));
        ctx.setLineDash([]);
      });
      trace();
      ctx.lineWidth = Math.max(1, w * 0.022);
      ctx.strokeStyle = hexToRgba(c.accent, 0.48);
      ctx.stroke();
    };

    // ---------- Swashes, frames, Christmas & cute fillers ----------
    const strokePolyline = (ctx, pts) => {
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    };
    const ink = (ctx, color, lw) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    };
    // Sample a chain of cubic Beziers [[x0,y0,cx1,cy1,cx2,cy2,x1,y1], ...] into smooth points
    const sampleBezierChain = (segs, stepsPerSeg = 26) => {
      const pts = [];
      segs.forEach(([x0, y0, x1, y1, x2, y2, x3, y3], si) => {
        const start = si === 0 ? 0 : 1;
        for (let i = start; i <= stepsPerSeg; i++) {
          const t = i / stepsPerSeg;
          const u = 1 - t;
          const x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
          const y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
          pts.push([x, y]);
        }
      });
      return pts;
    };
    // Resample any polyline evenly by arc length so pearls/scallops/leaves never bunch up
    const resampleByArcLength = (pts, count, closed = false) => {
      if (pts.length < 2 || count < 1) return [];
      const cum = [0];
      for (let i = 1; i < pts.length; i++) {
        cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      }
      const total = cum[cum.length - 1] || 1;
      const out = [];
      let seg = 0;
      for (let k = 0; k < count; k++) {
        const d = closed ? (k / count) * total : (count === 1 ? 0.5 : k / (count - 1)) * total;
        while (seg < cum.length - 2 && cum[seg + 1] < d) seg++;
        const len = cum[seg + 1] - cum[seg] || 1;
        const frac = (d - cum[seg]) / len;
        const x = pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * frac;
        const y = pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * frac;
        const ang = Math.atan2(pts[seg + 1][1] - pts[seg][1], pts[seg + 1][0] - pts[seg][0]);
        out.push({ x, y, ang, t: d / total });
      }
      return out;
    };
    // Variable-width calligraphy / brush ribbon along a polyline (true thick-to-thin Pinterest swashes)
    const fillTaperedRibbon = (ctx, pts, halfWidthFn, color) => {
      const clean = [];
      for (let i = 0; i < pts.length; i++) {
        if (!clean.length || Math.hypot(pts[i][0] - clean[clean.length - 1][0], pts[i][1] - clean[clean.length - 1][1]) > 0.05) {
          clean.push(pts[i]);
        }
      }
      const n = clean.length;
      if (n < 2) return;
      const cum = [0];
      for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(clean[i][0] - clean[i - 1][0], clean[i][1] - clean[i - 1][1]));
      const total = cum[n - 1] || 1;
      const left = [];
      const right = [];
      for (let i = 0; i < n; i++) {
        const p0 = clean[Math.max(0, i - 1)];
        const p1 = clean[Math.min(n - 1, i + 1)];
        const dx = p1[0] - p0[0];
        const dy = p1[1] - p0[1];
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const hw = Math.max(0.15, halfWidthFn(cum[i] / total, i, n));
        left.push([clean[i][0] + nx * hw, clean[i][1] + ny * hw]);
        right.push([clean[i][0] - nx * hw, clean[i][1] - ny * hw]);
      }
      ctx.beginPath();
      ctx.moveTo(left[0][0], left[0][1]);
      for (let i = 1; i < n; i++) ctx.lineTo(left[i][0], left[i][1]);
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };
    const drawCalligraphyStroke = (ctx, pts, maxHW, color, opts = {}) => {
      if (color === "#fffefb") return; // No white sticker outlines on shapes
      const minFrac = opts.minFrac ?? 0.14;
      const profile = opts.profile || ((t) => Math.sin(t * Math.PI));
      fillTaperedRibbon(ctx, pts, (t) => maxHW * (minFrac + (1 - minFrac) * profile(t)), color);
      if (opts.finialStart) fillDot(ctx, pts[0][0], pts[0][1], opts.finialStart, color);
      if (opts.finialEnd) fillDot(ctx, pts[pts.length - 1][0], pts[pts.length - 1][1], opts.finialEnd, color);
    };
    // Soft flat pearl bead (ivory + tinted rim + crisp tiny gleam)
    const drawPearl = (ctx, x, y, r, c) => {
      ctx.beginPath();
      traceCircle(ctx, x, y, r);
      ctx.fillStyle = "#fffdf9";
      ctx.fill();
      ctx.lineWidth = Math.max(0.7, r * 0.24);
      ctx.strokeStyle = hexToRgba(c.pink, 0.55);
      ctx.stroke();
      fillDot(ctx, x - r * 0.28, y - r * 0.28, r * 0.26, "#ffffff");
    };
    // Pointed teardrop / petal / leaf for flourishes & baroque frames
    const drawTeardrop = (ctx, x, y, len, wid, ang, fill, strokeColor = null) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(len * 0.28, -wid, len * 0.82, -wid * 0.65, len, 0);
      ctx.bezierCurveTo(len * 0.82, wid * 0.65, len * 0.28, wid, 0, 0);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (strokeColor) ink(ctx, strokeColor, Math.max(0.7, wid * 0.24));
      ctx.restore();
    };
    // Slender, dreamy Pinterest 4-point star sparkle
    const drawTallSparkle = (ctx, x, y, rx, ry, color) => {
      const kx = rx * 0.14;
      const ky = ry * 0.14;
      ctx.beginPath();
      ctx.moveTo(x, y - ry);
      ctx.quadraticCurveTo(x + kx, y - ky, x + rx, y);
      ctx.quadraticCurveTo(x + kx, y + ky, x, y + ry);
      ctx.quadraticCurveTo(x - kx, y + ky, x - rx, y);
      ctx.quadraticCurveTo(x - kx, y - ky, x, y - ry);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };
    // Sample points around traceHeart(ctx, s, cx, cy) so frames can dress hearts with even pearls & lace
    const sampleHeartPoints = (s, cx = 0, cy = 0, steps = 40) => {
      const segs = [
        [cx, cy + s * 0.9, cx - s * 1.3, cy + s * 0.05, cx - s * 0.82, cy - s * 1.05, cx, cy - s * 0.45],
        [cx, cy - s * 0.45, cx + s * 0.82, cy - s * 1.05, cx + s * 1.3, cy + s * 0.05, cx, cy + s * 0.9]
      ];
      return sampleBezierChain(segs, steps);
    };
    // Plush rounded scallop ring (exact tangent circular arcs — zero cusp overlap!)
    const tracePlushScallopCircle = (ctx, r, n, petalR) => {
      ctx.beginPath();
      const step = (Math.PI * 2) / n;
      const halfChord = r * Math.sin(step / 2);
      const pr = Math.max(petalR, halfChord * 1.001);
      const d = r * Math.cos(step / 2);
      const spread = Math.asin(Math.min(0.999, halfChord / pr));
      for (let i = 0; i < n; i++) {
        const a = (i + 0.5) * step - Math.PI / 2;
        const cx = Math.cos(a) * d;
        const cy = Math.sin(a) * d;
        ctx.arc(cx, cy, pr, a - spread, a + spread, false);
      }
      ctx.closePath();
    };
    // Radius that wobbles into n outward bumps (kept for lace accents)
    const traceScallopCircle = (ctx, r0, bump, n) => {
      const N = n * 12;
      for (let i = 0; i <= N; i++) {
        const a = (i / N) * Math.PI * 2;
        const r = r0 + bump * Math.abs(Math.sin((n * a) / 2));
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.closePath();
    };
    const traceCircle = (ctx, x, y, r) => {
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    };
    const traceRoundRect = (ctx, x, y, w, h, r) => {
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };
    // Word sticker: clean bubbly lettering + dainty calligraphy swash underline (no white halo)
    const drawWordSticker = (ctx, w, h, c, text, color) => {
      const size = h * 0.68;
      ctx.font = `700 ${Math.round(size)}px ${BEAD_FONT}`;
      const tw = ctx.measureText(text).width || 1;
      const k = Math.min(1, (w * 0.82) / tw);
      const y = -h * 0.05;
      const half = (tw * k) / 2;
      const swashPts = sampleBezierChain([
        [-half * 0.85, h * 0.3, -half * 0.25, h * 0.44, half * 0.35, h * 0.24, half * 0.88, h * 0.32]
      ], 22);
      drawCalligraphyStroke(ctx, swashPts, h * 0.048, hexToRgba(color, 0.85));
      ctx.save();
      ctx.scale(k, k);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.strokeStyle = c.cocoa;
      ctx.lineWidth = size * 0.09;
      ctx.strokeText(text, 0, y);
      ctx.fillStyle = color;
      ctx.fillText(text, 0, y);
      withClip(ctx, () => {
        ctx.beginPath();
        ctx.rect(-tw, y - size, tw * 2, size * 0.78);
      }, () => {
        ctx.fillStyle = "rgba(255, 255, 255, 0.26)";
        ctx.fillText(text, 0, y);
      });
      ctx.restore();
      drawTallSparkle(ctx, Math.min(w * 0.46, half + h * 0.14), -h * 0.28, h * 0.11, h * 0.16, c.accent);
      fillDot(ctx, Math.min(w * 0.48, half + h * 0.26), -h * 0.1, h * 0.032, c.pink);
      traceHeart(ctx, h * 0.085, -Math.min(w * 0.45, half + h * 0.1), h * 0.2);
      ctx.fillStyle = c.pink;
      ctx.fill();
    };
    // Postage-stamp edge: walk the rectangle clockwise, biting half-circles inward
    const traceStampEdge = (ctx, w, h, pr) => {
      const corners = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
      ctx.moveTo(corners[0][0], corners[0][1]);
      for (let k = 0; k < 4; k++) {
        const [x0, y0] = corners[k];
        const [x1, y1] = corners[(k + 1) % 4];
        const len = Math.hypot(x1 - x0, y1 - y0);
        const dx = (x1 - x0) / len;
        const dy = (y1 - y0) / len;
        const th = Math.atan2(dy, dx);
        const n = Math.max(2, Math.round(len / (pr * 3.1)));
        for (let i = 0; i < n; i++) {
          const t = ((i + 0.5) / n) * len;
          const cx = x0 + dx * t;
          const cy = y0 + dy * t;
          ctx.lineTo(cx - dx * pr, cy - dy * pr);
          ctx.arc(cx, cy, pr, th + Math.PI, th, true);
        }
        ctx.lineTo(x1, y1);
      }
      ctx.closePath();
    };
    const traceHollyLeaf = (ctx, L, W) => {
      const k = 4;
      ctx.beginPath();
      ctx.moveTo(-L / 2, 0);
      for (const side of [-1, 1]) {
        const xs = side < 0 ? [...Array(k + 1).keys()] : [...Array(k + 1).keys()].reverse();
        xs.forEach((i, j) => {
          if (j === 0) return;
          const prev = xs[j - 1];
          const xm = -L / 2 + (L * (i + prev)) / 2 / k;
          const ym = side * W * Math.sin((Math.PI * (i + prev)) / 2 / k) * 0.5;
          ctx.quadraticCurveTo(xm, ym, -L / 2 + (L * i) / k, side * W * Math.sin((Math.PI * i) / k));
        });
      }
      ctx.closePath();
    };

    // Flat clean shapes: no white die-cut outer outline
    const dieCut = () => {};
    const dieCutLine = () => {};
    const fillSparkle = (ctx, x, y, r, color) => {
      traceSparkle(ctx, x, y, r);
      ctx.fillStyle = color;
      ctx.fill();
    };
    const fillDot = (ctx, x, y, r, color) => {
      ctx.beginPath();
      traceCircle(ctx, x, y, r);
      ctx.fillStyle = color;
      ctx.fill();
    };
    // Speech bubble outline as ONE path (rounded box with the tail cut into the bottom edge)
    const traceSpeechBox = (ctx, x, y, bw, bh, r, tailL, tailR, tipX, tipY) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + bw, y, x + bw, y + bh, r);
      ctx.arcTo(x + bw, y + bh, x, y + bh, r);
      ctx.lineTo(tailR, y + bh);
      ctx.lineTo(tipX, tipY);
      ctx.lineTo(tailL, y + bh);
      ctx.arcTo(x, y + bh, x, y, r);
      ctx.arcTo(x, y, x + bw, y, r);
      ctx.closePath();
    };
    const traceSpeechOval = (ctx, cx, cy, rx, ry, gapAt, gap, tipX, tipY) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, gapAt + gap, gapAt - gap + Math.PI * 2);
      ctx.lineTo(tipX, tipY);
      ctx.closePath();
    };
    const emphasisMarks = (ctx, x, y, s, color, lw, flip = 1) => {
      ctx.beginPath();
      [[-0.9, -0.55], [-0.25, -1], [0.45, -0.8]].forEach(([dx, dy]) => {
        ctx.moveTo(x + dx * s * 0.45 * flip, y + dy * s * 0.45);
        ctx.lineTo(x + dx * s * flip, y + dy * s);
      });
      ink(ctx, color, lw);
    };

    const SCRAP_SHAPES = {
      "polka-star": {
        name: "polka star", aspect: 1, size: 0.2,
        draw: (ctx, w, h, c) => {
          const pts = starPoints(5, w * 0.46, w * 0.21, -Math.PI / 2, 0, h * 0.04);
          dieCut(ctx, () => tracePolygon(ctx, pts), w * 0.032, c);
          withClip(ctx, () => tracePolygon(ctx, pts), () => fillPolka(ctx, w, h, c.pinkSoft, c.cocoaSoft, w * 0.095, Math.max(1, w * 0.017)));
          tracePolygon(ctx, pts);
          ink(ctx, hexToRgba(c.pink, 0.7), Math.max(1, w * 0.016));
          tracePolygon(ctx, starPoints(5, w * 0.2, w * 0.09, -Math.PI / 2, 0, h * 0.04));
          ctx.fillStyle = c.cocoaSoft;
          ctx.fill();
          drawTallSparkle(ctx, 0, h * 0.04, w * 0.055, w * 0.075, c.cream);
        }
      },
      "layered-star": {
        name: "layered star", aspect: 1, size: 0.21,
        draw: (ctx, w, h, c) => {
          const back = starPoints(8, w * 0.46, w * 0.28, -Math.PI / 2 + 0.2);
          dieCut(ctx, () => tracePolygon(ctx, back), w * 0.03, c);
          tracePolygon(ctx, back);
          ctx.fillStyle = c.cocoa;
          ctx.fill();
          const front = starPoints(5, w * 0.39, w * 0.18, -Math.PI / 2, 0, h * 0.03);
          withClip(ctx, () => tracePolygon(ctx, front), () => fillPolka(ctx, w, h, c.accentSoft, c.accent, w * 0.085, Math.max(1, w * 0.016)));
          tracePolygon(ctx, front);
          ink(ctx, c.cream, Math.max(1.2, w * 0.024));
          drawPearl(ctx, 0, h * 0.03, w * 0.048, c);
        }
      },
      "burst-star": {
        name: "burst star", aspect: 1, size: 0.2,
        draw: (ctx, w, h, c) => {
          const pts = starPoints(8, w * 0.44, w * 0.24);
          dieCut(ctx, () => tracePolygon(ctx, pts), w * 0.03, c);
          withClip(ctx, () => tracePolygon(ctx, pts), () => fillPolka(ctx, w, h, c.cream, c.pink, w * 0.085, Math.max(1, w * 0.016)));
          tracePolygon(ctx, pts);
          ink(ctx, c.pinkMid, Math.max(1.2, w * 0.034));
          tracePolygon(ctx, starPoints(8, w * 0.19, w * 0.1));
          ctx.fillStyle = c.accent;
          ctx.fill();
        }
      },
      sparkles: {
        name: "sparkles", aspect: 1, size: 0.18,
        draw: (ctx, w, h, c) => {
          // Dreamy Pinterest starlight cluster: slender 4-point sparkles + tiny diamond stardust
          const drawGemStar = (x, y, rx, ry, col) => {
            const trace = () => {
              const kx = rx * 0.14;
              const ky = ry * 0.14;
              ctx.beginPath();
              ctx.moveTo(x, y - ry);
              ctx.quadraticCurveTo(x + kx, y - ky, x + rx, y);
              ctx.quadraticCurveTo(x + kx, y + ky, x, y + ry);
              ctx.quadraticCurveTo(x - kx, y + ky, x - rx, y);
              ctx.quadraticCurveTo(x - kx, y - ky, x, y - ry);
              ctx.closePath();
            };
            dieCut(ctx, trace, Math.max(1.2, w * 0.025), c);
            drawTallSparkle(ctx, x, y, rx, ry, col);
          };
          drawGemStar(-w * 0.08, h * 0.06, w * 0.3, h * 0.4, c.accent);
          drawTallSparkle(ctx, -w * 0.08, h * 0.06, w * 0.1, h * 0.15, "#fffefb");
          drawGemStar(w * 0.27, -h * 0.26, w * 0.15, h * 0.2, c.pink);
          drawGemStar(w * 0.28, h * 0.27, w * 0.1, h * 0.13, c.greenMid);
          drawGemStar(-w * 0.35, -h * 0.26, w * 0.075, h * 0.1, c.pinkMid);
          fillDot(ctx, w * 0.06, -h * 0.36, w * 0.026, c.accent);
          fillDot(ctx, -w * 0.34, h * 0.32, w * 0.024, c.pink);
          drawPearl(ctx, w * 0.38, h * 0.02, w * 0.032, c);
        }
      },
      "gingham-heart": {
        name: "gingham heart", aspect: 1.1, size: 0.18,
        draw: (ctx, w, h, c) => {
          const s = h * 0.47;
          dieCut(ctx, () => traceHeart(ctx, s, 0, h * 0.02), w * 0.036, c);
          withClip(ctx, () => traceHeart(ctx, s, 0, h * 0.02), () => fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.44), hexToRgba(c.pink, 0.32), Math.max(2, w * 0.068)));
          traceHeart(ctx, s, 0, h * 0.02);
          ink(ctx, c.pink, Math.max(1.2, w * 0.026));
          traceHeart(ctx, s * 0.82, 0, h * 0.005);
          ctx.setLineDash([w * 0.04, w * 0.035]);
          ink(ctx, "rgba(255, 255, 255, 0.88)", Math.max(1, w * 0.016));
          ctx.setLineDash([]);
        }
      },
      "polka-heart": {
        name: "polka heart", aspect: 1.1, size: 0.18,
        draw: (ctx, w, h, c) => {
          const s = h * 0.47;
          dieCut(ctx, () => traceHeart(ctx, s, 0, h * 0.02), w * 0.036, c);
          withClip(ctx, () => traceHeart(ctx, s, 0, h * 0.02), () => fillPolka(ctx, w, h, c.pinkMid, c.cream, w * 0.1, Math.max(1, w * 0.022)));
          traceHeart(ctx, s, 0, h * 0.02);
          ink(ctx, c.pink, Math.max(1.2, w * 0.026));
          ctx.beginPath();
          ctx.ellipse(-w * 0.19, -h * 0.14, w * 0.055, h * 0.03, -0.65, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
          ctx.fill();
        }
      },
      "pixel-heart": {
        name: "pixel heart", aspect: 1, size: 0.15,
        draw: (ctx, w, h, c) =>
          drawPixelGrid(ctx, PIXEL_HEART, w, h, (ch) =>
            ch === "o" ? c.pink : ch === "h" ? "#ffffff" : ch === "#" ? c.pinkMid : null
          )
      },
      "gingham-star": {
        name: "puffy gingham star", aspect: 1, size: 0.2,
        draw: (ctx, w, h, c) => {
          const trace = () => tracePuffyStar(ctx, w * 0.48, w * 0.27, 0, h * 0.02);
          withClip(ctx, trace, () => fillGingham(ctx, w, h, c.butter, hexToRgba(c.pink, 0.46), hexToRgba(c.pink, 0.34), Math.max(2, w * 0.08)));
          trace();
          ink(ctx, c.pink, Math.max(1.4, w * 0.032));
        }
      },
      "gingham-circle": {
        name: "gingham dot badge", aspect: 1, size: 0.18,
        draw: (ctx, w, h, c) => {
          const trace = () => {
            ctx.beginPath();
            traceCircle(ctx, 0, 0, w * 0.45);
          };
          withClip(ctx, trace, () => fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.46), hexToRgba(c.pink, 0.34), Math.max(2, w * 0.08)));
          trace();
          ink(ctx, c.pink, Math.max(1.4, w * 0.032));
        }
      },
      "twin-stars": {
        name: "polka star duo", aspect: 1.25, size: 0.22,
        draw: (ctx, w, h, c) => {
          // Overlapping cocoa-polka & pink-polka stars (scrapbook collage style)
          const big = starPoints(5, h * 0.42, h * 0.19, -Math.PI / 2 + 0.14, w * 0.14, h * 0.06);
          withClip(ctx, () => tracePolygon(ctx, big), () => fillPolka(ctx, w, h, c.cocoa, c.cream, h * 0.11, Math.max(1, h * 0.02)));
          const sm = starPoints(5, h * 0.36, h * 0.16, -Math.PI / 2 - 0.16, -w * 0.18, -h * 0.08);
          withClip(ctx, () => tracePolygon(ctx, sm), () => fillPolka(ctx, w, h, c.pinkSoft, c.cocoa, h * 0.1, Math.max(1, h * 0.018)));
          tracePolygon(ctx, sm);
          ink(ctx, hexToRgba(c.cocoaSoft, 0.45), Math.max(0.9, h * 0.014));
        }
      },
      "gingham-folder": {
        name: "gingham folder", aspect: 1.25, size: 0.24,
        draw: (ctx, w, h, c) => {
          const fw = w * 0.9;
          const fh = h * 0.84;
          const r = h * 0.08;
          const tabW = fw * 0.36;
          const tabH = fh * 0.16;
          const x0 = -fw / 2;
          const y0 = -fh / 2;
          const trace = () => {
            ctx.beginPath();
            ctx.moveTo(x0 + r, y0);
            ctx.lineTo(x0 + tabW - r * 0.6, y0);
            ctx.quadraticCurveTo(x0 + tabW, y0, x0 + tabW + tabH * 0.4, y0 + tabH);
            ctx.lineTo(x0 + fw - r, y0 + tabH);
            ctx.arcTo(x0 + fw, y0 + tabH, x0 + fw, y0 + tabH + r, r);
            ctx.lineTo(x0 + fw, y0 + fh - r);
            ctx.arcTo(x0 + fw, y0 + fh, x0 + fw - r, y0 + fh, r);
            ctx.lineTo(x0 + r, y0 + fh);
            ctx.arcTo(x0, y0 + fh, x0, y0 + fh - r, r);
            ctx.lineTo(x0, y0 + r);
            ctx.arcTo(x0, y0, x0 + r, y0, r);
            ctx.closePath();
          };
          withClip(ctx, trace, () => {
            fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.46), hexToRgba(c.pink, 0.34), Math.max(2, w * 0.07));
            ctx.fillStyle = hexToRgba(c.pinkSoft, 0.72);
            ctx.fillRect(x0, y0, fw, tabH);
          });
          ctx.beginPath();
          ctx.moveTo(x0, y0 + tabH);
          ctx.lineTo(x0 + fw, y0 + tabH);
          ink(ctx, c.pink, Math.max(1.1, w * 0.02));
          trace();
          ink(ctx, c.pink, Math.max(1.4, w * 0.026));
        }
      },
      "bookmark-tag": {
        name: "gingham bookmark", aspect: 0.9, size: 0.2,
        draw: (ctx, w, h, c) => {
          const bw = w * 0.86;
          const bh = h * 0.88;
          const r = w * 0.08;
          const trace = () => {
            ctx.beginPath();
            ctx.moveTo(-bw / 2 + r, -bh / 2);
            ctx.lineTo(bw / 2 - r, -bh / 2);
            ctx.arcTo(bw / 2, -bh / 2, bw / 2, -bh / 2 + r, r);
            ctx.lineTo(bw / 2, bh / 2);
            ctx.lineTo(0, bh * 0.28);
            ctx.lineTo(-bw / 2, bh / 2);
            ctx.lineTo(-bw / 2, -bh / 2 + r);
            ctx.arcTo(-bw / 2, -bh / 2, -bw / 2 + r, -bh / 2, r);
            ctx.closePath();
          };
          withClip(ctx, trace, () => fillGingham(ctx, w, h, c.butter, hexToRgba(c.pink, 0.44), hexToRgba(c.pink, 0.32), Math.max(2, w * 0.09)));
          trace();
          ink(ctx, c.pink, Math.max(1.3, w * 0.032));
        }
      },
      "gingham-banner": {
        name: "gingham flag", aspect: 2.2, size: 0.28,
        draw: (ctx, w, h, c) => {
          const bw = w * 0.92;
          const bh = h * 0.82;
          const pts = [[-bw / 2, -bh / 2], [bw * 0.28, -bh / 2], [bw / 2, 0], [bw * 0.28, bh / 2], [-bw / 2, bh / 2]];
          withClip(ctx, () => tracePolygon(ctx, pts), () => fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.46), hexToRgba(c.pink, 0.34), Math.max(2, h * 0.14)));
          tracePolygon(ctx, pts);
          ink(ctx, c.pink, Math.max(1.3, h * 0.042));
        }
      },
      "gingham-bow": {
        name: "gingham bow", aspect: 1.35, size: 0.22,
        draw: (ctx, w, h, c) => drawBow(ctx, w * 0.94, h * 0.94, c, "gingham")
      },
      "polka-bow": {
        name: "polka bow", aspect: 1.35, size: 0.22,
        draw: (ctx, w, h, c) => drawBow(ctx, w * 0.94, h * 0.94, c, "polka")
      },
      "ribbon-tag": {
        name: "gingham ribbon", aspect: 0.34, size: 0.27,
        draw: (ctx, w, h, c) => {
          const rw = w * 0.84;
          const rh = h * 0.92;
          const pts = [[-rw / 2, -rh / 2], [rw / 2, -rh / 2], [rw / 2, rh / 2], [0, rh * 0.35], [-rw / 2, rh / 2]];
          dieCut(ctx, () => tracePolygon(ctx, pts), w * 0.055, c);
          withClip(ctx, () => tracePolygon(ctx, pts), () => fillGingham(ctx, w, h, c.butter, hexToRgba(c.pink, 0.42), hexToRgba(c.pink, 0.32), Math.max(2, rw * 0.16)));
          // Delicate stitched side trim
          [-rw * 0.36, rw * 0.36].forEach((x) => {
            ctx.beginPath();
            ctx.moveTo(x, -rh * 0.44);
            ctx.lineTo(x, rh * 0.42);
            ctx.setLineDash([rw * 0.12, rw * 0.09]);
            ink(ctx, "rgba(255, 255, 255, 0.9)", Math.max(0.9, rw * 0.045));
            ctx.setLineDash([]);
          });
          tracePolygon(ctx, pts);
          ink(ctx, c.pink, Math.max(1, rw * 0.055));
          // Top pearl grommet + mini heart charm
          drawPearl(ctx, 0, -rh * 0.36, rw * 0.14, c);
          traceHeart(ctx, rw * 0.19, 0, rh * 0.12);
          ctx.fillStyle = c.pink;
          ctx.fill();
        }
      },
      "gingham-washi": {
        name: "gingham washi", aspect: 4.2, size: 0.34,
        draw: (ctx, w, h, c) => drawWashi(ctx, w, h, c, "gingham", 11)
      },
      "polka-washi": {
        name: "polka washi", aspect: 4.2, size: 0.34,
        draw: (ctx, w, h, c) => drawWashi(ctx, w, h, c, "polka", 23)
      },
      "clear-washi": {
        name: "clear washi (letter tab)", aspect: 3.3, size: 0.3,
        draw: (ctx, w, h, c) => drawWashi(ctx, w, h, c, "clear-pink", 37)
      },
      "clear-washi-green": {
        name: "clear washi (matcha)", aspect: 3.3, size: 0.3,
        draw: (ctx, w, h, c) => drawWashi(ctx, w, h, c, "clear-green", 41)
      },
      "glitch-arrow-left": {
        name: "glitch arrow (left)", aspect: 1.45, size: 0.18,
        draw: (ctx, w, h, c) => drawGlitchArrow(ctx, w, h, c, "left")
      },
      "glitch-arrow-right": {
        name: "glitch arrow (right)", aspect: 1.45, size: 0.18,
        draw: (ctx, w, h, c) => drawGlitchArrow(ctx, w, h, c, "right")
      },
      "torn-notebook": {
        name: "torn notebook page", aspect: 0.8, size: 0.3,
        draw: (ctx, w, h, c) => drawTornPaper(ctx, w, h, c, "notebook", 101)
      },
      "torn-polka-page": {
        name: "polka-dot torn page", aspect: 0.95, size: 0.3,
        draw: (ctx, w, h, c) => drawTornPaper(ctx, w, h, c, "polka-page", 202)
      },
      "torn-polka-scrap": {
        name: "torn polka scrap", aspect: 1.15, size: 0.26,
        draw: (ctx, w, h, c) => drawTornPaper(ctx, w, h, c, "polka-scrap", 303)
      },
      "torn-gingham-scrap": {
        name: "torn gingham scrap", aspect: 1, size: 0.26,
        draw: (ctx, w, h, c) => drawTornPaper(ctx, w, h, c, "gingham-scrap", 404)
      },
      "torn-bow-scrap": {
        name: "bow-print torn scrap", aspect: 0.92, size: 0.3,
        draw: (ctx, w, h, c) => drawTornPaper(ctx, w, h, c, "bow-scrap", 505)
      },
      "torn-cocoa-scrap": {
        name: "cocoa polka scrap", aspect: 1.05, size: 0.28,
        draw: (ctx, w, h, c) => drawTornPaper(ctx, w, h, c, "cocoa-scrap", 606)
      },
      "torn-plaid-scrap": {
        name: "cozy plaid scrap", aspect: 0.95, size: 0.28,
        draw: (ctx, w, h, c) => drawTornPaper(ctx, w, h, c, "plaid-scrap", 707)
      },
      "scallop-strip": {
        name: "scalloped paper strip", aspect: 0.3, size: 0.3,
        draw: (ctx, w, h, c) => drawScallopStrip(ctx, w, h, c)
      },

      // ----- swashes & doodles (tapered calligraphy, coquette garlands & lace trims) -----
      "flourish-divider": {
        name: "calligraphy swash", group: "swashes", aspect: 2.9, size: 0.44,
        draw: (ctx, w, h, c) => {
          // Graceful mirrored pointed-pen S-scrolls with thick sweeping bellies & spiral finials
          const mainArm = sampleBezierChain([
            [w * 0.055, h * 0.02, w * 0.13, -h * 0.38, w * 0.26, -h * 0.4, w * 0.34, -h * 0.05],
            [w * 0.34, -h * 0.05, w * 0.4, h * 0.22, w * 0.48, h * 0.14, w * 0.46, -h * 0.08],
            [w * 0.46, -h * 0.08, w * 0.445, -h * 0.22, w * 0.385, -h * 0.19, w * 0.395, -h * 0.07]
          ], 26);
          const underArm = sampleBezierChain([
            [w * 0.07, h * 0.08, w * 0.16, h * 0.38, w * 0.27, h * 0.35, w * 0.31, h * 0.14],
            [w * 0.31, h * 0.14, w * 0.33, h * 0.02, w * 0.26, -h * 0.01, w * 0.25, h * 0.1]
          ], 22);
          const halo = Math.max(1.8, h * 0.055);
          const each = (fn) => [1, -1].forEach((s) => {
            ctx.save();
            ctx.scale(s, 1);
            fn();
            ctx.restore();
          });
          // Pass 1: clean white sticker halo
          each(() => {
            drawCalligraphyStroke(ctx, mainArm, h * 0.068, "#fffefb", { halo, profile: (t) => Math.pow(Math.sin(t * Math.PI), 0.85) * (1 - 0.55 * t) });
            drawCalligraphyStroke(ctx, underArm, h * 0.044, "#fffefb", { halo: halo * 0.85, profile: (t) => Math.sin(t * Math.PI) * (1 - 0.35 * t) });
          });
          // Pass 2: lush tapered calligraphic ink + botanical leaves + pearls
          each(() => {
            drawCalligraphyStroke(ctx, underArm, h * 0.044, c.pink, {
              minFrac: 0.16,
              profile: (t) => Math.sin(t * Math.PI) * (1 - 0.35 * t),
              finialEnd: h * 0.03
            });
            drawCalligraphyStroke(ctx, mainArm, h * 0.068, c.accent, {
              minFrac: 0.14,
              profile: (t) => Math.pow(Math.sin(t * Math.PI), 0.85) * (1 - 0.55 * t),
              finialEnd: h * 0.036
            });
            drawTeardrop(ctx, w * 0.15, -h * 0.23, h * 0.22, h * 0.075, -0.85, c.greenMid);
            drawTeardrop(ctx, w * 0.22, -h * 0.22, h * 0.18, h * 0.06, -0.25, c.green);
            drawTeardrop(ctx, w * 0.17, h * 0.25, h * 0.17, h * 0.06, 0.7, c.pinkMid);
            drawPearl(ctx, w * 0.28, -h * 0.27, h * 0.046, c);
            drawTallSparkle(ctx, w * 0.41, -h * 0.3, h * 0.055, h * 0.08, c.pink);
          });
          // Centerpiece: framed heart jewel + dainty sparkles
          const hs = h * 0.2;
          dieCut(ctx, () => traceHeart(ctx, hs, 0, h * 0.02), h * 0.06, c);
          withClip(ctx, () => traceHeart(ctx, hs, 0, h * 0.02), () => fillPolka(ctx, w, h, c.pink, c.cream, h * 0.12, h * 0.024));
          traceHeart(ctx, hs, 0, h * 0.02);
          ink(ctx, c.pink, Math.max(1, h * 0.024));
          drawTallSparkle(ctx, 0, -h * 0.34, h * 0.085, h * 0.13, c.accent);
          drawPearl(ctx, 0, h * 0.34, h * 0.048, c);
        }
      },
      "corner-flourish": {
        name: "ornate corner swash", group: "swashes", aspect: 1, size: 0.28,
        draw: (ctx, w, h, c) => {
          // Pinterest vintage coquette corner bracket with sweeping tapered scrolls + bow
          const mainArm = sampleBezierChain([
            [0, 0, w * 0.2, -w * 0.02, w * 0.36, -w * 0.1, w * 0.54, -w * 0.02],
            [w * 0.54, -w * 0.02, w * 0.72, w * 0.06, w * 0.78, -w * 0.14, w * 0.68, -w * 0.18],
            [w * 0.68, -w * 0.18, w * 0.6, -w * 0.2, w * 0.59, -w * 0.1, w * 0.66, -w * 0.1]
          ], 26);
          const innerArm = sampleBezierChain([
            [w * 0.08, w * 0.06, w * 0.24, w * 0.07, w * 0.35, w * 0.18, w * 0.44, w * 0.1],
            [w * 0.44, w * 0.1, w * 0.5, w * 0.04, w * 0.44, -w * 0.02, w * 0.4, w * 0.04]
          ], 22);
          const halo = Math.max(1.8, w * 0.028);
          ctx.save();
          ctx.translate(-w * 0.36, -h * 0.36);
          const each = (fn) => [[1, 1, 0], [1, -1, Math.PI / 2]].forEach(([sx, sy, rot]) => {
            ctx.save();
            ctx.rotate(rot);
            ctx.scale(sx, sy);
            fn();
            ctx.restore();
          });
          each(() => {
            drawCalligraphyStroke(ctx, mainArm, w * 0.032, "#fffefb", { halo, profile: (t) => Math.pow(Math.sin(t * Math.PI), 0.8) * (1 - 0.5 * t) });
            drawCalligraphyStroke(ctx, innerArm, w * 0.021, "#fffefb", { halo: halo * 0.85, profile: (t) => Math.sin(t * Math.PI) });
          });
          each(() => {
            drawCalligraphyStroke(ctx, innerArm, w * 0.021, c.pink, { minFrac: 0.15, finialEnd: w * 0.014 });
            drawCalligraphyStroke(ctx, mainArm, w * 0.032, c.accent, {
              minFrac: 0.14,
              profile: (t) => Math.pow(Math.sin(t * Math.PI), 0.8) * (1 - 0.5 * t),
              finialEnd: w * 0.018
            });
            drawTeardrop(ctx, w * 0.26, -w * 0.04, w * 0.1, w * 0.032, -0.7, c.greenMid);
            drawTeardrop(ctx, w * 0.34, w * 0.06, w * 0.085, w * 0.028, 0.5, c.green);
            drawPearl(ctx, w * 0.53, w * 0.06, w * 0.022, c);
            drawPearl(ctx, w * 0.2, w * 0.12, w * 0.017, c);
          });
          // Coquette bow nestled right into the corner
          ctx.save();
          ctx.rotate(-Math.PI / 4);
          drawBow(ctx, w * 0.28, w * 0.28 / 1.35, c, "gingham", true);
          ctx.restore();
          ctx.restore();
          // Floating inside-corner sparkles
          drawTallSparkle(ctx, w * 0.04, h * 0.02, w * 0.05, w * 0.075, c.accent);
          drawTallSparkle(ctx, w * 0.18, h * 0.18, w * 0.032, w * 0.048, c.pink);
          fillDot(ctx, -w * 0.06, h * 0.16, w * 0.016, c.greenMid);
        }
      },
      "bow-divider": {
        name: "coquette bow divider", group: "swashes", aspect: 3.3, size: 0.42,
        draw: (ctx, w, h, c) => {
          // Classic Pinterest ⋆｡°✩ ── 🎀 ── ✩°｡⋆ scrapbook divider
          const arm = sampleBezierChain([
            [w * 0.11, h * 0.02, w * 0.2, -h * 0.14, w * 0.32, h * 0.18, w * 0.42, -h * 0.02],
            [w * 0.42, -h * 0.02, w * 0.47, -h * 0.12, w * 0.44, -h * 0.26, w * 0.39, -h * 0.18]
          ], 24);
          const halo = Math.max(1.6, h * 0.055);
          [1, -1].forEach((s) => {
            ctx.save();
            ctx.scale(s, 1);
            drawCalligraphyStroke(ctx, arm, h * 0.052, "#fffefb", { halo });
            drawCalligraphyStroke(ctx, arm, h * 0.052, c.pink, { minFrac: 0.16, finialEnd: h * 0.028 });
            drawPearl(ctx, w * 0.22, -h * 0.04, h * 0.045, c);
            drawPearl(ctx, w * 0.31, h * 0.06, h * 0.038, c);
            drawTallSparkle(ctx, w * 0.45, h * 0.14, h * 0.06, h * 0.095, c.accent);
            traceHeart(ctx, h * 0.09, w * 0.35, -h * 0.22);
            ctx.fillStyle = c.pinkMid;
            ctx.fill();
            ctx.restore();
          });
          drawBow(ctx, h * 1.15, h * 0.85, c, "polka", true);
        }
      },
      squiggle: {
        name: "ribbon heart swash", group: "swashes", aspect: 2.9, size: 0.38,
        draw: (ctx, w, h, c) => {
          // Single continuous calligraphic brush stroke that loops into an airy heart in the center
          const pts = sampleBezierChain([
            [-w * 0.45, h * 0.14, -w * 0.34, h * 0.3, -w * 0.22, -h * 0.16, -w * 0.08, h * 0.18],
            [-w * 0.08, h * 0.18, -w * 0.01, h * 0.32, w * 0.13, -h * 0.02, w * 0.11, -h * 0.25],
            [w * 0.11, -h * 0.25, w * 0.09, -h * 0.44, w * 0.015, -h * 0.34, 0, -h * 0.15],
            [0, -h * 0.15, -w * 0.015, -h * 0.34, -w * 0.09, -h * 0.44, -w * 0.11, -h * 0.25],
            [-w * 0.11, -h * 0.25, -w * 0.13, -h * 0.02, w * 0.01, h * 0.32, w * 0.08, h * 0.18],
            [w * 0.08, h * 0.18, w * 0.22, -h * 0.14, w * 0.34, h * 0.3, w * 0.45, -h * 0.04]
          ], 20);
          const halo = Math.max(1.8, h * 0.06);
          const profile = (t) => 0.32 + 0.68 * Math.abs(Math.sin(t * Math.PI * 3));
          drawCalligraphyStroke(ctx, pts, h * 0.06, "#fffefb", { halo, profile });
          drawCalligraphyStroke(ctx, pts, h * 0.06, c.pink, { minFrac: 0.2, profile, finialStart: h * 0.028, finialEnd: h * 0.028 });
          drawTallSparkle(ctx, -w * 0.35, -h * 0.24, h * 0.08, h * 0.12, c.accent);
          drawTallSparkle(ctx, w * 0.36, -h * 0.26, h * 0.07, h * 0.11, c.greenMid);
          drawPearl(ctx, -w * 0.23, h * 0.26, h * 0.045, c);
          drawPearl(ctx, w * 0.24, h * 0.24, h * 0.045, c);
        }
      },
      "wavy-line": {
        name: "pearl & bow garland", group: "swashes", aspect: 3.1, size: 0.42,
        draw: (ctx, w, h, c) => {
          // Iconic Pinterest draped pearl swag with three tiny bows and dangling charms
          const swag = (x0, x1) => sampleBezierChain([
            [x0, -h * 0.24, x0 + (x1 - x0) * 0.28, h * 0.34, x0 + (x1 - x0) * 0.72, h * 0.34, x1, -h * 0.24]
          ], 26);
          const leftSwag = swag(-w * 0.42, 0);
          const rightSwag = swag(0, w * 0.42);
          const halo = Math.max(1.6, h * 0.055);
          [leftSwag, rightSwag].forEach((pts) => {
            dieCutLine(ctx, () => strokePolyline(ctx, pts), h * 0.08, halo, c);
            strokePolyline(ctx, pts);
            ink(ctx, hexToRgba(c.pink, 0.55), Math.max(1, h * 0.025));
            const beads = resampleByArcLength(pts, 11, false);
            beads.forEach(({ x, y }, idx) => {
              const r = idx === 5 ? h * 0.075 : h * 0.058;
              drawPearl(ctx, x, y, r, c);
            });
          });
          // Dangling mini heart charms at the lowest points of each swag
          [-w * 0.21, w * 0.21].forEach((x) => {
            ctx.beginPath();
            ctx.moveTo(x, h * 0.2);
            ctx.lineTo(x, h * 0.32);
            ink(ctx, c.pink, Math.max(1, h * 0.022));
            traceHeart(ctx, h * 0.095, x, h * 0.35);
            ctx.fillStyle = c.pink;
            ctx.fill();
          });
          // Three coquette bows pinning the garland
          [[-w * 0.42, -h * 0.22, 0.42], [0, -h * 0.22, 0.54], [w * 0.42, -h * 0.22, 0.42]].forEach(([x, y, s]) => {
            ctx.save();
            ctx.translate(x, y);
            drawBow(ctx, h * s * 1.35, h * s, c, s > 0.5 ? "gingham" : "satin", true);
            ctx.restore();
          });
          drawTallSparkle(ctx, -w * 0.21, -h * 0.14, h * 0.06, h * 0.09, c.accent);
          drawTallSparkle(ctx, w * 0.21, -h * 0.14, h * 0.06, h * 0.09, c.accent);
        }
      },
      "sparkle-swash": {
        name: "comet sparkle swash", group: "swashes", aspect: 2.7, size: 0.38,
        draw: (ctx, w, h, c) => {
          // Dreamy sweeping tapered swoosh trailing 4-point sparkles & stardust
          const arc = sampleBezierChain([
            [-w * 0.44, h * 0.28, -w * 0.2, -h * 0.34, w * 0.18, -h * 0.34, w * 0.42, h * 0.04],
            [w * 0.42, h * 0.04, w * 0.47, h * 0.14, w * 0.4, h * 0.28, w * 0.33, h * 0.18]
          ], 28);
          const echo = sampleBezierChain([
            [-w * 0.34, h * 0.34, -w * 0.1, -h * 0.14, w * 0.18, -h * 0.16, w * 0.32, h * 0.06]
          ], 22);
          const halo = Math.max(1.8, h * 0.055);
          drawCalligraphyStroke(ctx, arc, h * 0.072, "#fffefb", { halo, profile: (t) => Math.sin(t * Math.PI) * (1 - 0.3 * t) });
          drawCalligraphyStroke(ctx, echo, h * 0.032, "#fffefb", { halo: halo * 0.75 });
          drawCalligraphyStroke(ctx, echo, h * 0.032, c.pinkMid, { minFrac: 0.15 });
          drawCalligraphyStroke(ctx, arc, h * 0.072, c.accent, {
            minFrac: 0.12,
            profile: (t) => Math.sin(t * Math.PI) * (1 - 0.3 * t),
            finialEnd: h * 0.032
          });
          // Constellation of 4-point stars + pearls hugging the swoosh
          const stars = [
            [-w * 0.3, -h * 0.04, h * 0.09, h * 0.13, c.pink],
            [-w * 0.06, -h * 0.26, h * 0.12, h * 0.17, c.accent],
            [w * 0.18, -h * 0.24, h * 0.08, h * 0.12, c.greenMid],
            [w * 0.38, -h * 0.18, h * 0.07, h * 0.1, c.pink]
          ];
          stars.forEach(([x, y, rx, ry, col]) => {
            dieCut(ctx, () => {
              const kx = rx * 0.14;
              const ky = ry * 0.14;
              ctx.beginPath();
              ctx.moveTo(x, y - ry);
              ctx.quadraticCurveTo(x + kx, y - ky, x + rx, y);
              ctx.quadraticCurveTo(x + kx, y + ky, x, y + ry);
              ctx.quadraticCurveTo(x - kx, y + ky, x - rx, y);
              ctx.quadraticCurveTo(x - kx, y - ky, x, y - ry);
              ctx.closePath();
            }, h * 0.04, c);
            drawTallSparkle(ctx, x, y, rx, ry, col);
          });
          drawPearl(ctx, -w * 0.16, h * 0.14, h * 0.045, c);
          drawPearl(ctx, w * 0.06, -h * 0.02, h * 0.042, c);
          fillDot(ctx, w * 0.26, h * 0.24, h * 0.035, c.pink);
        }
      },
      "vine-swash": {
        name: "botanical berry swash", group: "swashes", aspect: 3.1, size: 0.4,
        draw: (ctx, w, h, c) => {
          // Graceful curling organic stem with sage leaves, tiny blossoms & berry clusters
          const stem = sampleBezierChain([
            [-w * 0.44, h * 0.1, -w * 0.25, -h * 0.3, -w * 0.05, h * 0.3, w * 0.14, -h * 0.08],
            [w * 0.14, -h * 0.08, w * 0.28, -h * 0.32, w * 0.42, h * 0.16, w * 0.46, -h * 0.06]
          ], 26);
          const nodes = resampleByArcLength(stem, 9, false);
          drawCalligraphyStroke(ctx, stem, h * 0.052, c.green, { minFrac: 0.25, finialStart: h * 0.026, finialEnd: h * 0.026 });
          nodes.slice(1, -1).forEach(({ x, y, ang }, idx) => {
            const side = idx % 2 === 0 ? -1 : 1;
            drawTeardrop(ctx, x, y, h * 0.24, h * 0.086, ang + side * 0.72, idx % 3 === 0 ? c.green : c.greenMid);
            drawTeardrop(ctx, x, y, h * 0.18, h * 0.068, ang - side * 0.85, c.greenSoft, hexToRgba(c.green, 0.55));
            if (idx % 2 === 1) {
              const bx = x + Math.cos(ang + side * 1.3) * h * 0.14;
              const by = y + Math.sin(ang + side * 1.3) * h * 0.14;
              fillDot(ctx, bx, by, h * 0.058, c.pink);
              fillDot(ctx, bx - h * 0.016, by - h * 0.016, h * 0.018, "#ffffff");
              fillDot(ctx, bx + h * 0.065, by + h * 0.025, h * 0.044, c.accent);
            } else {
              const fx = x + Math.cos(ang - side * 1.35) * h * 0.15;
              const fy = y + Math.sin(ang - side * 1.35) * h * 0.15;
              drawPearl(ctx, fx, fy, h * 0.048, c);
            }
          });
        }
      },
      "music-notes": {
        name: "polka music notes", group: "swashes", aspect: 1.05, size: 0.19,
        draw: (ctx, w, h, c) => {
          const stems = () => tracePolygon(ctx, [
            [-w * 0.15, h * 0.24],
            [-w * 0.15, -h * 0.34],
            [w * 0.35, -h * 0.43],
            [w * 0.35, h * 0.14],
            [w * 0.23, h * 0.14],
            [w * 0.23, -h * 0.26],
            [-w * 0.03, -h * 0.2],
            [-w * 0.03, h * 0.24]
          ]);
          const heads = [[-w * 0.21, h * 0.27], [w * 0.17, h * 0.18]];
          const headTrace = (cx, cy) => () => {
            ctx.beginPath();
            ctx.ellipse(cx, cy, w * 0.18, h * 0.13, -0.35, 0, Math.PI * 2);
          };
          const paint = () => fillPolka(ctx, w, h, c.pinkMid, c.cream, w * 0.11, Math.max(1, w * 0.022));
          // Outline first, then clipped polka fill so stems & note heads merge seamlessly
          stems();
          ink(ctx, c.pink, Math.max(2.2, w * 0.044));
          heads.forEach(([cx, cy]) => {
            headTrace(cx, cy)();
            ink(ctx, c.pink, Math.max(2.2, w * 0.044));
          });
          withClip(ctx, stems, paint);
          heads.forEach(([cx, cy]) => withClip(ctx, headTrace(cx, cy), paint));
        }
      },
      "doodle-spiral": {
        name: "vintage spiral", group: "swashes", aspect: 1, size: 0.19,
        draw: (ctx, w, h, c) => {
          const pts = [];
          const turns = 3.1;
          for (let i = 0; i <= 140; i++) {
            const t = i / 140;
            const a = t * turns * Math.PI * 2 - Math.PI / 2;
            const r = w * 0.04 + t * w * 0.4;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
          }
          drawCalligraphyStroke(ctx, pts, w * 0.048, c.cocoaSoft, {
            minFrac: 0.35,
            profile: (t) => 0.55 + 0.45 * Math.sin(t * Math.PI),
            finialStart: w * 0.02,
            finialEnd: w * 0.022
          });
        }
      },
      "loop-arrow": {
        name: "calligraphy loop arrow", group: "swashes", aspect: 1.8, size: 0.27,
        draw: (ctx, w, h, c) => {
          // Fluid continuous cubic Bezier brush loop (zero kink!) + flared calligraphic arrowhead
          const shaft = sampleBezierChain([
            [-w * 0.4, h * 0.28, -w * 0.22, h * 0.16, -w * 0.02, h * 0.1, w * 0.03, -h * 0.12],
            [w * 0.03, -h * 0.12, w * 0.07, -h * 0.34, -w * 0.12, -h * 0.34, -w * 0.1, -h * 0.1],
            [-w * 0.1, -h * 0.1, -w * 0.08, h * 0.16, w * 0.18, h * 0.18, w * 0.37, -h * 0.14]
          ], 24);
          const end = shaft[shaft.length - 1];
          const prev = shaft[shaft.length - 3];
          const ang = Math.atan2(end[1] - prev[1], end[0] - prev[0]);
          const L = h * 0.22;
          const headA = sampleBezierChain([[end[0] + Math.cos(ang + Math.PI - 0.55) * L, end[1] + Math.sin(ang + Math.PI - 0.55) * L, end[0] + Math.cos(ang + Math.PI - 0.2) * L * 0.5, end[1] + Math.sin(ang + Math.PI - 0.2) * L * 0.5, end[0], end[1], end[0], end[1]]], 10);
          const headB = sampleBezierChain([[end[0] + Math.cos(ang + Math.PI + 0.55) * L, end[1] + Math.sin(ang + Math.PI + 0.55) * L, end[0] + Math.cos(ang + Math.PI + 0.2) * L * 0.5, end[1] + Math.sin(ang + Math.PI + 0.2) * L * 0.5, end[0], end[1], end[0], end[1]]], 10);
          const halo = Math.max(1.8, h * 0.055);
          drawCalligraphyStroke(ctx, shaft, h * 0.048, "#fffefb", { halo, profile: (t) => 0.45 + 0.55 * Math.sin(t * Math.PI) });
          drawCalligraphyStroke(ctx, headA, h * 0.042, "#fffefb", { halo });
          drawCalligraphyStroke(ctx, headB, h * 0.042, "#fffefb", { halo });
          drawCalligraphyStroke(ctx, shaft, h * 0.048, c.accent, { minFrac: 0.25, profile: (t) => 0.45 + 0.55 * Math.sin(t * Math.PI) });
          drawCalligraphyStroke(ctx, headA, h * 0.042, c.accent, { minFrac: 0.25 });
          drawCalligraphyStroke(ctx, headB, h * 0.042, c.accent, { minFrac: 0.25 });
          const hs = h * 0.11;
          dieCut(ctx, () => traceHeart(ctx, hs, -w * 0.4, h * 0.28), h * 0.04, c);
          traceHeart(ctx, hs, -w * 0.4, h * 0.28);
          ctx.fillStyle = c.pink;
          ctx.fill();
          drawTallSparkle(ctx, w * 0.22, -h * 0.28, h * 0.075, h * 0.11, c.pink);
          drawPearl(ctx, -w * 0.25, -h * 0.14, h * 0.036, c);
        }
      },
      "dash-arrow": {
        name: "stitched heart arrow", group: "swashes", aspect: 1.4, size: 0.24,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.4, h * 0.062);
          const [sx, sy, qx, qy, ex, ey] = [-w * 0.36, h * 0.3, -w * 0.22, -h * 0.46, w * 0.32, -h * 0.1];
          const ang = Math.atan2(ey - qy, ex - qx);
          const curve = () => {
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.quadraticCurveTo(qx, qy, ex, ey);
          };
          dieCutLine(ctx, curve, lw, lw * 0.9, c);
          curve();
          ctx.setLineDash([lw * 1.9, lw * 1.45]);
          ink(ctx, c.pink, lw);
          ctx.setLineDash([]);
          // Cute heart-tipped arrowhead aligned forward along the curve tangent
          ctx.save();
          ctx.translate(ex + Math.cos(ang) * h * 0.05, ey + Math.sin(ang) * h * 0.05);
          ctx.rotate(ang - Math.PI / 2);
          const hs = h * 0.145;
          dieCut(ctx, () => traceHeart(ctx, hs, 0, -hs * 0.05), lw * 0.65, c);
          withClip(ctx, () => traceHeart(ctx, hs, 0, -hs * 0.05), () => fillPolka(ctx, w, h, c.pink, c.cream, h * 0.1, h * 0.018));
          traceHeart(ctx, hs, 0, -hs * 0.05);
          ink(ctx, c.pink, Math.max(1, h * 0.02));
          ctx.restore();
          drawTallSparkle(ctx, sx - w * 0.03, sy + h * 0.04, h * 0.09, h * 0.13, c.accent);
          drawPearl(ctx, -w * 0.16, -h * 0.24, h * 0.042, c);
          drawTallSparkle(ctx, w * 0.08, -h * 0.32, h * 0.06, h * 0.09, c.greenMid);
        }
      },
      "stitch-line": {
        name: "scalloped lace trim", group: "swashes", aspect: 4.4, size: 0.42,
        draw: (ctx, w, h, c) => {
          // Scrapbook eyelet lace trim with a woven gingham ribbon & mini center bow
          const n = 14;
          const bw = w * 0.92;
          const step = bw / n;
          const r = step * 0.5;
          const lacePath = () => {
            ctx.beginPath();
            ctx.moveTo(-bw / 2, -h * 0.2);
            for (let i = 0; i < n; i++) {
              ctx.arc(-bw / 2 + step * (i + 0.5), -h * 0.2, r, Math.PI, 0, false);
            }
            ctx.lineTo(bw / 2, h * 0.2);
            for (let i = n - 1; i >= 0; i--) {
              ctx.arc(-bw / 2 + step * (i + 0.5), h * 0.2, r, 0, Math.PI, false);
            }
            ctx.closePath();
          };
          const laceWithEyelets = () => {
            lacePath();
            for (let i = 0; i < n; i++) {
              const cx = -bw / 2 + step * (i + 0.5);
              traceCircle(ctx, cx, -h * 0.25, r * 0.26);
              traceCircle(ctx, cx, h * 0.25, r * 0.26);
            }
          };
          withClip(ctx, laceWithEyelets, () => {
            ctx.fillStyle = "#fffefb";
            ctx.fillRect(-w, -h, w * 2, h * 2);
          }, "evenodd");
          lacePath();
          ink(ctx, hexToRgba(c.pink, 0.55), Math.max(0.9, h * 0.032));
          // Center stitched gingham ribbon band
          const band = () => {
            ctx.beginPath();
            ctx.rect(-bw / 2, -h * 0.18, bw, h * 0.36);
          };
          withClip(ctx, band, () => fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.44), hexToRgba(c.pink, 0.32), Math.max(2, h * 0.14)));
          [-h * 0.12, h * 0.12].forEach((y) => {
            ctx.beginPath();
            ctx.moveTo(-bw * 0.48, y);
            ctx.lineTo(bw * 0.48, y);
            ctx.setLineDash([h * 0.16, h * 0.11]);
            ink(ctx, c.accent, Math.max(0.9, h * 0.038));
            ctx.setLineDash([]);
          });
          drawBow(ctx, h * 0.95, h * 0.7, c, "satin", true);
        }
      },
      "stitch-heart": {
        name: "plush quilted heart", group: "swashes", aspect: 1.1, size: 0.19,
        draw: (ctx, w, h, c) => {
          const s = h * 0.44;
          // Cute little gingham fabric tag peeking off top-right
          ctx.save();
          ctx.translate(w * 0.34, -h * 0.18);
          ctx.rotate(0.45);
          const tag = () => roundRectPath(ctx, -w * 0.08, -h * 0.08, w * 0.18, h * 0.16, w * 0.025);
          dieCut(ctx, tag, w * 0.025, c);
          withClip(ctx, tag, () => fillGingham(ctx, w, h, c.cream, hexToRgba(c.green, 0.45), hexToRgba(c.green, 0.35), w * 0.03));
          tag();
          ink(ctx, c.green, Math.max(0.9, w * 0.014));
          ctx.restore();

          dieCut(ctx, () => traceHeart(ctx, s, 0, h * 0.02), w * 0.042, c);
          withClip(ctx, () => traceHeart(ctx, s, 0, h * 0.02), () => fillPolka(ctx, w, h, c.pinkSoft, c.cream, w * 0.088, w * 0.017));
          traceHeart(ctx, s, 0, h * 0.02);
          ink(ctx, hexToRgba(c.pink, 0.7), Math.max(1, w * 0.018));
          traceHeart(ctx, s * 0.81, 0, h * 0.005);
          ctx.setLineDash([w * 0.055, w * 0.042]);
          ink(ctx, c.pink, Math.max(1.2, w * 0.028));
          ctx.setLineDash([]);
          // Cute 4-hole pastel button with cross-stitch thread
          const bx = -w * 0.1;
          const by = -h * 0.1;
          const br = w * 0.09;
          fillDot(ctx, bx, by, br, "#fffefb");
          ctx.beginPath();
          traceCircle(ctx, bx, by, br);
          ink(ctx, c.accent, Math.max(1, w * 0.018));
          ctx.beginPath();
          ctx.moveTo(bx - br * 0.35, by - br * 0.35);
          ctx.lineTo(bx + br * 0.35, by + br * 0.35);
          ctx.moveTo(bx + br * 0.35, by - br * 0.35);
          ctx.lineTo(bx - br * 0.35, by + br * 0.35);
          ink(ctx, c.accent, Math.max(1, w * 0.018));
        }
      },

      // ----- frames & clips (see-through windows let taps reach what's underneath) -----
      "polaroid-frame": {
        name: "scrapbook polaroid", group: "frames", aspect: 0.82, size: 0.36,
        hole: (fx, fy) => Math.abs(fx) < 0.38 && fy > -0.39 && fy < 0.21,
        draw: (ctx, w, h, c) => {
          ctx.save();
          ctx.scale(0.93, 0.93);
          const m = w * 0.085;
          const win = [-w / 2 + m, -h / 2 + m, w - m * 2, h - m - h * 0.245];
          const outer = () => {
            ctx.beginPath();
            traceRoundRect(ctx, -w / 2, -h / 2, w, h, w * 0.032);
            ctx.rect(...win);
          };
          withClip(ctx, outer, () => {
            ctx.fillStyle = "#fffdf9";
            ctx.fillRect(-w, -h, w * 2, h * 2);
            // Soft checkered pastel trim along the bottom caption strip
            ctx.save();
            ctx.beginPath();
            ctx.rect(-w / 2, h * 0.26, w, h * 0.24);
            ctx.clip();
            fillGingham(ctx, w, h, c.cream, hexToRgba(c.pinkSoft, 0.72), hexToRgba(c.pinkSoft, 0.52), w * 0.048);
            ctx.restore();
            // Subtle vintage cream paper margin lines
            ctx.fillStyle = hexToRgba(c.pink, 0.25);
            ctx.fillRect(-w / 2, h * 0.258, w, Math.max(1, w * 0.008));
          }, "evenodd");
          // Crisp paper rim & inset photo aperture bevel
          ctx.beginPath();
          traceRoundRect(ctx, -w / 2, -h / 2, w, h, w * 0.032);
          ink(ctx, hexToRgba(c.cocoaSoft, 0.38), Math.max(1, w * 0.012));
          ctx.strokeStyle = hexToRgba(c.cocoa, 0.26);
          ctx.lineWidth = Math.max(1, w * 0.012);
          ctx.strokeRect(...win);
          // Delicate stitched accent around the window
          ctx.save();
          ctx.setLineDash([w * 0.022, w * 0.018]);
          ctx.strokeStyle = hexToRgba(c.pink, 0.55);
          ctx.lineWidth = Math.max(0.8, w * 0.008);
          ctx.strokeRect(win[0] - w * 0.025, win[1] - w * 0.025, win[2] + w * 0.05, win[3] + w * 0.05);
          ctx.restore();
          // Handwritten scrapbook caption on the chin
          ctx.save();
          ctx.font = `700 ${Math.round(w * 0.105)}px ${BEAD_FONT}`;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillStyle = c.cocoa;
          ctx.fillText("memories ♡", -w * 0.38, h * 0.385);
          ctx.restore();
          // Mini puffy heart + sparkle stickers tucked into the bottom-right corner
          dieCut(ctx, () => traceHeart(ctx, w * 0.06, w * 0.24, h * 0.385), w * 0.018, c);
          traceHeart(ctx, w * 0.06, w * 0.24, h * 0.385);
          ctx.fillStyle = c.pink;
          ctx.fill();
          drawTallSparkle(ctx, w * 0.36, h * 0.37, w * 0.048, w * 0.068, c.accent);
          // Two-layer Pinterest washi tape holding the top edge
          ctx.save();
          ctx.translate(-w * 0.06, -h / 2 + h * 0.005);
          ctx.rotate(-0.11);
          drawWashi(ctx, w * 0.46, w * 0.125, c, "gingham", 19);
          ctx.restore();
          ctx.save();
          ctx.translate(w * 0.14, -h / 2 + h * 0.015);
          ctx.rotate(0.16);
          drawWashi(ctx, w * 0.32, w * 0.105, c, "clear-green", 29);
          ctx.restore();
          ctx.restore();
        }
      },
      "scallop-frame": {
        name: "coquette scallop frame", group: "frames", aspect: 1, size: 0.34,
        hole: (fx, fy) => Math.hypot(fx, fy) < 0.29,
        draw: (ctx, w, h, c) => {
          const R = w * 0.39;
          const innerR = w * 0.295;
          // Plush scalloped polka outer mat (no white outer halo)
          const outer = () => {
            tracePlushScallopCircle(ctx, R, 16, w * 0.075);
            traceCircle(ctx, 0, 0, innerR);
          };
          withClip(ctx, outer, () => fillPolka(ctx, w, h, c.pinkSoft, c.cream, w * 0.065, Math.max(1, w * 0.014)), "evenodd");
          // Gingham inner ring mat
          const band = () => {
            ctx.beginPath();
            traceCircle(ctx, 0, 0, w * 0.345);
            traceCircle(ctx, 0, 0, innerR);
          };
          withClip(ctx, band, () => fillGingham(ctx, w, h, c.cream, hexToRgba(c.green, 0.42), hexToRgba(c.green, 0.3), w * 0.025), "evenodd");
          // Outer petal outline + dainty inner embroidery stitch
          tracePlushScallopCircle(ctx, R, 16, w * 0.075);
          ink(ctx, c.pink, Math.max(1.1, w * 0.014));
          ctx.beginPath();
          traceCircle(ctx, 0, 0, w * 0.375);
          ctx.setLineDash([w * 0.024, w * 0.018]);
          ink(ctx, hexToRgba(c.pink, 0.7), Math.max(0.9, w * 0.01));
          ctx.setLineDash([]);
          // Luminous pearl ring hugging the photo window
          const pearlCount = 24;
          for (let i = 0; i < pearlCount; i++) {
            const a = (i / pearlCount) * Math.PI * 2;
            drawPearl(ctx, Math.cos(a) * w * 0.312, Math.sin(a) * w * 0.312, w * 0.019, c);
          }
          ctx.beginPath();
          traceCircle(ctx, 0, 0, innerR);
          ink(ctx, c.pinkMid, Math.max(1, w * 0.01));
          // Lush coquette bow crowning the top + floating side sparkles
          ctx.save();
          ctx.translate(0, -w * 0.39);
          drawBow(ctx, w * 0.36, w * 0.36 / 1.35, c, "gingham", true);
          ctx.restore();
          drawTallSparkle(ctx, w * 0.41, -w * 0.28, w * 0.042, w * 0.062, c.accent);
          drawTallSparkle(ctx, -w * 0.41, w * 0.28, w * 0.036, w * 0.052, c.pink);
        }
      },
      "lace-doily": {
        name: "vintage lace doily", group: "frames", aspect: 1, size: 0.36,
        hole: (fx, fy) => Math.hypot(fx, fy) < 0.255,
        draw: (ctx, w, h, c) => {
          const innerR = w * 0.255;
          // Intricate Victorian doily cutouts (all eyelets & teardrop petals are true see-through holes!)
          const traceLace = () => {
            tracePlushScallopCircle(ctx, w * 0.422, 24, w * 0.054);
            // Outer scalloped picot eyelets
            for (let i = 0; i < 24; i++) {
              const a = ((i + 0.5) / 24) * Math.PI * 2;
              traceCircle(ctx, Math.cos(a) * w * 0.42, Math.sin(a) * w * 0.42, w * 0.013);
            }
            // Mid-ring alternating diamond/teardrop lace windows
            for (let i = 0; i < 16; i++) {
              const a = (i / 16) * Math.PI * 2;
              const rMid = w * 0.345;
              const cx = Math.cos(a) * rMid;
              const cy = Math.sin(a) * rMid;
              const ux = Math.cos(a);
              const uy = Math.sin(a);
              const px = -uy;
              const py = ux;
              ctx.moveTo(cx + ux * w * 0.038, cy + uy * w * 0.038);
              ctx.quadraticCurveTo(cx + px * w * 0.028, cy + py * w * 0.028, cx - ux * w * 0.036, cy - uy * w * 0.036);
              ctx.quadraticCurveTo(cx - px * w * 0.028, cy - py * w * 0.028, cx + ux * w * 0.038, cy + uy * w * 0.038);
              ctx.closePath();
            }
            // Inner delicate eyelet stitches
            for (let i = 0; i < 24; i++) {
              const a = (i / 24) * Math.PI * 2;
              traceCircle(ctx, Math.cos(a) * w * 0.285, Math.sin(a) * w * 0.285, w * 0.011);
            }
            traceCircle(ctx, 0, 0, innerR);
          };
          // Crisp pastel outer scallop rim so the white lace stands out clearly against pale plaid
          tracePlushScallopCircle(ctx, w * 0.422, 24, w * 0.054);
          ink(ctx, hexToRgba(c.pink, 0.7), Math.max(1.6, w * 0.022));
          withClip(ctx, traceLace, () => {
            ctx.fillStyle = "#fffefb";
            ctx.fillRect(-w, -h, w * 2, h * 2);
          }, "evenodd");
          // Fine embroidery thread lines tracing the lace arches & inner rim
          ctx.beginPath();
          traceCircle(ctx, 0, 0, w * 0.39);
          ctx.setLineDash([w * 0.018, w * 0.015]);
          ink(ctx, hexToRgba(c.pink, 0.65), Math.max(0.8, w * 0.009));
          ctx.setLineDash([]);
          // Satin ribbon woven through the inner eyelet ring
          ctx.beginPath();
          traceCircle(ctx, 0, 0, w * 0.285);
          ctx.setLineDash([w * 0.036, w * 0.022]);
          ink(ctx, hexToRgba(c.pink, 0.78), Math.max(1.2, w * 0.018));
          ctx.setLineDash([]);
          ctx.beginPath();
          traceCircle(ctx, 0, 0, innerR);
          ink(ctx, hexToRgba(c.pink, 0.65), Math.max(1, w * 0.011));
          // Sweet coquette polka bow pinned at the bottom
          ctx.save();
          ctx.translate(0, w * 0.38);
          drawBow(ctx, w * 0.31, w * 0.31 / 1.35, c, "polka", true);
          ctx.restore();
        }
      },
      "stamp-frame": {
        name: "vintage postage stamp", group: "frames", aspect: 0.82, size: 0.33,
        hole: (fx, fy) => Math.abs(fx) < 0.32 && fy > -0.3 && fy < 0.3,
        draw: (ctx, w, h, c) => {
          ctx.save();
          ctx.scale(0.95, 0.95);
          const pr = Math.min(w, h) * 0.028;
          const mx = w * 0.16;
          const my = h * 0.185;
          const win = [-w / 2 + mx, -h / 2 + my, w - mx * 2, h - my * 2];
          const trace = () => {
            ctx.beginPath();
            traceStampEdge(ctx, w, h, pr);
            ctx.rect(...win);
          };
          withClip(ctx, trace, () => {
            ctx.fillStyle = "#fffdf8";
            ctx.fillRect(-w, -h, w * 2, h * 2);
            // Soft tinted inner mat band between perforations and photo window
            ctx.save();
            ctx.beginPath();
            ctx.rect(-w / 2 + mx * 0.38, -h / 2 + my * 0.36, w - mx * 0.76, h - my * 0.72);
            ctx.clip();
            fillGingham(ctx, w, h, c.cream, hexToRgba(c.accent, 0.2), hexToRgba(c.pink, 0.16), w * 0.036);
            ctx.restore();
          }, "evenodd");
          // Crisp perforated edge outline
          ctx.beginPath();
          traceStampEdge(ctx, w, h, pr);
          ink(ctx, hexToRgba(c.cocoaSoft, 0.4), Math.max(0.9, w * 0.01));
          // Double ornamental stamp border cleanly framing the typography band
          ctx.strokeStyle = c.accent;
          ctx.lineWidth = Math.max(1.2, w * 0.016);
          ctx.strokeRect(-w / 2 + mx * 0.38, -h / 2 + my * 0.36, w - mx * 0.76, h - my * 0.72);
          ctx.strokeStyle = hexToRgba(c.cocoa, 0.34);
          ctx.lineWidth = Math.max(0.9, w * 0.01);
          ctx.strokeRect(...win);
          // Vintage stamp typography centered cleanly inside top & bottom margin bands
          ctx.save();
          ctx.fillStyle = c.accent;
          ctx.font = `700 ${Math.max(6, Math.round(w * 0.068))}px ${BEAD_FONT}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("★ AIR MAIL ★", 0, -h / 2 + my * 0.69);
          ctx.fillStyle = c.cocoa;
          ctx.font = `700 ${Math.max(6, Math.round(w * 0.064))}px ${BEAD_FONT}`;
          ctx.fillText("DEC 25 • 25¢", 0, h / 2 - my * 0.68);
          ctx.restore();
          // Authentic tilted vintage circular postmark cancellation over top-right corner
          ctx.save();
          ctx.translate(w * 0.32, -h * 0.34);
          ctx.rotate(-0.18);
          const inkCol = hexToRgba(c.cocoa, 0.56);
          ctx.beginPath();
          traceCircle(ctx, 0, 0, w * 0.135);
          ink(ctx, inkCol, Math.max(0.9, w * 0.012));
          ctx.beginPath();
          traceCircle(ctx, 0, 0, w * 0.095);
          ink(ctx, inkCol, Math.max(0.7, w * 0.008));
          ctx.fillStyle = inkCol;
          ctx.font = `700 ${Math.max(5, Math.round(w * 0.052))}px ${BEAD_FONT}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("★25", 0, 0);
          for (let k = -1.5; k <= 1.5; k += 1) {
            const pts = [];
            for (let i = 0; i <= 22; i++) pts.push([-w * 0.36 + w * 0.21 * (i / 22), k * w * 0.042 + Math.sin(i * 0.85) * w * 0.013]);
            strokePolyline(ctx, pts);
            ink(ctx, inkCol, Math.max(0.7, w * 0.009));
          }
          ctx.restore();
          // Tiny heart wax-seal at bottom-left
          fillDot(ctx, -w / 2 + mx * 0.52, h / 2 - my * 0.5, w * 0.065, c.pink);
          traceHeart(ctx, w * 0.034, -w / 2 + mx * 0.52, h / 2 - my * 0.49);
          ctx.fillStyle = "#fffefb";
          ctx.fill();
          ctx.restore();
        }
      },
      "heart-frame": {
        name: "coquette heart frame", group: "frames", aspect: 1.06, size: 0.35,
        hole: (fx, fy) => {
          const u = fx / 0.29;
          const v = -(fy - 0.02) / 0.29;
          const a = u * u + v * v - 1;
          return a * a * a - u * u * v * v * v < 0;
        },
        draw: (ctx, w, h, c) => {
          const sIn = h * 0.3;
          const sOut = h * 0.435;
          const cy = h * 0.04;
          const lacePts = resampleByArcLength(sampleHeartPoints(sOut, 0, cy, 44), 26, true);
          // Clip everything outside the inner heart window so the center is 100% see-through!
          const outsideWindow = () => {
            ctx.beginPath();
            ctx.rect(-w, -h, w * 2, h * 2);
            traceHeartSubpath(ctx, sIn, 0, cy);
          };
          withClip(ctx, outsideWindow, () => {
            // Soft pink lace outline behind white ruffled petals
            ctx.beginPath();
            lacePts.forEach(({ x, y }) => traceCircle(ctx, x, y, w * 0.06));
            ctx.fillStyle = hexToRgba(c.pink, 0.55);
            ctx.fill();
            // White scalloped lace ruffle around outer heart
            ctx.beginPath();
            lacePts.forEach(({ x, y }) => traceCircle(ctx, x, y, w * 0.051));
            traceHeartSubpath(ctx, sOut, 0, cy);
            ctx.fillStyle = "#fffefb";
            ctx.fill();
            // Gingham heart mat layer
            withClip(ctx, () => traceHeart(ctx, sOut * 0.94, 0, cy), () =>
              fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.44), hexToRgba(c.pink, 0.32), w * 0.036)
            );
            traceHeart(ctx, sOut * 0.94, 0, cy);
            ink(ctx, c.pink, Math.max(1, w * 0.013));
            // Stitched accent line between gingham and pearls
            traceHeart(ctx, sOut * 0.85, 0, cy);
            ctx.setLineDash([w * 0.022, w * 0.018]);
            ink(ctx, "rgba(255, 255, 255, 0.85)", Math.max(0.9, w * 0.01));
            ctx.setLineDash([]);
          }, "evenodd");
          // Evenly-spaced luminous pearls hugging the inner heart window
          const pearlPts = resampleByArcLength(sampleHeartPoints(sIn * 1.07, 0, cy, 42), 22, true);
          pearlPts.forEach(({ x, y }) => drawPearl(ctx, x, y, w * 0.019, c));
          traceHeart(ctx, sIn, 0, cy);
          ink(ctx, c.pink, Math.max(1, w * 0.012));
          // Coquette bow perched at the heart dip + sparkles
          ctx.save();
          ctx.translate(0, cy - sOut * 0.54);
          drawBow(ctx, w * 0.35, w * 0.35 / 1.35, c, "satin", true);
          ctx.restore();
          drawTallSparkle(ctx, -w * 0.4, -h * 0.32, w * 0.045, w * 0.065, c.accent);
          drawTallSparkle(ctx, w * 0.4, h * 0.24, w * 0.04, w * 0.058, c.pink);
        }
      },
      "oval-frame": {
        name: "vintage cameo oval", group: "frames", aspect: 0.82, size: 0.36,
        hole: (fx, fy) => Math.hypot(fx / 0.32, fy / 0.34) < 1,
        draw: (ctx, w, h, c) => {
          const rxOut = w * 0.42;
          const ryOut = h * 0.415;
          const rxIn = w * 0.31;
          const ryIn = h * 0.325;
          // Ornate baroque crest scrolls crowning top & bottom
          const crest = sampleBezierChain([
            [w * 0.02, -ryOut, w * 0.14, -h * 0.5, w * 0.26, -h * 0.47, w * 0.27, -ryOut * 0.86],
            [w * 0.27, -ryOut * 0.86, w * 0.28, -ryOut * 0.78, w * 0.2, -ryOut * 0.78, w * 0.21, -ryOut * 0.86]
          ], 20);
          [1, -1].forEach((sy) => [1, -1].forEach((sx) => {
            ctx.save();
            ctx.scale(sx, sy);
            drawCalligraphyStroke(ctx, crest, w * 0.028, "#fffefb", { halo: w * 0.025 });
            drawCalligraphyStroke(ctx, crest, w * 0.028, c.accent, { minFrac: 0.2, finialEnd: w * 0.016 });
            drawTeardrop(ctx, w * 0.15, -ryOut * 1.03, w * 0.09, w * 0.032, -0.35, c.greenMid);
            ctx.restore();
          }));
          // Polka-dot pastel oval mat (no white outer halo)
          const bodyRing = () => {
            ctx.beginPath();
            ctx.ellipse(0, 0, rxOut, ryOut, 0, 0, Math.PI * 2);
            ctx.moveTo(rxIn, 0);
            ctx.ellipse(0, 0, rxIn, ryIn, 0, 0, Math.PI * 2);
          };
          withClip(ctx, bodyRing, () => fillPolka(ctx, w, h, c.accentSoft, c.cream, w * 0.072, w * 0.014), "evenodd");
          // Double filigree outlines
          ctx.beginPath();
          ctx.ellipse(0, 0, rxOut, ryOut, 0, 0, Math.PI * 2);
          ink(ctx, c.accent, Math.max(1.2, w * 0.018));
          ctx.beginPath();
          ctx.ellipse(0, 0, rxIn, ryIn, 0, 0, Math.PI * 2);
          ink(ctx, c.accent, Math.max(1, w * 0.014));
          // Arc-length-even pearl halo around the oval window
          const ovalPts = [];
          for (let i = 0; i <= 80; i++) {
            const a = (i / 80) * Math.PI * 2;
            ovalPts.push([Math.cos(a) * (rxIn + w * 0.055), Math.sin(a) * (ryIn + h * 0.045)]);
          }
          resampleByArcLength(ovalPts, 24, true).forEach(({ x, y }) => drawPearl(ctx, x, y, w * 0.022, c));
          // Top bow medallion + bottom pearl teardrop
          ctx.save();
          ctx.translate(0, -ryOut * 0.96);
          drawBow(ctx, w * 0.36, w * 0.36 / 1.35, c, "gingham", true);
          ctx.restore();
          drawTallSparkle(ctx, 0, ryOut * 1.04, w * 0.055, w * 0.08, c.pink);
        }
      },
      "filmstrip-frame": {
        name: "retro filmstrip", group: "frames", aspect: 0.9, size: 0.35,
        hole: (fx, fy) => Math.abs(fx) < 0.31 && Math.abs(fy) < 0.37,
        draw: (ctx, w, h, c) => {
          const fw = w * 0.92;
          const fh = h * 0.94;
          const mx = fw * 0.165;
          const my = fh * 0.11;
          const win = [-fw / 2 + mx, -fh / 2 + my, fw - mx * 2, fh - my * 2];
          // Film base + sprocket holes punched cleanly via even-odd clip
          const traceFilm = () => {
            ctx.beginPath();
            traceRoundRect(ctx, -fw / 2, -fh / 2, fw, fh, w * 0.025);
            ctx.rect(...win);
            const nHoles = 7;
            const sw = mx * 0.52;
            const sh = (fh * 0.84) / (nHoles * 1.65);
            const step = (fh * 0.84) / nHoles;
            for (let i = 0; i < nHoles; i++) {
              const y = -fh * 0.42 + step * (i + 0.5) - sh / 2;
              traceRoundRect(ctx, -fw / 2 + mx * 0.24, y, sw, sh, sw * 0.22);
              traceRoundRect(ctx, fw / 2 - mx * 0.76, y, sw, sh, sw * 0.22);
            }
          };
          // Warm cocoa film base (window + sprocket holes 100% see-through, no white halo)
          withClip(ctx, traceFilm, () => {
            ctx.fillStyle = c.cocoa;
            ctx.fillRect(-w, -h, w * 2, h * 2);
            // Warm subtle film grain stripes along sprocket rails
            ctx.fillStyle = hexToRgba(c.accent, 0.14);
            ctx.fillRect(-fw / 2, -fh / 2, mx, fh);
            ctx.fillRect(fw / 2 - mx, -fh / 2, mx, fh);
          }, "evenodd");
          // Crisp cream film markings & frame numbers
          ctx.strokeStyle = hexToRgba(c.cream, 0.55);
          ctx.lineWidth = Math.max(0.9, w * 0.01);
          ctx.strokeRect(win[0] - w * 0.012, win[1] - w * 0.012, win[2] + w * 0.024, win[3] + w * 0.024);
          ctx.save();
          ctx.fillStyle = c.accentSoft;
          ctx.font = `700 ${Math.max(6, Math.round(w * 0.062))}px ${BEAD_FONT}`;
          ctx.textBaseline = "middle";
          ctx.textAlign = "left";
          ctx.fillText("◀ 25A", -fw / 2 + mx, -fh / 2 + my * 0.52);
          ctx.textAlign = "right";
          ctx.fillText("COZY FILM ♡", fw / 2 - mx, -fh / 2 + my * 0.52);
          ctx.textAlign = "center";
          ctx.fillStyle = c.pinkSoft;
          ctx.fillText("★  12 • 25  ★", 0, fh / 2 - my * 0.52);
          ctx.restore();
          // Mini translucent washi tape tab at top-left
          ctx.save();
          ctx.translate(-fw * 0.26, -fh / 2 + h * 0.01);
          ctx.rotate(-0.22);
          drawWashi(ctx, w * 0.34, w * 0.1, c, "clear-pink", 53);
          ctx.restore();
        }
      },
      "ticket-frame": {
        name: "vintage ticket frame", group: "frames", aspect: 1.38, size: 0.38,
        hole: (fx, fy) => fx > -0.38 && fx < 0.22 && Math.abs(fy) < 0.31,
        draw: (ctx, w, h, c) => {
          const tw = w * 0.94;
          const th = h * 0.9;
          const nr = th * 0.13;
          const stubX = tw * 0.28;
          const win = [-tw * 0.41, -th * 0.34, tw * 0.63, th * 0.68];
          const traceTicket = () => {
            ctx.beginPath();
            ctx.moveTo(-tw / 2 + nr, -th / 2);
            ctx.lineTo(tw / 2 - nr, -th / 2);
            ctx.arc(tw / 2, -th / 2, nr, Math.PI, Math.PI / 2, true);
            ctx.lineTo(tw / 2, th / 2 - nr);
            ctx.arc(tw / 2, th / 2, nr, -Math.PI / 2, Math.PI, true);
            ctx.lineTo(-tw / 2 + nr, th / 2);
            ctx.arc(-tw / 2, th / 2, nr, 0, -Math.PI / 2, true);
            ctx.lineTo(-tw / 2, -th / 2 + nr);
            ctx.arc(-tw / 2, -th / 2, nr, Math.PI / 2, 0, true);
            ctx.closePath();
          };
          const ticketWithHole = () => {
            traceTicket();
            ctx.rect(...win);
          };
          withClip(ctx, ticketWithHole, () => {
            ctx.fillStyle = c.cream;
            ctx.fillRect(-w, -h, w * 2, h * 2);
            // Colored stub section on the right
            ctx.save();
            ctx.beginPath();
            ctx.rect(stubX, -th, tw, th * 2);
            ctx.clip();
            fillPolka(ctx, w, h, c.pinkSoft, c.cream, th * 0.13, th * 0.025);
            ctx.restore();
          }, "evenodd");
          traceTicket();
          ink(ctx, c.accent, Math.max(1.2, th * 0.022));
          // Inner frame lines + perforated tear line
          ctx.strokeStyle = hexToRgba(c.accent, 0.55);
          ctx.lineWidth = Math.max(0.9, th * 0.012);
          ctx.strokeRect(...win);
          ctx.beginPath();
          ctx.moveTo(stubX, -th * 0.46);
          ctx.lineTo(stubX, th * 0.46);
          ctx.setLineDash([th * 0.055, th * 0.045]);
          ink(ctx, c.accent, Math.max(1, th * 0.016));
          ctx.setLineDash([]);
          // Micro ticket labels on the right stub
          ctx.save();
          ctx.translate(stubX + (tw / 2 - stubX) * 0.5, 0);
          ctx.rotate(-Math.PI / 2);
          ctx.fillStyle = c.cocoa;
          ctx.font = `700 ${Math.max(6, Math.round(th * 0.115))}px ${BEAD_FONT}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("ADMIT ONE", 0, -th * 0.055);
          ctx.fillStyle = c.pink;
          ctx.font = `700 ${Math.max(5, Math.round(th * 0.095))}px ${BEAD_FONT}`;
          ctx.fillText("★ 1225 ★", 0, th * 0.065);
          ctx.restore();
          // Tiny heart stamp on bottom-left corner
          traceHeart(ctx, th * 0.065, -tw * 0.44, th * 0.34);
          ctx.fillStyle = c.pink;
          ctx.fill();
        }
      },
      "window-frame": {
        name: "kawaii memo window", group: "frames", aspect: 0.94, size: 0.35,
        hole: (fx, fy) => Math.abs(fx) < 0.39 && fy > -0.25 && fy < 0.39,
        draw: (ctx, w, h, c) => {
          const bw = w * 0.92;
          const bh = h * 0.92;
          const rad = w * 0.065;
          const barH = bh * 0.19;
          const m = bw * 0.065;
          const win = [-bw / 2 + m, -bh / 2 + barH + m * 0.65, bw - m * 2, bh - barH - m * 1.65];
          const framePath = () => {
            ctx.beginPath();
            traceRoundRect(ctx, -bw / 2, -bh / 2, bw, bh, rad);
            ctx.rect(...win);
          };
          withClip(ctx, framePath, () => {
            ctx.fillStyle = "#fffdf9";
            ctx.fillRect(-w, -h, w * 2, h * 2);
            // Pastel gingham title bar across the top
            ctx.save();
            ctx.beginPath();
            ctx.rect(-bw / 2, -bh / 2, bw, barH);
            ctx.clip();
            fillGingham(ctx, w, h, c.pinkSoft, hexToRgba(c.pink, 0.35), hexToRgba(c.cream, 0.6), w * 0.045);
            ctx.restore();
          }, "evenodd");
          // Crisp pastel outer border & title bar divider
          ctx.beginPath();
          traceRoundRect(ctx, -bw / 2, -bh / 2, bw, bh, rad);
          ink(ctx, c.pink, Math.max(1.3, w * 0.02));
          ctx.beginPath();
          ctx.moveTo(-bw / 2, -bh / 2 + barH);
          ctx.lineTo(bw / 2, -bh / 2 + barH);
          ink(ctx, c.pink, Math.max(1.1, w * 0.016));
          ctx.strokeStyle = hexToRgba(c.pink, 0.65);
          ctx.lineWidth = Math.max(1, w * 0.013);
          ctx.strokeRect(...win);
          // Cute titlebar heart + label + 3 pastel window buttons
          const ty = -bh / 2 + barH * 0.52;
          traceHeart(ctx, w * 0.045, -bw * 0.38, ty);
          ctx.fillStyle = c.pink;
          ctx.fill();
          ctx.save();
          ctx.fillStyle = c.cocoa;
          ctx.font = `700 ${Math.max(6, Math.round(w * 0.075))}px ${BEAD_FONT}`;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText("cute.jpg", -bw * 0.3, ty + w * 0.005);
          ctx.restore();
          [[bw * 0.21, c.greenSoft], [bw * 0.3, c.accentSoft], [bw * 0.39, c.pinkMid]].forEach(([bx, col]) => {
            fillDot(ctx, bx, ty, w * 0.032, col);
            ctx.beginPath();
            traceCircle(ctx, bx, ty, w * 0.032);
            ink(ctx, c.pink, Math.max(0.8, w * 0.009));
          });
          drawTallSparkle(ctx, bw * 0.43, bh * 0.42, w * 0.04, w * 0.058, c.accent);
        }
      },
      "photo-corner": {
        name: "lace photo corner", group: "frames", aspect: 1, size: 0.12,
        draw: (ctx, w, h, c) => {
          ctx.save();
          ctx.scale(0.86, 0.86);
          // Crisp 90° top & left edges with scalloped diagonal pocket edge
          const nScallops = 5;
          const inset = w * 0.09;
          const x0 = w / 2 - inset;
          const y0 = -h / 2;
          const x1 = -w / 2;
          const y1 = h / 2 - inset;
          const diagTrace = () => {
            ctx.beginPath();
            ctx.moveTo(-w / 2, -h / 2);
            ctx.lineTo(x0, y0);
            for (let i = 0; i < nScallops; i++) {
              const t = (i + 0.5) / nScallops;
              const cx = x0 + (x1 - x0) * t;
              const cy = y0 + (y1 - y0) * t;
              const r = (Math.hypot(x1 - x0, y1 - y0) / nScallops) * 0.5;
              ctx.arc(cx, cy, r, -Math.PI / 4, Math.PI * 0.75, false);
            }
            ctx.lineTo(x1, y1);
            ctx.closePath();
          };
          dieCut(ctx, diagTrace, w * 0.045, c);
          withClip(ctx, diagTrace, () =>
            fillGingham(ctx, w, h, c.accent, hexToRgba("#ffffff", 0.32), hexToRgba("#ffffff", 0.22), Math.max(2, w * 0.085))
          );
          // Stitched inner diagonal & pearl + heart stud
          ctx.beginPath();
          ctx.moveTo(w * 0.28, -h * 0.42);
          ctx.lineTo(-w * 0.42, h * 0.28);
          ctx.setLineDash([w * 0.065, w * 0.048]);
          ink(ctx, "rgba(255, 255, 255, 0.95)", Math.max(1, w * 0.028));
          ctx.setLineDash([]);
          diagTrace();
          ink(ctx, c.accent, Math.max(1, w * 0.02));
          drawPearl(ctx, -w * 0.25, -h * 0.25, w * 0.095, c);
          traceHeart(ctx, w * 0.06, -w * 0.25, -h * 0.245);
          ctx.fillStyle = c.pink;
          ctx.fill();
          ctx.restore();
        }
      },
      "paper-clip": {
        name: "coquette bow clip", group: "frames", aspect: 0.54, size: 0.19,
        draw: (ctx, w, h, c) => {
          const cw = w * 0.74;
          const tracePath = () => {
            ctx.beginPath();
            ctx.moveTo(cw * 0.08, h * 0.08);
            ctx.lineTo(cw * 0.08, -h * 0.22);
            ctx.arc(-cw * 0.07, -h * 0.22, cw * 0.15, 0, Math.PI, true);
            ctx.lineTo(-cw * 0.22, h * 0.31);
            ctx.arc(cw * 0.04, h * 0.31, cw * 0.26, Math.PI, 0, true);
            ctx.lineTo(cw * 0.3, -h * 0.3);
            ctx.arc(-cw * 0.03, -h * 0.3, cw * 0.33, 0, Math.PI, true);
            ctx.lineTo(-cw * 0.36, h * 0.14);
          };
          const lw = Math.max(1.6, cw * 0.115);
          dieCutLine(ctx, tracePath, lw, lw * 0.65, c);
          // Smooth metallic/enamel rose-gold wire with clean continuous sheen
          tracePath();
          ink(ctx, c.accent, lw);
          tracePath();
          ink(ctx, hexToRgba("#ffffff", 0.45), Math.max(0.8, lw * 0.26));
          // Lush coquette bow at top + tiny pearl drop
          ctx.save();
          ctx.translate(0, -h * 0.34);
          drawBow(ctx, w * 0.92, w * 0.92 / 1.35, c, "gingham", true);
          drawPearl(ctx, 0, h * 0.01, w * 0.075, c);
          ctx.restore();
        }
      },

      // ----- a few Christmas bits -----
      snowflake: {
        name: "snowflake", group: "christmas", aspect: 1, size: 0.17,
        draw: (ctx, w, h, c) => {
          const badge = () => {
            ctx.beginPath();
            traceCircle(ctx, 0, 0, w * 0.44);
          };
          dieCut(ctx, badge, w * 0.03, c);
          withClip(ctx, badge, () => fillPolka(ctx, w, h, c.accentSoft, c.cream, w * 0.09, w * 0.016));
          const R = w * 0.34;
          const flake = () => {
            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
              const a = (k * Math.PI) / 3 - Math.PI / 2;
              const at = (r, off) => [Math.cos(a) * r - Math.sin(a) * off, Math.sin(a) * r + Math.cos(a) * off];
              ctx.moveTo(0, 0);
              ctx.lineTo(...at(R, 0));
              [[0.45, 0.2], [0.72, 0.14]].forEach(([p, b]) => {
                ctx.moveTo(...at(R * p, 0));
                ctx.lineTo(...at(R * (p + b), R * b));
                ctx.moveTo(...at(R * p, 0));
                ctx.lineTo(...at(R * (p + b), -R * b));
              });
            }
          };
          flake();
          ink(ctx, c.pink, Math.max(1.5, w * 0.075));
          flake();
          ink(ctx, "#ffffff", Math.max(1, w * 0.032));
          fillDot(ctx, 0, 0, w * 0.06, "#ffffff");
          fillSparkle(ctx, w * 0.36, -h * 0.36, w * 0.07, c.accent);
        }
      },
      "candy-cane": {
        name: "candy cane", group: "christmas", aspect: 0.62, size: 0.21,
        draw: (ctx, w, h, c) => {
          const lw = w * 0.18;
          const trace = () => {
            ctx.beginPath();
            ctx.moveTo(w * 0.15, h * 0.42);
            ctx.lineTo(w * 0.15, -h * 0.12);
            ctx.arc(-w * 0.08, -h * 0.12, w * 0.23, 0, Math.PI, true);
            ctx.lineTo(-w * 0.31, -h * 0.0);
          };
          dieCutLine(ctx, trace, lw, lw * 0.35, c);
          trace();
          ink(ctx, "#fffefb", lw);
          trace();
          ctx.setLineDash([lw * 0.5, lw * 0.5]);
          ctx.strokeStyle = c.pink;
          ctx.lineWidth = lw;
          ctx.lineCap = "butt";
          ctx.stroke();
          ctx.setLineDash([]);
          trace();
          ink(ctx, "rgba(255, 255, 255, 0.55)", lw * 0.18);
          ctx.save();
          ctx.translate(w * 0.15, h * 0.12);
          drawBow(ctx, w * 0.62, w * 0.62 / 1.35, c, "gingham");
          ctx.restore();
        }
      },
      holly: {
        name: "holly sprig", group: "christmas", aspect: 1.35, size: 0.2,
        draw: (ctx, w, h, c) => {
          const leaves = [[-1, -0.42], [1, 0.42]];
          const leafAt = ([s, rot], fn) => {
            ctx.save();
            ctx.translate(s * w * 0.2, h * 0.08);
            ctx.rotate(rot);
            fn();
            ctx.restore();
          };
          leaves.forEach((l) => leafAt(l, () => dieCut(ctx, () => traceHollyLeaf(ctx, w * 0.44, h * 0.22), w * 0.025, c)));
          leaves.forEach((l) => leafAt(l, () => {
            withClip(ctx, () => traceHollyLeaf(ctx, w * 0.44, h * 0.22), () => {
              ctx.fillStyle = c.green;
              ctx.fillRect(-w, -h, w * 2, h * 2);
              ctx.fillStyle = c.greenMid;
              ctx.fillRect(-w, -h, w * 2, h);
            });
            ctx.beginPath();
            ctx.moveTo(-w * 0.2, 0);
            ctx.lineTo(w * 0.2, 0);
            ink(ctx, "rgba(255, 255, 255, 0.7)", Math.max(1, w * 0.012));
          }));
          const berries = [[-w * 0.07, -h * 0.16], [w * 0.07, -h * 0.16], [0, -h * 0.02]];
          berries.forEach(([x, y]) => dieCut(ctx, () => {
            ctx.beginPath();
            traceCircle(ctx, x, y, w * 0.075);
          }, w * 0.02, c));
          berries.forEach(([x, y]) => {
            fillDot(ctx, x, y, w * 0.075, c.pink);
            fillDot(ctx, x - w * 0.022, y - w * 0.022, w * 0.022, "rgba(255, 255, 255, 0.9)");
          });
        }
      },
      ornament: {
        name: "ornament bauble", group: "christmas", aspect: 0.8, size: 0.17,
        draw: (ctx, w, h, c) => {
          const r = w * 0.38;
          const cy = h * 0.12;
          const ball = () => {
            ctx.beginPath();
            traceCircle(ctx, 0, cy, r);
          };
          ctx.beginPath();
          ctx.arc(0, cy - r - h * 0.11, w * 0.07, Math.PI, 0);
          ink(ctx, c.cocoaSoft, Math.max(1, w * 0.025));
          dieCut(ctx, ball, w * 0.035, c);
          withClip(ctx, ball, () => {
            fillPolka(ctx, w, h, c.accent, c.accentSoft, w * 0.13, Math.max(1, w * 0.022));
            const zig = [];
            for (let i = 0; i <= 12; i++) zig.push([-r + (i / 12) * r * 2, cy + (i % 2 ? -1 : 1) * r * 0.1]);
            ctx.beginPath();
            zig.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
            ctx.lineWidth = r * 0.24;
            ctx.strokeStyle = c.pinkSoft;
            ctx.lineJoin = "miter";
            ctx.stroke();
            ctx.lineWidth = r * 0.06;
            ctx.strokeStyle = c.pink;
            ctx.stroke();
          });
          const capY = cy - r - h * 0.1;
          ctx.fillStyle = c.cocoaSoft;
          ctx.fillRect(-w * 0.12, capY, w * 0.24, h * 0.12);
          ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
          ctx.fillRect(-w * 0.12, capY, w * 0.24, h * 0.03);
          ctx.beginPath();
          ctx.ellipse(-r * 0.42, cy - r * 0.45, r * 0.2, r * 0.1, -0.7, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
          ctx.fill();
          fillSparkle(ctx, w * 0.36, cy + r * 0.7, w * 0.08, c.pink);
        }
      },

      // ----- cute fillers -----
      daisy: {
        name: "daisy", group: "fillers", aspect: 1, size: 0.16,
        draw: (ctx, w, h, c) => {
          const petals = (n, len, wid, off, rot0) => {
            ctx.beginPath();
            for (let i = 0; i < n; i++) {
              const a = rot0 + (i / n) * Math.PI * 2;
              const x = Math.cos(a) * off;
              const y = Math.sin(a) * off;
              ctx.moveTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
              ctx.ellipse(x, y, len, wid, a, 0, Math.PI * 2);
            }
          };
          petals(10, w * 0.19, w * 0.085, w * 0.24, 0.3);
          ctx.fillStyle = c.pinkSoft;
          ctx.fill();
          // Stroke front petals first, then fill on top so no inner seams cross
          petals(10, w * 0.17, w * 0.07, w * 0.22, 0);
          ink(ctx, hexToRgba(c.pink, 0.55), Math.max(1.4, w * 0.02));
          petals(10, w * 0.17, w * 0.07, w * 0.22, 0);
          ctx.fillStyle = "#fffefb";
          ctx.fill();
          const mid = () => {
            ctx.beginPath();
            traceCircle(ctx, 0, 0, w * 0.13);
          };
          withClip(ctx, mid, () => fillPolka(ctx, w, h, c.accent, c.accentSoft, w * 0.06, w * 0.014));
          mid();
          ink(ctx, hexToRgba(c.cocoa, 0.28), Math.max(1, w * 0.014));
        }
      },
      clover: {
        name: "lucky clover", group: "fillers", aspect: 1, size: 0.15,
        draw: (ctx, w, h, c) => {
          const s = w * 0.18;
          const each = (fn) => {
            for (let k = 0; k < 4; k++) {
              ctx.save();
              ctx.rotate((k * Math.PI) / 2 + Math.PI / 4);
              fn(k);
              ctx.restore();
            }
          };
          const stem = () => {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(w * 0.05, h * 0.28, w * 0.22, h * 0.42);
          };
          stem();
          ink(ctx, c.green, Math.max(1, w * 0.045));
          // Outline all 4 clover hearts first so inner seams never overlap
          each(() => {
            traceHeart(ctx, s, 0, -s * 0.9);
            ink(ctx, c.green, Math.max(1.8, w * 0.028));
          });
          each((k) => {
            withClip(ctx, () => traceHeart(ctx, s, 0, -s * 0.9), () => {
              if (k % 2) fillGingham(ctx, w, h, c.greenSoft, hexToRgba(c.green, 0.45), hexToRgba(c.green, 0.35), w * 0.035);
              else fillPolka(ctx, w, h, c.greenMid, c.greenSoft, w * 0.07, w * 0.014);
            });
          });
          fillDot(ctx, 0, 0, w * 0.038, c.green);
          fillSparkle(ctx, w * 0.36, -h * 0.34, w * 0.07, c.accent);
        }
      },
      cloud: {
        name: "happy cloud", group: "fillers", aspect: 1.6, size: 0.24,
        draw: (ctx, w, h, c) => {
          const puffs = [
            [-w * 0.22, h * 0.06, h * 0.2],
            [0, -h * 0.1, h * 0.29],
            [w * 0.22, h * 0.04, h * 0.22],
            [-w * 0.06, h * 0.15, h * 0.2],
            [w * 0.12, h * 0.14, h * 0.2]
          ];
          const trace = () => {
            ctx.beginPath();
            puffs.forEach(([x, y, r]) => traceCircle(ctx, x, y, r));
          };
          dieCut(ctx, trace, h * 0.065, c);
          trace();
          ink(ctx, hexToRgba(c.pink, 0.55), Math.max(1.2, h * 0.045));
          withClip(ctx, trace, () => {
            fillPolka(ctx, w, h, "#fffefb", hexToRgba(c.accentSoft, 0.9), h * 0.12, h * 0.02);
            ctx.fillStyle = hexToRgba(c.pinkSoft, 0.7);
            ctx.fillRect(-w, h * 0.22, w * 2, h);
          });
          [-1, 1].forEach((s) => {
            fillDot(ctx, s * w * 0.07, h * 0.02, h * 0.035, c.cocoa);
            fillDot(ctx, s * w * 0.07 - h * 0.012, h * 0.008, h * 0.012, "#ffffff");
            ctx.beginPath();
            ctx.ellipse(s * w * 0.13, h * 0.11, h * 0.06, h * 0.035, 0, 0, Math.PI * 2);
            ctx.fillStyle = hexToRgba(c.pink, 0.6);
            ctx.fill();
          });
          ctx.beginPath();
          ctx.arc(0, h * 0.06, h * 0.045, 0.2, Math.PI - 0.2);
          ink(ctx, c.cocoa, Math.max(1, h * 0.022));
          fillSparkle(ctx, w * 0.42, -h * 0.34, h * 0.12, c.accent);
          fillSparkle(ctx, -w * 0.42, -h * 0.2, h * 0.08, c.pink);
        }
      },
      moon: {
        name: "crescent moon", group: "fillers", aspect: 1, size: 0.16,
        draw: (ctx, w, h, c) => {
          const R = w * 0.42;
          const off = [w * 0.21, -h * 0.12, R * 0.82];
          const crescent = (paint) => {
            ctx.save();
            ctx.beginPath();
            traceCircle(ctx, 0, 0, R);
            ctx.clip();
            ctx.beginPath();
            ctx.rect(-w, -h, w * 2, h * 2);
            traceCircle(ctx, off[0], off[1], off[2]);
            ctx.clip("evenodd");
            paint();
            ctx.restore();
          };
          crescent(() => {
            fillPolka(ctx, w, h, c.accentSoft, hexToRgba(c.accent, 0.38), w * 0.09, w * 0.02);
            ctx.beginPath();
            traceCircle(ctx, 0, 0, R);
            ink(ctx, c.accent, Math.max(1.5, w * 0.04));
            ctx.beginPath();
            traceCircle(ctx, off[0], off[1], off[2]);
            ink(ctx, c.accent, Math.max(1.2, w * 0.032));
          });
          ctx.beginPath();
          ctx.ellipse(-R * 0.7, R * 0.15, R * 0.06, R * 0.03, 0, 0, Math.PI * 2);
          ctx.fillStyle = hexToRgba(c.pink, 0.7);
          ctx.fill();
          fillSparkle(ctx, w * 0.28, h * 0.26, w * 0.1, c.pink);
          fillSparkle(ctx, w * 0.4, -h * 0.02, w * 0.05, c.greenMid);
        }
      },
      rainbow: {
        name: "rainbow", group: "fillers", aspect: 1.8, size: 0.26,
        draw: (ctx, w, h, c) => {
          const cy = h * 0.3;
          const band = w * 0.06;
          const outerR = w * 0.4;
          [c.pink, c.accent, c.accentSoft, c.greenMid].forEach((col, i) => {
            ctx.beginPath();
            ctx.arc(0, cy, outerR - band * i, Math.PI, Math.PI * 2);
            ctx.strokeStyle = col;
            ctx.lineWidth = band * 1.04;
            ctx.lineCap = "butt";
            ctx.stroke();
          });
          ctx.beginPath();
          ctx.arc(0, cy, outerR - band * 1.5, Math.PI, Math.PI * 2);
          ctx.setLineDash([band * 0.4, band * 0.5]);
          ink(ctx, "rgba(255, 255, 255, 0.75)", Math.max(1, band * 0.15));
          ctx.setLineDash([]);
          [-1, 1].forEach((s) => {
            const x = s * (outerR - band * 1.5);
            const puffs = [[x - h * 0.12, cy + h * 0.02, h * 0.1], [x, cy - h * 0.04, h * 0.14], [x + h * 0.12, cy + h * 0.03, h * 0.1]];
            const trace = () => {
              ctx.beginPath();
              puffs.forEach(([px, py, r]) => traceCircle(ctx, px, py, r));
            };
            trace();
            ink(ctx, hexToRgba(c.pink, 0.55), Math.max(1.2, h * 0.04));
            withClip(ctx, trace, () => fillPolka(ctx, w, h, "#fffefb", c.pinkSoft, h * 0.09, h * 0.016));
          });
          fillSparkle(ctx, 0, -h * 0.4, h * 0.1, c.accent);
        }
      },
      "citrus-slice": {
        name: "citrus slice", group: "fillers", aspect: 1, size: 0.15,
        draw: (ctx, w, h, c) => {
          const disc = (r) => () => {
            ctx.beginPath();
            traceCircle(ctx, 0, 0, r);
          };
          disc(w * 0.45)();
          ctx.fillStyle = c.accent;
          ctx.fill();
          disc(w * 0.39)();
          ctx.fillStyle = "#fffefb";
          ctx.fill();
          for (let i = 0; i < 9; i++) {
            const a0 = (i / 9) * Math.PI * 2 + 0.06;
            const a1 = ((i + 1) / 9) * Math.PI * 2 - 0.06;
            const seg = () => {
              ctx.beginPath();
              ctx.moveTo(Math.cos((a0 + a1) / 2) * w * 0.05, Math.sin((a0 + a1) / 2) * w * 0.05);
              ctx.arc(0, 0, w * 0.35, a0, a1);
              ctx.closePath();
            };
            withClip(ctx, seg, () => {
              ctx.fillStyle = c.accentMid;
              ctx.fillRect(-w, -h, w * 2, h * 2);
              ctx.fillStyle = hexToRgba("#ffffff", 0.35);
              const m = (a0 + a1) / 2;
              ctx.beginPath();
              ctx.ellipse(Math.cos(m) * w * 0.22, Math.sin(m) * w * 0.22, w * 0.07, w * 0.018, m, 0, Math.PI * 2);
              ctx.fill();
            });
          }
          ctx.beginPath();
          ctx.arc(0, 0, w * 0.415, -2.5, -1.4);
          ink(ctx, "rgba(255, 255, 255, 0.7)", Math.max(1, w * 0.02));
          fillSparkle(ctx, w * 0.38, -h * 0.38, w * 0.08, c.pink);
        }
      },
      strawberry: {
        name: "strawberry", group: "fillers", aspect: 0.85, size: 0.16,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.3, w * 0.042);
          const body = () => {
            ctx.beginPath();
            ctx.moveTo(0, h * 0.44);
            ctx.bezierCurveTo(-w * 0.56, h * 0.14, -w * 0.48, -h * 0.32, 0, -h * 0.24);
            ctx.bezierCurveTo(w * 0.48, -h * 0.32, w * 0.56, h * 0.14, 0, h * 0.44);
            ctx.closePath();
          };
          const leaves = () => tracePolygon(ctx, starPoints(5, w * 0.28, w * 0.11, -Math.PI / 2, 0, -h * 0.26));
          withClip(ctx, body, () => {
            ctx.fillStyle = c.pinkMid;
            ctx.fillRect(-w, -h, w * 2, h * 2);
            ctx.fillStyle = "rgba(255, 246, 214, 0.95)";
            let row = 0;
            for (let y = -h * 0.12; y < h * 0.42; y += h * 0.13, row++) {
              for (let x = -w * 0.44 + (row % 2) * w * 0.09; x < w * 0.44; x += w * 0.18) {
                ctx.beginPath();
                ctx.ellipse(x, y, w * 0.022, w * 0.034, 0, 0, Math.PI * 2);
                ctx.fill();
              }
            }
            ctx.beginPath();
            ctx.ellipse(-w * 0.19, -h * 0.04, w * 0.055, w * 0.12, 0.45, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.48)";
            ctx.fill();
          });
          body();
          ink(ctx, c.cocoa, lw);
          leaves();
          ctx.fillStyle = c.greenMid;
          ctx.fill();
          ink(ctx, c.cocoa, lw * 0.85);
          ctx.beginPath();
          ctx.moveTo(0, -h * 0.3);
          ctx.quadraticCurveTo(w * 0.02, -h * 0.4, w * 0.09, -h * 0.45);
          ink(ctx, c.cocoa, lw * 0.9);
        }
      },
      shortcake: {
        name: "strawberry shortcake", group: "fillers", aspect: 1.05, size: 0.2,
        draw: (ctx, w, h, c) => {
          // Kawaii frosted cake on a saucer with scalloped icing & cherry on top
          const lw = Math.max(1.3, w * 0.036);
          // Saucer
          ctx.beginPath();
          ctx.ellipse(0, h * 0.32, w * 0.44, h * 0.12, 0, 0, Math.PI * 2);
          ctx.fillStyle = "#fffefb";
          ctx.fill();
          ink(ctx, c.cocoa, lw);
          // Cake sponge body
          const sponge = () => {
            ctx.beginPath();
            ctx.moveTo(-w * 0.3, h * 0.28);
            ctx.lineTo(-w * 0.28, -h * 0.04);
            ctx.quadraticCurveTo(0, -h * 0.22, w * 0.28, -h * 0.04);
            ctx.lineTo(w * 0.3, h * 0.28);
            ctx.quadraticCurveTo(0, h * 0.36, -w * 0.3, h * 0.28);
            ctx.closePath();
          };
          withClip(ctx, sponge, () => {
            ctx.fillStyle = c.pinkSoft;
            ctx.fillRect(-w, -h, w * 2, h * 2);
            ctx.fillStyle = c.butter;
            ctx.fillRect(-w, h * 0.13, w * 2, h * 0.1);
            ctx.fillStyle = c.pinkMid;
            ctx.fillRect(-w, h * 0.21, w * 2, h * 0.14);
          });
          sponge();
          ink(ctx, c.cocoa, lw);
          // Scalloped cream frosting drip on top
          const icing = () => {
            ctx.beginPath();
            ctx.moveTo(-w * 0.29, h * 0.04);
            ctx.quadraticCurveTo(-w * 0.26, -h * 0.24, 0, -h * 0.24);
            ctx.quadraticCurveTo(w * 0.26, -h * 0.24, w * 0.29, h * 0.04);
            ctx.quadraticCurveTo(w * 0.2, h * 0.14, w * 0.12, h * 0.04);
            ctx.quadraticCurveTo(0, h * 0.15, -w * 0.12, h * 0.04);
            ctx.quadraticCurveTo(-w * 0.2, h * 0.14, -w * 0.29, h * 0.04);
            ctx.closePath();
          };
          icing();
          ctx.fillStyle = "#fffefb";
          ctx.fill();
          ink(ctx, c.cocoa, lw * 0.9);
          // Cherry + stem on top
          ctx.beginPath();
          ctx.moveTo(0, -h * 0.34);
          ctx.quadraticCurveTo(w * 0.03, -h * 0.44, w * 0.1, -h * 0.46);
          ink(ctx, c.cocoa, lw * 0.85);
          fillDot(ctx, 0, -h * 0.31, w * 0.1, c.pink);
          ctx.beginPath();
          traceCircle(ctx, 0, -h * 0.31, w * 0.1);
          ink(ctx, c.cocoa, lw * 0.85);
          fillDot(ctx, -w * 0.03, -h * 0.34, w * 0.028, "#ffffff");
          drawTallSparkle(ctx, w * 0.36, -h * 0.28, w * 0.055, w * 0.08, c.pinkMid);
        }
      },
      "retro-camera": {
        name: "pastel camera", group: "fillers", aspect: 1.25, size: 0.2,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.3, h * 0.042);
          // Top shutter button + viewfinder bump
          roundRectPath(ctx, -w * 0.34, -h * 0.44, w * 0.18, h * 0.16, h * 0.05);
          ctx.fillStyle = c.pinkMid;
          ctx.fill();
          ink(ctx, c.cocoa, lw);
          roundRectPath(ctx, -w * 0.1, -h * 0.44, w * 0.28, h * 0.18, h * 0.06);
          ctx.fillStyle = c.pinkSoft;
          ctx.fill();
          ink(ctx, c.cocoa, lw);
          // Main camera body
          const body = () => roundRectPath(ctx, -w * 0.44, -h * 0.32, w * 0.88, h * 0.72, h * 0.14);
          withClip(ctx, body, () => {
            ctx.fillStyle = c.pinkSoft;
            ctx.fillRect(-w, -h, w * 2, h * 2);
            ctx.fillStyle = c.pinkMid;
            ctx.fillRect(-w, h * 0.06, w * 2, h * 0.5);
            ctx.fillStyle = "#fffefb";
            ctx.fillRect(-w, -h * 0.32, w * 2, h * 0.14);
          });
          body();
          ink(ctx, c.cocoa, lw);
          // Flash window + little heart
          roundRectPath(ctx, -w * 0.35, -h * 0.22, w * 0.15, h * 0.13, h * 0.04);
          ctx.fillStyle = c.butter;
          ctx.fill();
          ink(ctx, c.cocoa, lw * 0.75);
          fillDot(ctx, w * 0.31, -h * 0.16, h * 0.055, c.pink);
          // Lens rings
          fillDot(ctx, 0, h * 0.05, h * 0.24, "#fffefb");
          ctx.beginPath();
          traceCircle(ctx, 0, h * 0.05, h * 0.24);
          ink(ctx, c.cocoa, lw);
          fillDot(ctx, 0, h * 0.05, h * 0.15, c.pinkMid);
          ctx.beginPath();
          traceCircle(ctx, 0, h * 0.05, h * 0.15);
          ink(ctx, c.cocoa, lw * 0.8);
          fillDot(ctx, -h * 0.05, 0, h * 0.045, "#ffffff");
        }
      },
      cherries: {
        name: "sweet cherries", group: "fillers", aspect: 1.05, size: 0.17,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.3, w * 0.038);
          // Arched green stems meeting at top
          ctx.beginPath();
          ctx.moveTo(-w * 0.2, h * 0.12);
          ctx.quadraticCurveTo(-w * 0.12, -h * 0.24, 0, -h * 0.42);
          ctx.quadraticCurveTo(w * 0.12, -h * 0.24, w * 0.2, h * 0.12);
          ink(ctx, c.green, lw * 1.45);
          ctx.beginPath();
          ctx.moveTo(-w * 0.2, h * 0.12);
          ctx.quadraticCurveTo(-w * 0.12, -h * 0.24, 0, -h * 0.42);
          ctx.quadraticCurveTo(w * 0.12, -h * 0.24, w * 0.2, h * 0.12);
          ink(ctx, c.cocoa, lw * 0.65);
          // Twin leaves near bottom/sides
          drawTeardrop(ctx, -w * 0.04, -h * 0.36, w * 0.26, w * 0.1, -2.55, c.greenMid, c.cocoa);
          drawTeardrop(ctx, w * 0.04, -h * 0.36, w * 0.26, w * 0.1, -0.55, c.greenMid, c.cocoa);
          // Twin plump cherries
          [[-w * 0.21, h * 0.2], [w * 0.21, h * 0.2]].forEach(([x, y]) => {
            fillDot(ctx, x, y, w * 0.2, c.pink);
            ctx.beginPath();
            traceCircle(ctx, x, y, w * 0.2);
            ink(ctx, c.cocoa, lw);
            fillDot(ctx, x - w * 0.06, y - w * 0.06, w * 0.048, "rgba(255, 255, 255, 0.78)");
          });
        }
      },
      sakura: {
        name: "sakura blossom", group: "fillers", aspect: 1, size: 0.17,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.2, w * 0.028);
          const eachPetal = (fn) => {
            for (let i = 0; i < 5; i++) {
              ctx.save();
              ctx.rotate((i * Math.PI * 2) / 5 - Math.PI / 2);
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.bezierCurveTo(-w * 0.22, -w * 0.14, -w * 0.24, -w * 0.42, -w * 0.05, -w * 0.44);
              ctx.lineTo(0, -w * 0.36);
              ctx.lineTo(w * 0.05, -w * 0.44);
              ctx.bezierCurveTo(w * 0.24, -w * 0.42, w * 0.22, -w * 0.14, 0, 0);
              ctx.closePath();
              fn();
              ctx.restore();
            }
          };
          // Stroke all 5 petals first, then fill on top so no outlines cross inside the blossom
          eachPetal(() => ink(ctx, c.pink, lw * 2));
          eachPetal(() => {
            ctx.fillStyle = c.pinkSoft;
            ctx.fill();
          });
          // Subtle inner petal division ticks radiating neatly from the stamen
          for (let i = 0; i < 5; i++) {
            const a = ((i + 0.5) * Math.PI * 2) / 5 - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * w * 0.11, Math.sin(a) * w * 0.11);
            ctx.lineTo(Math.cos(a) * w * 0.2, Math.sin(a) * w * 0.2);
            ink(ctx, hexToRgba(c.pink, 0.55), Math.max(0.8, lw * 0.6));
          }
          // Buttery cream stamen center
          fillDot(ctx, 0, 0, w * 0.11, c.butter);
          ctx.beginPath();
          traceCircle(ctx, 0, 0, w * 0.11);
          ink(ctx, c.accent, lw * 0.85);
          for (let i = 0; i < 5; i++) {
            const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
            fillDot(ctx, Math.cos(a) * w * 0.145, Math.sin(a) * w * 0.145, w * 0.022, c.pink);
          }
        }
      },
      "bunny-face": {
        name: "kawaii bunny", group: "fillers", aspect: 0.95, size: 0.19,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.3, w * 0.038);
          const outline = c.pink;
          // Tall rounded bunny ears
          [[-w * 0.2, -0.14], [w * 0.2, 0.14]].forEach(([ex, rot]) => {
            ctx.save();
            ctx.translate(ex, -h * 0.2);
            ctx.rotate(rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.13, h * 0.24, 0, 0, Math.PI * 2);
            ctx.fillStyle = "#fffefb";
            ctx.fill();
            ink(ctx, outline, lw);
            ctx.beginPath();
            ctx.ellipse(0, h * 0.02, w * 0.065, h * 0.14, 0, 0, Math.PI * 2);
            ctx.fillStyle = c.pinkSoft;
            ctx.fill();
            ctx.restore();
          });
          // Chubby cream head
          ctx.beginPath();
          ctx.ellipse(0, h * 0.13, w * 0.42, h * 0.31, 0, 0, Math.PI * 2);
          ctx.fillStyle = "#fffefb";
          ctx.fill();
          ink(ctx, outline, lw);
          // Cute tiny pink bow between the ears
          ctx.save();
          ctx.translate(0, -h * 0.12);
          drawBow(ctx, w * 0.38, w * 0.38 / 1.4, c, "satin");
          ctx.restore();
          // Kawaii face: eyes, blush cheeks, tiny w mouth
          [-1, 1].forEach((s) => {
            fillDot(ctx, s * w * 0.15, h * 0.12, w * 0.038, c.cocoa);
            ctx.beginPath();
            ctx.ellipse(s * w * 0.24, h * 0.19, w * 0.07, h * 0.04, 0, 0, Math.PI * 2);
            ctx.fillStyle = hexToRgba(c.pink, 0.42);
            ctx.fill();
          });
          ctx.beginPath();
          ctx.arc(-w * 0.04, h * 0.16, w * 0.04, 0.15, Math.PI - 0.15);
          ctx.arc(w * 0.04, h * 0.16, w * 0.04, 0.15, Math.PI - 0.15);
          ink(ctx, c.cocoa, Math.max(1, w * 0.024));
        }
      },
      "bear-face": {
        name: "cozy teddy bear", group: "fillers", aspect: 1.05, size: 0.19,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.3, w * 0.036);
          // Round bear ears
          [-1, 1].forEach((s) => {
            fillDot(ctx, s * w * 0.29, -h * 0.24, w * 0.14, c.pinkSoft);
            ctx.beginPath();
            traceCircle(ctx, s * w * 0.29, -h * 0.24, w * 0.14);
            ink(ctx, c.cocoa, lw);
            fillDot(ctx, s * w * 0.29, -h * 0.24, w * 0.075, c.cream);
          });
          // Fluffy teddy face
          ctx.beginPath();
          ctx.ellipse(0, h * 0.06, w * 0.41, h * 0.34, 0, 0, Math.PI * 2);
          ctx.fillStyle = c.pinkSoft;
          ctx.fill();
          ink(ctx, c.cocoa, lw);
          // Cream muzzle
          ctx.beginPath();
          ctx.ellipse(0, h * 0.14, w * 0.14, h * 0.1, 0, 0, Math.PI * 2);
          ctx.fillStyle = "#fffefb";
          ctx.fill();
          // Eyes, rosy cheeks, nose + w smile
          [-1, 1].forEach((s) => {
            fillDot(ctx, s * w * 0.16, h * 0.04, w * 0.036, c.cocoa);
            ctx.beginPath();
            ctx.ellipse(s * w * 0.24, h * 0.13, w * 0.068, h * 0.04, 0, 0, Math.PI * 2);
            ctx.fillStyle = hexToRgba(c.pink, 0.48);
            ctx.fill();
          });
          fillDot(ctx, 0, h * 0.11, w * 0.03, c.cocoa);
          ctx.beginPath();
          ctx.arc(-w * 0.036, h * 0.16, w * 0.036, 0.15, Math.PI - 0.15);
          ctx.arc(w * 0.036, h * 0.16, w * 0.036, 0.15, Math.PI - 0.15);
          ink(ctx, c.cocoa, Math.max(1, w * 0.022));
          // Tiny sakura flower perched on right ear
          const fx = w * 0.27;
          const fy = -h * 0.25;
          for (let i = 0; i < 5; i++) {
            const a = (i * Math.PI * 2) / 5;
            fillDot(ctx, fx + Math.cos(a) * w * 0.055, fy + Math.sin(a) * w * 0.055, w * 0.042, c.pink);
          }
          fillDot(ctx, fx, fy, w * 0.03, c.butter);
        }
      },
      cupcake: {
        name: "berry cupcake", group: "fillers", aspect: 0.88, size: 0.19,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.3, w * 0.04);
          // Polka-dot cupcake wrapper
          const cup = () => tracePolygon(ctx, [[-w * 0.32, h * 0.02], [w * 0.32, h * 0.02], [w * 0.23, h * 0.44], [-w * 0.23, h * 0.44]]);
          withClip(ctx, cup, () => fillPolka(ctx, w, h, c.pinkMid, c.cream, w * 0.14, Math.max(1, w * 0.028)));
          cup();
          ink(ctx, c.cocoa, lw);
          // Swirled cream frosting puffs
          const puffs = [[-w * 0.22, -h * 0.04, w * 0.17], [w * 0.22, -h * 0.04, w * 0.17], [0, -h * 0.14, w * 0.24]];
          const frost = () => {
            ctx.beginPath();
            puffs.forEach(([x, y, r]) => traceCircle(ctx, x, y, r));
          };
          frost();
          ink(ctx, c.cocoa, lw * 2);
          frost();
          ctx.fillStyle = "#fffefb";
          ctx.fill();
          // Cherry + little green leaf on top
          drawTeardrop(ctx, w * 0.04, -h * 0.3, w * 0.2, w * 0.08, -0.45, c.greenMid, c.cocoa);
          fillDot(ctx, 0, -h * 0.33, w * 0.11, c.pink);
          ctx.beginPath();
          traceCircle(ctx, 0, -h * 0.33, w * 0.11);
          ink(ctx, c.cocoa, lw * 0.85);
          fillDot(ctx, -w * 0.035, -h * 0.36, w * 0.028, "#ffffff");
        }
      },
      "bow-flower": {
        name: "ribbon tulip", group: "fillers", aspect: 0.82, size: 0.19,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.3, w * 0.038);
          // Cute stem + twin leaves
          ctx.beginPath();
          ctx.moveTo(0, -h * 0.14);
          ctx.lineTo(0, h * 0.42);
          ink(ctx, c.green, lw * 1.6);
          ctx.beginPath();
          ctx.moveTo(0, -h * 0.14);
          ctx.lineTo(0, h * 0.42);
          ink(ctx, c.cocoa, lw * 0.7);
          drawTeardrop(ctx, 0, h * 0.08, w * 0.24, w * 0.09, -2.6, c.greenMid, c.cocoa);
          drawTeardrop(ctx, 0, h * 0.08, w * 0.24, w * 0.09, -0.5, c.greenMid, c.cocoa);
          // Heart-shaped tulip bloom
          traceHeart(ctx, w * 0.26, 0, -h * 0.24);
          ctx.fillStyle = c.pinkMid;
          ctx.fill();
          ink(ctx, c.cocoa, lw);
          // Coquette bow tied around the stem
          ctx.save();
          ctx.translate(0, h * 0.16);
          drawBow(ctx, w * 0.84, w * 0.84 / 1.35, c, "satin");
          ctx.restore();
        }
      },
      "flower-button": {
        name: "flower resin button", group: "fillers", aspect: 1, size: 0.16,
        draw: (ctx, w, h, c) => {
          // Plump 5-petal pastel resin flower button with glossy inner dish & stitch thread
          const traceFlower = () => {
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
              const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
              traceCircle(ctx, Math.cos(a) * w * 0.22, Math.sin(a) * w * 0.22, w * 0.22);
            }
            traceCircle(ctx, 0, 0, w * 0.24);
          };
          traceFlower();
          ink(ctx, c.pink, Math.max(1.2, w * 0.04));
          traceFlower();
          ctx.fillStyle = c.pinkSoft;
          ctx.fill();
          // Recessed center dish + soft highlight arc
          fillDot(ctx, 0, 0, w * 0.19, hexToRgba(c.pink, 0.22));
          ctx.beginPath();
          ctx.arc(0, 0, w * 0.19, -2.5, -0.8);
          ink(ctx, "rgba(255, 255, 255, 0.82)", Math.max(1, w * 0.032));
          // Two buttonholes + stitched pastel thread
          fillDot(ctx, -w * 0.065, 0, w * 0.038, "#fffefb");
          fillDot(ctx, w * 0.065, 0, w * 0.038, "#fffefb");
          ctx.beginPath();
          ctx.moveTo(-w * 0.065, 0);
          ctx.lineTo(w * 0.065, 0);
          ink(ctx, c.pink, Math.max(1.3, w * 0.034));
        }
      },
      "sewn-button": {
        name: "scalloped sewn button", group: "fillers", aspect: 1, size: 0.16,
        draw: (ctx, w, h, c) => {
          // Cream scalloped vintage button with cocoa inner well & cross-stitch thread
          tracePlushScallopCircle(ctx, w * 0.39, 10, w * 0.11);
          ctx.fillStyle = c.cream;
          ctx.fill();
          ink(ctx, hexToRgba(c.cocoaSoft, 0.55), Math.max(1.1, w * 0.026));
          fillDot(ctx, 0, 0, w * 0.26, c.cocoa);
          fillDot(ctx, 0, 0, w * 0.21, c.cocoaSoft);
          const off = w * 0.075;
          [[-off, -off], [off, -off], [-off, off], [off, off]].forEach(([x, y]) => fillDot(ctx, x, y, w * 0.032, "#fffefb"));
          ctx.beginPath();
          ctx.moveTo(-off, -off);
          ctx.lineTo(off, off);
          ctx.moveTo(off, -off);
          ctx.lineTo(-off, off);
          ink(ctx, "#fffefb", Math.max(1.3, w * 0.032));
        }
      },
      butterfly: {
        name: "patchwork butterfly", group: "fillers", aspect: 1.2, size: 0.2,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.2, w * 0.026);
          const upper = (s) => () => {
            ctx.beginPath();
            ctx.moveTo(0, -h * 0.02);
            ctx.bezierCurveTo(s * w * 0.16, -h * 0.52, s * w * 0.54, -h * 0.44, s * w * 0.45, -h * 0.02);
            ctx.bezierCurveTo(s * w * 0.38, h * 0.16, s * w * 0.14, h * 0.12, 0, h * 0.04);
            ctx.closePath();
          };
          const lower = (s) => () => {
            ctx.beginPath();
            ctx.moveTo(0, h * 0.04);
            ctx.bezierCurveTo(s * w * 0.22, h * 0.04, s * w * 0.4, h * 0.26, s * w * 0.24, h * 0.42);
            ctx.bezierCurveTo(s * w * 0.1, h * 0.48, s * w * 0.02, h * 0.28, 0, h * 0.14);
            ctx.closePath();
          };
          [-1, 1].forEach((s) => {
            withClip(ctx, lower(s), () => fillPolka(ctx, w, h, c.greenSoft, c.green, w * 0.1, Math.max(1, w * 0.02)));
            lower(s)();
            ink(ctx, c.cocoa, lw);
            withClip(ctx, upper(s), () => fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.46), hexToRgba(c.pink, 0.34), Math.max(2, w * 0.065)));
            upper(s)();
            ink(ctx, c.cocoa, lw);
            // Tiny antennae
            ctx.beginPath();
            ctx.moveTo(s * w * 0.02, -h * 0.16);
            ctx.quadraticCurveTo(s * w * 0.09, -h * 0.36, s * w * 0.17, -h * 0.38);
            ink(ctx, c.cocoa, Math.max(1, w * 0.02));
            fillDot(ctx, s * w * 0.17, -h * 0.38, w * 0.024, c.cocoa);
          });
          // Cozy cocoa body
          ctx.beginPath();
          ctx.ellipse(0, h * 0.04, w * 0.048, h * 0.24, 0, 0, Math.PI * 2);
          ctx.fillStyle = c.cocoa;
          ctx.fill();
        }
      },

      // ----- pixel cute (crisp kawaii pastel pixel stickers, no white outline) -----
      "pixel-hearts": {
        name: "pixel twin hearts", group: "pixel", aspect: 1.35, size: 0.18,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_HEARTS, w, h, c, (ch) =>
          ch === "o" ? c.cocoa : ch === "h" ? "#ffffff" : ch === "#" ? c.pinkMid : ch === "2" ? c.greenSoft : null
        )
      },
      "pixel-wings": {
        name: "pixel angel wings", group: "pixel", aspect: 1.75, size: 0.25,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_WINGS, w, h, c, (ch) =>
          ch === "o" ? c.pink : ch === "#" ? "#fffefb" : null
        )
      },
      "pixel-envelope": {
        name: "pixel love letter", group: "pixel", aspect: 1.35, size: 0.19,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_ENVELOPE, w, h, c, (ch) =>
          ch === "o" ? c.cocoa : ch === "#" ? "#fffefb" : ch === "a" ? c.pink : null
        )
      },
      "pixel-crown": {
        name: "pixel crown", group: "pixel", aspect: 1.5, size: 0.18,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_CROWN, w, h, c, (ch) =>
          ch === "o" ? c.cocoa : ch === "#" ? c.accentSoft : ch === "a" ? c.pink : null
        )
      },
      "pixel-bow": {
        name: "pixel ribbon bow", group: "pixel", aspect: 1.4, size: 0.19,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_BOW, w, h, c, (ch) =>
          ch === "o" ? c.cocoa : ch === "#" ? c.pinkSoft : ch === "a" ? c.pink : ch === "h" ? "#ffffff" : null
        )
      },
      "pixel-sakura": {
        name: "pixel sakura", group: "pixel", aspect: 1.25, size: 0.17,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_SAKURA, w, h, c, (ch) =>
          ch === "o" ? c.pink : ch === "#" ? c.pinkSoft : ch === "a" ? c.accent : null
        )
      },
      "pixel-boba": {
        name: "pixel iced drink", group: "pixel", aspect: 0.92, size: 0.19,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_BOBA, w, h, c, (ch) =>
          ch === "o" ? c.cocoa : ch === "h" ? "#fffefb" : ch === "#" ? c.pinkSoft : ch === "a" ? c.pink : null
        )
      },
      "pixel-gift": {
        name: "pixel gift box", group: "pixel", aspect: 1.05, size: 0.18,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_GIFT, w, h, c, (ch) =>
          ch === "o" ? c.cocoa : ch === "#" ? c.accentSoft : ch === "a" ? c.pink : ch === "h" ? "#ffffff" : null
        )
      },
      "pixel-cake": {
        name: "pixel cake slice", group: "pixel", aspect: 1.1, size: 0.18,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_CAKE, w, h, c, (ch) =>
          ch === "o" ? c.cocoa : ch === "h" ? "#fffefb" : ch === "#" ? c.pinkSoft : ch === "a" ? c.pink : null
        )
      },
      "pixel-ghost": {
        name: "pixel cute ghost", group: "pixel", aspect: 1.05, size: 0.18,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_GHOST, w, h, c, (ch) =>
          ch === "o" ? c.cocoa : ch === "#" ? "#fffefb" : ch === "a" ? c.pink : null
        )
      },
      "pixel-cat": {
        name: "pixel kitty", group: "pixel", aspect: 1.08, size: 0.19,
        draw: (ctx, w, h, c) => drawPixelSticker(ctx, PIXEL_CAT, w, h, c, (ch) =>
          ch === "o" ? c.cocoa : ch === "#" ? "#fffefb" : ch === "a" ? c.pink : ch === "y" ? c.accent : null
        )
      },
      "pixel-speech-cute": {
        name: "pixel CUTE bubble", group: "pixel", aspect: 1.5, size: 0.22,
        draw: (ctx, w, h, c) => drawPixelBubble(ctx, w, h, c, "CUTE", c.cream, c.pink)
      },
      "pixel-speech-hi": {
        name: "pixel Hi! bubble", group: "pixel", aspect: 1.45, size: 0.21,
        draw: (ctx, w, h, c) => drawPixelBubble(ctx, w, h, c, "Hi!", c.pinkSoft, c.cocoa)
      },
      "pixel-speech-love": {
        name: "pixel LOVE bubble", group: "pixel", aspect: 1.5, size: 0.22,
        draw: (ctx, w, h, c) => drawPixelBubble(ctx, w, h, c, "LOVE", c.greenSoft, c.cocoa)
      },

      // ----- secret gothic / werewolf / romantasy shapes (unlocked via Blood Moon ☾) -----
      "wolf-moon": {
        name: "werewolf & blood moon", group: "gothic", aspect: 1, size: 0.26,
        draw: (ctx, w, h, c) => {
          const R = w * 0.41;
          // Glowing crimson/gold full moon disc with delicate crater & misty ring
          ctx.beginPath();
          traceCircle(ctx, 0, -h * 0.02, R);
          ctx.fillStyle = c.pink;
          ctx.fill();
          ctx.beginPath();
          traceCircle(ctx, 0, -h * 0.02, R);
          ink(ctx, c.gold, Math.max(1.2, w * 0.022));
          fillDot(ctx, -w * 0.14, -h * 0.16, w * 0.08, hexToRgba(c.cream, 0.2));
          fillDot(ctx, w * 0.18, -h * 0.1, w * 0.055, hexToRgba(c.cream, 0.18));
          // Howling werewolf silhouette perched on a craggy ridge inside the moon
          withClip(ctx, () => {
            ctx.beginPath();
            traceCircle(ctx, 0, -h * 0.02, R);
          }, () => {
            ctx.beginPath();
            ctx.moveTo(-w * 0.45, h * 0.42);
            ctx.lineTo(-w * 0.45, h * 0.22);
            ctx.quadraticCurveTo(-w * 0.22, h * 0.14, -w * 0.08, h * 0.18);
            // Wolf back & haunches rising to howling head
            ctx.bezierCurveTo(-w * 0.06, h * 0.02, -w * 0.02, -h * 0.08, w * 0.04, -h * 0.15);
            // Pointed wolf ears
            ctx.lineTo(w * 0.04, -h * 0.24);
            ctx.lineTo(w * 0.09, -h * 0.18);
            ctx.lineTo(w * 0.12, -h * 0.26);
            ctx.lineTo(w * 0.15, -h * 0.17);
            // Upward-tilted howling muzzle
            ctx.lineTo(w * 0.26, -h * 0.28);
            ctx.lineTo(w * 0.28, -h * 0.23);
            ctx.lineTo(w * 0.2, -h * 0.13);
            // Open lower jaw + furry ruff chest
            ctx.lineTo(w * 0.25, -h * 0.11);
            ctx.lineTo(w * 0.16, -h * 0.04);
            ctx.quadraticCurveTo(w * 0.18, h * 0.08, w * 0.14, h * 0.18);
            ctx.quadraticCurveTo(w * 0.28, h * 0.18, w * 0.46, h * 0.28);
            ctx.lineTo(w * 0.46, h * 0.44);
            ctx.closePath();
            ctx.fillStyle = c.cocoa;
            ctx.fill();
          });
          // Delicate moonlit stars around the halo
          drawTallSparkle(ctx, -w * 0.36, -h * 0.34, w * 0.06, w * 0.09, c.gold);
          drawTallSparkle(ctx, w * 0.38, -h * 0.3, w * 0.045, w * 0.068, c.cream);
          fillDot(ctx, -w * 0.24, -h * 0.42, w * 0.022, c.gold);
        }
      },
      "gothic-rose": {
        name: "thorned velvet rose", group: "gothic", aspect: 0.9, size: 0.22,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.2, w * 0.032);
          // Curling thorny stem
          const stem = sampleBezierChain([[0, -h * 0.02, -w * 0.12, h * 0.16, w * 0.1, h * 0.32, -w * 0.04, h * 0.45]], 20);
          drawCalligraphyStroke(ctx, stem, w * 0.036, c.cocoa, { minFrac: 0.55 });
          // Little thorns along stem
          [[-w * 0.04, h * 0.14, -2.5], [w * 0.04, h * 0.28, -0.5]].forEach(([tx, ty, ang]) => {
            drawTeardrop(ctx, tx, ty, w * 0.11, w * 0.035, ang, c.cocoa);
          });
          // Dark gothic leaves
          drawTeardrop(ctx, -w * 0.03, h * 0.18, w * 0.28, w * 0.1, -2.65, c.green, c.cocoa);
          drawTeardrop(ctx, w * 0.03, h * 0.24, w * 0.26, w * 0.095, -0.45, c.green, c.cocoa);
          // Layered velvet rose petals: stroke full outer rosette first, then fill cleanly
          const cy = -h * 0.16;
          const traceOuterRose = () => {
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const a = (i / 6) * Math.PI * 2;
              traceCircle(ctx, Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.14, w * 0.19);
            }
          };
          traceOuterRose();
          ink(ctx, c.cocoa, lw * 1.75);
          traceOuterRose();
          ctx.fillStyle = c.pink;
          ctx.fill();
          // Inner deeper rose spiral
          fillDot(ctx, 0, cy, w * 0.2, c.accent);
          ctx.beginPath();
          traceCircle(ctx, 0, cy, w * 0.2);
          ink(ctx, c.cocoa, lw * 0.85);
          const swirl = [];
          for (let i = 0; i <= 60; i++) {
            const t = i / 60;
            const a = t * Math.PI * 4.2;
            const r = t * w * 0.16;
            swirl.push([Math.cos(a) * r, cy + Math.sin(a) * r]);
          }
          strokePolyline(ctx, swirl);
          ink(ctx, hexToRgba(c.cream, 0.72), Math.max(1, w * 0.022));
          drawTallSparkle(ctx, w * 0.34, -h * 0.34, w * 0.055, w * 0.08, c.gold);
        }
      },
      "romantasy-dagger": {
        name: "jeweled dagger & rose", group: "gothic", aspect: 0.72, size: 0.27,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.1, w * 0.028);
          // Gleaming silver/parchment double-edged blade
          const blade = () => tracePolygon(ctx, [
            [0, h * 0.46],
            [-w * 0.13, -h * 0.08],
            [0, -h * 0.12],
            [w * 0.13, -h * 0.08]
          ]);
          blade();
          ctx.fillStyle = c.cream;
          ctx.fill();
          // Darker steel half-facet down right side
          tracePolygon(ctx, [[0, h * 0.46], [0, -h * 0.12], [w * 0.13, -h * 0.08]]);
          ctx.fillStyle = hexToRgba(c.cocoaSoft, 0.32);
          ctx.fill();
          blade();
          ink(ctx, c.cocoa, lw);
          // Ornate gilded curved crossguard
          ctx.beginPath();
          ctx.moveTo(-w * 0.38, -h * 0.14);
          ctx.quadraticCurveTo(0, -h * 0.02, w * 0.38, -h * 0.14);
          ctx.quadraticCurveTo(0, -h * 0.18, -w * 0.38, -h * 0.14);
          ctx.closePath();
          ctx.fillStyle = c.gold;
          ctx.fill();
          ink(ctx, c.cocoa, lw);
          // Wrapped velvet grip + gilded ruby pommel
          roundRectPath(ctx, -w * 0.065, -h * 0.36, w * 0.13, h * 0.24, w * 0.04);
          ctx.fillStyle = c.pink;
          ctx.fill();
          ink(ctx, c.cocoa, lw);
          fillDot(ctx, 0, -h * 0.4, w * 0.095, c.gold);
          ctx.beginPath();
          traceCircle(ctx, 0, -h * 0.4, w * 0.095);
          ink(ctx, c.cocoa, lw);
          fillDot(ctx, 0, -h * 0.4, w * 0.048, c.accent);
          // Tiny romantasy vine + crimson rose entwining the blade
          const vine = sampleBezierChain([
            [-w * 0.18, h * 0.04, w * 0.26, h * 0.1, -w * 0.24, h * 0.24, w * 0.16, h * 0.32]
          ], 22);
          drawCalligraphyStroke(ctx, vine, w * 0.028, c.green, { minFrac: 0.4 });
          fillDot(ctx, -w * 0.14, h * 0.06, w * 0.11, c.pink);
          ctx.beginPath();
          traceCircle(ctx, -w * 0.14, h * 0.06, w * 0.11);
          ink(ctx, c.cocoa, lw * 0.85);
          fillDot(ctx, -w * 0.14, h * 0.06, w * 0.05, c.accent);
          drawTallSparkle(ctx, w * 0.3, -h * 0.3, w * 0.06, w * 0.09, c.gold);
        }
      },
      "gothic-bats": {
        name: "midnight bat trio", group: "gothic", aspect: 1.55, size: 0.24,
        draw: (ctx, w, h, c) => {
          const drawBat = (cx, cy, s, rot, fillCol) => {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(rot);
            ctx.beginPath();
            // Center head + twin pointed ears
            ctx.moveTo(0, -s * 0.2);
            ctx.lineTo(s * 0.1, -s * 0.42);
            ctx.lineTo(s * 0.18, -s * 0.22);
            // Right scalloped bat wing
            ctx.bezierCurveTo(s * 0.42, -s * 0.56, s * 0.84, -s * 0.42, s, -s * 0.08);
            ctx.quadraticCurveTo(s * 0.72, -s * 0.04, s * 0.62, s * 0.22);
            ctx.quadraticCurveTo(s * 0.42, s * 0.04, s * 0.26, s * 0.26);
            ctx.quadraticCurveTo(s * 0.1, s * 0.14, 0, s * 0.36);
            // Left scalloped bat wing
            ctx.quadraticCurveTo(-s * 0.1, s * 0.14, -s * 0.26, s * 0.26);
            ctx.quadraticCurveTo(-s * 0.42, s * 0.04, -s * 0.62, s * 0.22);
            ctx.quadraticCurveTo(-s * 0.72, -s * 0.04, -s, -s * 0.08);
            ctx.bezierCurveTo(-s * 0.84, -s * 0.42, -s * 0.42, -s * 0.56, -s * 0.18, -s * 0.22);
            ctx.lineTo(-s * 0.1, -s * 0.42);
            ctx.closePath();
            ctx.fillStyle = fillCol;
            ctx.fill();
            ink(ctx, c.gold, Math.max(0.8, s * 0.045));
            ctx.restore();
          };
          drawBat(-w * 0.24, -h * 0.16, w * 0.22, -0.18, c.cocoa);
          drawBat(w * 0.24, -h * 0.08, w * 0.19, 0.22, c.pink);
          drawBat(0, h * 0.2, w * 0.25, -0.06, c.cocoa);
          drawTallSparkle(ctx, 0, -h * 0.32, w * 0.055, w * 0.085, c.gold);
          drawTallSparkle(ctx, -w * 0.38, h * 0.22, w * 0.038, w * 0.055, c.pink);
        }
      },
      "wolf-claws": {
        name: "werewolf claw marks", group: "gothic", aspect: 1.15, size: 0.22,
        draw: (ctx, w, h, c) => {
          const slashes = [
            [[-w * 0.36, -h * 0.34, -w * 0.12, -h * 0.18, w * 0.1, h * 0.06, w * 0.28, h * 0.38], 0.062],
            [[-w * 0.14, -h * 0.42, w * 0.06, -h * 0.2, w * 0.24, h * 0.02, w * 0.4, h * 0.3], 0.072],
            [[-w * 0.42, -h * 0.08, -w * 0.22, h * 0.08, -w * 0.04, h * 0.24, w * 0.1, h * 0.44], 0.052]
          ];
          slashes.forEach(([seg, wid]) => {
            const pts = sampleBezierChain([seg], 24);
            drawCalligraphyStroke(ctx, pts, w * wid, c.pink, {
              minFrac: 0.04,
              profile: (t) => Math.sin(t * Math.PI) * (1.15 - 0.55 * t)
            });
          });
          drawTallSparkle(ctx, w * 0.32, -h * 0.32, w * 0.05, w * 0.075, c.gold);
        }
      },
      "moon-phases": {
        name: "lunar phase swash", group: "gothic", aspect: 3.4, size: 0.42,
        draw: (ctx, w, h, c) => {
          // Slender gold connecting filigree line
          ctx.beginPath();
          ctx.moveTo(-w * 0.44, 0);
          ctx.lineTo(w * 0.44, 0);
          ink(ctx, c.gold, Math.max(1.1, h * 0.032));
          const r = h * 0.22;
          // Full moon in center
          fillDot(ctx, 0, 0, r * 1.18, c.gold);
          ctx.beginPath();
          traceCircle(ctx, 0, 0, r * 1.18);
          ink(ctx, c.cocoa, Math.max(1, h * 0.024));
          drawTallSparkle(ctx, 0, 0, r * 0.55, r * 0.78, c.cream);
          // Waxing & waning crescents flanking the full moon
          const drawMoonPhase = (cx, shiftX, rad) => {
            ctx.save();
            ctx.beginPath();
            traceCircle(ctx, cx, 0, rad);
            ctx.fillStyle = c.cocoa;
            ctx.fill();
            ctx.clip();
            ctx.beginPath();
            ctx.rect(cx - rad * 2, -rad * 2, rad * 4, rad * 4);
            traceCircle(ctx, cx + shiftX, 0, rad * 0.92);
            ctx.clip("evenodd");
            ctx.fillStyle = c.gold;
            ctx.fillRect(cx - rad * 2, -rad * 2, rad * 4, rad * 4);
            ctx.restore();
            ctx.beginPath();
            traceCircle(ctx, cx, 0, rad);
            ink(ctx, c.gold, Math.max(0.9, h * 0.022));
          };
          drawMoonPhase(-w * 0.2, -r * 0.48, r * 0.92);
          drawMoonPhase(w * 0.2, r * 0.48, r * 0.92);
          drawMoonPhase(-w * 0.36, -r * 0.22, r * 0.72);
          drawMoonPhase(w * 0.36, r * 0.22, r * 0.72);
          drawTallSparkle(ctx, -w * 0.46, 0, h * 0.08, h * 0.12, c.pink);
          drawTallSparkle(ctx, w * 0.46, 0, h * 0.08, h * 0.12, c.pink);
          fillDot(ctx, -w * 0.1, -h * 0.28, h * 0.036, c.pink);
          fillDot(ctx, w * 0.1, h * 0.28, h * 0.036, c.pink);
        }
      },
      spellbook: {
        name: "romantasy grimoire", group: "gothic", aspect: 0.86, size: 0.22,
        draw: (ctx, w, h, c) => {
          const lw = Math.max(1.2, w * 0.032);
          const bw = w * 0.78;
          const bh = h * 0.84;
          // Trailing velvet ribbon bookmark
          tracePolygon(ctx, [[w * 0.08, bh * 0.36], [w * 0.2, bh * 0.36], [w * 0.2, h * 0.48], [w * 0.14, h * 0.41], [w * 0.08, h * 0.48]]);
          ctx.fillStyle = c.pink;
          ctx.fill();
          ink(ctx, c.cocoa, lw * 0.8);
          // Cream page edges peeking at bottom/right
          roundRectPath(ctx, -bw / 2 + w * 0.06, -bh / 2 + h * 0.04, bw, bh, w * 0.06);
          ctx.fillStyle = c.cream;
          ctx.fill();
          ink(ctx, c.cocoa, lw);
          // Hardcover crimson/plum book cover
          roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, w * 0.06);
          ctx.fillStyle = c.cocoa;
          ctx.fill();
          ink(ctx, c.gold, lw);
          // Spine band & gilded inner cover frame
          ctx.fillStyle = c.pink;
          ctx.fillRect(-bw / 2, -bh / 2 + h * 0.02, bw * 0.16, bh - h * 0.04);
          ctx.strokeStyle = c.gold;
          ctx.lineWidth = Math.max(1, w * 0.02);
          ctx.strokeRect(-bw / 2 + bw * 0.22, -bh / 2 + bh * 0.1, bw * 0.68, bh * 0.8);
          // Gilded crescent moon & sparkle emblem on cover
          const cx = w * 0.06;
          const cy = -h * 0.02;
          ctx.save();
          ctx.beginPath();
          traceCircle(ctx, cx, cy, w * 0.14);
          ctx.clip();
          ctx.beginPath();
          ctx.rect(-w, -h, w * 2, h * 2);
          traceCircle(ctx, cx + w * 0.06, cy - h * 0.03, w * 0.12);
          ctx.clip("evenodd");
          ctx.fillStyle = c.gold;
          ctx.fillRect(-w, -h, w * 2, h * 2);
          ctx.restore();
          drawTallSparkle(ctx, cx + w * 0.08, cy - h * 0.04, w * 0.055, w * 0.08, c.cream);
        }
      },
      "gothic-frame": {
        name: "gothic arch frame", group: "gothic", aspect: 0.78, size: 0.36,
        hole: (fx, fy) => Math.abs(fx) < 0.33 && fy > -0.28 && fy < 0.37,
        draw: (ctx, w, h, c) => {
          // Pointed cathedral gothic window arch with filigree & crescent crest
          const traceArch = (insetX, insetY) => {
            const aw = w * (0.44 - insetX);
            const topY = -h * (0.45 - insetY);
            const springY = -h * (0.06 - insetY * 0.4);
            const botY = h * (0.44 - insetY);
            ctx.moveTo(0, topY);
            ctx.quadraticCurveTo(aw * 0.92, topY + (springY - topY) * 0.35, aw, springY);
            ctx.lineTo(aw, botY);
            ctx.lineTo(-aw, botY);
            ctx.lineTo(-aw, springY);
            ctx.quadraticCurveTo(-aw * 0.92, topY + (springY - topY) * 0.35, 0, topY);
            ctx.closePath();
          };
          const ring = () => {
            ctx.beginPath();
            traceArch(0, 0);
            traceArch(0.095, 0.075);
          };
          withClip(ctx, ring, () => {
            ctx.fillStyle = c.cocoa;
            ctx.fillRect(-w, -h, w * 2, h * 2);
            // Subtle rose-velvet filigree wash inside border
            fillPolka(ctx, w, h, c.cocoa, hexToRgba(c.pink, 0.45), w * 0.08, w * 0.015);
          }, "evenodd");
          // Double gilded gothic arch trim
          ctx.beginPath();
          traceArch(0, 0);
          ink(ctx, c.gold, Math.max(1.4, w * 0.022));
          ctx.beginPath();
          traceArch(0.095, 0.075);
          ink(ctx, c.gold, Math.max(1.1, w * 0.016));
          ctx.beginPath();
          traceArch(0.048, 0.038);
          ctx.setLineDash([w * 0.025, w * 0.02]);
          ink(ctx, hexToRgba(c.pink, 0.85), Math.max(0.9, w * 0.012));
          ctx.setLineDash([]);
          // Crescent moon + crimson gem crowning the pointed peak
          fillDot(ctx, 0, -h * 0.42, w * 0.075, c.pink);
          ctx.beginPath();
          traceCircle(ctx, 0, -h * 0.42, w * 0.075);
          ink(ctx, c.gold, Math.max(1, w * 0.015));
          drawTallSparkle(ctx, 0, -h * 0.42, w * 0.042, w * 0.06, c.cream);
          // Tiny corner roses at bottom
          [-w * 0.38, w * 0.38].forEach((rx) => {
            fillDot(ctx, rx, h * 0.4, w * 0.052, c.pink);
            ctx.beginPath();
            traceCircle(ctx, rx, h * 0.4, w * 0.052);
            ink(ctx, c.gold, Math.max(0.9, w * 0.014));
          });
        }
      },

      // ----- words & bubbles -----
      "speech-heart": {
        name: "speech bubble ♡", group: "words", aspect: 1.35, size: 0.2,
        draw: (ctx, w, h, c) => {
          ctx.save();
          ctx.scale(0.92, 0.92);
          const trace = () => traceSpeechBox(ctx, -w * 0.46, -h * 0.44, w * 0.92, h * 0.66, h * 0.2, -w * 0.26, -w * 0.06, -w * 0.3, h * 0.46);
          withClip(ctx, trace, () => fillGingham(ctx, w, h, c.cream, hexToRgba(c.pink, 0.22), hexToRgba(c.pink, 0.16), w * 0.04));
          trace();
          ctx.lineWidth = Math.max(1.2, w * 0.022);
          ctx.lineJoin = "round";
          ctx.strokeStyle = c.cocoa;
          ctx.stroke();
          const hs = h * 0.2;
          withClip(ctx, () => traceHeart(ctx, hs, 0, -h * 0.1), () => fillPolka(ctx, w, h, c.pink, c.pinkSoft, h * 0.1, h * 0.02));
          traceHeart(ctx, hs, 0, -h * 0.1);
          ink(ctx, c.pink, Math.max(1, w * 0.012));
          ctx.restore();
          emphasisMarks(ctx, w * 0.42, -h * 0.34, h * 0.16, c.accent, Math.max(1, w * 0.02));
        }
      },
      "speech-yay": {
        name: "yay! bubble", group: "words", aspect: 1.4, size: 0.2,
        draw: (ctx, w, h, c) => {
          ctx.save();
          ctx.scale(0.92, 0.92);
          const trace = () => traceSpeechOval(ctx, 0, -h * 0.08, w * 0.45, h * 0.35, Math.PI / 3, 0.2, w * 0.3, h * 0.46);
          withClip(ctx, trace, () => fillPolka(ctx, w, h, c.accentSoft, hexToRgba("#ffffff", 0.7), w * 0.07, w * 0.014));
          trace();
          ctx.lineWidth = Math.max(1.2, w * 0.022);
          ctx.lineJoin = "round";
          ctx.strokeStyle = c.cocoa;
          ctx.stroke();
          ctx.font = `700 ${Math.round(h * 0.42)}px ${BEAD_FONT}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.lineJoin = "round";
          ctx.fillStyle = c.accent;
          ctx.fillText("yay!", 0, -h * 0.06);
          ctx.restore();
          emphasisMarks(ctx, -w * 0.42, -h * 0.36, h * 0.16, c.pink, Math.max(1, w * 0.02), -1);
        }
      },
      "word-xoxo": {
        name: "xoxo", group: "words", aspect: 2.3, size: 0.24,
        draw: (ctx, w, h, c) => drawWordSticker(ctx, w, h, c, "xoxo", c.pink)
      },
      "word-merry": {
        name: "merry xmas!", group: "words", aspect: 3.6, size: 0.4,
        draw: (ctx, w, h, c) => drawWordSticker(ctx, w, h, c, "merry xmas!", c.accent)
      },
      "word-cute": {
        name: "cute!", group: "words", aspect: 2.3, size: 0.24,
        draw: (ctx, w, h, c) => drawWordSticker(ctx, w, h, c, "cute!", c.green)
      },
      "word-love": {
        name: "love you", group: "words", aspect: 3.1, size: 0.34,
        draw: (ctx, w, h, c) => drawWordSticker(ctx, w, h, c, "love you", c.pink)
      }
    };

    // Tray sections (shapes without a group default to "cute basics")
    const SHAPE_GROUPS = [
      ["gothic", "moonlit romantasy ☾"],
      ["basics", "stars, hearts & bows"],
      ["paper", "washi & paper"],
      ["swashes", "swashes & doodles"],
      ["frames", "frames & clips"],
      ["fillers", "kawaii & cute fillers"],
      ["pixel", "pixel cute"],
      ["christmas", "christmas"],
      ["words", "words & bubbles"]
    ];
    ["gingham-washi", "polka-washi", "clear-washi", "clear-washi-green", "torn-notebook", "torn-polka-page", "torn-polka-scrap", "torn-gingham-scrap", "torn-bow-scrap", "torn-cocoa-scrap", "torn-plaid-scrap", "scallop-strip"]
      .forEach((k) => (SCRAP_SHAPES[k].group = "paper"));
    ["glitch-arrow-left", "glitch-arrow-right"].forEach((k) => (SCRAP_SHAPES[k].group = "swashes"));
    ["pixel-heart"].forEach((k) => (SCRAP_SHAPES[k].group = "pixel"));

    // Alphabet beads: flat white "marshmallow" bead, one soft rim, letter in theme accent
    const BEAD_ASPECT = 1.08;
    const BEAD_FONT = '"Gaegu", "Varela Round", "Arial Rounded MT Bold", "Nunito", sans-serif';
    const drawBead = (ctx, w, h, c, letter) => {
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.47, h * 0.47, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#fffefb";
      ctx.fill();
      ctx.lineWidth = Math.max(1, h * 0.05);
      ctx.strokeStyle = "rgba(150, 119, 100, 0.28)";
      ctx.stroke();
      ctx.fillStyle = c.accent;
      ctx.font = `700 ${Math.round(h * 0.66)}px ${BEAD_FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(letter, 0, h * 0.04);
    };

    const getItemAspect = (stk) => {
      if (stk.kind === "shape") return (SCRAP_SHAPES[stk.shape] || { aspect: 1 }).aspect;
      if (stk.kind === "bead") return BEAD_ASPECT;
      return stk.img && stk.img.width && stk.img.height ? stk.img.width / stk.img.height : 1;
    };

    const getStickerDrawBox = (stk, w, h) => {
      const baseBox = stk.size * Math.min(w, h);
      const aspect = getItemAspect(stk);
      return {
        cx: stk.x * w,
        cy: stk.y * h,
        dw: aspect >= 1 ? baseBox : baseBox * aspect,
        dh: aspect >= 1 ? baseBox / aspect : baseBox
      };
    };

    // On-canvas handle geometry (sized in CSS pixels so they stay finger-friendly)
    const getCssScale = () => wpCanvas.width / (wpCanvas.clientWidth || wpCanvas.width);
    const getHandleGeom = (box, w, h) => {
      const k = getCssScale();
      const pad = Math.max(12, Math.round(Math.min(w, h) * 0.012));
      const r = Math.max(10, 7 * k);
      return {
        pad,
        r,
        hitR: Math.max(r * 1.6, 18 * k),
        corner: { x: box.dw / 2 + pad, y: box.dh / 2 + pad },
        close: { x: -(box.dw / 2 + pad), y: -(box.dh / 2 + pad) },
        rotate: { x: 0, y: -(box.dh / 2 + pad + 24 * k) }
      };
    };

    const drawItemArt = (ctx, stk, dw, dh, pal) => {
      if (stk.kind === "shape") {
        const def = SCRAP_SHAPES[stk.shape];
        if (def) def.draw(ctx, dw, dh, shapeColors(pal));
        return;
      }
      if (stk.kind === "bead") {
        drawBead(ctx, dw, dh, shapeColors(pal), stk.letter);
      }
    };

    const drawPlacedSticker = (ctx, stk, w, h, pal, isSelected, forExport) => {
      const isVector = stk.kind === "shape" || stk.kind === "bead";
      if (!isVector && !stk.img) return;
      const box = getStickerDrawBox(stk, w, h);
      const { cx, cy, dw, dh } = box;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(stk.rot || 0);

      if (isVector) {
        // Flat scrapbook paper: no drop shadow
        ctx.save();
        drawItemArt(ctx, stk, dw, dh, pal);
        ctx.restore();
      } else {
        // Photo/character stickers sit flat (no drop shadow)
        ctx.drawImage(stk.img, -dw / 2, -dh / 2, dw, dh);
      }

      if (isSelected && !forExport) {
        const g = getHandleGeom(box, w, h);
        const k = getCssScale();
        roundRectPath(ctx, -dw / 2 - g.pad, -dh / 2 - g.pad, dw + g.pad * 2, dh + g.pad * 2, 18);
        ctx.lineWidth = Math.max(3, 1.6 * k);
        ctx.setLineDash([5 * k, 4 * k]);
        ctx.strokeStyle = pal.accent;
        ctx.stroke();
        ctx.setLineDash([]);

        // Rotate handle stem + knob
        ctx.beginPath();
        ctx.moveTo(0, -dh / 2 - g.pad);
        ctx.lineTo(g.rotate.x, g.rotate.y + g.r);
        ctx.lineWidth = Math.max(2, 1.4 * k);
        ctx.strokeStyle = pal.accent;
        ctx.stroke();

        const knob = (x, y) => {
          ctx.beginPath();
          ctx.arc(x, y, g.r, 0, Math.PI * 2);
          ctx.fillStyle = pal.accent;
          ctx.fill();
          ctx.lineWidth = Math.max(2, 1.5 * k);
          ctx.strokeStyle = "#fffdf6";
          ctx.stroke();
        };
        knob(g.rotate.x, g.rotate.y);
        ctx.beginPath();
        ctx.arc(g.rotate.x, g.rotate.y, g.r * 0.5, -Math.PI * 0.9, Math.PI * 0.55);
        ctx.lineWidth = Math.max(1.5, 1.1 * k);
        ctx.strokeStyle = "#fffdf6";
        ctx.stroke();

        knob(g.corner.x, g.corner.y);

        // Remove (×) button on the top-left corner
        ctx.beginPath();
        ctx.arc(g.close.x, g.close.y, g.r * 1.15, 0, Math.PI * 2);
        ctx.fillStyle = pal.cocoa || "#6b4e3d";
        ctx.fill();
        ctx.lineWidth = Math.max(2, 1.5 * k);
        ctx.strokeStyle = "#fffdf6";
        ctx.stroke();
        const xr = g.r * 0.45;
        ctx.beginPath();
        ctx.moveTo(g.close.x - xr, g.close.y - xr);
        ctx.lineTo(g.close.x + xr, g.close.y + xr);
        ctx.moveTo(g.close.x + xr, g.close.y - xr);
        ctx.lineTo(g.close.x - xr, g.close.y + xr);
        ctx.lineCap = "round";
        ctx.lineWidth = Math.max(2.5, 1.6 * k);
        ctx.strokeStyle = "#fffdf6";
        ctx.stroke();
      }
      ctx.restore();
    };

    const MARK_GLYPHS = { heart: "♥", star: "★", flower: "✿", dot: "●" };
    const markColor = (icon, pal) =>
      icon === "heart" ? pal.pink : icon === "flower" ? pal.limeDeep : pal.accent;

    // The card adapts as it shrinks: full card → medium (no sub-labels / footer) → compact mini grid
    const drawCalendarCard = (ctx, x, y, w, h, year, monthIdx, pal, s = 1, forExport = false) => {
      const k = s;
      const tier = s >= 0.8 ? "full" : s >= 0.6 ? "medium" : "compact";
      const compact = tier === "compact";
      const R = Math.max(16, Math.round(38 * k));
      const px = (v, min = 1) => Math.max(min, Math.round(v * k));

      roundRectPath(ctx, x, y, w, h, R);
      ctx.fillStyle = pal.cream;
      ctx.fill();

      ctx.save();
      roundRectPath(ctx, x, y, w, h, R);
      ctx.clip();

      const headerH = Math.round(h * (compact ? 0.19 : 0.17));
      ctx.fillStyle = pal.ginghamBase;
      ctx.fillRect(x, y, w, headerH);
      ctx.fillStyle = pal.ginghamStripe;
      const gStep = px(28, 10);
      for (let gx = x; gx < x + w; gx += gStep * 2) ctx.fillRect(gx, y, gStep, headerH);
      for (let gy = y; gy < y + headerH; gy += gStep * 2) ctx.fillRect(x, gy, w, gStep);

      ctx.fillStyle = pal.ginghamBase;
      const scStep = px(36, 14);
      const scR = px(16, 6);
      for (let sx = x + scStep / 2; sx < x + w + scStep / 2; sx += scStep) {
        ctx.beginPath();
        ctx.arc(sx, y + headerH, scR, 0, Math.PI);
        ctx.fill();
      }

      const titleText = `${MONTH_NAMES[monthIdx]} ${year}`;
      ctx.font = `700 ${Math.round(w * (compact ? 0.075 : 0.056))}px "Pixelify Sans", sans-serif`;
      const pillW = Math.min(w - px(60), ctx.measureText(titleText).width + px(76, 24));
      const pillH = Math.round(headerH * 0.62);
      const pillX = x + (w - pillW) / 2;
      const pillY = y + (headerH - pillH) / 2;
      roundRectPath(ctx, pillX, pillY, pillW, pillH, pillH / 2);
      ctx.fillStyle = pal.cream;
      ctx.fill();
      ctx.lineWidth = px(4, 2);
      ctx.setLineDash([px(8, 3), px(6, 2)]);
      ctx.strokeStyle = pal.pink;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = pal.accent;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(titleText, x + w / 2, pillY + pillH / 2 + px(2));

      const padX = Math.round(w * 0.055);
      const gridTop = y + headerH + px(compact ? 26 : 40, 8);
      const gridW = w - padX * 2;
      const colW = gridW / 7;
      const inset = px(6, 2);

      const dayPillH = Math.round(h * (compact ? 0.075 : 0.068));
      const dayNames = compact ? ["S", "M", "T", "W", "T", "F", "S"] : DAY_NAMES;
      dayNames.forEach((dn, i) => {
        const dx = x + padX + i * colW + inset;
        const dw = colW - inset * 2;
        const weekend = i === 0 || i === 6;
        if (!compact) {
          roundRectPath(ctx, dx, gridTop, dw, dayPillH, px(14, 6));
          ctx.fillStyle = weekend ? pal.pinkSoft : pal.limeSoft;
          ctx.fill();
          ctx.lineWidth = px(2.5, 1.5);
          ctx.strokeStyle = pal.cocoa;
          ctx.stroke();
        }
        ctx.fillStyle = compact ? (weekend ? pal.pink : pal.cocoa) : pal.cocoa;
        ctx.font = `700 ${Math.round(w * (compact ? 0.052 : 0.024))}px "Pixelify Sans", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(dn, dx + dw / 2, gridTop + dayPillH / 2 + 1);
      });

      const firstDay = new Date(year, monthIdx, 1).getDay();
      const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
      const rows = Math.ceil((firstDay + daysInMonth) / 7);
      const datesTop = gridTop + dayPillH + px(18, 6);
      const footerH = tier === "full" ? Math.round(h * 0.08) : 0;
      const datesH = y + h - footerH - px(18, 8) - datesTop;
      const rowH = datesH / rows;
      const isTodayMonth = wpToday.getFullYear() === year && wpToday.getMonth() === monthIdx;
      lastDayCells = [];

      for (let day = 1; day <= daysInMonth; day++) {
        const slot = firstDay + (day - 1);
        const col = slot % 7;
        const row = Math.floor(slot / 7);
        const cx = x + padX + col * colW + inset;
        const cy = datesTop + row * rowH + px(5, 2);
        const cw = colW - inset * 2;
        const ch = rowH - px(10, 4);
        const key = `${ymKey(year, monthIdx)}-${String(day).padStart(2, "0")}`;
        const mark = dayMarks[key];
        const isHoliday = (monthIdx === 11 && day === 25) || (monthIdx === 0 && day === 1);
        const isToday = isTodayMonth && wpToday.getDate() === day;
        lastDayCells.push({ key, day, x: cx, y: cy, w: cw, h: ch });

        const ccx = cx + cw / 2;
        const ccy = cy + ch / 2;
        if (compact) {
          const rr = Math.min(cw, ch) * 0.44;
          if (isHoliday || mark) {
            ctx.beginPath();
            ctx.arc(ccx, ccy, rr, 0, Math.PI * 2);
            ctx.fillStyle = isHoliday ? pal.pinkSoft : pal.accentSoft;
            ctx.fill();
          }
          if (isToday) {
            ctx.beginPath();
            ctx.arc(ccx, ccy, rr, 0, Math.PI * 2);
            ctx.lineWidth = px(4, 2);
            ctx.strokeStyle = pal.accent;
            ctx.stroke();
          }
          ctx.fillStyle = isHoliday ? pal.pink : pal.cocoa;
          ctx.font = `700 ${Math.round(w * 0.06)}px "Gaegu", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(day), ccx, ccy + 1);
        } else {
          roundRectPath(ctx, cx, cy, cw, ch, px(14, 6));
          ctx.fillStyle = isHoliday ? pal.pinkSoft : "#ffffff";
          ctx.fill();
          const strong = isHoliday || mark || isToday;
          ctx.lineWidth = isToday ? px(4, 2) : strong ? px(3, 1.5) : px(2, 1);
          ctx.setLineDash(strong ? [] : [px(5, 2), px(5, 2)]);
          ctx.strokeStyle = isToday ? pal.accent : isHoliday ? pal.pink : mark ? markColor(mark.icon, pal) : "rgba(107, 66, 50, 0.22)";
          ctx.stroke();
          ctx.setLineDash([]);

          const label = mark && mark.label ? mark.label : isHoliday ? (monthIdx === 11 ? "★ XMAS" : "★ NEW YR") : "";
          const showLabel = tier === "full" && label;
          ctx.fillStyle = isHoliday ? pal.pink : pal.cocoa;
          ctx.font = `700 ${Math.round(w * (tier === "full" ? 0.036 : 0.042))}px "Gaegu", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(day), ccx, ccy + (showLabel ? -px(6, 3) : 0));
          if (showLabel) {
            ctx.font = `700 ${Math.round(w * 0.018)}px "Pixelify Sans", sans-serif`;
            ctx.fillStyle = mark && mark.label ? markColor(mark.icon, pal) : pal.accent;
            let txt = label;
            while (txt.length > 1 && ctx.measureText(txt).width > cw - px(6, 2)) txt = txt.slice(0, -1);
            ctx.fillText(txt, ccx, cy + ch - px(14, 6));
          } else if (tier === "medium" && (isHoliday || (mark && mark.label))) {
            ctx.beginPath();
            ctx.arc(ccx, cy + ch - px(10, 4), px(5, 2.5), 0, Math.PI * 2);
            ctx.fillStyle = isHoliday ? pal.pink : markColor(mark.icon, pal);
            ctx.fill();
          }
        }

        if (mark && mark.icon && MARK_GLYPHS[mark.icon]) {
          const gs = Math.round(Math.min(cw, ch) * (compact ? 0.36 : 0.34));
          ctx.font = `700 ${gs}px "Segoe UI Symbol", "Apple Symbols", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = markColor(mark.icon, pal);
          ctx.fillText(MARK_GLYPHS[mark.icon], cx + cw - gs * 0.45, cy + gs * 0.5);
        }

        if (!forExport && selectedDay === key) {
          roundRectPath(ctx, cx - px(3, 2), cy - px(3, 2), cw + px(6, 4), ch + px(6, 4), px(16, 7));
          ctx.lineWidth = px(4, 2.5);
          ctx.setLineDash([px(7, 4), px(5, 3)]);
          ctx.strokeStyle = pal.accent;
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      if (footerH) {
        const footY = y + h - footerH;
        ctx.fillStyle = pal.lime;
        ctx.fillRect(x, footY, w, footerH);
        ctx.fillStyle = "rgba(255, 253, 246, 0.6)";
        for (let fx = x + 16; fx < x + w; fx += 26) {
          for (let fy = footY + 14; fy < y + h; fy += 24) {
            ctx.beginPath();
            ctx.arc(fx, fy, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.fillStyle = pal.cocoa;
        ctx.font = `700 ${Math.round(w * 0.022)}px "Pixelify Sans", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`${getPlayerName()} ♡  •  ${pal.badgeText}`, x + w / 2, footY + footerH / 2);
      }

      ctx.restore();

      roundRectPath(ctx, x, y, w, h, R);
      ctx.lineWidth = px(6, 3);
      ctx.strokeStyle = pal.cocoa;
      ctx.stroke();
    };

    const buildCustomWallpaperPalette = (cols, labelText) => ({
      bg: mixWithWhite(cols.main, 0.94),
      plaid1: hexToRgba(cols.main, 0.24),
      plaid2: hexToRgba(cols.secondary, 0.28),
      ginghamBase: mixWithWhite(cols.main, 0.72),
      ginghamStripe: hexToRgba(cols.main, 0.36),
      accent: cols.main,
      accentSoft: mixWithWhite(cols.main, 0.72),
      pink: cols.accent,
      pinkSoft: mixWithWhite(cols.accent, 0.76),
      lime: mixWithWhite(cols.secondary, 0.3),
      limeSoft: mixWithWhite(cols.secondary, 0.78),
      limeDeep: cols.secondary,
      cream: "#fffdf6",
      cocoa: "#6b4e3d",
      cocoaSoft: "#967764",
      badgeText: `${(labelText || "CUSTOM").toUpperCase()} ★`
    });

    const getWallpaperPalette = (key) => {
      if (WP_PALETTES[key]) return WP_PALETTES[key];
      const savedMatch = savedThemes.find((t) => t.id === key);
      if (savedMatch) return buildCustomWallpaperPalette(savedMatch.colors, savedMatch.name);
      if (key === "custom") return buildCustomWallpaperPalette(customColors, "CUSTOM");
      return WP_PALETTES["citrus-sherbet"];
    };
    getMazePalette = getWallpaperPalette;

    let wpPrevPalette = "citrus-sherbet";
    const openPaletteMaker = () => {
      openThemeModal();
      if (themeModalNote) {
        themeModalNote.textContent = "mix colors, then '+ save theme': it recolors the site and joins the wallpaper palette list ★";
      }
    };
    const wpPaletteMakeBtn = document.getElementById("wp-palette-make");
    if (wpPaletteMakeBtn) wpPaletteMakeBtn.addEventListener("click", openPaletteMaker);
    if (wpThemeEl) {
      wpThemeEl.addEventListener("change", () => {
        if (wpThemeEl.value === "__make") {
          wpThemeEl.value = wpPrevPalette;
          openPaletteMaker();
        } else {
          wpPrevPalette = wpThemeEl.value;
        }
      });
    }

    const syncWallpaperThemeOptions = (selectValue) => {
      if (!wpThemeEl) return;
      const keepVal = selectValue || wpThemeEl.value || activeThemeKey;
      wpThemeEl.innerHTML = "";

      const baseOpts = [
        { value: "citrus-sherbet", text: "Citrus Sherbet (Orange × Lime × Pink)" },
        { value: "strawberry-matcha", text: "Strawberry Matcha (Pink × Matcha)" }
      ];
      if (bloodMoonUnlocked || activeThemeKey === "blood-moon") {
        baseOpts.push({ value: "blood-moon", text: "🐺 Blood Moon (Gothic × Romantasy)" });
      }
      baseOpts.forEach((o) => {
        const opt = document.createElement("option");
        opt.value = o.value;
        opt.textContent = o.text;
        wpThemeEl.appendChild(opt);
      });

      savedThemes.forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t.id;
        opt.textContent = `★ ${t.name}`;
        wpThemeEl.appendChild(opt);
      });

      if (activeThemeKey === "custom") {
        const opt = document.createElement("option");
        opt.value = "custom";
        opt.textContent = "✨ Unsaved Custom Mix";
        wpThemeEl.appendChild(opt);
      }

      // Shortcut into the theme studio: themes made there recolor the site and show up here
      const makeOpt = document.createElement("option");
      makeOpt.value = "__make";
      makeOpt.textContent = "🎨 + make my own palette…";
      wpThemeEl.appendChild(makeOpt);

      const validValues = Array.from(wpThemeEl.options).map((o) => o.value);
      wpThemeEl.value = validValues.includes(keepVal) && keepVal !== "__make" ? keepVal : "citrus-sherbet";
      wpPrevPalette = wpThemeEl.value;
    };

    const traceFrameShapePath = (ctx, shape, cx, cy, r) => {
      if (shape === "square") {
        const cornerR = Math.round(r * 0.14);
        roundRectPath(ctx, cx - r, cy - r, r * 2, r * 2, cornerR);
        return;
      }
      ctx.beginPath();
      if (shape === "heart") {
        const lobeR = r * 0.5;
        const lobeY = cy - r * 0.32;
        ctx.arc(cx - lobeR, lobeY, lobeR, Math.PI, 0, false);
        ctx.arc(cx + lobeR, lobeY, lobeR, Math.PI, 0, false);
        ctx.bezierCurveTo(cx + r, cy + r * 0.24, cx + r * 0.5, cy + r * 0.62, cx, cy + r * 0.92);
        ctx.bezierCurveTo(cx - r * 0.5, cy + r * 0.62, cx - r, cy + r * 0.24, cx - r, lobeY);
        ctx.closePath();
        return;
      }
      if (shape === "star") {
        const pts = [];
        const outerR = r * 1.11;
        const innerR = r * 0.68;
        const starCy = cy + r * 0.05;
        for (let i = 0; i < 10; i++) {
          const angle = -Math.PI / 2 + (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? outerR : innerR;
          pts.push({ x: cx + Math.cos(angle) * rad, y: starCy + Math.sin(angle) * rad });
        }
        const frac = 0.22;
        const lerpPt = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
        const firstStart = lerpPt(pts[0], pts[9], frac);
        ctx.moveTo(firstStart.x, firstStart.y);
        for (let i = 0; i < 10; i++) {
          const prev = pts[(i + 9) % 10];
          const cur = pts[i];
          const next = pts[(i + 1) % 10];
          const pIn = lerpPt(cur, prev, frac);
          const pOut = lerpPt(cur, next, frac);
          ctx.lineTo(pIn.x, pIn.y);
          ctx.quadraticCurveTo(cur.x, cur.y, pOut.x, pOut.y);
        }
        ctx.closePath();
        return;
      }
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
    };

    const clipToBottomCircle = (ctx, cx, cy, r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI, false);
      ctx.lineTo(cx - r, 0);
      ctx.lineTo(cx + r, 0);
      ctx.closePath();
      ctx.clip();
    };

    const strokeShapeRim = (ctx, shape, cx, cy, r, lineWidth, dash, color, bottomHalfCircleOnly = false) => {
      ctx.save();
      if (shape === "circle" && bottomHalfCircleOnly) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI, false);
      } else {
        traceFrameShapePath(ctx, shape, cx, cy, r);
      }
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.setLineDash(dash);
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    };

    const clampVal = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    const paintWallpaperSync = (forExport = false) => {
      const { year, monthIdx } = getYM();
      if (wpNavLabel) wpNavLabel.textContent = `${MONTH_NAMES[monthIdx]} ${year}`;
      const { w, h } = getCanvasDimensions();
      const isPortrait = h > w;
      const pal = getWallpaperPalette(wpThemeEl.value);
      const shape = (wpShapeEl && wpShapeEl.value) || "circle";
      const isBlankTop = shape === "none";
      const useUploaded = wpCharEl.value === "uploaded" && uploadedCharImg;
      const loadedImgs = lastLoadedMainImgs;
      const charList = lastLoadedCharList;

      if (wpCanvas.width !== w || wpCanvas.height !== h) {
        wpCanvas.width = w;
        wpCanvas.height = h;
      }

      drawPlaidBackground(wpCtx, w, h, pal);

      const drawCharsInCircle = (cx, cy, r) => {
        const rimLine = Math.max(5, Math.round(r * 0.018));
        const dash = [Math.round(r * 0.05), Math.round(r * 0.036)];

        wpCtx.save();
        traceFrameShapePath(wpCtx, shape, cx, cy, r);
        wpCtx.fillStyle = pal.cream;
        wpCtx.fill();
        wpCtx.restore();
        strokeShapeRim(wpCtx, shape, cx, cy, r, rimLine, dash, pal.accent, false);

        const clipR = r - rimLine * 0.5;
        const isFullBgImage = useUploaded || (loadedImgs.length === 1 && charList[0] && Boolean(charList[0].isFullBg));
        const fullClip = isFullBgImage || shape !== "circle";

        wpCtx.save();
        if (fullClip) {
          traceFrameShapePath(wpCtx, shape, cx, cy, clipR);
          wpCtx.clip();
        } else {
          clipToBottomCircle(wpCtx, cx, cy, clipR);
        }

        // `bottom` is the lowest point of each frame (as a fraction of r). The art's
        // bottom edge is pushed slightly past it so the frame clips the art and it
        // sits flush on the rim — no cream gap under Dimitri / Laios.
        const SHAPE_FIT = {
          circle: { scale: 1.0,  yShift: 0.0,   bottom: 1.0,  spread: 0.37, uploadPad: 1.02 },
          heart:  { scale: 0.86, yShift: -0.08, bottom: 0.92, spread: 0.34, uploadPad: 1.02 },
          star:   { scale: 0.84, yShift: 0.03,  bottom: 0.95, spread: 0.32, uploadPad: 1.1  },
          square: { scale: 1.0,  yShift: 0.0,   bottom: 1.0,  spread: 0.4,  uploadPad: 1.02 }
        };
        const fit = SHAPE_FIT[shape] || SHAPE_FIT.circle;
        const focusY = cy + r * fit.yShift;
        const bottomAnchor = cy + r * fit.bottom + rimLine;

        if (isFullBgImage && loadedImgs[0]) {
          const img = loadedImgs[0];
          const target = clipR * 2 * fit.uploadPad;
          const scale = Math.max(target / img.width, target / img.height);
          const dw = img.width * scale;
          const dh = img.height * scale;
          wpCtx.drawImage(img, cx - dw / 2, focusY - dh / 2, dw, dh);
        } else {
          if (loadedImgs.length === 1) {
            const isChibi = charList[0] ? Boolean(charList[0].isChibi) : true;
            const charW = r * (isChibi ? 1.88 : 1.72) * fit.scale;
            const charH = r * (isChibi ? 1.88 : 1.98) * fit.scale;
            drawStickerImage(wpCtx, loadedImgs[0], cx, bottomAnchor, charW, charH, 0, true);
          } else if (loadedImgs.length === 2) {
            const dx = r * fit.spread;
            drawStickerImage(wpCtx, loadedImgs[0], cx - dx, bottomAnchor, r * 1.12 * fit.scale, r * 1.72 * fit.scale, -0.04, true);
            drawStickerImage(wpCtx, loadedImgs[1], cx + dx, bottomAnchor, r * 1.12 * fit.scale, r * 1.72 * fit.scale, 0.04, true);
          } else if (loadedImgs.length >= 5) {
            drawStickerImage(wpCtx, loadedImgs[3], cx - r * 0.46 * fit.scale, focusY + r * 0.16, r * 0.72 * fit.scale, r * 0.98 * fit.scale, -0.05);
            drawStickerImage(wpCtx, loadedImgs[4], cx + r * 0.46 * fit.scale, focusY + r * 0.16, r * 0.72 * fit.scale, r * 0.98 * fit.scale, 0.05);
            drawStickerImage(wpCtx, loadedImgs[0], cx - r * 0.38 * fit.scale, bottomAnchor, r * 0.8 * fit.scale, r * 1.2 * fit.scale, -0.04, true);
            drawStickerImage(wpCtx, loadedImgs[2], cx + r * 0.38 * fit.scale, bottomAnchor, r * 0.8 * fit.scale, r * 1.2 * fit.scale, 0.04, true);
            drawStickerImage(wpCtx, loadedImgs[1], cx, bottomAnchor, r * 0.88 * fit.scale, r * 1.28 * fit.scale, 0, true);
          }
        }
        wpCtx.restore();

        strokeShapeRim(wpCtx, shape, cx, cy, r, rimLine, dash, pal.accent, !fullClip);
      };

      let baseCardX = 0;
      let baseCardY = 0;
      let cardW = 0;
      let cardH = 0;
      let frameSpec = null;

      if (!isPortrait) {
        const safeX = Math.round(w * 0.105);
        const safeTop = Math.round(h * 0.11);
        const safeBottom = Math.round(h * 0.125);
        const stageW = w - safeX * 2;
        const stageH = h - safeTop - safeBottom;
        const gap = Math.round(stageW * 0.048);

        const circleR = Math.round(Math.min(stageW * 0.215, stageH * 0.4));
        const pillH = Math.max(42, Math.round(h * 0.048));
        const pillGap = Math.round(h * 0.022);

        const circleCx = safeX + circleR;
        const rightCardX = safeX + circleR * 2 + gap;
        cardW = safeX + stageW - rightCardX;
        cardH = Math.round(Math.min(stageH * 0.92, cardW * 0.92));
        baseCardY = safeTop + Math.round((stageH - cardH) / 2);

        if (isBlankTop) {
          baseCardX = Math.round((w - cardW) / 2);
        } else {
          baseCardX = rightCardX;
          const leftGroupH = circleR * 2 + pillGap + pillH;
          const circleCy = safeTop + Math.round((stageH - leftGroupH) / 2) + circleR;

          frameSpec = { cx: circleCx, cy: circleCy, r: circleR, pillH, pillGap };
        }
      } else {
        const aspect = h / w;
        const isTallPhone = aspect >= 1.9;
        const padX = Math.round(w * 0.068);
        const padTop = Math.round(h * (isTallPhone ? 0.135 : 0.042));
        const padBottom = Math.round(h * 0.05);
        const gap = Math.round(h * 0.022);

        cardW = w - padX * 2;
        const usableH = h - padTop - padBottom - gap;
        cardH = Math.round(Math.min(usableH * 0.51, cardW * 0.96));
        const topSpaceH = usableH - cardH;

        const frameR = Math.round(Math.min(cardW * 0.5, topSpaceH * 0.5));
        const circleCx = Math.round(w / 2);
        const circleCy = Math.round(padTop + topSpaceH - frameR);

        if (!isBlankTop) {
          frameSpec = { cx: circleCx, cy: circleCy, r: frameR, pillH: 0, pillGap: 0 };
        }

        baseCardX = padX;
        baseCardY = Math.round(circleCy + frameR + gap);
      }

      // Calendar size: scale around the default card's centre
      const fullCardW = cardW;
      const fullCardH = cardH;
      calMaxScale = Math.max(CAL_MIN, Math.min(1.1, (w - 32) / fullCardW, (h - 32) / fullCardH));
      calScale = clampVal(calScale, CAL_MIN, calMaxScale);
      cardW = Math.round(fullCardW * calScale);
      cardH = Math.round(fullCardH * calScale);
      baseCardX += Math.round((fullCardW - cardW) / 2);
      baseCardY += Math.round((fullCardH - cardH) / 2);

      // Apply draggable calendar offset (clamped neatly inside canvas)
      const margin = 16;
      const cardX = clampVal(Math.round(baseCardX + calOffset.dx * w), margin, Math.max(margin, w - cardW - margin));
      const cardY = clampVal(Math.round(baseCardY + calOffset.dy * h), margin, Math.max(margin, h - cardH - margin));
      lastCalRect = { x: cardX, y: cardY, w: cardW, h: cardH };

      // Character frame: apply its own offset + size
      lastFrame = null;
      if (frameSpec) {
        frameScale = clampVal(frameScale, FRAME_MIN, FRAME_MAX);
        const fr = Math.round(frameSpec.r * frameScale);
        const fcx = clampVal(Math.round(frameSpec.cx + frameOffset.dx * w), 0, w);
        const fcy = clampVal(Math.round(frameSpec.cy + frameOffset.dy * h), 0, h);
        const pillH = Math.round(frameSpec.pillH * frameScale);
        const pillGap = Math.round(frameSpec.pillGap * frameScale);
        const extra = pillH ? pillGap + pillH : 0;
        lastFrame = { cx: fcx, cy: fcy, r: fr, shape, pillH, pillGap, rect: { x: fcx - fr, y: fcy - fr, w: fr * 2, h: fr * 2 + extra } };
      }
      const drawFrameLayer = () => {
        if (!lastFrame) return;
        const { cx: fcx, cy: fcy, r: fr, pillH, pillGap } = lastFrame;
        drawCharsInCircle(fcx, fcy, fr);
        if (!pillH) return;
        const tagText = `★ ${getPlayerName()} ♡ ★`;
        wpCtx.font = `700 ${Math.round(pillH * 0.48)}px "Pixelify Sans", sans-serif`;
        const tagW = Math.min(fr * 1.85, wpCtx.measureText(tagText).width + 54 * frameScale);
        const tagX = fcx - tagW / 2;
        const tagY = fcy + fr + pillGap;
        roundRectPath(wpCtx, tagX, tagY, tagW, pillH, pillH / 2);
        wpCtx.fillStyle = pal.cream;
        wpCtx.fill();
        roundRectPath(wpCtx, tagX, tagY, tagW, pillH, pillH / 2);
        wpCtx.lineWidth = Math.max(2, 4 * frameScale);
        wpCtx.strokeStyle = pal.cocoa;
        wpCtx.stroke();
        wpCtx.fillStyle = pal.accent;
        wpCtx.textAlign = "center";
        wpCtx.textBaseline = "middle";
        wpCtx.fillText(tagText, fcx, tagY + pillH / 2 + 1);
      };

      // Draw every layer bottom → top: stickers, calendar and frame share one stacking order
      layerStack().forEach((entry) => {
        if (entry.type === "sticker") {
          drawPlacedSticker(wpCtx, entry.stk, w, h, pal, entry.stk.id === selectedStickerId, forExport);
        } else if (entry.type === "cal") {
          drawCalendarCard(wpCtx, cardX, cardY, cardW, cardH, year, monthIdx, pal, calScale, forExport);
        } else if (entry.type === "frame") {
          drawFrameLayer();
        }
      });

      if (!forExport) {
        const k = getCssScale();
        // Selected calendar: dashed outline + corner dot to resize
        if (calSelected && !selectedStickerId) {
          const pad = Math.round(8 * k);
          roundRectPath(wpCtx, cardX - pad, cardY - pad, cardW + pad * 2, cardH + pad * 2, Math.round(20 * k));
          wpCtx.lineWidth = Math.max(3, 1.6 * k);
          wpCtx.setLineDash([5 * k, 4 * k]);
          wpCtx.strokeStyle = pal.accent;
          wpCtx.stroke();
          wpCtx.setLineDash([]);
          const r = Math.max(10, 7 * k);
          wpCtx.beginPath();
          wpCtx.arc(cardX + cardW + pad, cardY + cardH + pad, r, 0, Math.PI * 2);
          wpCtx.fillStyle = pal.accent;
          wpCtx.fill();
          wpCtx.lineWidth = Math.max(2, 1.5 * k);
          wpCtx.strokeStyle = "#fffdf6";
          wpCtx.stroke();
        }
        // Selected frame: dashed outline + corner dot to resize
        if (frameSelected && !selectedStickerId && lastFrame) {
          const pad = Math.round(8 * k);
          const fr = lastFrame.rect;
          roundRectPath(wpCtx, fr.x - pad, fr.y - pad, fr.w + pad * 2, fr.h + pad * 2, Math.round(20 * k));
          wpCtx.lineWidth = Math.max(3, 1.6 * k);
          wpCtx.setLineDash([5 * k, 4 * k]);
          wpCtx.strokeStyle = pal.accent;
          wpCtx.stroke();
          wpCtx.setLineDash([]);
          const r = Math.max(10, 7 * k);
          wpCtx.beginPath();
          wpCtx.arc(fr.x + fr.w + pad, fr.y + fr.h + pad, r, 0, Math.PI * 2);
          wpCtx.fillStyle = pal.accent;
          wpCtx.fill();
          wpCtx.lineWidth = Math.max(2, 1.5 * k);
          wpCtx.strokeStyle = "#fffdf6";
          wpCtx.stroke();
        }
        // Centre guides while dragging (bold when snapped)
        if (guides.active) {
          const drawGuide = (x1, y1, x2, y2, on) => {
            wpCtx.beginPath();
            wpCtx.moveTo(x1, y1);
            wpCtx.lineTo(x2, y2);
            wpCtx.lineWidth = Math.max(2, (on ? 1.6 : 1) * k);
            wpCtx.setLineDash(on ? [] : [6 * k, 6 * k]);
            wpCtx.strokeStyle = on ? pal.pink : hexToRgba(pal.pink.startsWith("#") ? pal.pink : "#ff7aa8", 0.45);
            wpCtx.stroke();
            wpCtx.setLineDash([]);
          };
          // faint centre cross while dragging; solid pink where the item snapped
          if (!guides.x || guides.x.line !== w / 2 || guides.x.from !== 0) drawGuide(w / 2, 0, w / 2, h, false);
          if (!guides.y || guides.y.line !== h / 2 || guides.y.from !== 0) drawGuide(0, h / 2, w, h / 2, false);
          if (guides.x) drawGuide(guides.x.line, guides.x.from, guides.x.line, guides.x.to, true);
          if (guides.y) drawGuide(guides.y.from, guides.y.line, guides.y.to, guides.y.line, true);
        }
      }

      if (wpStatusEl) {
        const stkCount = placedStickers.length;
        const suffix = stkCount > 0 ? ` • ${stkCount} sticker${stkCount > 1 ? "s" : ""}` : "";
        wpStatusEl.textContent = `ready at ${w} × ${h} px${suffix} ★`;
      }
    };

    const renderWallpaper = async (forExport = false) => {
      const shape = (wpShapeEl && wpShapeEl.value) || "circle";
      const useUploaded = wpCharEl.value === "uploaded" && uploadedCharImg;
      lastLoadedCharList = useUploaded
        ? [{ isChibi: true }]
        : WP_CHARACTERS[wpCharEl.value] || WP_CHARACTERS["chibi-fern-stark"];

      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      if (shape === "none") {
        lastLoadedMainImgs = [];
      } else {
        lastLoadedMainImgs = useUploaded
          ? [uploadedCharImg]
          : await Promise.all(lastLoadedCharList.map((c) => loadImg(c.src)));
      }

      paintWallpaperSync(forExport);
      repaintTrayThumbs();
    };

    const syncDayToolsUI = () => {
      if (!wpDayTools) return;
      wpDayTools.hidden = !selectedDay;
      if (!selectedDay) return;
      const [yy, mm, dd] = selectedDay.split("-").map(Number);
      const mark = dayMarks[selectedDay] || {};
      if (wpDayLabel) wpDayLabel.textContent = `mark ${MONTH_NAMES[mm - 1].slice(0, 3).toLowerCase()} ${dd}:`;
      wpDayTools.querySelectorAll("[data-mark]").forEach((b) => {
        b.classList.toggle("is-active", mark.icon === b.dataset.mark);
      });
      if (wpDayText && document.activeElement !== wpDayText) wpDayText.value = mark.label || "";
    };

    const syncStickerToolsUI = () => {
      if (!wpStickerTools) return;
      const frameMode = !selectedStickerId && frameSelected;
      const calMode = !selectedStickerId && (calSelected || frameMode);
      wpStickerTools.hidden = !(selectedStickerId || calMode);
      if (selectedStickerId) {
        selectedDay = null;
      }
      if (wpToolsLabel) wpToolsLabel.textContent = frameMode ? "frame size:" : calMode ? "calendar size:" : "selected sticker:";
      [wpStkRotL, wpStkRotR, wpStkDelete].forEach((b) => {
        if (b) b.hidden = calMode;
      });
      syncDayToolsUI();
    };

    const STK_MIN = 0.04;
    const STK_MAX = 0.95;

    const addPlacedItem = (item) => {
      const idx = placedStickers.length;
      const jitterX = ((idx % 3) - 1) * 0.14;
      const jitterY = (Math.floor(idx / 3) % 2) * 0.1;
      const newStk = {
        id: `wp-stk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        x: clampVal(0.5 + jitterX, 0.18, 0.82),
        y: clampVal(0.28 + jitterY, 0.16, 0.72),
        size: 0.25,
        rot: 0,
        ...item
      };
      // Beads tapped one after another line up left-to-right so words are easy to spell
      const last = placedStickers[placedStickers.length - 1];
      if (newStk.kind === "bead" && last && last.kind === "bead") {
        const w = wpCanvas.width;
        const h = wpCanvas.height;
        const stepX = (last.size * Math.min(w, h) * 1.02) / w;
        const stepY = (last.size * Math.min(w, h) * 1.1) / h;
        newStk.size = last.size;
        newStk.x = last.x + stepX;
        newStk.y = last.y;
        if (newStk.x > 0.94) {
          newStk.x = 0.12;
          newStk.y = clampVal(last.y + stepY, 0.05, 0.95);
        }
      } else if (newStk.kind === "bead") {
        newStk.x = 0.3;
        newStk.y = 0.12;
      }
      placedStickers.push(newStk);
      selectedStickerId = newStk.id;
      syncStickerToolsUI();
      paintWallpaperSync(false);
    };

    const renderWpStickerTray = () => {
      if (!wpStickerTray) return;
      wpStickerTray.innerHTML = "";
      getAllStickers().forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wp-tray-thumb";
        btn.title = `Add ${item.name} to wallpaper`;
        btn.setAttribute("aria-label", `Add ${item.name} to wallpaper`);

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name || "Sticker";
        btn.appendChild(img);

        btn.addEventListener("click", async () => {
          audio.playBoop();
          const loaded = await loadImg(item.image);
          if (!loaded) return;
          addPlacedItem({ kind: "image", src: item.image, img: loaded });
        });

        wpStickerTray.appendChild(btn);
      });
    };

    onStickersUpdated = () => {
      renderWpStickerTray();
    };
    renderWpStickerTray();

    // Shape + bead trays: thumbnails are drawn with the same code as the wallpaper,
    // so they always match the current palette.
    const wpShapeTray = document.getElementById("wp-shape-tray");
    const wpBeadTray = document.getElementById("wp-bead-tray");
    const thumbCanvases = [];

    const paintThumb = (canvas, stk) => {
      const pal = getWallpaperPalette(wpThemeEl.value);
      const ctx = canvas.getContext("2d");
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const aspect = getItemAspect(stk);
      const box = W * (stk.kind === "bead" ? 0.86 : 0.8);
      const dw = aspect >= 1 ? box : box * aspect;
      const dh = aspect >= 1 ? box / aspect : box;
      ctx.save();
      ctx.translate(W / 2, H / 2);
      drawItemArt(ctx, stk, dw, dh, pal);
      ctx.restore();
    };

    const repaintTrayThumbs = () => {
      thumbCanvases.forEach(({ canvas, stk }) => paintThumb(canvas, stk));
    };

    const makeTrayButton = (stk, label, className, px) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = className;
      btn.title = `Add ${label} to wallpaper`;
      btn.setAttribute("aria-label", `Add ${label} to wallpaper`);
      const canvas = document.createElement("canvas");
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(px * dpr);
      canvas.height = Math.round(px * dpr);
      btn.appendChild(canvas);
      thumbCanvases.push({ canvas, stk });
      paintThumb(canvas, stk);
      btn.addEventListener("click", () => {
        audio.playBoop();
        addPlacedItem({ ...stk });
      });
      return btn;
    };

    const syncSecretShapesVisibility = () => {
      const showGothic = bloodMoonUnlocked || activeThemeKey === "blood-moon";
      const wolfOpt = document.getElementById("wp-char-werewolf-opt");
      if (wolfOpt) wolfOpt.hidden = !showGothic;
      if (!wpShapeTray) return;
      wpShapeTray.querySelectorAll('[data-secret-group="gothic"]').forEach((el) => {
        el.hidden = !showGothic;
      });
    };

    if (wpShapeTray) {
      SHAPE_GROUPS.forEach(([groupId, label]) => {
        const items = Object.entries(SCRAP_SHAPES).filter(([, def]) => (def.group || "basics") === groupId);
        if (!items.length) return;
        const head = document.createElement("div");
        head.className = "wp-tray-group";
        head.textContent = label;
        if (groupId === "gothic") head.dataset.secretGroup = "gothic";
        wpShapeTray.appendChild(head);
        items.forEach(([key, def]) => {
          const btn = makeTrayButton({ kind: "shape", shape: key, size: def.size }, def.name, "wp-tray-thumb wp-shape-thumb", 48);
          if (groupId === "gothic") btn.dataset.secretGroup = "gothic";
          wpShapeTray.appendChild(btn);
        });
      });
      syncSecretShapesVisibility();
    }
    if (wpBeadTray) {
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((letter) => {
        const stk = { kind: "bead", letter, size: 0.085 };
        const btn = makeTrayButton(stk, `letter ${letter} bead`, "wp-bead-thumb", 34);
        wpBeadTray.appendChild(btn);
      });
    }
    // Repaint once the cute bead font has loaded
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('700 32px "Gaegu"'),
        document.fonts.load('32px "Varela Round"')
      ])
        .catch(() => {})
        .then(() => {
          repaintTrayThumbs();
          paintWallpaperSync(false);
        });
    }

    // Drag / resize / rotate stickers & drag the calendar directly on #wp-canvas
    const getCanvasCoords = (e) => {
      // Measure against the content box (the canvas has a CSS border) so taps land exactly
      const rect = wpCanvas.getBoundingClientRect();
      const innerW = wpCanvas.clientWidth || rect.width;
      const innerH = wpCanvas.clientHeight || rect.height;
      return {
        cx: ((e.clientX - rect.left - wpCanvas.clientLeft) / innerW) * wpCanvas.width,
        cy: ((e.clientY - rect.top - wpCanvas.clientTop) / innerH) * wpCanvas.height
      };
    };

    const toLocal = (stk, box, cx, cy) => {
      const dx = cx - box.cx;
      const dy = cy - box.cy;
      const cos = Math.cos(-(stk.rot || 0));
      const sin = Math.sin(-(stk.rot || 0));
      return { rx: dx * cos - dy * sin, ry: dx * sin + dy * cos };
    };

    const isOnCalendar = (cx, cy) =>
      cx >= lastCalRect.x &&
      cx <= lastCalRect.x + lastCalRect.w &&
      cy >= lastCalRect.y &&
      cy <= lastCalRect.y + lastCalRect.h;

    const isOnFrame = (cx, cy) => {
      if (!lastFrame) return false;
      const { cx: fcx, cy: fcy, r, shape, pillH, pillGap } = lastFrame;
      if (pillH && cy >= fcy + r + pillGap && cy <= fcy + r + pillGap + pillH && Math.abs(cx - fcx) <= r) return true;
      traceFrameShapePath(wpCtx, shape, fcx, fcy, r);
      return wpCtx.isPointInPath(cx, cy);
    };

    // Bottom → top drawing order of every layer
    const layerStack = () => {
      const n = placedStickers.length;
      calZ = clampVal(calZ, 0, n);
      frameZ = clampVal(frameZ, 0, n);
      const specials = [{ type: "cal", z: calZ, rank: calRank }];
      if (lastFrame) specials.push({ type: "frame", z: frameZ, rank: frameRank });
      specials.sort((a, b) => a.z - b.z || a.rank - b.rank);
      const out = [];
      let si = 0;
      for (let i = 0; i <= n; i++) {
        while (si < specials.length && specials[si].z <= i) out.push(specials[si++]);
        if (i < n) out.push({ type: "sticker", stk: placedStickers[i], index: i });
      }
      return out;
    };

    // Topmost layer under a point (sticker, calendar or frame)
    const hitTop = (cx, cy) => {
      const w = wpCanvas.width;
      const h = wpCanvas.height;
      const pad = Math.max(18, Math.round(Math.min(w, h) * 0.02));
      const stack = layerStack();
      let throughFrame = false;
      for (let j = stack.length - 1; j >= 0; j--) {
        const e = stack[j];
        if (e.type === "cal" && isOnCalendar(cx, cy)) return e;
        if (e.type === "frame" && isOnFrame(cx, cy)) return e;
        if (e.type === "sticker") {
          const box = getStickerDrawBox(e.stk, w, h);
          const { rx, ry } = toLocal(e.stk, box, cx, cy);
          if (Math.abs(rx) <= box.dw / 2 + pad && Math.abs(ry) <= box.dh / 2 + pad) {
            const def = e.stk.kind === "shape" ? SCRAP_SHAPES[e.stk.shape] : null;
            if (def && def.hole && def.hole(rx / box.dw, ry / box.dh)) {
              throughFrame = true;
              continue;
            }
            return { ...e, box, throughFrame };
          }
        }
      }
      return null;
    };
    const bringFrameToFront = () => {
      frameZ = placedStickers.length;
      frameRank = ++rankSeq;
    };
    const bringCalToFront = () => {
      calZ = placedStickers.length;
      calRank = ++rankSeq;
    };
    const lowerSpecialsAbove = (idx) => {
      if (idx < calZ) calZ -= 1;
      if (idx < frameZ) frameZ -= 1;
    };

    // Finds the topmost sticker under the point; the calendar / frame hide anything layered below them
    const hitTestSticker = (cx, cy) => {
      const top = hitTop(cx, cy);
      return top && top.type === "sticker" ? { stk: top.stk, index: top.index, box: top.box, throughFrame: top.throughFrame } : null;
    };
    const hitTestStickerLegacy = (cx, cy) => {
      const w = wpCanvas.width;
      const h = wpCanvas.height;
      const pad = Math.max(18, Math.round(Math.min(w, h) * 0.02));
      const onCal = isOnCalendar(cx, cy);
      for (let i = placedStickers.length - 1; i >= 0; i--) {
        if (onCal && i < calZ) return null;
        const stk = placedStickers[i];
        const box = getStickerDrawBox(stk, w, h);
        const { rx, ry } = toLocal(stk, box, cx, cy);
        if (Math.abs(rx) <= box.dw / 2 + pad && Math.abs(ry) <= box.dh / 2 + pad) {
          return { stk, index: i, box };
        }
      }
      return null;
    };

    function removeSelectedSticker() {
      if (!selectedStickerId) return;
      audio.playClick();
      const idx = placedStickers.findIndex((s) => s.id === selectedStickerId);
      if (idx > -1) lowerSpecialsAbove(idx);
      placedStickers = placedStickers.filter((s) => s.id !== selectedStickerId);
      selectedStickerId = null;
      dragState = null;
      syncStickerToolsUI();
      paintWallpaperSync(false);
    }

    const hitTestHandle = (cx, cy) => {
      const stk = placedStickers.find((s) => s.id === selectedStickerId);
      if (!stk) return null;
      const w = wpCanvas.width;
      const h = wpCanvas.height;
      const box = getStickerDrawBox(stk, w, h);
      const g = getHandleGeom(box, w, h);
      const { rx, ry } = toLocal(stk, box, cx, cy);
      // Taps on the item itself always drag it (small items would otherwise hit a handle)
      if (Math.abs(rx) <= box.dw / 2 && Math.abs(ry) <= box.dh / 2) return null;
      if (Math.hypot(rx - g.close.x, ry - g.close.y) <= g.hitR) return { type: "remove", stk, box };
      if (Math.hypot(rx - g.rotate.x, ry - g.rotate.y) <= g.hitR) return { type: "rotate", stk, box };
      if (Math.hypot(rx - g.corner.x, ry - g.corner.y) <= g.hitR) return { type: "resize", stk, box };
      return null;
    };

    const snapAngle = (a) => {
      const quarter = Math.PI / 2;
      const nearest = Math.round(a / quarter) * quarter;
      return Math.abs(a - nearest) < 0.06 ? nearest : a;
    };

    const activePointers = new Map();
    let pinchState = null;

    const beginPinch = () => {
      const pts = Array.from(activePointers.values());
      if (pts.length < 2) return false;
      const [a, b] = pts;
      if (!selectedStickerId) {
        const hit =
          hitTestSticker((a.cx + b.cx) / 2, (a.cy + b.cy) / 2) || hitTestSticker(a.cx, a.cy) || hitTestSticker(b.cx, b.cy);
        if (hit) {
          selectedStickerId = hit.stk.id;
          syncStickerToolsUI();
        }
      }
      const stk = placedStickers.find((s) => s.id === selectedStickerId);
      if (!stk) {
        const midTop = hitTop((a.cx + b.cx) / 2, (a.cy + b.cy) / 2);
        if (frameSelected || (midTop && midTop.type === "frame")) {
          frameSelected = true;
          calSelected = false;
          syncStickerToolsUI();
          pinchState = { frame: true, startDist: Math.max(1, Math.hypot(b.cx - a.cx, b.cy - a.cy)), initScale: frameScale };
          dragState = null;
          return true;
        }
        if (!isOnCalendar((a.cx + b.cx) / 2, (a.cy + b.cy) / 2) && !calSelected) return false;
        calSelected = true;
        syncStickerToolsUI();
        pinchState = {
          cal: true,
          startDist: Math.max(1, Math.hypot(b.cx - a.cx, b.cy - a.cy)),
          initScale: calScale
        };
        dragState = null;
        return true;
      }
      pinchState = {
        id: stk.id,
        startDist: Math.max(1, Math.hypot(b.cx - a.cx, b.cy - a.cy)),
        startAngle: Math.atan2(b.cy - a.cy, b.cx - a.cx),
        initSize: stk.size,
        initRot: stk.rot || 0
      };
      dragState = null;
      return true;
    };

    wpCanvas.addEventListener("pointerdown", (e) => {
      const pt = getCanvasCoords(e);
      activePointers.set(e.pointerId, pt);
      try {
        wpCanvas.setPointerCapture(e.pointerId);
      } catch (err) {}

      if (activePointers.size >= 2) {
        if (activePointers.size === 2 && beginPinch()) {
          wpCanvas.classList.add("is-dragging");
          paintWallpaperSync(false);
        }
        return;
      }

      const { cx, cy } = pt;

      // Frame corner dot (when the frame is selected) resizes it
      if (frameSelected && !selectedStickerId && lastFrame) {
        const k = getCssScale();
        const pad = Math.round(8 * k);
        const fr = lastFrame.rect;
        if (Math.hypot(cx - (fr.x + fr.w + pad), cy - (fr.y + fr.h + pad)) <= Math.max(22, 20 * k)) {
          dragState = {
            type: "frame-resize",
            startDist: Math.max(1, Math.hypot(cx - lastFrame.cx, cy - lastFrame.cy)),
            initScale: frameScale
          };
          wpCanvas.classList.add("is-dragging");
          return;
        }
      }

      // Calendar corner dot (when the calendar is selected) resizes it
      if (calSelected && !selectedStickerId) {
        const k = getCssScale();
        const pad = Math.round(8 * k);
        const hx = lastCalRect.x + lastCalRect.w + pad;
        const hy = lastCalRect.y + lastCalRect.h + pad;
        if (Math.hypot(cx - hx, cy - hy) <= Math.max(22, 20 * k)) {
          const ccx = lastCalRect.x + lastCalRect.w / 2;
          const ccy = lastCalRect.y + lastCalRect.h / 2;
          dragState = { type: "cal-resize", startDist: Math.max(1, Math.hypot(cx - ccx, cy - ccy)), initScale: calScale };
          wpCanvas.classList.add("is-dragging");
          return;
        }
      }

      const handle = hitTestHandle(cx, cy);
      if (handle && handle.type === "remove") {
        activePointers.delete(e.pointerId);
        removeSelectedSticker();
        return;
      }
      if (handle) {
        if (handle.type === "rotate") {
          dragState = {
            type: "rotate",
            id: handle.stk.id,
            startAngle: Math.atan2(cy - handle.box.cy, cx - handle.box.cx),
            initRot: handle.stk.rot || 0
          };
        } else {
          dragState = {
            type: "resize",
            id: handle.stk.id,
            startDist: Math.max(1, Math.hypot(cx - handle.box.cx, cy - handle.box.cy)),
            initSize: handle.stk.size
          };
        }
        wpCanvas.classList.add("is-dragging");
        return;
      }

      const hit = hitTestSticker(cx, cy);
      if (hit) {
        // Bring tapped sticker to the front (above the calendar too), unless it was
        // tapped through a frame's window: then it stays framed underneath
        if (!hit.throughFrame) {
          lowerSpecialsAbove(hit.index);
          placedStickers.splice(hit.index, 1);
          placedStickers.push(hit.stk);
        }
        calSelected = false;
        frameSelected = false;
        selectedStickerId = hit.stk.id;
        syncStickerToolsUI();
        dragState = {
          type: "sticker",
          id: hit.stk.id,
          offsetX: cx - hit.box.cx,
          offsetY: cy - hit.box.cy
        };
        wpCanvas.classList.add("is-dragging");
        paintWallpaperSync(false);
        return;
      }

      const topHit = hitTop(cx, cy);
      if (topHit && topHit.type === "frame") {
        // Tapping the frame brings it to the front and selects it
        bringFrameToFront();
        selectedStickerId = null;
        calSelected = false;
        selectedDay = null;
        frameSelected = true;
        syncStickerToolsUI();
        dragState = { type: "frame", startX: cx, startY: cy, initDx: frameOffset.dx, initDy: frameOffset.dy };
        wpCanvas.classList.add("is-dragging");
        paintWallpaperSync(false);
        return;
      }

      if (topHit && topHit.type === "cal") {
        // Tapping the calendar brings it in front of every sticker and selects it
        bringCalToFront();
        selectedStickerId = null;
        frameSelected = false;
        calSelected = true;
        syncStickerToolsUI();
        dragState = {
          type: "calendar",
          moved: false,
          startX: cx,
          startY: cy,
          initDx: calOffset.dx,
          initDy: calOffset.dy
        };
        wpCanvas.classList.add("is-dragging");
        paintWallpaperSync(false);
        return;
      }

      if (calSelected || selectedDay || frameSelected) {
        calSelected = false;
        frameSelected = false;
        selectedDay = null;
        syncStickerToolsUI();
        paintWallpaperSync(false);
      }
      if (selectedStickerId) {
        selectedStickerId = null;
        syncStickerToolsUI();
        paintWallpaperSync(false);
      }
    });

    wpCanvas.addEventListener("pointermove", (e) => {
      if (!activePointers.has(e.pointerId)) return;
      const pt = getCanvasCoords(e);
      activePointers.set(e.pointerId, pt);
      const w = wpCanvas.width;
      const h = wpCanvas.height;

      if (pinchState && pinchState.frame) {
        const pts = Array.from(activePointers.values());
        if (pts.length < 2) return;
        const [a, b] = pts;
        const dist = Math.max(1, Math.hypot(b.cx - a.cx, b.cy - a.cy));
        frameScale = clampVal(pinchState.initScale * (dist / pinchState.startDist), FRAME_MIN, FRAME_MAX);
        paintWallpaperSync(false);
        return;
      }

      if (pinchState && pinchState.cal) {
        const pts = Array.from(activePointers.values());
        if (pts.length < 2) return;
        const [a, b] = pts;
        const dist = Math.max(1, Math.hypot(b.cx - a.cx, b.cy - a.cy));
        calScale = clampVal(pinchState.initScale * (dist / pinchState.startDist), CAL_MIN, calMaxScale);
        paintWallpaperSync(false);
        return;
      }

      if (pinchState) {
        const stk = placedStickers.find((s) => s.id === pinchState.id);
        const pts = Array.from(activePointers.values());
        if (!stk || pts.length < 2) return;
        const [a, b] = pts;
        const dist = Math.max(1, Math.hypot(b.cx - a.cx, b.cy - a.cy));
        const angle = Math.atan2(b.cy - a.cy, b.cx - a.cx);
        stk.size = clampVal(pinchState.initSize * (dist / pinchState.startDist), STK_MIN, STK_MAX);
        stk.rot = snapAngle(pinchState.initRot + (angle - pinchState.startAngle));
        paintWallpaperSync(false);
        return;
      }

      if (!dragState) return;
      const { cx, cy } = pt;
      const stk = dragState.id ? placedStickers.find((s) => s.id === dragState.id) : null;

      const snapTol = 9 * getCssScale();
      if (dragState.type === "sticker" && stk) {
        let nx = cx - dragState.offsetX;
        let ny = cy - dragState.offsetY;
        // Rotated bounding box so edges line up with the side guides
        const bx = getStickerDrawBox(stk, w, h);
        const rot = stk.rot || 0;
        const halfW = Math.abs((bx.dw / 2) * Math.cos(rot)) + Math.abs((bx.dh / 2) * Math.sin(rot));
        const halfH = Math.abs((bx.dw / 2) * Math.sin(rot)) + Math.abs((bx.dh / 2) * Math.cos(rot));
        const others = placedStickers.filter((o) => o.id !== stk.id).map((o) => itemBounds(o, w, h));
        others.push(calBounds());
        if (lastFrame) others.push(frameBounds());
        const snap = solveSnap(boxFrom(nx, ny, halfW, halfH), others, w, h, snapTol);
        guides.active = true;
        guides.x = snap.gx;
        guides.y = snap.gy;
        nx += snap.dx;
        ny += snap.dy;
        stk.x = clampVal(nx / w, 0.04, 0.96);
        stk.y = clampVal(ny / h, 0.04, 0.96);
      } else if (dragState.type === "frame" && lastFrame) {
        let ndx = dragState.initDx + (cx - dragState.startX) / w;
        let ndy = dragState.initDy + (cy - dragState.startY) / h;
        const fr = lastFrame.rect;
        const curCx = fr.x + fr.w / 2 + (ndx - frameOffset.dx) * w;
        const curCy = fr.y + fr.h / 2 + (ndy - frameOffset.dy) * h;
        const snap = solveSnap(
          boxFrom(curCx, curCy, fr.w / 2, fr.h / 2),
          placedStickers.map((o) => itemBounds(o, w, h)).concat([calBounds()]),
          w,
          h,
          snapTol
        );
        guides.active = true;
        guides.x = snap.gx;
        guides.y = snap.gy;
        frameOffset.dx = clampVal(ndx + snap.dx / w, -1, 1);
        frameOffset.dy = clampVal(ndy + snap.dy / h, -1, 1);
      } else if (dragState.type === "frame-resize" && lastFrame) {
        const dist = Math.max(1, Math.hypot(cx - lastFrame.cx, cy - lastFrame.cy));
        frameScale = clampVal(dragState.initScale * (dist / dragState.startDist), FRAME_MIN, FRAME_MAX);
      } else if (dragState.type === "cal-resize") {
        const ccx = lastCalRect.x + lastCalRect.w / 2;
        const ccy = lastCalRect.y + lastCalRect.h / 2;
        const dist = Math.max(1, Math.hypot(cx - ccx, cy - ccy));
        calScale = clampVal(dragState.initScale * (dist / dragState.startDist), CAL_MIN, calMaxScale);
      } else if (dragState.type === "resize" && stk) {
        const box = getStickerDrawBox(stk, w, h);
        const dist = Math.max(1, Math.hypot(cx - box.cx, cy - box.cy));
        stk.size = clampVal(dragState.initSize * (dist / dragState.startDist), STK_MIN, STK_MAX);
      } else if (dragState.type === "rotate" && stk) {
        const box = getStickerDrawBox(stk, w, h);
        const angle = Math.atan2(cy - box.cy, cx - box.cx);
        stk.rot = snapAngle(dragState.initRot + (angle - dragState.startAngle));
      } else if (dragState.type === "calendar") {
        if (!dragState.moved && Math.hypot(cx - dragState.startX, cy - dragState.startY) < 6 * getCssScale()) return;
        dragState.moved = true;
        let ndx = dragState.initDx + (cx - dragState.startX) / w;
        let ndy = dragState.initDy + (cy - dragState.startY) / h;
        // Predict the card centre from the last frame and snap it to the canvas centre lines
        const curCx = lastCalRect.x + lastCalRect.w / 2 + (ndx - calOffset.dx) * w;
        const curCy = lastCalRect.y + lastCalRect.h / 2 + (ndy - calOffset.dy) * h;
        const snap = solveSnap(
          boxFrom(curCx, curCy, lastCalRect.w / 2, lastCalRect.h / 2),
          placedStickers.map((o) => itemBounds(o, w, h)).concat(lastFrame ? [frameBounds()] : []),
          w,
          h,
          snapTol
        );
        guides.active = true;
        guides.x = snap.gx;
        guides.y = snap.gy;
        ndx += snap.dx / w;
        ndy += snap.dy / h;
        calOffset.dx = clampVal(ndx, -0.75, 0.75);
        calOffset.dy = clampVal(ndy, -0.75, 0.75);
      } else {
        return;
      }
      paintWallpaperSync(false);
    });

    const endWpDrag = (e) => {
      activePointers.delete(e.pointerId);
      if (wpCanvas.hasPointerCapture && wpCanvas.hasPointerCapture(e.pointerId)) {
        wpCanvas.releasePointerCapture(e.pointerId);
      }
      if (pinchState && activePointers.size < 2) {
        pinchState = null;
        dragState = null;
      }
      if (activePointers.size === 0) {
        // A tap (no drag) on the calendar picks a date to mark
        if (dragState && dragState.type === "calendar" && !dragState.moved) {
          const cell = lastDayCells.find(
            (c) => dragState.startX >= c.x && dragState.startX <= c.x + c.w && dragState.startY >= c.y && dragState.startY <= c.y + c.h
          );
          selectedDay = cell ? (selectedDay === cell.key ? null : cell.key) : null;
          syncDayToolsUI();
          paintWallpaperSync(false);
        }
        dragState = null;
        wpCanvas.classList.remove("is-dragging");
        if (guides.active) {
          guides.active = false;
          guides.x = null;
          guides.y = null;
          paintWallpaperSync(false);
        }
      }
    };
    wpCanvas.addEventListener("pointerup", endWpDrag);
    wpCanvas.addEventListener("pointercancel", endWpDrag);

    // Mouse wheel / trackpad pinch over a sticker resizes it (Shift + wheel rotates)
    wpCanvas.addEventListener(
      "wheel",
      (e) => {
        const { cx, cy } = getCanvasCoords(e);
        const hit = hitTestSticker(cx, cy);
        const wheelTop = hit ? null : hitTop(cx, cy);
        if (wheelTop && wheelTop.type === "frame") {
          e.preventDefault();
          if (!frameSelected || selectedStickerId) {
            selectedStickerId = null;
            calSelected = false;
            frameSelected = true;
            syncStickerToolsUI();
          }
          const unitF = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
          const deltaF = (e.deltaY || e.deltaX) * unitF;
          frameScale = clampVal(frameScale * Math.exp(-deltaF * 0.0015), FRAME_MIN, FRAME_MAX);
          paintWallpaperSync(false);
          return;
        }
        if (!hit && wheelTop && wheelTop.type === "cal") {
          e.preventDefault();
          if (!calSelected || selectedStickerId) {
            selectedStickerId = null;
            frameSelected = false;
            calSelected = true;
            syncStickerToolsUI();
          }
          const unitC = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
          const deltaC = (e.deltaY || e.deltaX) * unitC;
          calScale = clampVal(calScale * Math.exp(-deltaC * 0.0015), CAL_MIN, calMaxScale);
          paintWallpaperSync(false);
          return;
        }
        if (!hit) return;
        e.preventDefault();
        const stk = hit.stk;
        if (selectedStickerId !== stk.id) {
          selectedStickerId = stk.id;
          syncStickerToolsUI();
        }
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
        const delta = (e.deltaY || e.deltaX) * unit;
        if (e.shiftKey) {
          stk.rot = snapAngle((stk.rot || 0) + delta * 0.004);
        } else {
          stk.size = clampVal(stk.size * Math.exp(-delta * 0.0018), STK_MIN, STK_MAX);
        }
        paintWallpaperSync(false);
      },
      { passive: false }
    );

    // Sticker mini-toolbar actions
    const modifySelectedSticker = (fn) => {
      const stk = placedStickers.find((s) => s.id === selectedStickerId);
      if (!stk) return;
      audio.playClick();
      fn(stk);
      paintWallpaperSync(false);
    };

    const resizeSelectedLayer = (factor) => {
      if (selectedStickerId) return false;
      if (frameSelected) {
        frameScale = clampVal(frameScale * factor, FRAME_MIN, FRAME_MAX);
      } else if (calSelected) {
        calScale = clampVal(calScale * factor, CAL_MIN, calMaxScale);
      } else {
        return false;
      }
      audio.playClick();
      paintWallpaperSync(false);
      return true;
    };
    if (wpStkSmaller) {
      wpStkSmaller.addEventListener("click", (e) => {
        if (resizeSelectedLayer(1 / 1.1)) e.stopImmediatePropagation();
      });
    }
    if (wpStkBigger) {
      wpStkBigger.addEventListener("click", (e) => {
        if (resizeSelectedLayer(1.1)) e.stopImmediatePropagation();
      });
    }

    // 🔍 zoom: enlarge the preview canvas (editing still works while zoomed)
    const wpZoomBtn = document.getElementById("wp-zoom-btn");
    if (wpZoomBtn) {
      wpZoomBtn.addEventListener("click", () => {
        const stage = wpCanvas.closest(".wp-preview-stage");
        if (!stage) return;
        audio.playClick();
        const on = !stage.classList.contains("is-zoomed");
        stage.classList.toggle("is-zoomed", on);
        wpZoomBtn.setAttribute("aria-pressed", String(on));
        wpZoomBtn.textContent = on ? "🔍 fit" : "🔍 zoom";
        requestAnimationFrame(() => {
          paintWallpaperSync(false);
          stage.scrollIntoView({ block: "start", behavior: "smooth" });
        });
      });
    }

    // Month / year navigation (form arrows + arrows above the preview)
    const stepMonth = (delta) => {
      let { year, monthIdx } = getYM();
      monthIdx += delta;
      if (monthIdx < 0) { monthIdx = 11; year -= 1; }
      if (monthIdx > 11) { monthIdx = 0; year += 1; }
      wpMonthEl.value = String(monthIdx);
      wpYearEl.value = String(year);
      audio.playClick();
      selectedDay = null;
      syncDayToolsUI();
      paintWallpaperSync(false);
    };
    // Arrows above the preview step months; the arrows beside the year box step years
    const stepYear = (delta) => {
      const { year } = getYM();
      wpYearEl.value = String(Math.max(1900, Math.min(2200, year + delta)));
      audio.playClick();
      selectedDay = null;
      syncDayToolsUI();
      paintWallpaperSync(false);
    };
    const navPrev = document.getElementById("wp-nav-prev");
    const navNext = document.getElementById("wp-nav-next");
    if (navPrev) navPrev.addEventListener("click", () => stepMonth(-1));
    if (navNext) navNext.addEventListener("click", () => stepMonth(1));
    const yearPrev = document.getElementById("wp-month-prev");
    const yearNext = document.getElementById("wp-month-next");
    if (yearPrev) yearPrev.addEventListener("click", () => stepYear(-1));
    if (yearNext) yearNext.addEventListener("click", () => stepYear(1));
    if (wpYearEl) {
      wpYearEl.addEventListener("input", () => {
        if (/^\d{4}$/.test(wpYearEl.value)) paintWallpaperSync(false);
      });
      wpYearEl.addEventListener("change", () => {
        wpYearEl.value = String(getYM().year);
        selectedDay = null;
        syncDayToolsUI();
        paintWallpaperSync(false);
      });
    }

    // Day marks (tap a date on the calendar, then pick a mark or type a tiny label)
    const updateDayMark = (fn) => {
      if (!selectedDay) return;
      const next = { ...(dayMarks[selectedDay] || {}) };
      fn(next);
      if (!next.icon && !next.label) delete dayMarks[selectedDay];
      else dayMarks[selectedDay] = next;
      saveDayMarks();
      syncDayToolsUI();
      paintWallpaperSync(false);
    };
    if (wpDayTools) {
      wpDayTools.querySelectorAll("[data-mark]").forEach((b) => {
        b.addEventListener("click", () => {
          audio.playClick();
          updateDayMark((m) => {
            m.icon = m.icon === b.dataset.mark ? "" : b.dataset.mark;
          });
        });
      });
    }
    if (wpDayText) {
      wpDayText.addEventListener("input", () =>
        updateDayMark((m) => {
          m.label = wpDayText.value.trim().slice(0, 12);
        })
      );
    }
    if (wpDayClear) {
      wpDayClear.addEventListener("click", () => {
        audio.playClick();
        if (selectedDay) delete dayMarks[selectedDay];
        saveDayMarks();
        if (wpDayText) wpDayText.value = "";
        syncDayToolsUI();
        paintWallpaperSync(false);
      });
    }

    if (wpStkSmaller) {
      wpStkSmaller.addEventListener("click", () =>
        modifySelectedSticker((s) => { s.size = Math.max(STK_MIN, s.size / 1.15); })
      );
    }
    if (wpStkBigger) {
      wpStkBigger.addEventListener("click", () =>
        modifySelectedSticker((s) => { s.size = Math.min(STK_MAX, s.size * 1.15); })
      );
    }
    if (wpStkRotL) {
      wpStkRotL.addEventListener("click", () =>
        modifySelectedSticker((s) => { s.rot = (s.rot || 0) - Math.PI / 12; })
      );
    }
    if (wpStkRotR) {
      wpStkRotR.addEventListener("click", () =>
        modifySelectedSticker((s) => { s.rot = (s.rot || 0) + Math.PI / 12; })
      );
    }
    if (wpStkDelete) {
      wpStkDelete.addEventListener("click", () => removeSelectedSticker());
    }

    if (wpResetLayoutBtn) {
      wpResetLayoutBtn.addEventListener("click", () => {
        audio.playClick();
        calOffset = { dx: 0, dy: 0 };
        placedStickers = [];
        calZ = 0;
        calScale = 1;
        calSelected = false;
        frameOffset = { dx: 0, dy: 0 };
        frameScale = 1;
        frameZ = 0;
        frameSelected = false;
        calRank = 1;
        frameRank = 0;
        selectedDay = null;
        selectedStickerId = null;
        syncStickerToolsUI();
        paintWallpaperSync(false);
      });
    }

    const syncCustomSizeUI = () => {
      if (wpCustomSizeWrap) {
        wpCustomSizeWrap.hidden = wpSizeEl.value !== "custom";
      }
      const isBlank = wpShapeEl && wpShapeEl.value === "none";
      if (wpCharField) wpCharField.hidden = isBlank;
      if (wpUploadRow) wpUploadRow.hidden = isBlank;
    };

    [wpMonthEl, wpSizeEl, wpThemeEl, wpShapeEl, wpCharEl].forEach((sel) => {
      if (!sel) return;
      sel.addEventListener("change", () => {
        audio.playClick();
        if (sel === wpSizeEl) {
          calOffset = { dx: 0, dy: 0 };
        }
        syncCustomSizeUI();
        renderWallpaper();
      });
    });

    [wpCustomW, wpCustomH].forEach((inp) => {
      if (!inp) return;
      inp.addEventListener("change", () => {
        audio.playClick();
        renderWallpaper();
      });
    });

    if (wpUploadInput) {
      wpUploadInput.addEventListener("change", () => {
        const file = wpUploadInput.files && wpUploadInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            audio.playBoop();
            uploadedCharImg = img;
            if (wpUploadedOpt) {
              wpUploadedOpt.hidden = false;
              wpUploadedOpt.textContent = `✨ Uploaded: ${file.name.slice(0, 18)}`;
            }
            if (wpUploadClear) wpUploadClear.hidden = false;
            wpCharEl.value = "uploaded";
            renderWallpaper();
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    if (wpUploadClear) {
      wpUploadClear.addEventListener("click", () => {
        audio.playClick();
        uploadedCharImg = null;
        if (wpUploadInput) wpUploadInput.value = "";
        if (wpUploadedOpt) wpUploadedOpt.hidden = true;
        wpUploadClear.hidden = true;
        if (wpCharEl.value === "uploaded") {
          wpCharEl.value = "chibi-fern-stark";
        }
        renderWallpaper();
      });
    }

    syncCustomSizeUI();

    wpDownloadBtn.addEventListener("click", async () => {
      audio.playGiftChime();
      await renderWallpaper(true);
      const { w, h } = getCanvasDimensions();
      const link = document.createElement("a");
      const tagName = wpShapeEl && wpShapeEl.value === "none" ? "blank" : wpCharEl.value;
      const ymNow = getYM();
      const filename = `${getPlayerSlug()}-${ymKey(ymNow.year, ymNow.monthIdx)}-${w}x${h}-${tagName}.png`;
      link.download = filename;
      link.href = wpCanvas.toDataURL("image/png");
      link.click();
      paintWallpaperSync(false);
      if (wpStatusEl) {
        wpStatusEl.textContent = `saved ${filename} ♡`;
      }
    });

    onPlayerNameUpdated = () => renderWallpaper();

    onThemeUpdated = (newActiveKey) => {
      syncWallpaperThemeOptions(newActiveKey);
      syncSecretShapesVisibility();
      repaintTrayThumbs();
      renderWallpaper();
      if (typeof renderMazeCallback === "function") renderMazeCallback();
    };

    syncWallpaperThemeOptions(activeThemeKey);
    renderWallpaper();
  }

  /* =========================================================
     TAB 2: MINI GAMES ARCADE (MAZE + MEMORY + PUZZLE + PRIZE GALLERY)
     ========================================================= */
  const panelGames = document.getElementById("panel-games");
  const subgameViews = {
    maze: document.getElementById("subgame-maze"),
    memory: document.getElementById("subgame-memory"),
    puzzle: document.getElementById("subgame-puzzle"),
    gallery: document.getElementById("subgame-gallery")
  };
  const gamePills = document.querySelectorAll(".game-pill[data-subgame]");
  const galleryCountBadge = document.getElementById("gallery-count-badge");
  const prizeGalleryGrid = document.getElementById("prize-gallery-grid");

  const prizeModal = document.getElementById("prize-modal");
  const prizeModalClose = document.getElementById("prize-modal-close");
  const prizeRibbonEl = document.getElementById("prize-ribbon");
  const prizeTitleEl = document.getElementById("prize-modal-title");
  const prizeImgEl = document.getElementById("prize-img");
  const prizeMsgEl = document.getElementById("prize-msg");
  const prizeDownloadBtn = document.getElementById("prize-download-btn");
  const prizeGalleryJumpBtn = document.getElementById("prize-gallery-jump-btn");

  const mazeCanvas = document.getElementById("maze-canvas");
  const mazeStepsEl = document.getElementById("maze-steps");
  const mazeStatusEl = document.getElementById("maze-status-text");
  const mazeResetBtn = document.getElementById("maze-reset-btn");
  const mazePrizeBtn = document.getElementById("maze-prize-btn");

  const switchSubgame = (key) => {
    gamePills.forEach((pill) => {
      const match = pill.dataset.subgame === key;
      pill.classList.toggle("is-active", match);
      pill.setAttribute("aria-selected", String(match));
    });
    Object.entries(subgameViews).forEach(([k, el]) => {
      if (el) el.hidden = k !== key;
    });
  };

  gamePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      audio.playClick();
      switchSubgame(pill.dataset.subgame);
    });
  });

  // Persistent Unlocked Prizes (Maze Drawing + 2 Bonus Die-Cut Stickers!)
  let unlockedPrizes = { maze: false, memory: false, puzzle: false };
  try {
    const saved = JSON.parse(localStorage.getItem("gift-unlocked-prizes") || "null");
    if (saved && typeof saved === "object") {
      unlockedPrizes = {
        maze: Boolean(saved.maze),
        memory: Boolean(saved.memory),
        puzzle: Boolean(saved.puzzle)
      };
    }
    if (localStorage.getItem("gift-maze-won") === "1") {
      unlockedPrizes.maze = true;
    }
  } catch (e) {}

  const saveUnlockedPrizes = () => {
    try {
      localStorage.setItem("gift-unlocked-prizes", JSON.stringify(unlockedPrizes));
      if (unlockedPrizes.maze) localStorage.setItem("gift-maze-won", "1");
    } catch (e) {}
  };

  const loadSimpleImg = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });

  // Generate cute high-res die-cut collectible reward stickers on an offscreen canvas!
  const rewardStickerCache = {};
  const buildRewardStickerUrl = async (key) => {
    const cfg = GIFT_CONFIG.gamePrizes && GIFT_CONFIG.gamePrizes[key];
    if (cfg && cfg.customImage) return cfg.customImage;
    if (rewardStickerCache[key]) return rewardStickerCache[key];

    const c = document.createElement("canvas");
    c.width = 360;
    c.height = 360;
    const ctx = c.getContext("2d");

    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const drawRibbonBanner = (text, fillColor, strokeColor) => {
      const bw = 270;
      const bh = 46;
      const bx = (360 - bw) / 2;
      const by = 286;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 23);
      ctx.fillStyle = fillColor;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = strokeColor;
      ctx.stroke();

      ctx.fillStyle = "#fffdf6";
      ctx.font = '700 22px "Pixelify Sans", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 180, by + bh / 2 + 1);
      ctx.restore();
    };

    const drawSparkle = (x, y, size, color) => {
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - size);
      ctx.quadraticCurveTo(x, y, x + size, y);
      ctx.quadraticCurveTo(x, y, x, y + size);
      ctx.quadraticCurveTo(x, y, x - size, y);
      ctx.quadraticCurveTo(x, y, x, y - size);
      ctx.fill();
      ctx.restore();
    };

    if (key === "memory") {
      // Scalloped Pastel Strawberry × Cream Die-Cut Sticker featuring Falin & Miku!
      const cx = 180;
      const cy = 166;
      const r = 136;
      ctx.save();
      ctx.fillStyle = "#fffdf6";
      ctx.beginPath();
      ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffdce6";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.setLineDash([12, 8]);
      ctx.strokeStyle = "#eb7896";
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      const [falinImg, mikuImg] = await Promise.all([
        loadSimpleImg("assets/characters/chibi-falin.png"),
        loadSimpleImg("assets/characters/chibi-miku.png")
      ]);
      if (falinImg) {
        const sc = Math.min(165 / falinImg.width, 195 / falinImg.height);
        ctx.drawImage(falinImg, cx - 54 - (falinImg.width * sc) / 2, cy - 10 - (falinImg.height * sc) / 2, falinImg.width * sc, falinImg.height * sc);
      }
      if (mikuImg) {
        const sc = Math.min(165 / mikuImg.width, 195 / mikuImg.height);
        ctx.drawImage(mikuImg, cx + 54 - (mikuImg.width * sc) / 2, cy - 8 - (mikuImg.height * sc) / 2, mikuImg.width * sc, mikuImg.height * sc);
      }
      drawSparkle(68, 66, 16, "#ff9eb5");
      drawSparkle(296, 74, 14, "#a8d848");
      drawSparkle(282, 244, 12, "#f06d88");
      drawRibbonBanner("COZY DUO ★", "#eb7896", "#6b4232");
    } else {
      // Pastel Sherbet × Matcha Die-Cut Sticker featuring Laios with Frying Pan!
      const cx = 180;
      const cy = 166;
      const r = 136;
      ctx.save();
      ctx.fillStyle = "#fffdf6";
      ctx.beginPath();
      ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#eef9cc";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.setLineDash([12, 8]);
      ctx.strokeStyle = "#e87234";
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      const laiosImg = await loadSimpleImg("assets/characters/laios-pan.png");
      if (laiosImg) {
        const sc = Math.min(230 / laiosImg.width, 230 / laiosImg.height);
        ctx.drawImage(laiosImg, cx - (laiosImg.width * sc) / 2, cy - 10 - (laiosImg.height * sc) / 2, laiosImg.width * sc, laiosImg.height * sc);
      }
      drawSparkle(74, 68, 16, "#e87234");
      drawSparkle(290, 74, 15, "#f06d88");
      drawSparkle(80, 240, 12, "#7eb01e");
      drawRibbonBanner("DUNGEON CHEF ♡", "#e87234", "#6b4232");
    }

    const url = c.toDataURL("image/png");
    rewardStickerCache[key] = url;
    return url;
  };

  let currentModalPrize = null;

  const getPrizeMeta = async (key) => {
    if (key === "maze") {
      const m = GIFT_CONFIG.mazePrize || {};
      return {
        key: "maze",
        ribbon: "★ YOU FOUND FALIN! ★",
        badge: "🗺 Maze Prize",
        title: m.title || "Secret Prize Drawing ♡",
        image: m.image || "assets/prizes/maze-dunmeshi.png",
        downloadName: withPlayerSlug(m.downloadName || "jackjack-secret-prize.png"),
        message: m.message || "You rescued Falin! Saved to your Prize Gallery ♡",
        lockedHint: "Beat the Dungeon Maze to unlock your secret downloadable drawing!"
      };
    }
    const cfg = (GIFT_CONFIG.gamePrizes && GIFT_CONFIG.gamePrizes[key]) || {};
    const imgUrl = await buildRewardStickerUrl(key);
    return {
      key,
      ribbon: cfg.ribbon || "★ BONUS STICKER UNLOCKED! ★",
      badge: key === "memory" ? "🃏 Memory Sticker" : "🧩 Puzzle Sticker",
      title: cfg.title || "Secret Bonus Sticker ★",
      stickerName: cfg.stickerName || "Bonus Sticker",
      image: imgUrl,
      downloadName: withPlayerSlug(cfg.downloadName || `jackjack-${key}-sticker.png`),
      message: cfg.message || "Added to ★ stickers, 📅 wallpaper, & your Prize Gallery!",
      lockedHint:
        key === "memory"
          ? "Match every Sohma to their zodiac animal in Memory Match to unlock this bonus sticker!"
          : "Solve the 3×3 Sliding Puzzle to unlock this bonus sticker!"
    };
  };

  const triggerDownloadUrl = (href, filename) => {
    audio.playGiftChime();
    const link = document.createElement("a");
    link.href = href;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const openPrizeModalFor = async (key) => {
    if (!prizeModal) return;
    const meta = await getPrizeMeta(key);
    currentModalPrize = meta;
    if (prizeRibbonEl) prizeRibbonEl.textContent = meta.ribbon;
    if (prizeTitleEl) prizeTitleEl.textContent = meta.title;
    if (prizeImgEl) prizeImgEl.src = meta.image;
    if (prizeMsgEl) prizeMsgEl.textContent = meta.message;
    prizeModal.hidden = false;
  };

  const closePrizeModal = () => {
    if (!prizeModal) return;
    audio.playClick();
    prizeModal.hidden = true;
  };

  if (prizeModalClose) prizeModalClose.addEventListener("click", closePrizeModal);
  if (prizeModal) {
    prizeModal.addEventListener("click", (e) => {
      if (e.target === prizeModal) closePrizeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && prizeModal && !prizeModal.hidden) closePrizeModal();
  });

  if (prizeDownloadBtn) {
    prizeDownloadBtn.addEventListener("click", () => {
      if (!currentModalPrize) return;
      triggerDownloadUrl(currentModalPrize.image, currentModalPrize.downloadName);
    });
  }

  if (prizeGalleryJumpBtn) {
    prizeGalleryJumpBtn.addEventListener("click", () => {
      closePrizeModal();
      switchSubgame("gallery");
    });
  }

  const syncUnlockedRewardStickersAndGallery = async () => {
    // 1. Update badge count
    const unlockedCount = ["maze", "memory", "puzzle"].filter((k) => unlockedPrizes[k]).length;
    if (galleryCountBadge) {
      galleryCountBadge.textContent = `${unlockedCount}/3`;
    }
    if (mazePrizeBtn) {
      mazePrizeBtn.hidden = !unlockedPrizes.maze;
    }

    // 2. Sync bonus stickers into ★ stickers + 📅 wallpaper sticker tray!
    const nextRewards = [];
    if (unlockedPrizes.maze) {
      nextRewards.push({
        id: "reward-stk-maze",
        name: "Ice Cream Picnic",
        image: "assets/prizes/maze-dunmeshi-sticker.jpg",
        isWhitePaperSketch: false,
        isPolaroid: true,
        tilt: "2deg",
        caption: "Falin & Laios's ice cream picnic — won in the Dungeon Maze ★"
      });
    }
    for (const key of ["memory", "puzzle"]) {
      if (unlockedPrizes[key]) {
        const meta = await getPrizeMeta(key);
        nextRewards.push({
          id: `reward-stk-${key}`,
          name: meta.stickerName,
          image: meta.image,
          isWhitePaperSketch: false,
          isPolaroid: false,
          tilt: key === "memory" ? "-2deg" : "2deg",
          caption: `${meta.stickerName} — unlocked in Mini Games ★`
        });
      }
    }
    unlockedRewardStickers = nextRewards;
    renderStickerSheet();
    if (typeof onStickersUpdated === "function") onStickersUpdated();

    // 3. Render Prize Gallery cards
    if (!prizeGalleryGrid) return;
    const metas = await Promise.all(["maze", "memory", "puzzle"].map((k) => getPrizeMeta(k)));
    prizeGalleryGrid.innerHTML = "";

    metas.forEach((meta) => {
      const isUnlocked = Boolean(unlockedPrizes[meta.key]);
      const card = document.createElement("article");
      card.className = `gallery-card ${isUnlocked ? "is-unlocked" : "is-locked"}`;

      const badge = document.createElement("span");
      badge.className = "gallery-badge";
      badge.textContent = isUnlocked ? `${meta.badge} ✓` : `${meta.badge} • locked`;

      const artBox = document.createElement("div");
      artBox.className = "gallery-art-box";
      if (isUnlocked) {
        const img = document.createElement("img");
        img.src = meta.image;
        img.alt = meta.title;
        artBox.appendChild(img);
      } else {
        const lock = document.createElement("span");
        lock.className = "gallery-lock-icon";
        lock.textContent = "🔒 ?";
        artBox.appendChild(lock);
      }

      const title = document.createElement("h3");
      title.className = "gallery-title";
      title.textContent = isUnlocked ? meta.title : "Locked Prize ???";

      const desc = document.createElement("p");
      desc.className = "gallery-desc";
      desc.textContent = isUnlocked
        ? meta.key === "maze"
          ? "Saved forever in your gallery — download anytime ♡"
          : "Unlocked & ready to use in ★ stickers and 📅 wallpaper!"
        : meta.lockedHint;

      const actions = document.createElement("div");
      actions.className = "gallery-actions";
      if (isUnlocked) {
        const dlBtn = document.createElement("button");
        dlBtn.type = "button";
        dlBtn.className = "dock-btn dock-btn--primary";
        dlBtn.textContent = "⬇ download";
        dlBtn.addEventListener("click", () => triggerDownloadUrl(meta.image, meta.downloadName));
        actions.appendChild(dlBtn);
      } else {
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "dock-btn";
        playBtn.textContent = "▶ play game";
        playBtn.addEventListener("click", () => {
          audio.playClick();
          switchSubgame(meta.key);
        });
        actions.appendChild(playBtn);
      }

      card.append(badge, artBox, title, desc, actions);
      prizeGalleryGrid.appendChild(card);
    });
  };

  const unlockPrize = async (key) => {
    unlockedPrizes[key] = true;
    saveUnlockedPrizes();
    await syncUnlockedRewardStickersAndGallery();
    await openPrizeModalFor(key);
  };

  // ---------- GAME 1: LAIOS FINDS FALIN! 3-FLOOR DARK DUNGEON MAZE ----------
  const mazeDiffEl = document.getElementById("maze-diff");
  const mazeLevelEl = document.getElementById("maze-level-text");

  if (mazeCanvas) {
    const mCtx = mazeCanvas.getContext("2d");
    const VIEW = 15; // Scrolling camera shows only 15x15 cells at a time
    const CELL = mazeCanvas.width / VIEW;
    const MAZE_LEVELS = {
      1: { grid: 31, light: 4.5, bias: 0.6, compass: true, name: "Floor 1 — Dim Corridors" },
      2: { grid: 41, light: 3.4, bias: 0.5, compass: true, name: "Floor 2 — Lantern Light" },
      3: { grid: 51, light: 2.5, bias: 0.4, compass: false, name: "Floor 3 — Pitch Dark" }
    };

    let floorsCleared = 0;
    try {
      floorsCleared = Math.max(0, Math.min(3, Number(localStorage.getItem("gift-maze-floors")) || 0));
    } catch (e) {}
    if (unlockedPrizes.maze) floorsCleared = 3;

    let mazeLevel = Math.min(3, floorsCleared + 1);
    let GRID = MAZE_LEVELS[mazeLevel].grid;
    let mazeGrid = [];
    let player = { x: 1, y: 1, facingLeft: false };
    let goal = { x: GRID - 2, y: GRID - 2 };
    let visitedTrail = new Set();
    let activePath = [{ x: 1, y: 1 }];
    let seenCells = new Set();
    let steps = 0;
    let wonCurrent = false;
    let advanceTimer = null;
    let autoWalkTimer = null;
    let tapTarget = null;

    const saveFloors = () => {
      try {
        localStorage.setItem("gift-maze-floors", String(floorsCleared));
      } catch (e) {}
    };

    const laiosSprite = new Image();
    const falinSprite = new Image();
    laiosSprite.onload = () => drawMaze();
    falinSprite.onload = () => drawMaze();
    laiosSprite.src = "assets/characters/laios-pan.png";
    falinSprite.src = "assets/characters/chibi-falin.png";

    if (mazePrizeBtn) {
      mazePrizeBtn.addEventListener("click", () => {
        audio.playGiftChime();
        openPrizeModalFor("maze");
      });
    }

    const syncLevelSelect = () => {
      if (mazeDiffEl) {
        Array.from(mazeDiffEl.options).forEach((opt) => {
          const lv = Number(opt.value);
          const base = MAZE_LEVELS[lv].name;
          opt.disabled = lv > floorsCleared + 1;
          opt.textContent =
            lv <= floorsCleared ? `${base} ✓` : lv > floorsCleared + 1 ? `🔒 ${base}` : base;
        });
        mazeDiffEl.value = String(mazeLevel);
      }
      if (mazeLevelEl) mazeLevelEl.textContent = `${mazeLevel} / 3`;
    };

    // Growing-Tree perfect maze (no shortcut loops) + BFS farthest goal
    const generateMaze = (gridSize, bias) => {
      const grid = Array.from({ length: gridSize }, () => Array(gridSize).fill(1));
      const active = [[1, 1]];
      grid[1][1] = 0;
      const dirs = [[0, -2], [2, 0], [0, 2], [-2, 0]];

      while (active.length > 0) {
        const pickIdx =
          Math.random() < bias ? active.length - 1 : Math.floor(Math.random() * active.length);
        const [cx, cy] = active[pickIdx];
        const shuffled = dirs.slice().sort(() => Math.random() - 0.5);
        let carved = false;
        for (const [dx, dy] of shuffled) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx > 0 && ny > 0 && nx < gridSize - 1 && ny < gridSize - 1 && grid[ny][nx] === 1) {
            grid[cy + dy / 2][cx + dx / 2] = 0;
            grid[ny][nx] = 0;
            active.push([nx, ny]);
            carved = true;
            break;
          }
        }
        if (!carved) active.splice(pickIdx, 1);
      }

      const dist = Array.from({ length: gridSize }, () => Array(gridSize).fill(-1));
      const queue = [[1, 1]];
      dist[1][1] = 0;
      let farthest = { x: gridSize - 2, y: gridSize - 2, d: 0 };
      for (let head = 0; head < queue.length; head++) {
        const [qx, qy] = queue[head];
        const d = dist[qy][qx];
        if (d > farthest.d) farthest = { x: qx, y: qy, d };
        for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
          const nx = qx + dx;
          const ny = qy + dy;
          if (grid[ny] && grid[ny][nx] === 0 && dist[ny][nx] === -1) {
            dist[ny][nx] = d + 1;
            queue.push([nx, ny]);
          }
        }
      }
      return { grid, goal: { x: farthest.x, y: farthest.y } };
    };

    const revealAround = () => {
      const r = MAZE_LEVELS[mazeLevel].light;
      const ri = Math.ceil(r);
      for (let dy = -ri; dy <= ri; dy++) {
        for (let dx = -ri; dx <= ri; dx++) {
          if (Math.hypot(dx, dy) > r) continue;
          const x = player.x + dx;
          const y = player.y + dy;
          if (x >= 0 && y >= 0 && x < GRID && y < GRID) {
            seenCells.add(`${x},${y}`);
            if (!seenBox) seenBox = { minX: x, maxX: x, minY: y, maxY: y };
            seenBox.minX = Math.min(seenBox.minX, x);
            seenBox.maxX = Math.max(seenBox.maxX, x);
            seenBox.minY = Math.min(seenBox.minY, y);
            seenBox.maxY = Math.max(seenBox.maxY, y);
          }
        }
      }
    };

    const drawMazeRoundedRect = (x, y, w, h, r) => {
      const cr = Math.min(r, w / 2, h / 2);
      mCtx.beginPath();
      mCtx.moveTo(x + cr, y);
      mCtx.arcTo(x + w, y, x + w, y + h, cr);
      mCtx.arcTo(x + w, y + h, x, y + h, cr);
      mCtx.arcTo(x, y + h, x, y, cr);
      mCtx.arcTo(x, y, x + w, y, cr);
      mCtx.closePath();
    };

    // Camera: follows Laios, unless the player is dragging the view around.
    // Dragging is limited to the explored area (plus one cell), so it can't peek into the dark.
    let panCam = null;
    let seenBox = null;
    const followCamera = () => {
      const half = Math.floor(VIEW / 2);
      return {
        camX: Math.max(0, Math.min(GRID - VIEW, player.x - half)),
        camY: Math.max(0, Math.min(GRID - VIEW, player.y - half))
      };
    };
    const getCamera = () => (panCam ? { camX: panCam.x, camY: panCam.y } : followCamera());
    const clampPan = (x, y) => {
      const f = followCamera();
      const max = GRID - VIEW;
      const b = seenBox || { minX: player.x, maxX: player.x, minY: player.y, maxY: player.y };
      const lo = (a, m) => Math.max(0, Math.min(a, m - 1));
      const hi = (a, m) => Math.min(max, Math.max(a, m + 2 - VIEW));
      return {
        x: Math.max(lo(f.camX, b.minX), Math.min(hi(f.camX, b.maxX), x)),
        y: Math.max(lo(f.camY, b.minY), Math.min(hi(f.camY, b.maxY), y))
      };
    };

    const mazePrompt = () => (mazeLevel < 3 ? "find the stairs..." : "find falin...");

    const drawMaze = () => {
      if (!mazeGrid.length) return;
      const pal = typeof getMazePalette === "function"
        ? getMazePalette(activeThemeKey)
        : {
            bg: "#fff7ee", cream: "#fffcf3", lime: "#c6e86a", limeSoft: "#eef9cc",
            accent: "#e87234", pink: "#f06d88", pinkSoft: "#ffdce3", cocoa: "#6b4232"
          };
      const cfg = MAZE_LEVELS[mazeLevel];
      const W = mazeCanvas.width;
      const { camX, camY } = getCamera();
      const activePathSet = new Set(activePath.map((p) => `${p.x},${p.y}`));

      mCtx.fillStyle = pal.cream;
      mCtx.fillRect(0, 0, W, W);

      const wallPad = CELL * 0.06;
      const wallRad = CELL * 0.22;
      const strokeW = Math.max(1.5, CELL * 0.06);

      // The camera can sit between cells while dragging, so draw one extra row/column
      const x0 = Math.floor(camX);
      const y0 = Math.floor(camY);
      const offX = (camX - x0) * CELL;
      const offY = (camY - y0) * CELL;
      const span = offX || offY ? VIEW + 1 : VIEW;

      // 1. Tiles
      for (let vy = 0; vy < span; vy++) {
        for (let vx = 0; vx < span; vx++) {
          const x = x0 + vx;
          const y = y0 + vy;
          if (x >= GRID || y >= GRID) continue;
          const px = vx * CELL - offX;
          const py = vy * CELL - offY;
          if (mazeGrid[y][x] === 1) {
            drawMazeRoundedRect(px + wallPad, py + wallPad, CELL - wallPad * 2, CELL - wallPad * 2, wallRad);
            mCtx.fillStyle = pal.lime;
            mCtx.fill();
            mCtx.lineWidth = strokeW;
            mCtx.strokeStyle = pal.cocoa;
            mCtx.stroke();
            drawMazeRoundedRect(px + wallPad + 3, py + wallPad + 2.5, CELL - wallPad * 2 - 6, CELL * 0.15, 2);
            mCtx.fillStyle = "rgba(255, 255, 255, 0.45)";
            mCtx.fill();
          } else {
            mCtx.fillStyle = pal.limeSoft;
            mCtx.beginPath();
            mCtx.arc(px + CELL / 2, py + CELL / 2, CELL * 0.07, 0, Math.PI * 2);
            mCtx.fill();
            if (visitedTrail.has(`${x},${y}`) && !(x === player.x && y === player.y)) {
              if (activePathSet.has(`${x},${y}`)) {
                // Current route from the start: bright pink breadcrumbs.
                mCtx.fillStyle = pal.pinkSoft;
                mCtx.beginPath();
                mCtx.arc(px + CELL / 2, py + CELL / 2, CELL * 0.18, 0, Math.PI * 2);
                mCtx.fill();
                mCtx.fillStyle = pal.pink;
                mCtx.beginPath();
                mCtx.arc(px + CELL / 2, py + CELL / 2, CELL * 0.082, 0, Math.PI * 2);
                mCtx.fill();
              } else {
                // Already explored & left behind: soft grey history dots.
                mCtx.fillStyle = "rgba(107, 78, 61, 0.16)";
                mCtx.beginPath();
                mCtx.arc(px + CELL / 2, py + CELL / 2, CELL * 0.13, 0, Math.PI * 2);
                mCtx.fill();
                mCtx.fillStyle = "rgba(107, 78, 61, 0.34)";
                mCtx.beginPath();
                mCtx.arc(px + CELL / 2, py + CELL / 2, CELL * 0.055, 0, Math.PI * 2);
                mCtx.fill();
              }
            }
          }
        }
      }

      // 2. Lantern fog of war (unexplored = dark, explored-but-far = dim)
      for (let vy = 0; vy < span; vy++) {
        for (let vx = 0; vx < span; vx++) {
          const x = x0 + vx;
          const y = y0 + vy;
          if (x >= GRID || y >= GRID) continue;
          const d = Math.hypot(x - player.x, y - player.y);
          let alpha = 0;
          if (!seenCells.has(`${x},${y}`)) {
            alpha = 0.95;
          } else if (d > cfg.light - 0.6) {
            alpha = Math.min(0.62, 0.28 + (d - cfg.light + 0.6) * 0.12);
          }
          if (alpha > 0) {
            mCtx.fillStyle = `rgba(48, 33, 27, ${alpha})`;
            mCtx.fillRect(vx * CELL - offX, vy * CELL - offY, CELL + 0.5, CELL + 0.5);
          }
        }
      }

      // 3. Goal: stairs on floors 1–2, Falin on floor 3 (only once discovered!)
      const gvx = goal.x - camX;
      const gvy = goal.y - camY;
      const goalInView = gvx > -1 && gvy > -1 && gvx < VIEW && gvy < VIEW;
      const goalSeen = seenCells.has(`${goal.x},${goal.y}`);
      if (goalInView && goalSeen) {
        const gx = gvx * CELL + CELL / 2;
        const gy = gvy * CELL + CELL / 2;
        mCtx.save();
        mCtx.fillStyle = pal.pinkSoft;
        mCtx.beginPath();
        mCtx.arc(gx, gy, CELL * 0.56, 0, Math.PI * 2);
        mCtx.fill();
        mCtx.lineWidth = 2;
        mCtx.setLineDash([4, 3]);
        mCtx.strokeStyle = pal.pink;
        mCtx.stroke();
        mCtx.setLineDash([]);
        mCtx.restore();

        if (mazeLevel < 3) {
          // Cute little staircase going down
          const sw = CELL * 0.62;
          const sh = CELL * 0.16;
          for (let i = 0; i < 3; i++) {
            const w = sw * (1 - i * 0.22);
            drawMazeRoundedRect(gx - w / 2, gy - sh * 1.5 + i * sh, w, sh * 0.9, 2);
            mCtx.fillStyle = pal.accent;
            mCtx.fill();
            mCtx.lineWidth = 1.5;
            mCtx.strokeStyle = pal.cocoa;
            mCtx.stroke();
          }
        } else if (falinSprite.complete && falinSprite.naturalWidth > 0) {
          const s = CELL * 1.18;
          const sc = Math.min(s / falinSprite.width, s / falinSprite.height);
          const dw = falinSprite.width * sc;
          const dh = falinSprite.height * sc;
          mCtx.drawImage(falinSprite, gx - dw / 2, gy - dh / 2, dw, dh);
        }
      }

      // 4. Tap-to-walk destination pulse
      if (tapTarget) {
        const tvx = tapTarget.x - camX;
        const tvy = tapTarget.y - camY;
        if (tvx > -1 && tvy > -1 && tvx < VIEW && tvy < VIEW) {
          mCtx.save();
          mCtx.strokeStyle = pal.pink;
          mCtx.lineWidth = 2.5;
          mCtx.setLineDash([5, 4]);
          mCtx.beginPath();
          mCtx.arc(tvx * CELL + CELL / 2, tvy * CELL + CELL / 2, CELL * 0.34, 0, Math.PI * 2);
          mCtx.stroke();
          mCtx.setLineDash([]);
          mCtx.restore();
        }
      }

      // 5. Laios with lantern ring
      const lx = (player.x - camX) * CELL + CELL / 2;
      const ly = (player.y - camY) * CELL + CELL / 2;
      mCtx.save();
      mCtx.fillStyle = pal.bg;
      mCtx.beginPath();
      mCtx.arc(lx, ly, CELL * 0.54, 0, Math.PI * 2);
      mCtx.fill();
      mCtx.lineWidth = 2.2;
      mCtx.strokeStyle = pal.accent;
      mCtx.stroke();
      if (laiosSprite.complete && laiosSprite.naturalWidth > 0) {
        const s = CELL * 1.18;
        const sc = Math.min(s / laiosSprite.width, s / laiosSprite.height);
        const dw = laiosSprite.width * sc;
        const dh = laiosSprite.height * sc;
        mCtx.translate(lx, ly);
        if (player.facingLeft) mCtx.scale(-1, 1);
        mCtx.drawImage(laiosSprite, -dw / 2, -dh / 2, dw, dh);
      }
      mCtx.restore();

      // 6. Heart compass on floors 1–2 only (points the general direction — walls still get in the way!)
      if (cfg.compass && !panCam && !(goalInView && goalSeen)) {
        const ang = Math.atan2(goal.y - player.y, goal.x - player.x);
        const rr = W / 2 - 22;
        const cx = W / 2 + Math.cos(ang) * rr;
        const cy = W / 2 + Math.sin(ang) * rr;
        mCtx.save();
        mCtx.translate(cx, cy);
        mCtx.rotate(ang);
        mCtx.beginPath();
        mCtx.moveTo(18, 0);
        mCtx.lineTo(4, -9);
        mCtx.lineTo(4, 9);
        mCtx.closePath();
        mCtx.fillStyle = pal.pink;
        mCtx.fill();
        mCtx.restore();
        mCtx.save();
        mCtx.beginPath();
        mCtx.arc(cx, cy, 12, 0, Math.PI * 2);
        mCtx.fillStyle = pal.pinkSoft;
        mCtx.fill();
        mCtx.lineWidth = 2;
        mCtx.strokeStyle = pal.cocoa;
        mCtx.stroke();
        mCtx.fillStyle = pal.pink;
        mCtx.font = '700 14px "Pixelify Sans", sans-serif';
        mCtx.textAlign = "center";
        mCtx.textBaseline = "middle";
        mCtx.fillText("♡", cx, cy + 1);
        mCtx.restore();
      }
    };

    renderMazeCallback = drawMaze;

    const mazeToastEl = document.getElementById("maze-toast");
    let mazeToastTimer = null;
    const showMazeToast = (text) => {
      if (!mazeToastEl) return;
      mazeToastEl.textContent = text;
      mazeToastEl.hidden = false;
      mazeToastEl.classList.remove("is-show");
      void mazeToastEl.offsetWidth;
      mazeToastEl.classList.add("is-show");
      clearTimeout(mazeToastTimer);
      mazeToastTimer = setTimeout(() => {
        mazeToastEl.classList.remove("is-show");
        mazeToastEl.hidden = true;
      }, 1700);
    };

    const cancelAutoWalk = () => {
      if (autoWalkTimer) {
        clearTimeout(autoWalkTimer);
        autoWalkTimer = null;
      }
      tapTarget = null;
    };

    const resetMaze = () => {
      cancelAutoWalk();
      if (advanceTimer) {
        clearTimeout(advanceTimer);
        advanceTimer = null;
      }
      const cfg = MAZE_LEVELS[mazeLevel];
      GRID = cfg.grid;
      const built = generateMaze(GRID, cfg.bias);
      mazeGrid = built.grid;
      goal = built.goal;
      player = { x: 1, y: 1, facingLeft: false };
      visitedTrail = new Set(["1,1"]);
      activePath = [{ x: 1, y: 1 }];
      seenCells = new Set();
      seenBox = null;
      panCam = null;
      revealAround();
      steps = 0;
      wonCurrent = false;
      if (mazeStepsEl) mazeStepsEl.textContent = "0";
      if (mazeStatusEl) {
        mazeStatusEl.textContent = mazePrompt();
      }
      syncLevelSelect();
      drawMaze();
    };

    const MAZE_DELTAS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
    const canWalk = (x, y) => x >= 0 && y >= 0 && x < GRID && y < GRID && mazeGrid[y][x] === 0;

    const movePlayer = (dir, silentWall = false, silentStep = false) => {
      if (wonCurrent) return false;
      const delta = MAZE_DELTAS[dir];
      if (!delta) return false;
      panCam = null; // any move snaps the view back to Laios
      if (dir === "left") player.facingLeft = true;
      if (dir === "right") player.facingLeft = false;

      const nx = player.x + delta[0];
      const ny = player.y + delta[1];
      if (!canWalk(nx, ny)) {
        if (!silentWall) audio.playClick();
        drawMaze();
        return false;
      }

      player.x = nx;
      player.y = ny;
      steps++;
      visitedTrail.add(`${nx},${ny}`);
      // Keep the active route as the path from start to player. Stepping back
      // pops the old cell; unexplored branches keep the route continuous.
      const prev = activePath[activePath.length - 2];
      if (prev && prev.x === nx && prev.y === ny) {
        activePath.pop();
      } else {
        activePath.push({ x: nx, y: ny });
      }
      revealAround();
      if (mazeStepsEl) mazeStepsEl.textContent = String(steps);
      if (!silentStep) audio.playBoop();
      drawMaze();

      if (nx === goal.x && ny === goal.y) {
        wonCurrent = true;
        audio.playGiftChime();
        if (mazeLevel > floorsCleared) {
          floorsCleared = mazeLevel;
          saveFloors();
        }
        if (mazeLevel < 3) {
          if (mazeStatusEl) mazeStatusEl.textContent = `floor ${mazeLevel} cleared! ★`;
          syncLevelSelect();
          advanceTimer = setTimeout(() => {
            mazeLevel += 1;
            resetMaze();
          }, 1500);
        } else {
          if (mazeStatusEl) mazeStatusEl.textContent = "rescued falin! ★";
          syncLevelSelect();
          setTimeout(() => unlockPrize("maze"), 260);
        }
      }
      return true;
    };

    // BFS shortest route for tap-to-walk (the maze is a perfect tree, so the
    // path is unique, but BFS keeps it correct if the generator ever changes).
    const findPathTo = (tx, ty) => {
      const targetKey = `${tx},${ty}`;
      // Only auto-walk through corridors the player has actually revealed.
      // This keeps tap-to-walk from acting like an omniscient maze solver.
      if (!canWalk(tx, ty) || !seenCells.has(targetKey)) return null;
      if (tx === player.x && ty === player.y) return [];
      const startKey = `${player.x},${player.y}`;
      const cameFrom = new Map();
      cameFrom.set(startKey, null);
      const queue = [[player.x, player.y]];
      const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      while (queue.length) {
        const [cx, cy] = queue.shift();
        if (cx === tx && cy === ty) {
          const path = [];
          let key = `${cx},${cy}`;
          while (key && key !== startKey) {
            const [px, py] = key.split(",").map(Number);
            path.push({ x: px, y: py });
            const prev = cameFrom.get(key);
            key = prev ? `${prev.x},${prev.y}` : null;
          }
          return path.reverse();
        }
        for (const [dx, dy] of dirs) {
          const nx = cx + dx;
          const ny = cy + dy;
          const nk = `${nx},${ny}`;
          if (canWalk(nx, ny) && seenCells.has(nk) && !cameFrom.has(nk)) {
            cameFrom.set(nk, { x: cx, y: cy });
            queue.push([nx, ny]);
          }
        }
      }
      return null;
    };

    const autoWalkTo = (tx, ty) => {
      const path = findPathTo(tx, ty);
      if (!path) {
        audio.playClick();
        showMazeToast("can't reach there yet — explore first! ♡");
        return;
      }
      if (path.length === 0) {
        audio.playClick();
        return;
      }
      cancelAutoWalk();
      tapTarget = { x: tx, y: ty };
      audio.playBoop();
      if (mazeStatusEl) mazeStatusEl.textContent = "walking there...";
      drawMaze();
      let index = 0;
      const step = () => {
        autoWalkTimer = null;
        if (wonCurrent) {
          tapTarget = null;
          return;
        }
        if (index >= path.length) {
          tapTarget = null;
          if (mazeStatusEl) mazeStatusEl.textContent = mazePrompt();
          drawMaze();
          return;
        }
        const next = path[index++];
        const dx = next.x - player.x;
        const dy = next.y - player.y;
        let dir = null;
        for (const key of Object.keys(MAZE_DELTAS)) {
          const [ddx, ddy] = MAZE_DELTAS[key];
          if (ddx === dx && ddy === dy) dir = key;
        }
        if (!dir || !movePlayer(dir, true, true)) {
          tapTarget = null;
          if (mazeStatusEl) mazeStatusEl.textContent = mazePrompt();
          drawMaze();
          return;
        }
        if (!wonCurrent) {
          autoWalkTimer = setTimeout(step, 78);
        } else {
          tapTarget = null;
          drawMaze();
        }
      };
      autoWalkTimer = setTimeout(step, 55);
    };


    document.querySelectorAll(".dpad-btn[data-dir]").forEach((btn) => {
      let holdTimer = null;
      const stopHold = () => {
        if (holdTimer) {
          clearInterval(holdTimer);
          holdTimer = null;
        }
      };
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        cancelAutoWalk();
        stopHold();
        movePlayer(btn.dataset.dir);
        holdTimer = setInterval(() => {
          if (!movePlayer(btn.dataset.dir, true) || wonCurrent) stopHold();
        }, 115);
      });
      btn.addEventListener("pointerup", stopHold);
      btn.addEventListener("pointerleave", stopHold);
      btn.addEventListener("pointercancel", stopHold);
    });

    document.addEventListener("keydown", (e) => {
      if (!panelGames || panelGames.hidden) return;
      if (!subgameViews.maze || subgameViews.maze.hidden) return;
      if (prizeModal && !prizeModal.hidden) return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const map = {
        ArrowUp: "up", w: "up", W: "up",
        ArrowDown: "down", s: "down", S: "down",
        ArrowLeft: "left", a: "left", A: "left",
        ArrowRight: "right", d: "right", D: "right"
      };
      const dir = map[e.key];
      if (!dir) return;
      if (e.key.startsWith("Arrow")) e.preventDefault();
      cancelAutoWalk();
      movePlayer(dir);
    });

    let swipeStart = null;

    const canvasCellAt = (e) => {
      const rect = mazeCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      const style = getComputedStyle(mazeCanvas);
      const bl = parseFloat(style.borderLeftWidth) || 0;
      const br = parseFloat(style.borderRightWidth) || 0;
      const bt = parseFloat(style.borderTopWidth) || 0;
      const bb = parseFloat(style.borderBottomWidth) || 0;
      const innerW = rect.width - bl - br;
      const innerH = rect.height - bt - bb;
      if (innerW <= 0 || innerH <= 0) return null;
      const px = ((e.clientX - rect.left - bl) / innerW) * mazeCanvas.width;
      const py = ((e.clientY - rect.top - bt) / innerH) * mazeCanvas.height;
      if (px < 0 || py < 0 || px >= mazeCanvas.width || py >= mazeCanvas.height) return null;
      const { camX, camY } = getCamera();
      return {
        x: Math.floor(camX + px / CELL),
        y: Math.floor(camY + py / CELL)
      };
    };

    // Drag = look around the explored map; tap = walk there
    mazeCanvas.addEventListener("pointerdown", (e) => {
      cancelAutoWalk();
      const rect = mazeCanvas.getBoundingClientRect();
      const cam = getCamera();
      swipeStart = {
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        camX: cam.camX,
        camY: cam.camY,
        scale: mazeCanvas.width / (rect.width || mazeCanvas.width),
        dragging: false
      };
      try {
        mazeCanvas.setPointerCapture(e.pointerId);
      } catch (err) {}
    });

    mazeCanvas.addEventListener("pointermove", (e) => {
      if (!swipeStart || swipeStart.id !== e.pointerId) return;
      const dx = e.clientX - swipeStart.x;
      const dy = e.clientY - swipeStart.y;
      if (!swipeStart.dragging && Math.max(Math.abs(dx), Math.abs(dy)) < 10) return;
      swipeStart.dragging = true;
      mazeCanvas.classList.add("is-panning");
      const k = swipeStart.scale / CELL;
      const next = clampPan(swipeStart.camX - dx * k, swipeStart.camY - dy * k);
      // The explored box can have dark corners (L-shaped routes): don't move onto a view that's nearly all dark
      let lit = 0;
      const nx0 = Math.floor(next.x);
      const ny0 = Math.floor(next.y);
      for (let y = ny0; y < ny0 + VIEW && lit < 12; y++) {
        for (let x = nx0; x < nx0 + VIEW && lit < 12; x++) {
          if (seenCells.has(`${x},${y}`)) lit++;
        }
      }
      if (lit < 12) return;
      panCam = next;
      drawMaze();
    });

    mazeCanvas.addEventListener("pointerup", (e) => {
      if (!swipeStart || swipeStart.id !== e.pointerId) return;
      const wasDrag = swipeStart.dragging;
      swipeStart = null;
      mazeCanvas.classList.remove("is-panning");
      try {
        if (mazeCanvas.hasPointerCapture && mazeCanvas.hasPointerCapture(e.pointerId)) {
          mazeCanvas.releasePointerCapture(e.pointerId);
        }
      } catch (err) {}

      if (wasDrag) {
        // Dropped back roughly where the camera follows Laios: resume following
        const f = followCamera();
        if (panCam && Math.abs(panCam.x - f.camX) < 0.35 && Math.abs(panCam.y - f.camY) < 0.35) {
          panCam = null;
          drawMaze();
        }
        return;
      }
      // Tap a revealed floor tile: find a route and walk there automatically.
      const target = canvasCellAt(e);
      if (!target) return;
      if (panCam && target.x === player.x && target.y === player.y) {
        // Tapping Laios while looking around brings the view back to him
        panCam = null;
        drawMaze();
        return;
      }
      if (!seenCells.has(`${target.x},${target.y}`)) {
        audio.playClick();
        showMazeToast("too dark! explore closer first ★");
        return;
      }
      if (!canWalk(target.x, target.y)) {
        audio.playClick();
        showMazeToast("that's a wall! tap an open path ♡");
        return;
      }
      autoWalkTo(target.x, target.y);
    });

    mazeCanvas.addEventListener("pointercancel", () => {
      swipeStart = null;
      mazeCanvas.classList.remove("is-panning");
    });

    if (mazeDiffEl) {
      mazeDiffEl.addEventListener("change", () => {
        audio.playClick();
        const lv = Number(mazeDiffEl.value) || 1;
        mazeLevel = Math.min(lv, floorsCleared + 1, 3);
        resetMaze();
      });
    }

    if (mazeResetBtn) {
      mazeResetBtn.addEventListener("click", () => {
        audio.playClick();
        resetMaze();
      });
    }

    resetMaze();
  }

  // ---------- GAME 2: CHARACTER MEMORY MATCH ----------
  const memoryGridEl = document.getElementById("memory-grid");
  const memMovesEl = document.getElementById("mem-moves");
  const memPairsEl = document.getElementById("mem-pairs");
  const memResetBtn = document.getElementById("mem-reset-btn");

  if (memoryGridEl) {
    const memSizeSelect = document.getElementById("mem-size-select");
    const MEM_SIZE_KEY = "gift-mem-size";
    try {
      const savedSize = localStorage.getItem(MEM_SIZE_KEY);
      if (memSizeSelect && savedSize && memSizeSelect.querySelector(`option[value="${savedSize}"]`)) {
        memSizeSelect.value = savedSize;
      }
    } catch (e) {}

    let flippedCards = [];
    let lockBoard = false;
    let memMoves = 0;
    let matchedPairs = 0;
    let pairCount = 6;

    const shuffle = (arr) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    const resetMemoryGame = () => {
      pairCount = Math.min(SOHMA_ZODIAC.length, Number(memSizeSelect && memSizeSelect.value) || 6);
      const picked = shuffle([...SOHMA_ZODIAC]).slice(0, pairCount);
      const deck = shuffle(
        picked.flatMap((c) => [
          { id: c.id, img: c.img, label: c.name, alt: c.name, kind: "person", pairLabel: `${c.name} · ${c.animal}` },
          { id: c.id, img: c.animalImg, label: c.animal, alt: `${c.name}'s zodiac animal, the ${c.animal.toLowerCase()}`, kind: "animal", pairLabel: `${c.name} · ${c.animal}` }
        ])
      );
      flippedCards = [];
      lockBoard = false;
      memMoves = 0;
      matchedPairs = 0;
      if (memMovesEl) memMovesEl.textContent = "0";
      if (memPairsEl) memPairsEl.textContent = `0 / ${pairCount}`;
      memoryGridEl.innerHTML = "";
      memoryGridEl.dataset.size = String(pairCount);

      deck.forEach((card) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `mem-card mem-card--${card.kind}`;
        btn.dataset.charId = card.id;
        btn.setAttribute("aria-label", "Flip memory card");

        btn.innerHTML = `
          <span class="mem-card__inner">
            <span class="mem-card__face mem-card__back" aria-hidden="true">★</span>
            <span class="mem-card__face mem-card__front">
              <img src="${card.img}" alt="${card.alt}" loading="lazy" />
              <span class="mem-card__label">${card.label}</span>
            </span>
          </span>
        `;

        btn.addEventListener("click", () => {
          if (lockBoard || btn.classList.contains("is-flipped") || btn.classList.contains("is-matched")) {
            return;
          }
          audio.playClick();
          btn.classList.add("is-flipped");
          btn.setAttribute("aria-label", card.alt);
          flippedCards.push(btn);

          if (flippedCards.length < 2) return;
          memMoves++;
          if (memMovesEl) memMovesEl.textContent = String(memMoves);

          const [first, second] = flippedCards;
          if (first.dataset.charId === second.dataset.charId) {
            first.classList.add("is-matched");
            second.classList.add("is-matched");
            first.title = second.title = card.pairLabel;
            flippedCards = [];
            matchedPairs++;
            if (memPairsEl) memPairsEl.textContent = `${matchedPairs} / ${pairCount}`;
            audio.playBoop();

            if (matchedPairs === pairCount) {
              audio.playGiftChime();
              setTimeout(() => unlockPrize("memory"), 320);
            }
          } else {
            lockBoard = true;
            setTimeout(() => {
              first.classList.remove("is-flipped");
              second.classList.remove("is-flipped");
              first.setAttribute("aria-label", "Flip memory card");
              second.setAttribute("aria-label", "Flip memory card");
              flippedCards = [];
              lockBoard = false;
            }, 900);
          }
        });

        memoryGridEl.appendChild(btn);
      });
    };

    if (memSizeSelect) {
      memSizeSelect.addEventListener("change", () => {
        try { localStorage.setItem(MEM_SIZE_KEY, memSizeSelect.value); } catch (e) {}
        audio.playClick();
        resetMemoryGame();
      });
    }

    if (memResetBtn) {
      memResetBtn.addEventListener("click", () => {
        audio.playClick();
        resetMemoryGame();
      });
    }
    resetMemoryGame();
  }

  // ---------- GAME 3: 3x3 SLIDING PICTURE PUZZLE ----------
  const puzzleBoardEl = document.getElementById("puzzle-board");
  const puzArtSelect = document.getElementById("puz-art-select");
  const puzMovesEl = document.getElementById("puz-moves");
  const puzNumsBtn = document.getElementById("puz-nums-btn");
  const puzResetBtn = document.getElementById("puz-reset-btn");
  const puzRefImg = document.getElementById("puz-ref-img");
  const puzStatusText = document.getElementById("puz-status-text");

  if (puzzleBoardEl) {
    const PUZ_ARTS = {
      "fruits-basket": { src: "assets/characters/fruits-basket.jpg", fullBg: true },
      "laios-portrait": { src: "assets/characters/laios-portrait.jpg", fullBg: true },
      "chibi-fern-stark": { src: "assets/characters/chibi-fern-stark.png", fullBg: false },
      "chibi-falin": { src: "assets/characters/chibi-falin.png", fullBg: false }
    };

    let puzTiles = [0, 1, 2, 3, 4, 5, 6, 7, 8]; // 8 = empty
    let tileImages = []; // 9 crisp data URLs sliced from a 420x420 square canvas
    let puzMoves = 0;
    let puzSolved = false;
    let showTileNums = true;

    const buildPuzzleSlices = async (artKey) => {
      const art = PUZ_ARTS[artKey] || PUZ_ARTS["fruits-basket"];
      if (puzRefImg) puzRefImg.src = art.src;
      const img = await loadSimpleImg(art.src);
      if (!img) return;

      const size = 420;
      const fullCanvas = document.createElement("canvas");
      fullCanvas.width = size;
      fullCanvas.height = size;
      const fCtx = fullCanvas.getContext("2d");

      // Cozy cream canvas backdrop so transparent chibis look framed & clear!
      fCtx.fillStyle = "#fff8ef";
      fCtx.fillRect(0, 0, size, size);

      if (art.fullBg) {
        const sc = Math.max(size / img.width, size / img.height);
        const dw = img.width * sc;
        const dh = img.height * sc;
        fCtx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
      } else {
        const pad = 24;
        const sc = Math.min((size - pad * 2) / img.width, (size - pad * 2) / img.height);
        const dw = img.width * sc;
        const dh = img.height * sc;
        fCtx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
      }

      const sliceSize = size / 3;
      tileImages = [];
      for (let i = 0; i < 9; i++) {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const tc = document.createElement("canvas");
        tc.width = sliceSize;
        tc.height = sliceSize;
        tc.getContext("2d").drawImage(
          fullCanvas,
          col * sliceSize, row * sliceSize, sliceSize, sliceSize,
          0, 0, sliceSize, sliceSize
        );
        tileImages.push(tc.toDataURL("image/png"));
      }
    };

    const getNeighbors = (idx) => {
      const row = Math.floor(idx / 3);
      const col = idx % 3;
      const res = [];
      if (row > 0) res.push(idx - 3);
      if (row < 2) res.push(idx + 3);
      if (col > 0) res.push(idx - 1);
      if (col < 2) res.push(idx + 1);
      return res;
    };

    const isPuzzleSolved = () => puzTiles.every((val, idx) => val === idx);

    // Slide the tile at boardIdx into the gap (if it touches the gap)
    const slideTile = (boardIdx) => {
      if (puzSolved) return false;
      const emptyIdx = puzTiles.indexOf(8);
      if (!getNeighbors(emptyIdx).includes(boardIdx)) {
        audio.playClick();
        return false;
      }
      [puzTiles[emptyIdx], puzTiles[boardIdx]] = [puzTiles[boardIdx], puzTiles[emptyIdx]];
      puzMoves++;
      if (puzMovesEl) puzMovesEl.textContent = String(puzMoves);
      audio.playBoop();

      if (isPuzzleSolved()) {
        puzSolved = true;
        if (puzStatusText) puzStatusText.textContent = "picture complete! ★";
        renderPuzzleBoard();
        audio.playGiftChime();
        setTimeout(() => unlockPrize("puzzle"), 300);
      } else {
        renderPuzzleBoard();
      }
      return true;
    };

    // A swipe right moves the tile on the gap's LEFT into it, etc.
    const SWIPE_SOURCE = {
      right: { dc: -1, dr: 0 },
      left: { dc: 1, dr: 0 },
      down: { dc: 0, dr: -1 },
      up: { dc: 0, dr: 1 }
    };
    const slideBySwipe = (dir) => {
      if (puzSolved) return;
      const emptyIdx = puzTiles.indexOf(8);
      const src = SWIPE_SOURCE[dir];
      const col = (emptyIdx % 3) + src.dc;
      const row = Math.floor(emptyIdx / 3) + src.dr;
      if (col < 0 || col > 2 || row < 0 || row > 2) {
        audio.playClick();
        return;
      }
      slideTile(row * 3 + col);
    };

    let suppressTileClick = false;
    let puzSwipe = null;
    puzzleBoardEl.addEventListener("pointerdown", (e) => {
      if (!e.isPrimary) return;
      suppressTileClick = false; // a fresh press is never a leftover swipe
      puzSwipe = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    puzzleBoardEl.addEventListener("pointercancel", () => {
      puzSwipe = null;
    });
    puzzleBoardEl.addEventListener("pointerup", (e) => {
      if (!puzSwipe || puzSwipe.id !== e.pointerId) return;
      const dx = e.clientX - puzSwipe.x;
      const dy = e.clientY - puzSwipe.y;
      puzSwipe = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; // a tap — the click handler does it
      // It was a swipe: make sure the click that follows doesn't also count as a tap
      suppressTileClick = true;
      if (Math.abs(dx) > Math.abs(dy)) {
        slideBySwipe(dx > 0 ? "right" : "left");
      } else {
        slideBySwipe(dy > 0 ? "down" : "up");
      }
    });

    const renderPuzzleBoard = () => {
      puzzleBoardEl.innerHTML = "";
      puzTiles.forEach((tileVal, boardIdx) => {
        const isEmpty = tileVal === 8 && !puzSolved;
        if (isEmpty) {
          // A plain div (not a disabled button) so swipes that start on the gap still register
          const gap = document.createElement("div");
          gap.className = "puz-tile puz-tile--empty";
          gap.setAttribute("aria-hidden", "true");
          puzzleBoardEl.appendChild(gap);
          return;
        }
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "puz-tile";
        btn.disabled = puzSolved;

        if (tileImages[tileVal]) {
          const img = document.createElement("img");
          img.src = tileImages[tileVal];
          img.alt = `Puzzle tile ${tileVal + 1}`;
          img.draggable = false;
          btn.appendChild(img);

          if (showTileNums && !puzSolved) {
            const num = document.createElement("span");
            num.className = "puz-tile__num";
            num.textContent = String(tileVal + 1);
            btn.appendChild(num);
          }
        }

        btn.addEventListener("click", () => {
          if (suppressTileClick) {
            suppressTileClick = false;
            return;
          }
          slideTile(boardIdx);
        });

        puzzleBoardEl.appendChild(btn);
      });
    };

    const shufflePuzzle = async () => {
      await buildPuzzleSlices(puzArtSelect ? puzArtSelect.value : "fruits-basket");
      puzTiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      let emptyIdx = 8;
      let prevEmpty = -1;
      // 45 legal random non-backtracking moves => 100% mathematically solvable!
      for (let step = 0; step < 45; step++) {
        const candidates = getNeighbors(emptyIdx).filter((n) => n !== prevEmpty);
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        [puzTiles[emptyIdx], puzTiles[pick]] = [puzTiles[pick], puzTiles[emptyIdx]];
        prevEmpty = emptyIdx;
        emptyIdx = pick;
      }
      if (isPuzzleSolved()) {
        [puzTiles[7], puzTiles[8]] = [puzTiles[8], puzTiles[7]];
      }
      puzMoves = 0;
      puzSolved = false;
      if (puzMovesEl) puzMovesEl.textContent = "0";
      if (puzStatusText) puzStatusText.textContent = "tap or swipe a tile into the empty square!";
      renderPuzzleBoard();
    };

    if (puzArtSelect) {
      puzArtSelect.addEventListener("change", () => {
        audio.playClick();
        shufflePuzzle();
      });
    }
    if (puzResetBtn) {
      puzResetBtn.addEventListener("click", () => {
        audio.playClick();
        shufflePuzzle();
      });
    }
    if (puzNumsBtn) {
      puzNumsBtn.addEventListener("click", () => {
        audio.playClick();
        showTileNums = !showTileNums;
        puzNumsBtn.textContent = `numbers: ${showTileNums ? "on" : "off"}`;
        renderPuzzleBoard();
      });
    }

    shufflePuzzle();
  }

  // Hydrate Prize Gallery & any already-unlocked reward stickers on initial load!
  syncUnlockedRewardStickersAndGallery();
});
