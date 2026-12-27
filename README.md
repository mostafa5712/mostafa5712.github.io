<div align="center">

  <img src="assets/banner.svg" alt="mostafa — Personal Bio-Link" width="100%" />

  <br /><br />

  [![Live Site](https://img.shields.io/badge/LIVE_SITE-mostafa5712.github.io-ef4444?style=for-the-badge&logo=githubpages&logoColor=white&labelColor=0d0d14)](https://mostafa5712.github.io/)
  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white&labelColor=0d0d14)](./index.html)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white&labelColor=0d0d14)](./style.css)
  [![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=F7DF1E&labelColor=0d0d14)](./script.js)
  [![Lanyard](https://img.shields.io/badge/Discord-Lanyard_API-5865F2?style=for-the-badge&logo=discord&logoColor=white&labelColor=0d0d14)](https://api.lanyard.rest)

  <p>
    <a href="https://mostafa5712.github.io/"><strong>Visit Live Site »</strong></a>
    ·
    <a href="https://github.com/mostafa5712">GitHub Profile</a>
    ·
    <a href="./assets/README.md">Assets Guide</a>
  </p>

</div>

---

## Overview

A dark, frosted-glass personal bio-link website inspired by `guns.lol` — built with **pure HTML, CSS, and vanilla JavaScript**. Zero frameworks, zero build step, and ready to deploy straight to **GitHub Pages**.

All editable profile data, theme presets, media paths, playlists, badges, and social links live in one single file: **[`config.js`](./config.js)**.

---

## Features

- **Click-to-Enter Overlay** — Fullscreen blurred splash screen (`click to enter...`) that smoothly reveals the card and unlocks browser audio/video autoplay policies.
- **Fullscreen Background & Effects** — Looping muted MP4 video (`assets/bg.mp4`) with ambient animated gradient fallback, dark vignette, fine film grain, interactive particle canvas (`snow`, `rain`, or `sparks`), and desktop cursor trail (`glow`, `dots`, or `ribbon`).
- **Bloodmoon Glassmorphism & Theme Switcher** — Frosted glass card (`backdrop-filter: blur`), animated rotating conic gradient border glow, pointer spotlight sheen, smooth 3D tilt (desktop only), and a live preset switcher (`Bloodmoon` / `Violet` / `Arctic`) saved in `localStorage`.
- **Real View Counter & Quick Share** — Live session-deduplicated view counter via the free Abacus CORS API (with static fallback) plus a one-click copy-link button and animated typing browser tab title.
- **Live Discord Presence (Lanyard)** — Real-time status (`online` / `idle` / `dnd` / `offline`), platform icons (Desktop / Mobile / Web), pulsing live activity card (`VALORANT`, games, apps) with elapsed timer, and Spotify progress bar via WebSocket with REST fallback.
- **Playlist-Ready Audio Player** — Floating glass widget with play/pause, mute (`M` shortcut), volume slider, cover art, live elapsed/total clock (`1:14 / 4:10`), clickable seek bar, and auto-enabled Prev/Next buttons when multiple tracks are configured.
- **Rich Link Previews (OG + Twitter Card)** — Dedicated `1200×630` preview image (`assets/og-image.png`) so links shared on Discord, Telegram, and X render a crisp card.
- **Responsive & Accessible** — Adapts cleanly from desktop to mobile (disabling tilt and cursor trail on touch devices) and respects `prefers-reduced-motion`.

---

## Interactive Projects Suite (12 Live Apps + Bear Companion)

Every page features a cute, non-intrusive **Chibi Ice Bear companion** (`projects/mascot.js`) that tracks your cursor, dances to music, ducks & turns click-through while typing or aiming, drags anywhere, and hides with one click.

All 12 projects are accessible from the bio card and the [**Projects Hub**](https://mostafa5712.github.io/projects/):

| Project | Description | Live Link |
| :--- | :--- | :--- |
| **VALO Crosshair Lab** | VALORANT crosshair designer with map backdrops, recoil bloom, presets, favorites & real import/export codes | [**Open ↗**](https://mostafa5712.github.io/projects/valo-crosshair/) |
| **VALO Strat Board** | Tactical whiteboard for Ascent, Bind, Haven, Split & Lotus with arrows, smokes/flashes/spike & PNG export | [**Open ↗**](https://mostafa5712.github.io/projects/valo-strat-board/) |
| **VALO Sens Calculator** | Exact yaw sensitivity converter (`eDPI` & `cm/360°`) across VALORANT, CS2, Apex, OW2, Fortnite & R6 | [**Open ↗**](https://mostafa5712.github.io/projects/valo-sens-calc/) |
| **Aim Lab Web** | Gridshot, Flick, Tracking & Reaction Time trainer with synthesized SFX and saved high scores | [**Open ↗**](https://mostafa5712.github.io/projects/aim-lab-web/) |
| **Code Snippet Studio** | Carbon/Ray.so-style code screenshot studio with syntax highlighting, Bloodmoon gradients & PNG export | [**Open ↗**](https://mostafa5712.github.io/projects/code-snippet-studio/) |
| **Typing Arena** | Monkeytype-inspired typing speed test supporting **English & Arabic (RTL)** with WPM chart & bests | [**Open ↗**](https://mostafa5712.github.io/projects/typing-arena/) |
| **Audio Visualizer** | Live Web Audio FFT visualizer (Radial Ring, Bars, Wave) for Mockingbird or any uploaded MP3 | [**Open ↗**](https://mostafa5712.github.io/projects/audio-visualizer/) |
| **Focus Station** | Pomodoro timer, procedural Web Audio ambient mixer (rain/wind/drone/vinyl) & task list | [**Open ↗**](https://mostafa5712.github.io/projects/focus-station/) |
| **Discord Card Builder** | Live Lanyard card designer with PNG download, HTML embed & Markdown badge export | [**Open ↗**](https://mostafa5712.github.io/projects/discord-card-builder/) |
| **Vault Tools** | Offline dev toolbox: password generator, JSON formatter, UTF-8 Base64/URL, gradients, SHA hashes & regex | [**Open ↗**](https://mostafa5712.github.io/projects/vault-tools/) |
| **PC Build Planner** | Rig builder with socket & PSU wattage warnings, editable USD → EGP budget & JSON/text export | [**Open ↗**](https://mostafa5712.github.io/projects/pc-build-planner/) |
| **Gaming Hub** | Editable `games.json` game shelf with search, filters, sorting, live Discord status & JSON export | [**Open ↗**](https://mostafa5712.github.io/projects/gaming-hub/) |

---

## Project Structure

```text
mostafa5712.github.io/
├── index.html                    # Page markup, OG/Twitter tags, fonts & canvases
├── style.css                     # Bloodmoon glassmorphism, animations & responsive CSS
├── script.js                     # Themes, counter, audio player, FX & Lanyard client
├── config.js                     # Single file for all profile, theme & link settings
├── .nojekyll                     # Serves static files directly on GitHub Pages
└── assets/
    ├── README.md                 # Asset specs & FFmpeg compression tips
    ├── avatar.png                # Profile avatar image
    ├── avatar-placeholder.svg    # Lightweight SVG fallback avatar
    ├── banner.svg                # Repository header banner
    ├── og-image.png              # 1200x630 social share preview image
    ├── bg.mp4                    # Fullscreen looping background video
    ├── music.mp3                 # Background audio track
    └── music-cover.png           # Audio player cover art thumbnail
```

---

## Quick Customization

Open [`config.js`](./config.js) and edit:

| Section | What It Controls |
| :--- | :--- |
| `profile` | Display name, animated tab title, location, typewriter `bioLines`, avatar, share button, and live `views` counter |
| `enterScreen` | Enable/disable splash screen and customize overlay text |
| `discord` | 17–20 digit Discord User ID for Lanyard, WebSocket/REST options, and fallback status |
| `badges` | Custom icon badges (`verified`, `developer`, `gamer`, `sparkles`, etc.) and colors |
| `media` | Background video/image path, playback rate, music track or multi-track `tracks` playlist, cover art & volume |
| `theme` | Bloodmoon default colors, theme switcher `presets`, card opacity/blur, 3D tilt, cursor trail & particle type |
| `links` | Social icons row with external links and/or `copyValue` click-to-copy support |

---

## Enabling Live Discord Presence

1. Join the Lanyard Discord server: https://discord.gg/lanyard
2. In Discord, go to **Settings → Advanced → Developer Mode**.
3. Right-click your profile and select **Copy User ID**.
4. Paste the ID into `discord.userId` inside [`config.js`](./config.js).

---

## Connect

<div align="center">

  [![Website](https://img.shields.io/badge/Website-mostafa5712.github.io-ef4444?style=flat-square&logo=googlechrome&logoColor=white)](https://mostafa5712.github.io/)
  [![X](https://img.shields.io/badge/X-@vgfgv58-000000?style=flat-square&logo=x&logoColor=white)](https://x.com/vgfgv58)
  [![Instagram](https://img.shields.io/badge/Instagram-@mostafury-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://instagram.com/mostafury)
  [![Telegram](https://img.shields.io/badge/Telegram-@xcxfxccd-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/xcxfxccd)
  [![Steam](https://img.shields.io/badge/Steam-mostafa571624-1b2838?style=flat-square&logo=steam&logoColor=white)](https://steamcommunity.com/id/mostafa571624)
  [![Discord](https://img.shields.io/badge/Discord-most542crd-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.com/users/1459564580966502501)

  <br />
  <sub>El-Mahalla El-Kubra, Egypt</sub>

</div>
