/* =========================================================
   EASY CUSTOMIZATION CONFIG — EDIT EVERYTHING RIGHT HERE!
   Drop any extra sketches or PNGs into assets/ and update
   the file paths below.
   ========================================================= */

const GIFT_CONFIG = {
  // Color theme shown first: "strawberry-matcha" or "citrus-sherbet"
  // (You can also force one with a link like index.html?theme=citrus-sherbet)
  defaultTheme: "citrus-sherbet",

  // Names & labels
  friendName: "Jackjack",
  playerDisplay: "Jackjack",
  senderName: "your secret santa macchan ♡",
  faveSummary: "cozy & warm ♡",
  statusTag: "SECRET SANTA VIP ★",
  moodText: "winter 2026",
  addressBarText: "merry-christmas.gift/jackjack",
  dateLabel: "dec 25, 2026",
  yearLabel: "dec 2026",

  // Start Screen text & hero artwork
  // (Swap heroImage to your own sketch file later whenever it's ready!)
  startEyebrow: "a little holiday gift for you",
  startTitle: "MERRY CHRISTMAS!",
  startSubtitle: "press start to open your card & little surprises!",
  heroImage: "assets/characters/chibi-falin.png",
  heroIsWhitePaperSketch: false,
  heroCropFace: false,

  // Switchable character portraits on the Letter tab!
  portraits: [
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
  letterSignoffLine: "warm holiday wishes,",
  letterParagraphs: [
    "Merry Christmas, Jackjack! (Write your first paragraph here in script.js!)",
    "Hope you have a super cozy, restful holiday season filled with good food and good times.",
    "Feel free to check out the mini gifts, stickers, and playlist tabs too!"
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
    }
  ]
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
    this.flakes = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      size: Math.random() > 0.72 ? 6 : 4,
      speedY: 0.45 + Math.random() * 0.9,
      drift: (Math.random() - 0.5) * 0.45,
      phase: Math.random() * Math.PI * 2,
      isSparkle: Math.random() > 0.8,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) this.ctx.clearRect(0, 0, this.width, this.height);
  }

  loop() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    if (this.enabled) {
      for (const f of this.flakes) {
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
        this.ctx.fillRect(px, py, f.size, f.size);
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
  document.getElementById("letter-sender").textContent = `from ${GIFT_CONFIG.senderName}`;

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

  const getAllPortraits = () => {
    const list = GIFT_CONFIG.portraits.map((p) => ({ ...p }));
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

  // Render Letter paragraphs
  const letterBody = document.getElementById("letter-body");
  letterBody.innerHTML = "";
  GIFT_CONFIG.letterParagraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBody.appendChild(p);
  });

  // Render Mini Gifts
  const giftsGrid = document.getElementById("gifts-grid");
  const modal = document.getElementById("gift-modal");
  const modalBadge = document.getElementById("modal-badge");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  const openGiftModal = (gift, cardEl) => {
    audio.playGiftChime();
    openedGifts.add(gift.id);
    cardEl.classList.add("is-opened");
    cardEl.querySelector(".gift-envelope__status").textContent = "opened! ✓";

    modalBadge.textContent = `★ ${gift.tag} ★`;
    applyImageStyle(modalImg, gift.image, {
      isWhitePaper: gift.isWhitePaperSketch,
      isPolaroid: gift.isPolaroid
    });
    modalImg.alt = gift.title;
    modalTitle.textContent = gift.title;
    modalBody.textContent = gift.message;
    modal.hidden = false;
  };

  const closeGiftModal = () => {
    audio.playClick();
    modal.hidden = true;
  };

  GIFT_CONFIG.gifts.forEach((gift) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gift-envelope";
    btn.dataset.theme = gift.theme || "strawberry";
    const imgClass = gift.isPolaroid
      ? "gift-envelope__img polaroid-photo"
      : gift.isWhitePaperSketch
        ? "gift-envelope__img sketch-paper"
        : "gift-envelope__img sticker-cutout";

    btn.innerHTML = `
      <span class="gift-envelope__tag">${gift.tag}</span>
      <img src="${gift.image}" alt="${gift.label}" class="${imgClass}" />
      <span class="gift-envelope__label">${gift.label}</span>
      <span class="gift-envelope__status">tap to open!</span>
    `;
    btn.addEventListener("click", () => openGiftModal(gift, btn));
    giftsGrid.appendChild(btn);
  });

  document.getElementById("modal-close-btn").addEventListener("click", closeGiftModal);
  document.getElementById("modal-ok-btn").addEventListener("click", closeGiftModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeGiftModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeGiftModal();
  });

  // Render Sticker Sheet
  const stickerSheet = document.getElementById("sticker-sheet");
  const captionText = document.getElementById("sticker-caption-text");

  GIFT_CONFIG.stickers.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sticker-item";
    btn.style.setProperty("--tilt", item.tilt || "0deg");
    const imgClass = item.isPolaroid
      ? "polaroid-photo"
      : item.isWhitePaperSketch
        ? "sketch-paper"
        : "sticker-cutout";

    btn.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="${imgClass}" />
      <span class="sticker-item__name">${item.name}</span>
    `;
    btn.addEventListener("click", () => {
      audio.playBoop();
      btn.classList.remove("is-booping");
      void btn.offsetWidth;
      btn.classList.add("is-booping");
      captionText.textContent = item.caption;
    });
    stickerSheet.appendChild(btn);
  });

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

  const renderThemePills = () => {
    if (!themePresetsWrap) return;
    themePresetsWrap.innerHTML = "";

    // 2 permanent default themes (no remove button!)
    const defaults = [
      { key: "citrus-sherbet", label: "🍊 Citrus Sherbet" },
      { key: "strawberry-matcha", label: "🍓 Strawberry Matcha" }
    ];
    defaults.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `theme-preset-btn${activeThemeKey === item.key ? " is-active" : ""}`;
      btn.textContent = item.label;
      btn.addEventListener("click", () => {
        audio.playBoop();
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
    const isBuiltIn = key === "citrus-sherbet" || key === "strawberry-matcha";
    const isLiveCustom = key === "custom";

    let safeKey = "citrus-sherbet";
    if (isBuiltIn || isLiveCustom) safeKey = key;
    else if (savedMatch) safeKey = savedMatch.id;

    activeThemeKey = safeKey;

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

    snow.flakes.forEach((f, i) => {
      f.color = snowColors[i % snowColors.length];
    });

    try {
      localStorage.setItem("gift-theme", safeKey);
      saveThemesToStorage();
    } catch (e) {}

    renderThemePills();
    onThemeUpdated(safeKey);
  };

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
  if (urlTheme && (urlTheme === "citrus-sherbet" || urlTheme === "strawberry-matcha")) {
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
     CUSTOM CALENDAR WALLPAPER GENERATOR (1920x1080 / 1080x1920)
     ========================================================= */
  const wpCanvas = document.getElementById("wp-canvas");
  const wpMonthEl = document.getElementById("wp-month");
  const wpSizeEl = document.getElementById("wp-size");
  const wpCustomSizeWrap = document.getElementById("wp-custom-size");
  const wpCustomW = document.getElementById("wp-custom-w");
  const wpCustomH = document.getElementById("wp-custom-h");
  const wpThemeEl = document.getElementById("wp-theme");
  const wpShapeEl = document.getElementById("wp-shape");
  const wpCharEl = document.getElementById("wp-char");
  const wpUploadedOpt = document.getElementById("wp-char-uploaded-opt");
  const wpUploadInput = document.getElementById("wp-upload-input");
  const wpUploadClear = document.getElementById("wp-upload-clear");
  const wpDownloadBtn = document.getElementById("wp-download-btn");
  const wpStatusEl = document.getElementById("wp-status");

  if (wpCanvas) {
    const wpCtx = wpCanvas.getContext("2d");
    const imgCache = new Map();
    let uploadedCharImg = null;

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
      }
    };

    const WP_CHARACTERS = {
      "chibi-fern-stark": [{ src: "assets/characters/chibi-fern-stark.png", isChibi: true }],
      "chibi-falin": [{ src: "assets/characters/chibi-falin.png", isChibi: true }],
      "chibi-miku": [{ src: "assets/characters/chibi-miku.png", isChibi: true }],
      "laios-pan": [{ src: "assets/characters/laios-pan.png", isChibi: true }],
      "falin-sketch": [{ src: "assets/characters/falin-sketch.png", isChibi: true }],
      "laios-portrait": [{ src: "assets/characters/laios-portrait.jpg", isFullBg: true }],
      "fruits-basket": [{ src: "assets/characters/fruits-basket.jpg", isFullBg: true }],
      dimitri: [{ src: "assets/characters/dimitri.png", isChibi: true }],
      fern: [{ src: "assets/characters/fern.png", isChibi: true }],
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

    const drawStickerImage = (ctx, img, cx, bottomY, maxW, maxH, rotation = 0) => {
      if (!img) return;
      const scale = Math.min(maxW / img.width, maxH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;

      ctx.save();
      ctx.translate(cx, bottomY - dh / 2);
      ctx.rotate(rotation);

      // Soft cream sticker outline + warm drop shadow
      const offsets = [[-5, 0], [5, 0], [0, -5], [0, 5], [-4, -4], [4, 4], [-4, 4], [4, -4]];
      ctx.save();
      ctx.shadowColor = "rgba(107, 78, 61, 0.18)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();

      // Subtle sticker glow ring
      ctx.save();
      ctx.globalAlpha = 0.7;
      for (const [ox, oy] of offsets) {
        ctx.shadowColor = "#fffdf6";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = ox;
        ctx.shadowOffsetY = oy;
      }
      ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();

      ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    };

    const drawCalendarCard = (ctx, x, y, w, h, year, monthIdx, pal) => {
      // Soft shadow behind card
      ctx.save();
      ctx.shadowColor = "rgba(107, 66, 50, 0.16)";
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 12;
      roundRectPath(ctx, x, y, w, h, 38);
      ctx.fillStyle = pal.cream;
      ctx.fill();
      ctx.restore();

      // Clip interior for gingham top header
      ctx.save();
      roundRectPath(ctx, x, y, w, h, 38);
      ctx.clip();

      const headerH = Math.round(h * 0.17);
      ctx.fillStyle = pal.ginghamBase;
      ctx.fillRect(x, y, w, headerH);

      ctx.fillStyle = pal.ginghamStripe;
      const gStep = 28;
      for (let gx = x; gx < x + w; gx += gStep * 2) ctx.fillRect(gx, y, gStep, headerH);
      for (let gy = y; gy < y + headerH; gy += gStep * 2) ctx.fillRect(x, gy, w, gStep);

      // Scalloped lace edge under gingham
      ctx.fillStyle = pal.ginghamBase;
      for (let sx = x + 18; sx < x + w + 18; sx += 36) {
        ctx.beginPath();
        ctx.arc(sx, y + headerH, 16, 0, Math.PI);
        ctx.fill();
      }

      // Header pill title
      const titleText = `${MONTH_NAMES[monthIdx]} ${year}`;
      ctx.font = `700 ${Math.round(w * 0.056)}px "Pixelify Sans", sans-serif`;
      const pillW = Math.min(w - 80, ctx.measureText(titleText).width + 76);
      const pillH = Math.round(headerH * 0.62);
      const pillX = x + (w - pillW) / 2;
      const pillY = y + (headerH - pillH) / 2;

      roundRectPath(ctx, pillX, pillY, pillW, pillH, pillH / 2);
      ctx.fillStyle = pal.cream;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.setLineDash([8, 6]);
      ctx.strokeStyle = pal.pink;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = pal.accent;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(titleText, x + w / 2, pillY + pillH / 2 + 2);

      // Calendar Grid Area
      const padX = Math.round(w * 0.055);
      const gridTop = y + headerH + 40;
      const gridW = w - padX * 2;
      const colW = gridW / 7;

      // Weekday header pills
      const dayPillH = Math.round(h * 0.068);
      DAY_NAMES.forEach((d, i) => {
        const dx = x + padX + i * colW + 6;
        const dw = colW - 12;
        roundRectPath(ctx, dx, gridTop, dw, dayPillH, 14);
        ctx.fillStyle = i === 0 || i === 6 ? pal.pinkSoft : pal.limeSoft;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = pal.cocoa;
        ctx.stroke();

        ctx.fillStyle = pal.cocoa;
        ctx.font = `700 ${Math.round(w * 0.024)}px "Pixelify Sans", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(d, dx + dw / 2, gridTop + dayPillH / 2 + 1);
      });

      // Dates
      const firstDay = new Date(year, monthIdx, 1).getDay();
      const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
      const rows = Math.ceil((firstDay + daysInMonth) / 7);
      const datesTop = gridTop + dayPillH + 18;
      const footerH = Math.round(h * 0.08);
      const datesH = y + h - footerH - 18 - datesTop;
      const rowH = datesH / rows;

      for (let day = 1; day <= daysInMonth; day++) {
        const slot = firstDay + (day - 1);
        const col = slot % 7;
        const row = Math.floor(slot / 7);
        const cx = x + padX + col * colW + 6;
        const cy = datesTop + row * rowH + 5;
        const cw = colW - 12;
        const ch = rowH - 10;

        const isHoliday =
          (monthIdx === 11 && day === 25) ||
          (monthIdx === 0 && day === 1);

        roundRectPath(ctx, cx, cy, cw, ch, 14);
        ctx.fillStyle = isHoliday ? pal.pinkSoft : "#ffffff";
        ctx.fill();
        ctx.lineWidth = isHoliday ? 3 : 2;
        ctx.setLineDash(isHoliday ? [] : [5, 5]);
        ctx.strokeStyle = isHoliday ? pal.pink : "rgba(107, 66, 50, 0.22)";
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = isHoliday ? pal.pink : pal.cocoa;
        ctx.font = `700 ${Math.round(w * 0.036)}px "Gaegu", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(day), cx + cw / 2, cy + ch / 2 + (isHoliday ? -6 : 0));

        if (isHoliday) {
          ctx.font = `700 ${Math.round(w * 0.018)}px "Pixelify Sans", sans-serif`;
          ctx.fillStyle = pal.accent;
          ctx.fillText(monthIdx === 11 ? "★ XMAS" : "★ NEW YR", cx + cw / 2, cy + ch - 14);
        }
      }

      // Bottom matcha/lime polka-dot bar inside calendar card
      const footY = y + h - footerH;
      ctx.fillStyle = pal.lime;
      ctx.fillRect(x, footY, w, footerH);
      ctx.fillStyle = "rgba(255, 253, 246, 0.6)";
      for (let px = x + 16; px < x + w; px += 26) {
        for (let py = footY + 14; py < y + h; py += 24) {
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = pal.cocoa;
      ctx.font = `700 ${Math.round(w * 0.022)}px "Pixelify Sans", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${GIFT_CONFIG.friendName} ♡  •  ${pal.badgeText}`, x + w / 2, footY + footerH / 2);

      ctx.restore();

      // Crisp cocoa outer border
      roundRectPath(ctx, x, y, w, h, 38);
      ctx.lineWidth = 6;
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

    const syncWallpaperThemeOptions = (selectValue) => {
      if (!wpThemeEl) return;
      const keepVal = selectValue || wpThemeEl.value || activeThemeKey;
      wpThemeEl.innerHTML = "";

      const baseOpts = [
        { value: "citrus-sherbet", text: "Citrus Sherbet (Orange × Lime × Pink)" },
        { value: "strawberry-matcha", text: "Strawberry Matcha (Pink × Matcha)" }
      ];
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

      const validValues = Array.from(wpThemeEl.options).map((o) => o.value);
      wpThemeEl.value = validValues.includes(keepVal) ? keepVal : "citrus-sherbet";
    };

    // Draws Circle, Heart, Star, or Square — all calibrated to exact width = 2 * r!
    const traceFrameShapePath = (ctx, shape, cx, cy, r) => {
      if (shape === "square") {
        const cornerR = Math.round(r * 0.14);
        roundRectPath(ctx, cx - r, cy - r, r * 2, r * 2, cornerR);
        return;
      }
      ctx.beginPath();
      if (shape === "heart") {
        // Two true geometric semicircles for perfectly smooth upper lobes + tangent curves to bottom tip!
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
        // Big plump kawaii 5-point star with soft tip rounding (0.22) calibrated to exact width = 2*r!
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

    // Clips cleanly to the bottom semicircle (Circle mode leaves the top open for heads/hair to pop out!)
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

    const renderWallpaper = async () => {
      const [yearStr, monthStr] = wpMonthEl.value.split("-");
      const year = Number(yearStr);
      const monthIdx = Number(monthStr) - 1;
      const { w, h } = getCanvasDimensions();
      const isPortrait = h > w;
      const pal = getWallpaperPalette(wpThemeEl.value);
      const shape = (wpShapeEl && wpShapeEl.value) || "circle";
      const useUploaded = wpCharEl.value === "uploaded" && uploadedCharImg;
      const charList = useUploaded
        ? [{ isChibi: true }]
        : WP_CHARACTERS[wpCharEl.value] || WP_CHARACTERS["chibi-fern-stark"];

      wpCanvas.width = w;
      wpCanvas.height = h;

      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const loadedImgs = useUploaded
        ? [uploadedCharImg]
        : await Promise.all(charList.map((c) => loadImg(c.src)));

      drawPlaidBackground(wpCtx, w, h, pal);

      // Clean warm cream shape with theme-matched dashed outline (Circle, Heart, Star, or Square!)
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
        const isFullBgImage = useUploaded || (loadedImgs.length === 1 && Boolean(charList[0].isFullBg));
        const fullClip = isFullBgImage || shape !== "circle";

        wpCtx.save();
        if (fullClip) {
          traceFrameShapePath(wpCtx, shape, cx, cy, clipR);
          wpCtx.clip();
        } else {
          clipToBottomCircle(wpCtx, cx, cy, clipR);
        }

        // Shape-specific visual sweet spot so every character & uploaded image fits naturally inside the silhouette!
        const SHAPE_FIT = {
          circle: { scale: 1.0,  yShift: 0.0,   bottom: 0.98, spread: 0.37, uploadPad: 1.02 },
          heart:  { scale: 0.86, yShift: -0.08, bottom: 0.78, spread: 0.34, uploadPad: 1.02 },
          star:   { scale: 0.84, yShift: 0.03,  bottom: 0.86, spread: 0.32, uploadPad: 1.1  },
          square: { scale: 1.0,  yShift: 0.0,   bottom: 0.98, spread: 0.4,  uploadPad: 1.02 }
        };
        const fit = SHAPE_FIT[shape] || SHAPE_FIT.circle;
        const focusY = cy + r * fit.yShift;
        const bottomAnchor = cy + r * fit.bottom;

        if (isFullBgImage && loadedImgs[0]) {
          const img = loadedImgs[0];
          const target = clipR * 2 * fit.uploadPad;
          const scale = Math.max(target / img.width, target / img.height);
          const dw = img.width * scale;
          const dh = img.height * scale;
          wpCtx.drawImage(img, cx - dw / 2, focusY - dh / 2, dw, dh);
        } else {
          if (loadedImgs.length === 1) {
            const isChibi = Boolean(charList[0].isChibi);
            const charW = r * (isChibi ? 1.88 : 1.72) * fit.scale;
            const charH = r * (isChibi ? 1.88 : 1.98) * fit.scale;
            const bY = isChibi ? bottomAnchor - r * 0.03 : bottomAnchor + r * 0.06;
            drawStickerImage(wpCtx, loadedImgs[0], cx, bY, charW, charH, 0);
          } else if (loadedImgs.length === 2) {
            const dx = r * fit.spread;
            drawStickerImage(wpCtx, loadedImgs[0], cx - dx, bottomAnchor + r * 0.04, r * 1.12 * fit.scale, r * 1.72 * fit.scale, -0.04);
            drawStickerImage(wpCtx, loadedImgs[1], cx + dx, bottomAnchor + r * 0.04, r * 1.12 * fit.scale, r * 1.72 * fit.scale, 0.04);
          } else {
            drawStickerImage(wpCtx, loadedImgs[3], cx - r * 0.46 * fit.scale, focusY + r * 0.16, r * 0.72 * fit.scale, r * 0.98 * fit.scale, -0.05);
            drawStickerImage(wpCtx, loadedImgs[4], cx + r * 0.46 * fit.scale, focusY + r * 0.16, r * 0.72 * fit.scale, r * 0.98 * fit.scale, 0.05);
            drawStickerImage(wpCtx, loadedImgs[0], cx - r * 0.38 * fit.scale, bottomAnchor + r * 0.02, r * 0.8 * fit.scale, r * 1.2 * fit.scale, -0.04);
            drawStickerImage(wpCtx, loadedImgs[2], cx + r * 0.38 * fit.scale, bottomAnchor + r * 0.02, r * 0.8 * fit.scale, r * 1.2 * fit.scale, 0.04);
            drawStickerImage(wpCtx, loadedImgs[1], cx, bottomAnchor + r * 0.04, r * 0.88 * fit.scale, r * 1.28 * fit.scale, 0);
          }
        }
        wpCtx.restore();

        strokeShapeRim(wpCtx, shape, cx, cy, r, rimLine, dash, pal.accent, !fullClip);
      };

      if (!isPortrait) {
        // Desktop / Landscape: Centered cozy desk-setup layout with generous safe zones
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
        const cardX = safeX + circleR * 2 + gap;
        const cardW = safeX + stageW - cardX;
        const cardH = Math.round(Math.min(stageH * 0.92, cardW * 0.92));
        const cardY = safeTop + Math.round((stageH - cardH) / 2);

        const leftGroupH = circleR * 2 + pillGap + pillH;
        const circleCy = safeTop + Math.round((stageH - leftGroupH) / 2) + circleR;

        drawCharsInCircle(circleCx, circleCy, circleR);

        // Cute stitched pill tag beneath the character frame
        const tagText = `★ ${GIFT_CONFIG.friendName} ♡ ★`;
        wpCtx.font = `700 ${Math.round(pillH * 0.48)}px "Pixelify Sans", sans-serif`;
        const tagW = Math.min(circleR * 1.85, wpCtx.measureText(tagText).width + 54);
        const tagX = circleCx - tagW / 2;
        const tagY = circleCy + circleR + pillGap;

        wpCtx.save();
        wpCtx.shadowColor = "rgba(107, 66, 50, 0.14)";
        wpCtx.shadowBlur = 12;
        wpCtx.shadowOffsetY = 5;
        roundRectPath(wpCtx, tagX, tagY, tagW, pillH, pillH / 2);
        wpCtx.fillStyle = pal.cream;
        wpCtx.fill();
        wpCtx.restore();

        roundRectPath(wpCtx, tagX, tagY, tagW, pillH, pillH / 2);
        wpCtx.lineWidth = 4;
        wpCtx.strokeStyle = pal.cocoa;
        wpCtx.stroke();

        wpCtx.fillStyle = pal.accent;
        wpCtx.textAlign = "center";
        wpCtx.textBaseline = "middle";
        wpCtx.fillText(tagText, circleCx, tagY + pillH / 2 + 1);

        // Right: Compact, crisp calendar card aligned proportionally beside the shape
        drawCalendarCard(wpCtx, cardX, cardY, cardW, cardH, year, monthIdx, pal);
      } else {
        // Portrait (Mobile or Custom Tall): Shape width matches calendar card width edge-to-edge!
        const aspect = h / w;
        const isTallPhone = aspect >= 1.9;
        const padX = Math.round(w * 0.068);
        const padTop = Math.round(h * (isTallPhone ? 0.135 : 0.042));
        const padBottom = Math.round(h * 0.05);
        const gap = Math.round(h * 0.022);

        const cardW = w - padX * 2;
        const usableH = h - padTop - padBottom - gap;
        const cardH = Math.round(Math.min(usableH * 0.51, cardW * 0.96));
        const topSpaceH = usableH - cardH;

        const frameR = Math.round(Math.min(cardW * 0.5, topSpaceH * 0.5));
        const circleCx = Math.round(w / 2);
        const circleCy = Math.round(padTop + topSpaceH - frameR);
        drawCharsInCircle(circleCx, circleCy, frameR);

        const cardY = Math.round(circleCy + frameR + gap);
        drawCalendarCard(wpCtx, padX, cardY, cardW, cardH, year, monthIdx, pal);
      }

      if (wpStatusEl) {
        wpStatusEl.textContent = `ready at ${w} × ${h} px ★`;
      }
    };

    const syncCustomSizeUI = () => {
      if (wpCustomSizeWrap) {
        wpCustomSizeWrap.hidden = wpSizeEl.value !== "custom";
      }
    };

    [wpMonthEl, wpSizeEl, wpThemeEl, wpShapeEl, wpCharEl].forEach((sel) => {
      if (!sel) return;
      sel.addEventListener("change", () => {
        audio.playClick();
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

    wpDownloadBtn.addEventListener("click", () => {
      audio.playGiftChime();
      const { w, h } = getCanvasDimensions();
      const link = document.createElement("a");
      const filename = `jackjack-${wpMonthEl.value}-${w}x${h}-${wpCharEl.value}.png`;
      link.download = filename;
      link.href = wpCanvas.toDataURL("image/png");
      link.click();
      if (wpStatusEl) {
        wpStatusEl.textContent = `saved ${filename} ♡`;
      }
    });

    // Sync wallpaper palette options automatically whenever themes are switched, saved, or removed!
    onThemeUpdated = (newActiveKey) => {
      syncWallpaperThemeOptions(newActiveKey);
      renderWallpaper();
    };

    syncWallpaperThemeOptions(activeThemeKey);
    renderWallpaper();
  }
});
