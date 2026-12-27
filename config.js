/**
 * ============================================================
 *  PERSONAL BIO-LINK CONFIGURATION
 *  Edit ALL your site settings from this single file.
 *  No build step required — save & refresh to see changes.
 * ============================================================
 */

window.SITE_CONFIG = {
  /* ----------------------------------------------------------
   *  PROFILE IDENTITY
   * ---------------------------------------------------------- */
  profile: {
    // Shown in browser tab title
    pageTitle: "@mostafa",
    // Animated typing browser tab title
    animatedTitle: {
      enabled: true,
      prefix: "@",
      text: "mostafa",
      typeSpeed: 200,
      deleteSpeed: 120,
      pauseDuration: 1800,
    },
    // Main glowing display name on the card
    displayName: "mostafa",
    // Optional smaller handle below the display name (set "" to hide)
    usernameTag: "",
    // Optional pronouns pill text (e.g. "he/him", set "" to hide)
    pronouns: "",
    // Location shown with a pin icon (set "" to hide)
    location: "el-mahalla el-kubra, eg",
    // Lines cycled by the typewriter animation
    bioLines: [
      "building clean things on the internet.",
      "late night code · ambient audio.",
      "minimalist systems & interactive ui.",
      "always online, rarely awake.",
    ],
    bioSettings: {
      typeSpeed: 55,       // ms per character when typing
      deleteSpeed: 30,     // ms per character when deleting
      pauseDuration: 1900, // ms pause at the end of a line
      startDelay: 450,     // ms delay after entering the site
      loop: true,
    },
    // Path to your avatar image inside assets/
    avatar: "assets/avatar.png",
    // Fallback shown if assets/avatar.png is missing or fails to load
    avatarFallback: "assets/avatar-placeholder.svg",
    // Quick share / copy-link button in the card header
    shareButton: {
      enabled: true,
      url: "https://mostafa5712.github.io/",
    },
    // Real view counter badge (Abacus free CORS counter API)
    views: {
      enabled: true,
      mode: "live", // "live" (hits Abacus API) | "static" (uses `count`)
      namespace: "mostafa5712.github.io",
      key: "visits",
      count: 0, // Fallback if the counter API is unreachable
      label: "views",
    },
  },

  /* ----------------------------------------------------------
   *  CLICK-TO-ENTER SPLASH SCREEN
   * ---------------------------------------------------------- */
  enterScreen: {
    enabled: true,
    text: "click to enter...",
    subtext: "", // Optional tiny line below (e.g. "best experienced with sound")
  },

  /* ----------------------------------------------------------
   *  LIVE DISCORD PRESENCE (LANYARD API)
   *  1. Join https://discord.gg/lanyard with your Discord account
   *  2. Enable Developer Mode in Discord & copy your User ID
   *  3. Paste the 17-20 digit ID into userId below
   * ---------------------------------------------------------- */
  discord: {
    userId: "1459564580966502501", // Example: "123456789012345678"
    useWebSocket: true, // Real-time updates via wss://api.lanyard.rest/socket (falls back to REST polling)
    restPollIntervalMs: 30000,
    showStatusRing: true,      // Syncs avatar ring & dot with online/idle/dnd/offline
    showActivityCard: true,    // Shows current game / app / Spotify with progress bar
    useDiscordAvatar: false,   // Set true to pull your live Discord avatar instead of assets/avatar.png
    // Used gracefully when no Discord User ID is set yet
    fallbackStatus: "online",  // "online" | "idle" | "dnd" | "offline"
    showFallbackCard: false,   // Set true to display a static status card before adding a Discord ID
    fallbackActivity: {
      title: "Visual Studio Code",
      subtitle: "editing config.js",
    },
  },

  /* ----------------------------------------------------------
   *  CUSTOM ICON BADGES (with hover tooltips)
   *  Built-in icons:
   *    "verified" | "developer" | "gamer" | "music" | "star"
   *    "heart" | "bolt" | "crown" | "shield" | "globe"
   *    "code" | "sparkles"
   *  Optional: add `color: "#hex"` to tint an individual badge.
   * ---------------------------------------------------------- */
  badges: [
    { icon: "verified", label: "Verified", color: "#ef4444" },
    { icon: "developer", label: "Developer", color: "#a78bfa" },
    { icon: "gamer", label: "Gamer", color: "#f97316" },
    { icon: "sparkles", label: "Early Supporter", color: "#f43f5e" },
  ],

  /* ----------------------------------------------------------
   *  BACKGROUND VIDEO / IMAGE & AUDIO PLAYER
   * ---------------------------------------------------------- */
  media: {
    // Looping muted background video (drop file at assets/bg.mp4)
    backgroundVideo: "assets/bg.mp4",
    // Optional static fallback image if bg.mp4 is missing (e.g. "assets/bg.jpg")
    backgroundImage: "",
    videoPlaybackRate: 1.0,
    videoBlur: 0, // px (e.g. 2 for a softer cinematic look)

    music: {
      enabled: true,
      title: "Mockingbird",
      artist: "Eminem",
      file: "assets/music.mp3",
      coverArt: "assets/music-cover.png",
      // Optional playlist — add more items here to auto-enable Prev/Next buttons
      tracks: [
        {
          title: "Mockingbird",
          artist: "Eminem",
          file: "assets/music.mp3",
          coverArt: "assets/music-cover.png",
        },
      ],
      // Initial volume from 0.0 (silent) to 1.0 (max)
      volume: 0.35,
      loop: true,
      autoplayOnEnter: true,
    },
  },

  /* ----------------------------------------------------------
   *  THEME, GLASSMORPHISM & EFFECTS
   * ---------------------------------------------------------- */
  theme: {
    accentColor: "#ef4444",     // Primary Bloodmoon accent glow (hex)
    secondaryAccent: "#a78bfa", // Secondary ambient gradient tint (hex)
    backgroundColor: "#06060a", // Base dark canvas color
    textColor: "#f4f4f6",
    mutedTextColor: "#a1a1aa",

    // Compact theme switcher pill in the card header
    showThemeSwitcher: true,
    presets: [
      {
        id: "bloodmoon",
        label: "Bloodmoon",
        accentColor: "#ef4444",
        secondaryAccent: "#a78bfa",
      },
      {
        id: "violet",
        label: "Violet",
        accentColor: "#a78bfa",
        secondaryAccent: "#38bdf8",
      },
      {
        id: "arctic",
        label: "Arctic",
        accentColor: "#38bdf8",
        secondaryAccent: "#818cf8",
      },
    ],

    // Profile card frosted-glass appearance
    cardOpacity: 0.42,       // 0.0 (fully clear) to 1.0 (solid dark)
    cardBlur: 18,            // px backdrop blur
    cardBorderOpacity: 0.14, // subtle hairline border alpha
    cardRadius: 22,          // px corner radius
    cardMaxWidth: 460,       // px max card width
    glowIntensity: 0.58,     // 0.0 to 1.0 (username, borders, hover glows)

    // Background readability overlays
    backgroundOverlayOpacity: 0.42,
    vignetteIntensity: 0.68,

    // Desktop-only interactive effects (automatically disabled on touch devices)
    tiltEnabled: true,
    tiltMaxDeg: 7.5,
    cursorTrailEnabled: true,
    cursorTrailStyle: "glow", // "glow" | "dots" | "ribbon"

    // Ambient particle canvas
    particles: {
      enabled: true,
      type: "sparks", // "snow" | "rain" | "sparks" | "none"
      density: 55,    // Base particle count (auto-scales on mobile)
      color: "",      // Leave "" to auto-match theme/effect, or set a hex color
      interactive: true,
      speed: 1.0,
    },
  },

  /* ----------------------------------------------------------
   *  SOCIAL LINKS
   *  Built-in icons:
   *    "discord" | "github" | "steam" | "instagram" | "tiktok"
   *    "x" | "youtube" | "spotify" | "twitch" | "telegram"
   *    "email" | "website" | "linkedin" | "reddit"
   *    "soundcloud" | "snapchat" | "paypal" | "kofi"
   *
   *  Click behavior:
   *  - Set `copyValue` to copy text (e.g. Discord tag or email)
   *    with a toast notification.
   *  - Set `url` (without `copyOnly: true`) to open a link in a new tab.
   *  - Set `color` to override the hover glow accent for that icon.
   * ---------------------------------------------------------- */
  links: [
    {
      name: "Discord",
      icon: "discord",
      copyValue: "most542crd",
      copyOnly: true,
      color: "#5865F2",
    },
    {
      name: "GitHub",
      icon: "github",
      url: "https://github.com/mostafa5712",
      copyValue: "mostafa5712",
      color: "#e4e4e7",
    },
    {
      name: "Steam",
      icon: "steam",
      url: "https://steamcommunity.com/id/mostafa571624",
      copyValue: "mostafa571624",
      color: "#66c0f4",
    },
    {
      name: "Instagram",
      icon: "instagram",
      url: "https://instagram.com/mostafury",
      copyValue: "@mostafury",
      color: "#e1306c",
    },
    {
      name: "Telegram",
      icon: "telegram",
      url: "https://t.me/xcxfxccd",
      copyValue: "@xcxfxccd",
      color: "#26A5E4",
    },
    {
      name: "X",
      icon: "x",
      url: "https://x.com/vgfgv58",
      copyValue: "@vgfgv58",
      color: "#f4f4f5",
    },
  ],

  /* ----------------------------------------------------------
   *  FEATURED INTERACTIVE PROJECTS (shown inside the card)
   * ---------------------------------------------------------- */
  projects: {
    enabled: true,
    title: "Projects (12)",
    hubUrl: "./projects/",
    hubLabel: "All 12 ↗",
    items: [
      { name: "VALO Crosshair", tag: "designer", url: "./projects/valo-crosshair/", icon: "crosshair", color: "#ef4444" },
      { name: "Strat Board", tag: "valorant", url: "./projects/valo-strat-board/", icon: "map", color: "#dc2626" },
      { name: "Sens Calc", tag: "eDPI/cm", url: "./projects/valo-sens-calc/", icon: "crosshair", color: "#f43f5e" },
      { name: "Aim Lab Web", tag: "reflex", url: "./projects/aim-lab-web/", icon: "bolt", color: "#f97316" },
      { name: "Code Studio", tag: "png shots", url: "./projects/code-snippet-studio/", icon: "code", color: "#c084fc" },
      { name: "Typing Arena", tag: "EN / AR", url: "./projects/typing-arena/", icon: "type", color: "#38bdf8" },
      { name: "Audio Viz", tag: "spectrum", url: "./projects/audio-visualizer/", icon: "wave", color: "#f472b6" },
      { name: "Focus Station", tag: "pomodoro", url: "./projects/focus-station/", icon: "clock", color: "#a78bfa" },
      { name: "Card Builder", tag: "discord", url: "./projects/discord-card-builder/", icon: "card", color: "#5865F2" },
      { name: "Vault Tools", tag: "dev kit", url: "./projects/vault-tools/", icon: "code", color: "#0ea5e9" },
      { name: "PC Planner", tag: "EGP / USD", url: "./projects/pc-build-planner/", icon: "pc", color: "#14b8a6" },
      { name: "Gaming Hub", tag: "library", url: "./projects/gaming-hub/", icon: "gamepad", color: "#22c55e" },
    ],
  },

  /* ----------------------------------------------------------
   *  OPTIONAL FOOTER
   * ---------------------------------------------------------- */
  footer: {
    text: "", // Optional tiny text below card (e.g. "made with pure html/css/js")
  },
};
