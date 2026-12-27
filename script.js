/* ============================================================
   Personal Bio-Link — Interactive Engine (Vanilla JS)
   Reads all settings from window.SITE_CONFIG (config.js)
   ============================================================ */

(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const profileCfg = cfg.profile || {};
  const enterCfg = cfg.enterScreen || {};
  const discordCfg = cfg.discord || {};
  const mediaCfg = cfg.media || {};
  const musicCfg = mediaCfg.music || {};
  const themeCfg = cfg.theme || {};
  const particleCfg = themeCfg.particles || {};
  const footerCfg = cfg.footer || {};

  // Detect desktop fine pointer (disables heavy 3D tilt & custom cursor on touch devices)
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------
   *  ICON REGISTRY (crisp inline SVGs)
   * ---------------------------------------------------------- */
  const BADGE_ICONS = {
    verified:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 14.8 4.2 18.4 4 19.6 7.4 22.5 9.5 21.6 13 22.5 16.5 19.6 18.6 18.4 22 14.8 21.8 12 24 9.2 21.8 5.6 22 4.4 18.6 1.5 16.5 2.4 13 1.5 9.5 4.4 7.4 5.6 4 9.2 4.2 12 2Z" transform="scale(0.92) translate(1,0)"/><path d="m8.8 12.2 2.2 2.2 4.4-4.6" fill="none" stroke="#09090f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    developer:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    gamer:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="6"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r="0.8" fill="currentColor"/><circle cx="17.5" cy="13" r="0.8" fill="currentColor"/></svg>',
    music:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.4 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.4Z"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.6 4.4 13a5.2 5.2 0 0 1 7.4-7.3L12 6l.2-.3A5.2 5.2 0 0 1 19.6 13L12 20.6Z"/></svg>',
    bolt:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 11-12h-6l-1-8Z"/></svg>',
    crown:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18Zm1 2h16v1.5H4V20Z"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    sparkles:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 2.2 6.3L20.5 10.5l-6.3 2.2L12 19l-2.2-6.3L3.5 10.5l6.3-2.2L12 2Zm7 13 1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1 1-2.8Z"/></svg>',
  };

  const SOCIAL_ICONS = {
    discord:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.79 19.79 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.45.86-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.11 13.11 13.11 0 0 1-1.87-.9.08.08 0 0 1-.01-.12c.13-.1.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.12 12.3 12.3 0 0 1-1.87.9.08.08 0 0 0-.04.11c.36.69.77 1.36 1.22 1.99a.08.08 0 0 0 .08.03 19.83 19.83 0 0 0 6.01-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.22 0 2.18 1.1 2.16 2.42 0 1.34-.94 2.42-2.16 2.42Z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.13c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>',
    steam:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-9.95 9.05l5.35 2.21a2.84 2.84 0 0 1 1.6-.49l2.38-3.45v-.05a3.78 3.78 0 1 1 3.78 3.78h-.09l-3.4 2.43a2.83 2.83 0 0 1-5.58.65l-3.83-1.58A10 10 0 1 0 12 2Zm-3.13 15.17-1.24-.51a2.12 2.12 0 1 0 2.09-2.84c-.26 0-.51.05-.75.14l1.28.53a1.56 1.56 0 1 1-1.38 2.68Zm8.81-7.9a2.52 2.52 0 1 0-5.04 0 2.52 2.52 0 0 0 5.04 0Zm-4.4 0a1.89 1.89 0 1 1 3.78 0 1.89 1.89 0 0 1-3.78 0Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.2"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.1v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.38-2.48V9.66a5.7 5.7 0 0 0-.78-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.85 21a5.68 5.68 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.28 1.37V7.28a4.28 4.28 0 0 1-3.22-1.46Z"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43ZM9.75 15.02V8.48l5.75 3.27-5.75 3.27Z"/></svg>',
    spotify:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.59 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.3-1.76-8.79-.97a.62.62 0 1 1-.27-1.22c3.81-.87 7.08-.5 9.7 1.11.3.18.39.57.22.87Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.96-1.17a.78.78 0 1 1-.45-1.5c3.63-1.1 8.14-.57 11.22 1.33.37.23.49.71.26 1.08Zm.11-2.84C14.7 8.95 9.38 8.77 6.3 9.71a.93.93 0 1 1-.54-1.78c3.53-1.07 9.41-.86 13.12 1.34a.93.93 0 0 1-.96 1.59Z"/></svg>',
    twitch:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.2 2 2.5 5.4V19h4.8v3h3l3-3h4l5.2-5.2V2H4.2Zm16.3 10.9-3 3H12.7l-2.6 2.6v-2.6H6.1V4h14.4v8.9Zm-3.6-5.2h-2v5.4h2V7.7Zm-5.2 0H9.7v5.4h2V7.7Z"/></svg>',
    telegram:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.94 4.34a1.2 1.2 0 0 0-1.6-.98L2.76 10.17a1.1 1.1 0 0 0 .06 2.08l4.52 1.48 1.75 5.45a.9.9 0 0 0 1.53.36l2.54-2.62 4.65 3.42a1.15 1.15 0 0 0 1.8-.69l2.33-15.31Zm-4.18 3.63-7.65 6.89-.33 3.24-1.41-4.38 9.39-5.75Z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6 9 6.5L21 6"/></svg>',
    website:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a15 15 0 0 1 0 19M12 2.5a15 15 0 0 0 0 19"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.8v1.57h.05c.53-.96 1.83-1.97 3.77-1.97 4.03 0 4.78 2.53 4.78 5.82v6.08h-4v-5.39c0-1.29-.03-2.94-1.86-2.94-1.86 0-2.14 1.39-2.14 2.85v5.48h-4V9.75Z"/></svg>',
    reddit:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 12a2.1 2.1 0 0 0-3.54-1.52 10.3 10.3 0 0 0-5.43-1.66l.93-4.37 3.03.65a1.5 1.5 0 1 0 .25-1.15l-3.44-.74a.58.58 0 0 0-.69.44l-1.04 4.89a10.37 10.37 0 0 0-5.56 1.66A2.1 2.1 0 1 0 4.6 13.7a4.06 4.06 0 0 0-.07.75c0 3.78 3.34 6.85 7.47 6.85s7.47-3.07 7.47-6.85c0-.25-.02-.5-.07-.75A2.1 2.1 0 0 0 21.5 12ZM8.5 13.2a1.3 1.3 0 1 1 2.6 0 1.3 1.3 0 0 1-2.6 0Zm6.86 3.92c-.9.9-2.61.97-3.36.97s-2.46-.07-3.36-.97a.52.52 0 1 1 .74-.74c.56.56 1.75.76 2.62.76s2.06-.2 2.62-.76a.52.52 0 0 1 .74.74Zm-.16-2.62a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"/></svg>',
    soundcloud:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.6 11.2a3.3 3.3 0 0 0-.82.11 4.9 4.9 0 0 0-4.78-3.8c-.32 0-.63.04-.93.1v9.39h6.53a2.9 2.9 0 1 0 0-5.8ZM9.6 8.3a.65.65 0 0 0-.65.65v7.4c0 .36.29.65.65.65s.65-.29.65-.65v-7.4a.65.65 0 0 0-.65-.65Zm-2.5 1.7a.65.65 0 0 0-.65.65v5.7c0 .36.29.65.65.65s.65-.29.65-.65v-5.7a.65.65 0 0 0-.65-.65Zm-2.5 1.5a.65.65 0 0 0-.65.65v4.2c0 .36.29.65.65.65s.65-.29.65-.65v-4.2a.65.65 0 0 0-.65-.65ZM2.1 13a.65.65 0 0 0-.65.65v2.7c0 .36.29.65.65.65s.65-.29.65-.65v-2.7A.65.65 0 0 0 2.1 13Z"/></svg>',
    snapchat:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.01 2c2.87 0 5.15 2.04 5.15 5.45 0 .64-.08 1.56-.17 2.27.31.14.66.22.97.22.4 0 .74-.14.99-.27.27-.14.61-.08.79.15.17.22.17.56-.02.8-.23.28-.67.5-1.15.66-.51.17-1.08.3-1.36.5-.2.14-.22.36-.12.64.59 1.62 1.85 3.16 3.55 3.58.29.07.47.34.43.63-.05.33-.37.65-1.22.87-.37.1-.61.36-.69.72-.06.26-.25.43-.52.43-.26 0-.59-.1-1.02-.17-.5-.09-1.06-.07-1.69.18-.9.37-1.74 1.35-3.91 1.35-2.18 0-3.02-.98-3.92-1.35-.62-.25-1.18-.27-1.68-.18-.43.07-.77.17-1.02.17-.27 0-.47-.17-.52-.43-.08-.36-.32-.62-.69-.72-.85-.22-1.17-.54-1.22-.87a.58.58 0 0 1 .43-.63c1.7-.42 2.96-1.96 3.55-3.58.1-.28.08-.5-.12-.64-.28-.2-.85-.33-1.36-.5-.48-.16-.92-.38-1.15-.66a.62.62 0 0 1-.02-.8c.18-.23.52-.29.79-.15.25.13.59.27.99.27.31 0 .66-.08.97-.22-.09-.71-.17-1.63-.17-2.27C6.86 4.04 9.14 2 12.01 2Z"/></svg>',
    paypal:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.55 7.2c-.34 2.2-1.82 4.3-4.96 4.3H12.5l-.95 6.02-.17 1.08H8.3l.18-1.12 1.24-7.9h2.2c2.87 0 4.65-1.36 5.13-3.93.03-.16.05-.31.06-.47.92.42 1.54 1.15 2.44 2.02ZM17.1 5.05C16.57 2.92 14.7 2 11.98 2H6.5a.8.8 0 0 0-.79.68L3.36 17.5a.55.55 0 0 0 .54.64h3.28l.9-5.73a.8.8 0 0 1 .79-.68h2.06c3.33 0 5.65-1.42 6.26-4.78.08-.45.1-.88.07-1.28a4.3 4.3 0 0 0-.16-.62Z"/></svg>',
    kofi:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h13v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V7Z"/><path d="M16 9h2a3 3 0 0 1 0 6h-2"/><path d="M9.5 14.8S6.5 13 6.5 11.1c0-.9.7-1.6 1.5-1.6.7 0 1.2.4 1.5 1 .3-.6.8-1 1.5-1 .8 0 1.5.7 1.5 1.6 0 1.9-3 3.7-3 3.7Z" fill="currentColor" stroke="none"/></svg>',
  };

  const PLATFORM_ICONS = {
    desktop:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    mobile:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    web:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    gamepad:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="6"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r="0.8" fill="currentColor"/><circle cx="17.5" cy="13" r="0.8" fill="currentColor"/></svg>',
  };

  const STATUS_LABELS = {
    online: "Online",
    idle: "Idle",
    dnd: "Do Not Disturb",
    offline: "Offline",
  };

  /* ----------------------------------------------------------
   *  UTILITY HELPERS
   * ---------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function hexToRgb(hex, fallback) {
    if (typeof hex !== "string") return fallback;
    const clean = hex.trim().replace("#", "");
    if (/^[0-9a-fA-F]{3}$/.test(clean)) {
      return [
        parseInt(clean[0] + clean[0], 16),
        parseInt(clean[1] + clean[1], 16),
        parseInt(clean[2] + clean[2], 16),
      ];
    }
    if (/^[0-9a-fA-F]{6}$/.test(clean)) {
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16),
      ];
    }
    return fallback;
  }

  function safeUrl(raw) {
    if (typeof raw !== "string") return "";
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^(https?:|mailto:)/i.test(trimmed)) return trimmed;
    if (/^(\.\/|assets\/|[a-zA-Z0-9_-]+\/)/.test(trimmed)) return trimmed;
    return "";
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fall through to execCommand fallback
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function showToast(message, variant = "success") {
    const container = $("toast-container");
    if (!container) return;

    while (container.children.length >= 3) {
      container.removeChild(container.firstChild);
    }

    const toast = document.createElement("div");
    toast.className = `toast${variant === "warning" ? " is-warning" : ""}`;

    const iconWrap = document.createElement("span");
    iconWrap.style.display = "inline-flex";
    iconWrap.innerHTML =
      variant === "warning"
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

    const text = document.createElement("span");
    text.textContent = message;

    toast.appendChild(iconWrap.firstChild);
    toast.appendChild(text);
    container.appendChild(toast);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add("is-visible"));
    });

    setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => toast.remove(), 350);
    }, 2600);
  }

  /* ----------------------------------------------------------
   *  1. APPLY THEME & PRESET SWITCHER
   * ---------------------------------------------------------- */
  const themePresets = Array.isArray(themeCfg.presets) && themeCfg.presets.length > 0
    ? themeCfg.presets
    : [];
  let activePresetIdx = 0;

  // Restore saved theme preset if available
  try {
    const savedId = localStorage.getItem("bio_theme_preset");
    if (savedId && themePresets.length > 0) {
      const found = themePresets.findIndex((p) => p && p.id === savedId);
      if (found >= 0) activePresetIdx = found;
    }
  } catch (_) {}

  let accentHex = themeCfg.accentColor || "#ef4444";
  let accentRgb = hexToRgb(accentHex, [239, 68, 68]);
  let accent2Hex = themeCfg.secondaryAccent || "#a78bfa";
  let accent2Rgb = hexToRgb(accent2Hex, [167, 139, 250]);

  function updateFaviconColor(hex) {
    const fav = $("favicon-link");
    if (!fav) return;
    const encodedHex = encodeURIComponent(hex);
    fav.setAttribute(
      "href",
      `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='18' fill='%2309090f'/%3E%3Ccircle cx='32' cy='32' r='16' fill='${encodedHex}'/%3E%3Ccircle cx='39' cy='26' r='13' fill='%2309090f'/%3E%3C/svg%3E`
    );
  }

  function applyAccentColors(primaryHex, secondaryHex) {
    accentHex = primaryHex || "#ef4444";
    accentRgb = hexToRgb(accentHex, [239, 68, 68]);
    accent2Hex = secondaryHex || "#a78bfa";
    accent2Rgb = hexToRgb(accent2Hex, [167, 139, 250]);

    const root = document.documentElement.style;
    root.setProperty("--accent", accentHex);
    root.setProperty("--accent-rgb", accentRgb.join(", "));
    root.setProperty("--accent-2", accent2Hex);
    root.setProperty("--accent-2-rgb", accent2Rgb.join(", "));
    updateFaviconColor(accentHex);
  }

  function applyTheme() {
    const initialPreset = themePresets[activePresetIdx];
    if (initialPreset) {
      applyAccentColors(initialPreset.accentColor, initialPreset.secondaryAccent);
    } else {
      applyAccentColors(accentHex, accent2Hex);
    }

    const root = document.documentElement.style;
    if (themeCfg.backgroundColor) {
      root.setProperty("--bg-color", themeCfg.backgroundColor);
      const meta = $("meta-theme-color");
      if (meta) meta.setAttribute("content", themeCfg.backgroundColor);
    }
    if (themeCfg.textColor) root.setProperty("--text-color", themeCfg.textColor);
    if (themeCfg.mutedTextColor) root.setProperty("--muted-color", themeCfg.mutedTextColor);

    if (typeof themeCfg.cardOpacity === "number") {
      root.setProperty("--card-opacity", String(clamp(themeCfg.cardOpacity, 0, 1)));
    }
    if (typeof themeCfg.cardBlur === "number") {
      root.setProperty("--card-blur", `${clamp(themeCfg.cardBlur, 0, 60)}px`);
    }
    if (typeof themeCfg.cardBorderOpacity === "number") {
      root.setProperty("--card-border-opacity", String(clamp(themeCfg.cardBorderOpacity, 0, 1)));
    }
    if (typeof themeCfg.cardRadius === "number") {
      root.setProperty("--card-radius", `${clamp(themeCfg.cardRadius, 0, 48)}px`);
    }
    if (typeof themeCfg.cardMaxWidth === "number") {
      root.setProperty("--card-max-width", `${clamp(themeCfg.cardMaxWidth, 300, 720)}px`);
    }
    if (typeof themeCfg.glowIntensity === "number") {
      root.setProperty("--glow", String(clamp(themeCfg.glowIntensity, 0, 1)));
    }
    if (typeof themeCfg.backgroundOverlayOpacity === "number") {
      root.setProperty("--overlay-opacity", String(clamp(themeCfg.backgroundOverlayOpacity, 0, 1)));
    }
    if (typeof themeCfg.vignetteIntensity === "number") {
      root.setProperty("--vignette-intensity", String(clamp(themeCfg.vignetteIntensity, 0, 1)));
    }
    if (typeof mediaCfg.videoBlur === "number") {
      root.setProperty("--video-blur", `${clamp(mediaCfg.videoBlur, 0, 30)}px`);
    }

    const title = profileCfg.pageTitle || profileCfg.displayName || "Profile";
    document.title = title;
  }

  function initThemeSwitcher() {
    const btn = $("theme-toggle-btn");
    if (!btn || themeCfg.showThemeSwitcher === false || themePresets.length < 2) return;

    const updateTooltip = () => {
      const current = themePresets[activePresetIdx];
      const next = themePresets[(activePresetIdx + 1) % themePresets.length];
      btn.setAttribute("data-tooltip", `${current.label} → ${next.label}`);
      btn.setAttribute("aria-label", `Theme: ${current.label}. Click to switch to ${next.label}`);
    };

    updateTooltip();
    btn.hidden = false;

    btn.addEventListener("click", () => {
      activePresetIdx = (activePresetIdx + 1) % themePresets.length;
      const preset = themePresets[activePresetIdx];
      applyAccentColors(preset.accentColor, preset.secondaryAccent);
      updateTooltip();
      try {
        localStorage.setItem("bio_theme_preset", preset.id);
      } catch (_) {}
      showToast(`Theme: ${preset.label}`);
    });
  }

  function initShareButton() {
    const shareCfg = profileCfg.shareButton || {};
    const btn = $("share-btn");
    if (!btn || shareCfg.enabled === false) return;

    btn.hidden = false;
    btn.addEventListener("click", async () => {
      const url = shareCfg.url || window.location.href;
      const ok = await copyToClipboard(url);
      showToast(ok ? "Profile link copied" : "Could not copy link", ok ? "success" : "warning");
    });
  }

  function updateViewsBadge(count, label) {
    const viewsBadge = $("views-badge");
    const countEl = $("views-count");
    if (!viewsBadge || !countEl || typeof count !== "number" || !Number.isFinite(count)) return;
    const formatted = count.toLocaleString();
    countEl.textContent = formatted;
    viewsBadge.setAttribute("aria-label", `${formatted} ${label}`);
    viewsBadge.title = `${formatted} ${label}`;
    viewsBadge.hidden = false;
  }

  async function initViewCounter() {
    const viewsCfg = profileCfg.views || {};
    if (!viewsCfg.enabled) return;

    const label = viewsCfg.label || "views";
    const fallbackCount = typeof viewsCfg.count === "number" ? viewsCfg.count : 0;

    if (viewsCfg.mode !== "live") {
      if (fallbackCount > 0) updateViewsBadge(fallbackCount, label);
      return;
    }

    const ns = String(viewsCfg.namespace || "").trim();
    const key = String(viewsCfg.key || "visits").trim();
    if (!ns || !key) {
      if (fallbackCount > 0) updateViewsBadge(fallbackCount, label);
      return;
    }

    // Increment once per browser session so quick reloads don't spam the counter
    let alreadyCounted = false;
    try {
      alreadyCounted = sessionStorage.getItem("bio_viewed_session") === "1";
    } catch (_) {}

    const action = alreadyCounted ? "get" : "hit";
    const endpoint = `https://abacus.jasoncameron.dev/${action}/${encodeURIComponent(ns)}/${encodeURIComponent(key)}`;

    try {
      const res = await fetch(endpoint, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data && typeof data.value === "number") {
        if (!alreadyCounted) {
          try {
            sessionStorage.setItem("bio_viewed_session", "1");
          } catch (_) {}
        }
        updateViewsBadge(data.value, label);
        return;
      }
    } catch (_) {
      // Fallback cleanly if counter API is unreachable or blocked
    }

    if (fallbackCount > 0) updateViewsBadge(fallbackCount, label);
  }

  function initAnimatedTitle() {
    const tCfg = profileCfg.animatedTitle || {};
    if (!tCfg.enabled || prefersReducedMotion) return;

    const prefix = typeof tCfg.prefix === "string" ? tCfg.prefix : "";
    const text = String(tCfg.text || profileCfg.displayName || "").trim();
    if (!text) return;

    const typeSpeed = clamp(Number(tCfg.typeSpeed) || 200, 80, 600);
    const deleteSpeed = clamp(Number(tCfg.deleteSpeed) || 120, 60, 400);
    const pauseDuration = clamp(Number(tCfg.pauseDuration) || 1800, 600, 6000);

    let idx = text.length;
    let deleting = true;

    function tickTitle() {
      if (document.hidden) {
        setTimeout(tickTitle, 1000);
        return;
      }
      if (deleting) {
        idx -= 1;
        document.title = prefix + text.slice(0, idx) || prefix || "·";
        if (idx <= 0) {
          deleting = false;
          setTimeout(tickTitle, 380);
          return;
        }
        setTimeout(tickTitle, deleteSpeed);
      } else {
        idx += 1;
        document.title = prefix + text.slice(0, idx);
        if (idx >= text.length) {
          deleting = true;
          setTimeout(tickTitle, pauseDuration);
          return;
        }
        setTimeout(tickTitle, typeSpeed);
      }
    }

    setTimeout(tickTitle, pauseDuration);
  }

  /* ----------------------------------------------------------
   *  2. RENDER PROFILE, BADGES & SOCIAL LINKS
   * ---------------------------------------------------------- */
  let avatarUsingDiscord = false;

  function makeInlineAvatarDataUri(name) {
    const ch = (name || "?").trim().charAt(0).toUpperCase() || "?";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${accentHex}" stop-opacity="0.38"/><stop offset="100%" stop-color="#09090f"/></linearGradient></defs><rect width="256" height="256" fill="#0b0b12"/><rect width="256" height="256" fill="url(#g)"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#f4f4f6" font-family="Inter, sans-serif" font-size="108" font-weight="700">${ch.replace(/[<>&"']/g, "")}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function setAvatarWithFallback(src) {
    const img = $("avatar-img");
    if (!img) return;
    const fallbackPath = profileCfg.avatarFallback || "assets/avatar-placeholder.svg";
    let step = 0;

    img.onerror = () => {
      step += 1;
      if (step === 1 && fallbackPath && src !== fallbackPath) {
        img.src = fallbackPath;
      } else {
        img.onerror = null;
        img.src = makeInlineAvatarDataUri(profileCfg.displayName);
      }
    };

    img.src = src || fallbackPath;
  }

  function renderProfile() {
    const displayName = profileCfg.displayName || "mostafa";
    $("display-name").textContent = displayName;

    const pronounsEl = $("pronouns-pill");
    if (profileCfg.pronouns) {
      pronounsEl.textContent = profileCfg.pronouns;
      pronounsEl.hidden = false;
    }

    const tagEl = $("username-tag");
    if (profileCfg.usernameTag) {
      tagEl.textContent = profileCfg.usernameTag;
      tagEl.hidden = false;
    }

    const locationRow = $("location-row");
    if (profileCfg.location) {
      $("location-text").textContent = profileCfg.location;
      locationRow.hidden = false;
    }

    // Views badge is populated by initViewCounter() (live API or fallback)

    setAvatarWithFallback(profileCfg.avatar || profileCfg.avatarFallback);

    // Custom Icon Badges
    const badges = Array.isArray(cfg.badges) ? cfg.badges : [];
    const badgesRow = $("badges-row");
    if (badges.length > 0) {
      badgesRow.innerHTML = "";
      badges.forEach((b) => {
        if (!b || !b.icon) return;
        const iconMarkup = BADGE_ICONS[String(b.icon).toLowerCase()];
        if (!iconMarkup) return;

        const el = document.createElement("span");
        el.className = "badge-item";
        el.setAttribute("role", "listitem");
        el.setAttribute("tabindex", "0");
        const label = b.label || b.icon;
        el.setAttribute("aria-label", label);
        el.setAttribute("data-tooltip", label);
        if (b.color) el.style.setProperty("--badge-color", b.color);
        el.innerHTML = iconMarkup;
        badgesRow.appendChild(el);
      });
      badgesRow.hidden = badgesRow.children.length === 0;
    }

    // Social Links
    const links = Array.isArray(cfg.links) ? cfg.links : [];
    const nav = $("social-links");
    nav.innerHTML = "";
    links.forEach((link) => {
      if (!link || !link.icon) return;
      const key = String(link.icon).toLowerCase();
      const iconMarkup = SOCIAL_ICONS[key] || SOCIAL_ICONS.website;
      const hasCopy = typeof link.copyValue === "string" && link.copyValue.trim().length > 0;
      const url = safeUrl(link.url);
      const copyOnly = hasCopy && (link.copyOnly || !url);

      let btn;
      if (copyOnly) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "social-btn is-copy";
        btn.setAttribute("data-tooltip", `Copy: ${link.copyValue}`);
        btn.setAttribute("aria-label", `Copy ${link.name || key}: ${link.copyValue}`);
        btn.addEventListener("click", async () => {
          const ok = await copyToClipboard(link.copyValue);
          showToast(
            ok ? `Copied ${link.copyValue}` : "Could not copy to clipboard",
            ok ? "success" : "warning"
          );
        });
      } else {
        btn = document.createElement("a");
        btn.className = `social-btn${hasCopy ? " is-copy" : ""}`;
        btn.href = url || "#";
        if (/^https?:/i.test(url)) {
          btn.target = "_blank";
          btn.rel = "noopener noreferrer";
        }
        const tooltip = hasCopy
          ? `${link.name || key} · Click to copy`
          : link.name || key;
        btn.setAttribute("data-tooltip", tooltip);
        btn.setAttribute("aria-label", link.name || key);
        if (hasCopy) {
          btn.addEventListener("click", async () => {
            const ok = await copyToClipboard(link.copyValue);
            if (ok) showToast(`Copied ${link.copyValue}`);
          });
        }
      }

      if (link.color) btn.style.setProperty("--link-color", link.color);
      btn.innerHTML = iconMarkup;
      nav.appendChild(btn);
    });

    // Featured Interactive Projects Grid
    const projectsCfg = cfg.projects || {};
    const projItems = Array.isArray(projectsCfg.items) ? projectsCfg.items : [];
    const projSection = $("projects-section");
    const projGrid = $("projects-grid");
    if (projSection && projGrid && projectsCfg.enabled !== false && projItems.length > 0) {
      const PROJECT_ICONS = {
        crosshair:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><line x1="12" y1="2" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="22"/><line x1="2" y1="12" x2="7" y2="12"/><line x1="17" y1="12" x2="22" y2="12"/></svg>',
        bolt:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 4 14h6l-1 8 11-12h-6l-1-8Z"/></svg>',
        clock:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
        card:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="12" r="2.2"/><line x1="14" y1="10" x2="18" y2="10"/><line x1="14" y1="14" x2="17" y2="14"/></svg>',
        code:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
        gamepad:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="6" width="20" height="12" rx="6"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r="0.8" fill="currentColor"/><circle cx="17.5" cy="13" r="0.8" fill="currentColor"/></svg>',
        map:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
        type:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
        wave:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12h3l2-6 4 12 3-9 2 3h6"/></svg>',
        pc:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/></svg>',
      };

      $("projects-title").textContent = projectsCfg.title || "Projects";
      const allLink = $("projects-all");
      if (allLink) {
        allLink.href = safeUrl(projectsCfg.hubUrl) || "./projects/";
        allLink.textContent = projectsCfg.hubLabel || "All ↗";
      }

      projGrid.innerHTML = "";
      projItems.forEach((p) => {
        const href = safeUrl(p && p.url);
        if (!href) return;
        const tile = document.createElement("a");
        tile.className = "project-tile";
        tile.href = href;
        if (/^https?:/i.test(href)) {
          tile.target = "_blank";
          tile.rel = "noopener noreferrer";
        }
        if (p.color) tile.style.setProperty("--pc", p.color);

        const iconWrap = document.createElement("span");
        iconWrap.className = "project-tile-icon";
        iconWrap.innerHTML = PROJECT_ICONS[String(p.icon || "code").toLowerCase()] || PROJECT_ICONS.code;

        const textWrap = document.createElement("span");
        textWrap.className = "project-tile-text";

        const nameEl = document.createElement("span");
        nameEl.className = "project-tile-name";
        nameEl.textContent = p.name || "Project";

        const tagEl = document.createElement("span");
        tagEl.className = "project-tile-tag";
        tagEl.textContent = p.tag || "";

        textWrap.appendChild(nameEl);
        if (p.tag) textWrap.appendChild(tagEl);
        tile.append(iconWrap, textWrap);
        projGrid.appendChild(tile);
      });
      projSection.hidden = projGrid.children.length === 0;
    }

    // Optional footer
    const footerEl = $("site-footer");
    if (footerCfg.text) {
      footerEl.textContent = footerCfg.text;
      footerEl.hidden = false;
    }

    // Apply initial fallback status ring
    updateStatusVisual(discordCfg.fallbackStatus || "offline", false);
  }

  function updateStatusVisual(status, showPill) {
    const normalized = STATUS_LABELS[status] ? status : "offline";
    const wrap = $("avatar-wrap");
    const dot = $("status-dot");
    const pill = $("presence-pill");
    const pillText = $("presence-pill-text");
    const label = STATUS_LABELS[normalized];

    if (discordCfg.showStatusRing !== false) {
      wrap.setAttribute("data-status", normalized);
      dot.setAttribute("aria-label", label);
      dot.setAttribute("title", label);
    } else {
      dot.hidden = true;
    }

    if (showPill && pill && pillText) {
      pill.setAttribute("data-status", normalized);
      pillText.textContent = label.toLowerCase();
      pill.hidden = false;
    }
  }

  /* ----------------------------------------------------------
   *  3. TYPEWRITER BIO ANIMATION
   * ---------------------------------------------------------- */
  let typewriterStarted = false;
  let typewriterTimer = null;

  function startTypewriter() {
    if (typewriterStarted) return;
    typewriterStarted = true;

    const target = $("bio-typed");
    const lines = Array.isArray(profileCfg.bioLines)
      ? profileCfg.bioLines.filter((l) => typeof l === "string" && l.length > 0)
      : [];

    if (!target || lines.length === 0) {
      const container = $("bio-container");
      if (container) container.hidden = true;
      return;
    }

    if (prefersReducedMotion) {
      target.textContent = lines[0];
      return;
    }

    const settings = profileCfg.bioSettings || {};
    const typeSpeed = clamp(Number(settings.typeSpeed) || 55, 18, 250);
    const deleteSpeed = clamp(Number(settings.deleteSpeed) || 30, 12, 180);
    const pauseDuration = clamp(Number(settings.pauseDuration) || 1900, 400, 10000);
    const loop = settings.loop !== false;

    let lineIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const currentLine = lines[lineIdx];

      if (!deleting) {
        charIdx += 1;
        target.textContent = currentLine.slice(0, charIdx);

        if (charIdx >= currentLine.length) {
          if (!loop && lineIdx === lines.length - 1) return;
          if (lines.length === 1 && !loop) return;
          deleting = true;
          typewriterTimer = setTimeout(tick, pauseDuration);
          return;
        }
        // Subtle organic jitter feels more human
        typewriterTimer = setTimeout(tick, typeSpeed + Math.random() * 24);
      } else {
        charIdx -= 1;
        target.textContent = currentLine.slice(0, charIdx);

        if (charIdx <= 0) {
          deleting = false;
          lineIdx = (lineIdx + 1) % lines.length;
          typewriterTimer = setTimeout(tick, 320);
          return;
        }
        typewriterTimer = setTimeout(tick, deleteSpeed);
      }
    }

    const delay = clamp(Number(settings.startDelay) || 400, 0, 2000);
    typewriterTimer = setTimeout(tick, delay);
  }

  /* ----------------------------------------------------------
   *  4. MEDIA: BACKGROUND VIDEO, AUDIO PLAYER & CLICK-TO-ENTER
   * ---------------------------------------------------------- */
  const bgVideo = $("bg-video");
  const bgImage = $("bg-image");
  const bgAudio = $("bg-audio");
  const audioWidget = $("audio-player");
  const btnPlayPause = $("btn-play-pause");
  const btnMute = $("btn-mute");
  const volSlider = $("volume-slider");
  const playerTitle = $("player-title");
  const playerArtist = $("player-artist");
  const playerProgress = $("player-progress");
  const playerProgressFill = $("player-progress-fill");

  let audioUnavailable = false;
  let lastVolume = clamp(
    typeof musicCfg.volume === "number" ? musicCfg.volume : 0.35,
    0,
    1
  );
  let hasEntered = false;

  function initMedia() {
    // Optional fallback background image
    const imgPath = safeUrl(mediaCfg.backgroundImage);
    if (imgPath && bgImage) {
      const tester = new Image();
      tester.onload = () => {
        bgImage.style.backgroundImage = `url("${imgPath}")`;
        bgImage.classList.add("is-visible");
      };
      tester.src = imgPath;
    }

    // Fullscreen looping muted background video
    const videoPath = safeUrl(mediaCfg.backgroundVideo);
    if (videoPath && bgVideo) {
      bgVideo.muted = true;
      bgVideo.defaultMuted = true;
      bgVideo.playsInline = true;
      bgVideo.loop = true;
      if (typeof mediaCfg.videoPlaybackRate === "number") {
        bgVideo.playbackRate = clamp(mediaCfg.videoPlaybackRate, 0.25, 2.5);
      }

      bgVideo.addEventListener("loadeddata", () => {
        bgVideo.classList.add("is-ready");
        document.body.classList.add("has-video");
      });
      bgVideo.addEventListener("error", () => {
        bgVideo.classList.remove("is-ready");
        document.body.classList.remove("has-video");
      });

      bgVideo.src = videoPath;
      // Attempt muted autoplay right away behind the overlay
      const p = bgVideo.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }

    // Audio player widget
    if (musicCfg.enabled === false) {
      audioWidget.hidden = true;
      return;
    }

    // Build playlist (supports single track or multi-track array)
    const rawTracks = Array.isArray(musicCfg.tracks) && musicCfg.tracks.length > 0
      ? musicCfg.tracks
      : [
          {
            title: musicCfg.title || "ambient track",
            artist: musicCfg.artist || "",
            file: musicCfg.file || "",
            coverArt: musicCfg.coverArt || "",
          },
        ];
    const playlist = rawTracks.filter((t) => t && safeUrl(t.file));
    let trackIndex = 0;

    const playerTimeEl = $("player-time");
    const btnPrev = $("btn-prev");
    const btnNext = $("btn-next");
    const artEl = $("player-art");

    function updateTimeReadout() {
      if (!playerTimeEl) return;
      if (!bgAudio.duration || !Number.isFinite(bgAudio.duration)) {
        playerTimeEl.hidden = true;
        return;
      }
      playerTimeEl.textContent = `${formatDuration(bgAudio.currentTime * 1000)} / ${formatDuration(bgAudio.duration * 1000)}`;
      playerTimeEl.hidden = false;
    }

    function loadTrack(index, autoPlay) {
      if (playlist.length === 0) {
        markAudioUnavailable("no audio configured");
        return;
      }
      trackIndex = ((index % playlist.length) + playlist.length) % playlist.length;
      const track = playlist[trackIndex];
      const audioPath = safeUrl(track.file);

      playerTitle.textContent = track.title || "ambient track";
      playerArtist.textContent = track.artist || "";
      playerProgressFill.style.width = "0%";
      playerProgress.setAttribute("aria-valuenow", "0");
      if (playerTimeEl) playerTimeEl.hidden = true;

      const coverPath = safeUrl(track.coverArt || musicCfg.coverArt);
      if (coverPath) {
        artEl.style.backgroundImage = `url("${coverPath}")`;
        artEl.classList.add("has-cover");
      } else {
        artEl.style.backgroundImage = "";
        artEl.classList.remove("has-cover");
      }

      audioUnavailable = false;
      bgAudio.src = audioPath;
      bgAudio.loop = playlist.length === 1 ? musicCfg.loop !== false : false;
      bgAudio.volume = lastVolume;
      updateVolumeUI();

      if (autoPlay) {
        bgAudio.muted = false;
        bgAudio.play().catch((err) => {
          console.warn("Audio play failed:", err);
        });
      }
    }

    audioWidget.hidden = false;

    if (playlist.length === 0) {
      playerTitle.textContent = musicCfg.title || "ambient track";
      markAudioUnavailable("no audio configured");
      return;
    }

    if (playlist.length > 1 && btnPrev && btnNext) {
      btnPrev.hidden = false;
      btnNext.hidden = false;
      btnPrev.addEventListener("click", () => loadTrack(trackIndex - 1, !bgAudio.paused));
      btnNext.addEventListener("click", () => loadTrack(trackIndex + 1, !bgAudio.paused));
    }

    loadTrack(0, false);

    bgAudio.addEventListener("play", () => {
      audioWidget.classList.add("is-playing");
      $("icon-play").toggleAttribute("hidden", true);
      $("icon-pause").toggleAttribute("hidden", false);
      btnPlayPause.setAttribute("aria-label", "Pause music");
    });

    bgAudio.addEventListener("pause", () => {
      audioWidget.classList.remove("is-playing");
      $("icon-play").toggleAttribute("hidden", false);
      $("icon-pause").toggleAttribute("hidden", true);
      btnPlayPause.setAttribute("aria-label", "Play music");
    });

    bgAudio.addEventListener("error", () => {
      markAudioUnavailable("no audio file");
    });

    bgAudio.addEventListener("loadedmetadata", () => {
      updateTimeReadout();
    });

    bgAudio.addEventListener("canplay", () => {
      audioUnavailable = false;
      const track = playlist[trackIndex];
      if (track) playerArtist.textContent = track.artist || "";
      updateTimeReadout();
    });

    bgAudio.addEventListener("ended", () => {
      if (playlist.length > 1) {
        loadTrack(trackIndex + 1, true);
      }
    });

    bgAudio.addEventListener("timeupdate", () => {
      if (!bgAudio.duration || !Number.isFinite(bgAudio.duration)) return;
      const pct = clamp((bgAudio.currentTime / bgAudio.duration) * 100, 0, 100);
      playerProgressFill.style.width = `${pct.toFixed(2)}%`;
      playerProgress.setAttribute("aria-valuenow", String(Math.round(pct)));
      updateTimeReadout();
    });

    btnPlayPause.addEventListener("click", () => {
      if (audioUnavailable && playlist[trackIndex]) {
        audioUnavailable = false;
        playerArtist.textContent = playlist[trackIndex].artist || "";
        bgAudio.load();
      }
      if (bgAudio.paused) {
        bgAudio.muted = false;
        if (bgAudio.volume <= 0.001) {
          bgAudio.volume = lastVolume > 0 ? lastVolume : 0.35;
          updateVolumeUI();
        }
        bgAudio.play().catch((err) => {
          console.warn("Audio play failed:", err);
          showToast("Audio could not start — check assets/music.mp3", "warning");
        });
      } else {
        bgAudio.pause();
      }
    });

    btnMute.addEventListener("click", toggleMute);

    volSlider.addEventListener("input", () => {
      const val = clamp(parseFloat(volSlider.value) || 0, 0, 1);
      bgAudio.volume = val;
      if (val > 0) {
        lastVolume = val;
        bgAudio.muted = false;
      } else {
        bgAudio.muted = true;
      }
      updateVolumeUI();
    });

    playerProgress.addEventListener("click", (e) => {
      if (!bgAudio.duration || !Number.isFinite(bgAudio.duration)) return;
      const rect = playerProgress.getBoundingClientRect();
      const ratio = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      bgAudio.currentTime = ratio * bgAudio.duration;
    });

    // Global shortcut: M to mute/unmute
    window.addEventListener("keydown", (e) => {
      if (!hasEntered) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key.toLowerCase() === "m" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        toggleMute();
      }
    });
  }

  function markAudioUnavailable(hintText) {
    audioUnavailable = true;
    audioWidget.classList.remove("is-playing");
    if (playerArtist) {
      playerArtist.textContent = hintText;
      playerArtist.title = "Place your audio file at assets/music.mp3 or update config.js";
    }
  }

  function toggleMute() {
    if (bgAudio.muted || bgAudio.volume === 0) {
      bgAudio.muted = false;
      bgAudio.volume = lastVolume > 0 ? lastVolume : 0.35;
    } else {
      lastVolume = bgAudio.volume;
      bgAudio.muted = true;
    }
    updateVolumeUI();
  }

  function updateVolumeUI() {
    const effective = bgAudio.muted ? 0 : bgAudio.volume;
    volSlider.value = String(effective);
    volSlider.style.setProperty("--vol-pct", `${Math.round(effective * 100)}%`);

    const high = $("icon-vol-high");
    const low = $("icon-vol-low");
    const mute = $("icon-vol-mute");

    high.toggleAttribute("hidden", true);
    low.toggleAttribute("hidden", true);
    mute.toggleAttribute("hidden", true);

    if (effective <= 0.001) {
      mute.toggleAttribute("hidden", false);
      btnMute.setAttribute("aria-label", "Unmute audio");
    } else if (effective < 0.5) {
      low.toggleAttribute("hidden", false);
      btnMute.setAttribute("aria-label", "Mute audio");
    } else {
      high.toggleAttribute("hidden", false);
      btnMute.setAttribute("aria-label", "Mute audio");
    }
  }

  function initEnterOverlay() {
    const overlay = $("enter-overlay");
    const enterText = $("enter-text");
    const enterSubtext = $("enter-subtext");

    if (enterCfg.text) enterText.textContent = enterCfg.text;
    if (enterCfg.subtext) {
      enterSubtext.textContent = enterCfg.subtext;
      enterSubtext.hidden = false;
    }

    function enterSite(fromUserGesture) {
      if (hasEntered) return;
      hasEntered = true;

      document.body.classList.remove("is-locked");
      document.body.classList.add("is-entered");
      if (overlay) {
        overlay.classList.add("is-dismissed");
        overlay.setAttribute("aria-hidden", "true");
        setTimeout(() => {
          overlay.style.display = "none";
        }, 720);
      }

      // Ensure background video plays seamlessly
      if (bgVideo && bgVideo.src) {
        bgVideo.muted = true;
        const vp = bgVideo.play();
        if (vp && typeof vp.catch === "function") vp.catch(() => {});
      }

      // Start background audio inside user gesture to satisfy autoplay policy
      if (
        fromUserGesture &&
        musicCfg.enabled !== false &&
        musicCfg.autoplayOnEnter !== false &&
        !audioUnavailable &&
        bgAudio.src
      ) {
        bgAudio.muted = false;
        bgAudio.volume = lastVolume;
        updateVolumeUI();
        const ap = bgAudio.play();
        if (ap && typeof ap.catch === "function") {
          ap.catch(() => {
            // Silently ignore if browser blocks or file missing
          });
        }
      }

      startTypewriter();
    }

    if (enterCfg.enabled === false) {
      enterSite(false);
      return;
    }

    document.body.classList.add("is-locked");
    overlay.addEventListener("click", () => enterSite(true));
    overlay.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        enterSite(true);
      }
    });
  }

  /* ----------------------------------------------------------
   *  5. SMOOTH 3D CARD TILT & POINTER SPOTLIGHT (Desktop only)
   * ---------------------------------------------------------- */
  function initCardTilt() {
    if (!hasFinePointer || prefersReducedMotion || themeCfg.tiltEnabled === false) return;

    const card = $("profile-card");
    if (!card) return;

    const maxDeg = clamp(
      typeof themeCfg.tiltMaxDeg === "number" ? themeCfg.tiltMaxDeg : 7.5,
      0,
      20
    );

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let rafId = null;

    function animate() {
      const dx = targetRx - currentRx;
      const dy = targetRy - currentRy;
      currentRx += dx * 0.12;
      currentRy += dy * 0.12;

      if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01 && targetRx === 0 && targetRy === 0) {
        card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
        card.classList.remove("is-tilting");
        rafId = null;
        return;
      }

      card.classList.add("is-tilting");
      card.style.transform = `perspective(1100px) rotateX(${currentRx.toFixed(3)}deg) rotateY(${currentRy.toFixed(3)}deg)`;
      rafId = requestAnimationFrame(animate);
    }

    function ensureLoop() {
      if (rafId === null) rafId = requestAnimationFrame(animate);
    }

    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);

      card.classList.add("is-hovering");
      card.style.setProperty("--mouse-x", `${(px * 100).toFixed(2)}%`);
      card.style.setProperty("--mouse-y", `${(py * 100).toFixed(2)}%`);

      targetRx = (0.5 - py) * 2 * maxDeg;
      targetRy = (px - 0.5) * 2 * maxDeg;
      ensureLoop();
    });

    function resetTilt() {
      card.classList.remove("is-hovering");
      targetRx = 0;
      targetRy = 0;
      ensureLoop();
    }

    card.addEventListener("pointerleave", resetTilt);
    window.addEventListener("blur", resetTilt);
  }

  /* ----------------------------------------------------------
   *  6. INTERACTIVE PARTICLE CANVAS (snow | rain | sparks)
   * ---------------------------------------------------------- */
  function initParticles() {
    const type = String(particleCfg.type || "none").toLowerCase();
    if (particleCfg.enabled === false || type === "none" || prefersReducedMotion) return;

    const canvas = $("particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const speedMul = clamp(Number(particleCfg.speed) || 1, 0.2, 3);
    const interactive = particleCfg.interactive !== false && hasFinePointer;
    const baseColor = particleCfg.color
      ? hexToRgb(particleCfg.color, [255, 255, 255])
      : type === "sparks"
        ? accentRgb
        : [236, 240, 255];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let mouseX = -9999;
    let mouseY = -9999;
    let windTarget = 0;
    let wind = 0;

    function computeCount() {
      const base = clamp(Number(particleCfg.density) || 55, 8, 220);
      if (!hasFinePointer || window.innerWidth <= 768) {
        return Math.min(20, Math.round(base * 0.32));
      }
      const areaRatio = clamp((window.innerWidth * window.innerHeight) / (1440 * 900), 0.5, 1.4);
      const typeScale = type === "rain" ? 1.4 : 1;
      return Math.round(base * areaRatio * typeScale);
    }

    // Offscreen glow sprite cache (10x+ faster than createRadialGradient per particle per frame)
    const spriteCache = new Map();
    function getGlowSprite(rgb) {
      const key = rgb.join(",");
      if (spriteCache.has(key)) return spriteCache.get(key);
      const c = document.createElement("canvas");
      c.width = 48;
      c.height = 48;
      const gctx = c.getContext("2d");
      const grad = gctx.createRadialGradient(24, 24, 0, 24, 24, 24);
      grad.addColorStop(0, `rgba(255, 255, 255, 0.95)`);
      grad.addColorStop(0.18, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.9)`);
      grad.addColorStop(0.45, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.28)`);
      grad.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 48, 48);
      if (spriteCache.size > 8) spriteCache.clear();
      spriteCache.set(key, c);
      return c;
    }

    function createParticle(randomY) {
      if (type === "rain") {
        return {
          x: Math.random() * (width + 180) - 90,
          y: randomY ? Math.random() * height : -40 - Math.random() * height * 0.2,
          len: 14 + Math.random() * 22,
          speed: (10 + Math.random() * 9) * speedMul,
          alpha: 0.14 + Math.random() * 0.26,
          width: 0.9 + Math.random() * 0.7,
        };
      }
      if (type === "snow") {
        const depth = 0.45 + Math.random() * 0.85;
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -12 - Math.random() * 30,
          r: (1 + Math.random() * 2.4) * depth,
          vy: (0.45 + Math.random() * 0.85) * depth * speedMul,
          vx: (Math.random() - 0.5) * 0.35,
          sway: Math.random() * Math.PI * 2,
          swaySpeed: 0.008 + Math.random() * 0.015,
          alpha: 0.22 + Math.random() * 0.5,
        };
      }
      // sparks (default) — stores palette flag so live theme switching re-colors immediately
      const useAlt = Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 10 + Math.random() * 40,
        r: 0.9 + Math.random() * 2.2,
        vy: -(0.35 + Math.random() * 0.95) * speedMul,
        vx: (Math.random() - 0.5) * 0.45,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.02 + Math.random() * 0.035,
        alpha: 0.25 + Math.random() * 0.65,
        useAlt,
      };
    }

    function resize() {
      dpr = hasFinePointer && window.innerWidth > 768
        ? Math.min(window.devicePixelRatio || 1, 2)
        : 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = computeCount();
      while (particles.length < targetCount) {
        particles.push(createParticle(true));
      }
      if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      wind += (windTarget - wind) * 0.04;

      if (type === "rain") {
        const slope = -0.18 + wind * 0.22;
        ctx.lineCap = "round";
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.y += p.speed;
          p.x += slope * p.speed;

          if (p.y > height + 30 || p.x < -120 || p.x > width + 120) {
            particles[i] = createParticle(false);
            continue;
          }

          const grad = ctx.createLinearGradient(
            p.x - slope * p.len,
            p.y - p.len,
            p.x,
            p.y
          );
          grad.addColorStop(0, `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, 0)`);
          grad.addColorStop(1, `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, ${p.alpha})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = p.width;
          ctx.beginPath();
          ctx.moveTo(p.x - slope * p.len, p.y - p.len);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      } else if (type === "snow") {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.sway += p.swaySpeed;
          p.y += p.vy;
          p.x += p.vx + Math.sin(p.sway) * 0.45 + wind * 1.1;

          if (interactive) {
            const dx = p.x - mouseX;
            const dy = p.y - mouseY;
            const distSq = dx * dx + dy * dy;
            if (distSq < 14000 && distSq > 1) {
              const force = (1 - distSq / 14000) * 0.65;
              p.x += (dx / Math.sqrt(distSq)) * force;
            }
          }

          if (p.y > height + 16) {
            particles[i] = createParticle(false);
            continue;
          }
          if (p.x > width + 16) p.x = -16;
          if (p.x < -16) p.x = width + 16;

          ctx.fillStyle = `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Floating sparks with soft glow halo
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.phase += p.twinkle;
          p.y += p.vy;
          p.x += p.vx + Math.sin(p.phase * 0.7) * 0.25 + wind * 0.55;

          if (interactive) {
            const dx = p.x - mouseX;
            const dy = p.y - mouseY;
            const distSq = dx * dx + dy * dy;
            if (distSq < 16000 && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const push = (1 - dist / 126.5) * 0.9;
              p.x += (dx / dist) * push;
              p.y += (dy / dist) * push;
            }
          }

          if (p.y < -20) {
            particles[i] = createParticle(false);
            continue;
          }
          if (p.x > width + 20) p.x = -20;
          if (p.x < -20) p.x = width + 20;

          const twinkleAlpha = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
          const rgb = particleCfg.color
            ? baseColor
            : p.useAlt
              ? accent2Rgb
              : accentRgb;

          const size = p.r * 9;
          ctx.globalAlpha = twinkleAlpha;
          ctx.drawImage(getGlowSprite(rgb), p.x - size / 2, p.y - size / 2, size, size);
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(drawFrame);
    }

    function start() {
      if (rafId === null && !document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    function stop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    if (interactive) {
      window.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        mouseX = e.clientX;
        mouseY = e.clientY;
        windTarget = (e.clientX / Math.max(width, 1) - 0.5) * 1.1;
      });
      window.addEventListener("pointerleave", () => {
        mouseX = -9999;
        mouseY = -9999;
        windTarget = 0;
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    });

    resize();
    start();
  }

  /* ----------------------------------------------------------
   *  7. CUSTOM GLOWING CURSOR TRAIL (Desktop only)
   * ---------------------------------------------------------- */
  function initCursorTrail() {
    if (!hasFinePointer || prefersReducedMotion || themeCfg.cursorTrailEnabled === false) return;

    const canvas = $("cursor-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const style = String(themeCfg.cursorTrailStyle || "glow").toLowerCase();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let trail = [];
    let sparkles = [];
    let rafId = null;
    let lastX = 0;
    let lastY = 0;
    let hasMoved = false;

    function resize() {
      dpr = hasFinePointer && window.innerWidth > 768
        ? Math.min(window.devicePixelRatio || 1, 2)
        : 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function ensureLoop() {
      if (rafId === null) rafId = requestAnimationFrame(render);
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      if (style === "dots") {
        for (let i = trail.length - 1; i >= 0; i -= 1) {
          const p = trail[i];
          p.life -= 0.045;
          if (p.life <= 0) {
            trail.splice(i, 1);
            continue;
          }
          const radius = p.r * p.life;
          ctx.fillStyle = `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${(p.life * 0.72).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Tapered glowing ribbon / glow trail
        for (let i = trail.length - 1; i >= 0; i -= 1) {
          trail[i].life -= 0.05;
          if (trail[i].life <= 0) trail.splice(i, 1);
        }

        if (trail.length > 1) {
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          for (let i = 1; i < trail.length; i += 1) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            const life = Math.min(p0.life, p1.life);
            const alpha = life * (style === "ribbon" ? 0.65 : 0.45);
            const lw = life * (style === "ribbon" ? 5.5 : 4.2);

            ctx.strokeStyle = `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = lw;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }

        // Soft glowing cursor aura + trailing sparkles for "glow" style
        if (style === "glow" && trail.length > 0) {
          const head = trail[trail.length - 1];
          const halo = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 26);
          halo.addColorStop(0, `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${(head.life * 0.34).toFixed(3)})`);
          halo.addColorStop(0.5, `rgba(${accent2Rgb[0]}, ${accent2Rgb[1]}, ${accent2Rgb[2]}, ${(head.life * 0.1).toFixed(3)})`);
          halo.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(head.x, head.y, 26, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = sparkles.length - 1; i >= 0; i -= 1) {
          const s = sparkles[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.032;
          if (s.life <= 0) {
            sparkles.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgba(255, 255, 255, ${(s.life * 0.78).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (trail.length > 0 || sparkles.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    }

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const x = e.clientX;
      const y = e.clientY;
      trail.push({ x, y, life: 1, r: 4.5 });
      if (trail.length > 26) trail.shift();

      if (style === "glow" && hasMoved) {
        const dist = Math.hypot(x - lastX, y - lastY);
        if (dist > 10 && sparkles.length < 30) {
          sparkles.push({
            x: x + (Math.random() - 0.5) * 6,
            y: y + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 0.7,
            vy: (Math.random() - 0.5) * 0.7 - 0.25,
            r: 1.4 + Math.random() * 1.4,
            life: 0.9,
          });
        }
      }

      lastX = x;
      lastY = y;
      hasMoved = true;
      ensureLoop();
    });

    window.addEventListener("mouseout", (e) => {
      if (!e.relatedTarget) hasMoved = false;
    });

    window.addEventListener("resize", resize);
    resize();
  }

  /* ----------------------------------------------------------
   *  8. LIVE DISCORD PRESENCE (Lanyard WebSocket + REST fallback)
   * ---------------------------------------------------------- */
  let discordTimer = null;
  let lanyardWs = null;
  let lanyardHeartbeat = null;
  let restPollTimer = null;
  let wsReconnectAttempts = 0;
  let latestPresence = null;

  function resolveActivityAsset(activity, field) {
    const assets = activity && activity.assets;
    if (!assets || !assets[field]) return "";
    const asset = String(assets[field]);

    if (asset.startsWith("mp:external/")) {
      return `https://media.discordapp.net/external/${asset.slice("mp:external/".length)}`;
    }
    if (asset.startsWith("spotify:")) {
      return `https://i.scdn.co/image/${asset.slice("spotify:".length)}`;
    }
    if (activity.application_id) {
      return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${asset}.png?size=160`;
    }
    return "";
  }

  function getDiscordAvatarUrl(user) {
    if (!user || !/^\d{17,20}$/.test(String(user.id || ""))) return "";
    if (user.avatar) {
      const ext = String(user.avatar).startsWith("a_") ? "gif" : "png";
      return `https://cdn.discordapp.com/avatars/${user.id}/${encodeURIComponent(user.avatar)}.${ext}?size=256`;
    }
    const index = Number(BigInt(user.id) >> 22n) % 6;
    return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
  }

  function clearPresenceTimers() {
    if (discordTimer) {
      clearInterval(discordTimer);
      discordTimer = null;
    }
  }

  function renderFallbackDiscordCard() {
    const card = $("discord-card");
    if (!card || !discordCfg.showFallbackCard) {
      if (card) card.hidden = true;
      return;
    }

    const fb = discordCfg.fallbackActivity || {};
    card.innerHTML = "";
    card.className = "discord-card";

    const row = document.createElement("div");
    row.className = "presence-row";

    const artWrap = document.createElement("div");
    artWrap.className = "presence-art-wrap";
    artWrap.innerHTML = `<span class="presence-art-fallback">${PLATFORM_ICONS.gamepad}</span>`;

    const info = document.createElement("div");
    info.className = "presence-info";

    const kicker = document.createElement("span");
    kicker.className = "presence-kicker";
    kicker.textContent = "activity";

    const title = document.createElement("span");
    title.className = "presence-title";
    title.textContent = fb.title || "Visual Studio Code";

    const sub = document.createElement("span");
    sub.className = "presence-subtitle";
    sub.textContent = fb.subtitle || "";

    info.appendChild(kicker);
    info.appendChild(title);
    if (sub.textContent) info.appendChild(sub);

    row.appendChild(artWrap);
    row.appendChild(info);
    card.appendChild(row);
    card.hidden = false;
  }

  function buildPlatformIconsEl(data) {
    const wrap = document.createElement("span");
    wrap.className = "presence-platforms";

    if (data.active_on_discord_desktop) {
      const s = document.createElement("span");
      s.title = "Active on Desktop";
      s.innerHTML = PLATFORM_ICONS.desktop;
      wrap.appendChild(s);
    }
    if (data.active_on_discord_mobile) {
      const s = document.createElement("span");
      s.title = "Active on Mobile";
      s.innerHTML = PLATFORM_ICONS.mobile;
      wrap.appendChild(s);
    }
    if (data.active_on_discord_web) {
      const s = document.createElement("span");
      s.title = "Active on Web";
      s.innerHTML = PLATFORM_ICONS.web;
      wrap.appendChild(s);
    }
    return wrap.children.length > 0 ? wrap : null;
  }

  function renderLanyardPresence(data) {
    if (!data || typeof data !== "object") return;
    latestPresence = data;
    clearPresenceTimers();

    const status = data.discord_status || "offline";
    updateStatusVisual(status, true);

    // Optional live Discord avatar sync
    if (discordCfg.useDiscordAvatar && data.discord_user && !avatarUsingDiscord) {
      const url = getDiscordAvatarUrl(data.discord_user);
      if (url) {
        avatarUsingDiscord = true;
        setAvatarWithFallback(url);
      }
    }

    const card = $("discord-card");
    if (!card || discordCfg.showActivityCard === false) {
      if (card) card.hidden = true;
      return;
    }

    card.innerHTML = "";
    card.className = "discord-card";

    const activities = Array.isArray(data.activities) ? data.activities : [];
    const customStatus = activities.find((a) => a.type === 4);
    const activeApp = activities.find((a) => a.type !== 4 && a.name !== "Spotify");

    // Priority 1: Spotify listening with live album art & progress bar
    if (data.listening_to_spotify && data.spotify) {
      const sp = data.spotify;
      card.classList.add("is-spotify");

      const row = document.createElement("div");
      row.className = "presence-row";

      const artWrap = document.createElement("div");
      artWrap.className = "presence-art-wrap";
      if (sp.album_art_url) {
        const img = document.createElement("img");
        img.className = "presence-art";
        img.src = sp.album_art_url;
        img.alt = sp.album || "Spotify album art";
        img.loading = "lazy";
        artWrap.appendChild(img);
      } else {
        artWrap.innerHTML = `<span class="presence-art-fallback" style="color:#1db954">${SOCIAL_ICONS.spotify}</span>`;
      }

      const info = document.createElement("div");
      info.className = "presence-info";

      const labelRow = document.createElement("div");
      labelRow.className = "presence-label-row";

      const kicker = document.createElement("span");
      kicker.className = "presence-kicker is-spotify";
      kicker.innerHTML = `${SOCIAL_ICONS.spotify}<span>Listening to Spotify</span>`;
      labelRow.appendChild(kicker);

      const platforms = buildPlatformIconsEl(data);
      if (platforms) labelRow.appendChild(platforms);

      const titleEl = sp.track_id
        ? document.createElement("a")
        : document.createElement("span");
      titleEl.className = "presence-title";
      titleEl.textContent = sp.song || "Unknown Track";
      if (sp.track_id) {
        titleEl.href = `https://open.spotify.com/track/${encodeURIComponent(sp.track_id)}`;
        titleEl.target = "_blank";
        titleEl.rel = "noopener noreferrer";
      }

      const artistEl = document.createElement("span");
      artistEl.className = "presence-subtitle";
      artistEl.textContent = sp.artist ? `by ${sp.artist}` : sp.album || "";

      info.appendChild(labelRow);
      info.appendChild(titleEl);
      info.appendChild(artistEl);

      row.appendChild(artWrap);
      row.appendChild(info);
      card.appendChild(row);

      if (sp.timestamps && sp.timestamps.start && sp.timestamps.end) {
        const start = Number(sp.timestamps.start);
        const end = Number(sp.timestamps.end);
        const total = Math.max(1000, end - start);

        const progWrap = document.createElement("div");
        progWrap.className = "spotify-progress";

        const bar = document.createElement("div");
        bar.className = "spotify-bar";
        const fill = document.createElement("div");
        fill.className = "spotify-bar-fill";
        bar.appendChild(fill);

        const times = document.createElement("div");
        times.className = "spotify-times";
        const elapsedEl = document.createElement("span");
        const totalEl = document.createElement("span");
        totalEl.textContent = formatDuration(total);
        times.appendChild(elapsedEl);
        times.appendChild(totalEl);

        progWrap.appendChild(bar);
        progWrap.appendChild(times);
        card.appendChild(progWrap);

        const tickSpotify = () => {
          const elapsed = clamp(Date.now() - start, 0, total);
          fill.style.width = `${((elapsed / total) * 100).toFixed(2)}%`;
          elapsedEl.textContent = formatDuration(elapsed);
        };
        tickSpotify();
        discordTimer = setInterval(tickSpotify, 1000);
      }

      card.hidden = false;
      return;
    }

    // Priority 2: Playing a game / Coding / Streaming / Watching
    if (activeApp) {
      const verbMap = {
        0: "Playing",
        1: "Streaming",
        2: "Listening to",
        3: "Watching",
        5: "Competing in",
      };
      const verb = verbMap[activeApp.type] || "Active";
      const largeUrl = resolveActivityAsset(activeApp, "large_image");
      const smallUrl = resolveActivityAsset(activeApp, "small_image");

      const row = document.createElement("div");
      row.className = "presence-row";

      const artWrap = document.createElement("div");
      artWrap.className = "presence-art-wrap";
      if (largeUrl) {
        const img = document.createElement("img");
        img.className = "presence-art";
        img.src = largeUrl;
        img.alt = activeApp.name || "Activity";
        img.loading = "lazy";
        img.onerror = () => {
          artWrap.innerHTML = `<span class="presence-art-fallback">${PLATFORM_ICONS.gamepad}</span>`;
        };
        artWrap.appendChild(img);
      } else {
        artWrap.innerHTML = `<span class="presence-art-fallback">${PLATFORM_ICONS.gamepad}</span>`;
      }

      if (smallUrl) {
        const smallBadge = document.createElement("span");
        smallBadge.className = "presence-small-badge";
        const sImg = document.createElement("img");
        sImg.src = smallUrl;
        sImg.alt = (activeApp.assets && activeApp.assets.small_text) || "";
        smallBadge.appendChild(sImg);
        artWrap.appendChild(smallBadge);
      }

      const info = document.createElement("div");
      info.className = "presence-info";

      const labelRow = document.createElement("div");
      labelRow.className = "presence-label-row";

      const kicker = document.createElement("span");
      kicker.className = "presence-kicker is-live";
      kicker.textContent = verb;
      labelRow.appendChild(kicker);

      const platforms = buildPlatformIconsEl(data);
      if (platforms) labelRow.appendChild(platforms);

      const title = document.createElement("span");
      title.className = "presence-title";
      title.textContent = activeApp.name || "Activity";

      info.appendChild(labelRow);
      info.appendChild(title);

      const subParts = [activeApp.details, activeApp.state].filter(Boolean);
      if (subParts.length > 0) {
        const sub = document.createElement("span");
        sub.className = "presence-subtitle";
        sub.textContent = subParts.join(" · ");
        info.appendChild(sub);
      }

      if (activeApp.timestamps && activeApp.timestamps.start) {
        const start = Number(activeApp.timestamps.start);
        const elapsedEl = document.createElement("span");
        elapsedEl.className = "presence-elapsed";
        const tickElapsed = () => {
          elapsedEl.textContent = `${formatDuration(Date.now() - start)} elapsed`;
        };
        tickElapsed();
        discordTimer = setInterval(tickElapsed, 1000);
        info.appendChild(elapsedEl);
      }

      row.appendChild(artWrap);
      row.appendChild(info);
      card.appendChild(row);
      card.hidden = false;
      return;
    }

    // Priority 3: Mini Discord profile + optional custom status + platform badges
    const user = data.discord_user;
    if (user) {
      const row = document.createElement("div");
      row.className = "presence-row";

      const artWrap = document.createElement("div");
      artWrap.className = "presence-art-wrap is-round";
      const avatarUrl = getDiscordAvatarUrl(user);
      if (avatarUrl) {
        const img = document.createElement("img");
        img.className = "presence-art";
        img.src = avatarUrl;
        img.alt = user.username || "Discord user";
        img.loading = "lazy";
        artWrap.appendChild(img);
      }

      const info = document.createElement("div");
      info.className = "presence-info";

      const labelRow = document.createElement("div");
      labelRow.className = "presence-label-row";

      const kicker = document.createElement("span");
      kicker.className = "presence-kicker";
      kicker.innerHTML = `${SOCIAL_ICONS.discord}<span>${STATUS_LABELS[status] || "Offline"}</span>`;
      labelRow.appendChild(kicker);

      const platforms = buildPlatformIconsEl(data);
      if (platforms) labelRow.appendChild(platforms);

      const title = document.createElement("span");
      title.className = "presence-title";
      title.textContent = user.global_name || user.username || "Discord";

      info.appendChild(labelRow);
      info.appendChild(title);

      if (customStatus && (customStatus.state || customStatus.emoji)) {
        const sub = document.createElement("span");
        sub.className = "presence-subtitle";
        if (customStatus.emoji) {
          if (customStatus.emoji.id && /^\d+$/.test(String(customStatus.emoji.id))) {
            const ext = customStatus.emoji.animated ? "gif" : "png";
            const eImg = document.createElement("img");
            eImg.className = "presence-custom-emoji";
            eImg.src = `https://cdn.discordapp.com/emojis/${customStatus.emoji.id}.${ext}?size=32`;
            eImg.alt = customStatus.emoji.name || "";
            sub.appendChild(eImg);
          } else if (customStatus.emoji.name) {
            sub.appendChild(document.createTextNode(`${customStatus.emoji.name} `));
          }
        }
        if (customStatus.state) {
          sub.appendChild(document.createTextNode(customStatus.state));
        }
        info.appendChild(sub);
      } else {
        const sub = document.createElement("span");
        sub.className = "presence-subtitle";
        sub.textContent = `@${user.username}`;
        info.appendChild(sub);
      }

      row.appendChild(artWrap);
      row.appendChild(info);
      card.appendChild(row);
      card.hidden = false;
      return;
    }

    card.hidden = true;
  }

  async function fetchLanyardRest(userId) {
    try {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(userId)}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const payload = await res.json();
      if (payload && payload.success && payload.data) {
        renderLanyardPresence(payload.data);
      }
    } catch (_) {
      // Gracefully ignore offline/blocked API requests
    }
  }

  function startRestPolling(userId) {
    if (restPollTimer !== null) return;
    const interval = clamp(Number(discordCfg.restPollIntervalMs) || 30000, 10000, 120000);
    fetchLanyardRest(userId);
    restPollTimer = setInterval(() => {
      if (!document.hidden) fetchLanyardRest(userId);
    }, interval);
  }

  function stopRestPolling() {
    if (restPollTimer !== null) {
      clearInterval(restPollTimer);
      restPollTimer = null;
    }
  }

  function connectLanyardWebSocket(userId) {
    if (typeof WebSocket === "undefined") {
      startRestPolling(userId);
      return;
    }

    try {
      lanyardWs = new WebSocket("wss://api.lanyard.rest/socket");
    } catch (_) {
      startRestPolling(userId);
      return;
    }

    lanyardWs.addEventListener("open", () => {
      wsReconnectAttempts = 0;
      stopRestPolling();
    });

    lanyardWs.addEventListener("message", (event) => {
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch (_) {
        return;
      }

      if (msg.op === 1 && msg.d && msg.d.heartbeat_interval) {
        // Subscribe to the configured user ID
        if (lanyardWs && lanyardWs.readyState === WebSocket.OPEN) {
          lanyardWs.send(
            JSON.stringify({ op: 2, d: { subscribe_to_id: userId } })
          );
        }
        clearInterval(lanyardHeartbeat);
        lanyardHeartbeat = setInterval(() => {
          if (lanyardWs && lanyardWs.readyState === WebSocket.OPEN) {
            lanyardWs.send(JSON.stringify({ op: 3 }));
          }
        }, msg.d.heartbeat_interval);
      } else if (
        msg.op === 0 &&
        (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE") &&
        msg.d
      ) {
        renderLanyardPresence(msg.d);
      }
    });

    lanyardWs.addEventListener("close", () => {
      clearInterval(lanyardHeartbeat);
      lanyardHeartbeat = null;
      lanyardWs = null;
      startRestPolling(userId);

      if (wsReconnectAttempts < 4) {
        wsReconnectAttempts += 1;
        const delay = Math.min(30000, 2500 * Math.pow(2, wsReconnectAttempts - 1));
        setTimeout(() => connectLanyardWebSocket(userId), delay);
      }
    });

    lanyardWs.addEventListener("error", () => {
      if (lanyardWs) lanyardWs.close();
    });
  }

  function initDiscordPresence() {
    const userId = String(discordCfg.userId || "").trim();
    if (!/^\d{17,20}$/.test(userId)) {
      renderFallbackDiscordCard();
      return;
    }

    // Immediate REST fetch so status renders quickly, then keep live via WebSocket
    fetchLanyardRest(userId);
    if (discordCfg.useWebSocket !== false) {
      connectLanyardWebSocket(userId);
    } else {
      startRestPolling(userId);
    }

    window.addEventListener("beforeunload", () => {
      clearPresenceTimers();
      clearInterval(lanyardHeartbeat);
      stopRestPolling();
      if (lanyardWs) lanyardWs.close();
      if (typewriterTimer) clearTimeout(typewriterTimer);
    });
  }

  /* ----------------------------------------------------------
   *  BOOT
   * ---------------------------------------------------------- */
  function init() {
    applyTheme();
    renderProfile();
    initThemeSwitcher();
    initShareButton();
    initViewCounter();
    initAnimatedTitle();
    initMedia();
    initCardTilt();
    initParticles();
    initCursorTrail();
    initDiscordPresence();
    initEnterOverlay();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
