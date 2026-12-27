/* ============================================================
   Cute Chibi Ice Bear Mascot — Available across ALL pages
   - Draggable anywhere on screen (persisted in localStorage)
   - Auto-ducks & goes click-through while typing or aiming
   - Click to pet, double-click to jump, tiny × to hide/tuck
   - Pupils track cursor gently on desktop
   ============================================================ */

(function () {
  "use strict";

  if (document.getElementById("bear-mascot-root")) return;

  const STATE_KEY = "icebear_mascot_v1";
  let state = { hidden: false, x: null, y: null };
  try {
    const saved = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
    if (saved && typeof saved === "object") state = { ...state, ...saved };
  } catch (_) {}

  const path = location.pathname.toLowerCase();
  let pageQuotes = [
    "hi! click me to say hey",
    "late night vibes~",
    "coffee > sleep",
    "always online, rarely awake",
    "stay hydrated!",
  ];

  if (path.includes("valo-crosshair")) {
    pageQuotes = ["clean dot = crisp taps", "cyan pops on Ascent!", "don't blame the crosshair", "nice recoil preview!"];
  } else if (path.includes("valo-strat-board")) {
    pageQuotes = ["smoke heaven first!", "rush B? no stop", "draw your big-brain play", "save PNG for the squad"];
  } else if (path.includes("valo-sens-calc")) {
    pageQuotes = ["low sens = steady aim", "consistent cm/360° wins", "check your eDPI range!"];
  } else if (path.includes("aim-lab-web")) {
    pageQuotes = ["warmup before ranked!", "smooth flicks > panic", "I'll duck out of your way!"];
  } else if (path.includes("focus-station")) {
    pageQuotes = ["25m focus, then chill", "try rain + deep drone", "you got this!"];
  } else if (path.includes("discord-card-builder")) {
    pageQuotes = ["looking crisp!", "download your PNG card", "nice accent combo"];
  } else if (path.includes("vault-tools")) {
    pageQuotes = ["100% local & private!", "strong password = 100+ bits", "UTF-8 Arabic works too"];
  } else if (path.includes("gaming-hub")) {
    pageQuotes = ["what are we playing?", "nice ratings!", "RDR2 is a masterpiece"];
  } else if (path.includes("code-snippet-studio")) {
    pageQuotes = ["clean code looks good", "export PNG for X!", "monospace supremacy"];
  } else if (path.includes("typing-arena")) {
    pageQuotes = ["accuracy beats speed", "try Arabic mode too!", "steady rhythm~"];
  } else if (path.includes("audio-visualizer")) {
    pageQuotes = ["*vibing to the bass*", "try Radial mode!", "drop any MP3 in!"];
  } else if (path.includes("pc-build-planner")) {
    pageQuotes = ["never cheap out on PSU!", "check AM5 vs LGA1700", "clean build budget"];
  } else if (path.includes("/projects")) {
    pageQuotes = ["12 live projects here!", "try VALO or Aim Lab", "drag me anywhere"];
  }

  function saveState() {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Create root elements
  const root = document.createElement("div");
  root.id = "bear-mascot-root";
  root.className = "bear-root";

  const bubble = document.createElement("div");
  bubble.className = "bear-bubble";
  bubble.setAttribute("aria-hidden", "true");

  const wrap = document.createElement("div");
  wrap.className = "bear-sprite-wrap";
  wrap.setAttribute("role", "button");
  wrap.setAttribute("tabindex", "0");
  wrap.setAttribute("aria-label", "Cute bear buddy — click to pet or drag to move");
  wrap.title = "Pet me · Double-click to jump · Drag to move";

  const hideBtn = document.createElement("button");
  hideBtn.type = "button";
  hideBtn.className = "bear-hide-btn";
  hideBtn.setAttribute("aria-label", "Hide companion");
  hideBtn.title = "Tuck away";
  hideBtn.textContent = "×";

  // Crisp chibi Ice Bear wearing accent headphones
  wrap.innerHTML = `
    <svg class="bear-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Headphone band -->
      <path d="M18 39C18 22 27 14 40 14C53 14 62 22 62 39" stroke="#27273a" stroke-width="5" stroke-linecap="round"/>
      <path d="M19 37C19 22 27.5 15 40 15C52.5 15 61 22 61 37" stroke="var(--accent, #ef4444)" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
      <!-- Ears -->
      <circle cx="23" cy="24" r="8" fill="#f4f4f6" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="57" cy="24" r="8" fill="#f4f4f6" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="23" cy="24" r="4" fill="#fbcfe8" opacity="0.7"/>
      <circle cx="57" cy="24" r="4" fill="#fbcfe8" opacity="0.7"/>
      <!-- Body -->
      <ellipse cx="40" cy="65" rx="22" ry="13" fill="#f4f4f6" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- Tiny mug -->
      <rect x="49" y="57" width="11" height="10" rx="2.5" fill="#181825" stroke="var(--accent, #ef4444)" stroke-width="1.2"/>
      <path d="M60 59.5h2.2a2.2 2.2 0 0 1 0 4.4H60" stroke="#a1a1aa" stroke-width="1.3"/>
      <!-- Head -->
      <ellipse cx="40" cy="40" rx="22" ry="19" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- Headphone cups -->
      <rect x="13" y="33" width="8.5" height="16" rx="4" fill="#181825" stroke="var(--accent, #ef4444)" stroke-width="1.4"/>
      <rect x="58.5" y="33" width="8.5" height="16" rx="4" fill="#181825" stroke="var(--accent, #ef4444)" stroke-width="1.4"/>
      <!-- Cheeks -->
      <ellipse cx="28" cy="45" rx="4" ry="2.2" fill="#fda4af" opacity="0.45"/>
      <ellipse cx="52" cy="45" rx="4" ry="2.2" fill="#fda4af" opacity="0.45"/>
      <!-- Eyes (Normal with tracking pupils) -->
      <g class="bear-eyes-normal">
        <circle class="bear-pupil" data-cx="32" data-cy="39" cx="32" cy="39" r="2.7" fill="#11111b"/>
        <circle class="bear-pupil" data-cx="48" data-cy="39" cx="48" cy="39" r="2.7" fill="#11111b"/>
        <circle cx="31.2" cy="38.2" r="0.9" fill="#fff"/>
        <circle cx="47.2" cy="38.2" r="0.9" fill="#fff"/>
      </g>
      <!-- Eyes (Happy ^ ^) -->
      <g class="bear-eyes-happy" stroke="#11111b" stroke-width="2.2" stroke-linecap="round" fill="none">
        <path d="M29 40.5 Q32 36.5 35 40.5"/>
        <path d="M45 40.5 Q48 36.5 51 40.5"/>
      </g>
      <!-- Eyes (Sleepy - -) -->
      <g class="bear-eyes-sleep" stroke="#11111b" stroke-width="2" stroke-linecap="round">
        <line x1="29" y1="39.5" x2="35" y2="39.5"/>
        <line x1="45" y1="39.5" x2="51" y2="39.5"/>
      </g>
      <!-- Nose & tiny calm mouth -->
      <ellipse cx="40" cy="43.5" rx="3.4" ry="2.2" fill="#11111b"/>
      <path d="M37 48.2 Q40 50.4 43 48.2" stroke="#334155" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    </svg>
  `;
  wrap.appendChild(hideBtn);
  root.append(bubble, wrap);

  const wakeBtn = document.createElement("button");
  wakeBtn.type = "button";
  wakeBtn.className = "bear-wake-btn";
  wakeBtn.setAttribute("aria-label", "Show companion");
  wakeBtn.title = "Wake bear buddy";
  wakeBtn.textContent = "🐻‍❄️";

  function applyPosition() {
    if (typeof state.x === "number" && typeof state.y === "number") {
      const maxX = Math.max(8, window.innerWidth - 74);
      const maxY = Math.max(8, window.innerHeight - 74);
      const x = Math.max(8, Math.min(maxX, state.x));
      const y = Math.max(8, Math.min(maxY, state.y));
      root.style.left = `${x}px`;
      root.style.top = `${y}px`;
      root.style.bottom = "auto";
      root.style.right = "auto";
      root.classList.toggle("is-right", x > window.innerWidth * 0.65);
    } else {
      root.style.left = "";
      root.style.top = "";
      root.style.bottom = "";
      root.classList.remove("is-right");
    }
  }

  function applyVisibility() {
    root.hidden = Boolean(state.hidden);
    wakeBtn.hidden = !state.hidden;
  }

  let bubbleTimer = null;
  function say(text, dur = 2600) {
    bubble.textContent = text;
    bubble.classList.add("is-visible");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove("is-visible"), dur);
  }

  function spawnFx(symbol, color) {
    const rect = wrap.getBoundingClientRect();
    const el = document.createElement("span");
    el.className = "bear-fx";
    el.textContent = symbol;
    el.style.left = `${rect.left + 20 + Math.random() * 20}px`;
    el.style.top = `${rect.top + 6}px`;
    el.style.color = color || "var(--accent, #ef4444)";
    el.style.setProperty("--dx", `${(Math.random() - 0.5) * 34}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1150);
  }

  // Idle sleepy timer
  let idleTimer = null;
  function resetIdle() {
    root.classList.remove("is-sleepy");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (!root.classList.contains("is-vibing") && !root.hidden) {
        root.classList.add("is-sleepy");
      }
    }, 28000);
  }

  // Hide / Wake
  hideBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    state.hidden = true;
    saveState();
    applyVisibility();
  });

  wakeBtn.addEventListener("click", () => {
    state.hidden = false;
    saveState();
    applyVisibility();
    say("i'm back!", 1800);
    spawnFx("♥");
    resetIdle();
  });

  // Pet / Jump / Drag handling (prevents click firing on drag)
  let dragging = false, moved = false;
  let startX = 0, startY = 0, origX = 0, origY = 0;

  wrap.addEventListener("pointerdown", (e) => {
    if (e.target === hideBtn) return;
    dragging = true;
    moved = false;
    const rect = root.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    origX = rect.left;
    origY = rect.bottom - 60; // top of sprite (approx)
    if (wrap.setPointerCapture) wrap.setPointerCapture(e.pointerId);
  });

  wrap.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 6) {
      moved = true;
      state.x = origX + dx;
      state.y = origY + dy;
      applyPosition();
    }
  });

  wrap.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    if (moved) {
      saveState();
      return;
    }
  });

  let happyTimer = null;
  wrap.addEventListener("click", (e) => {
    if (e.target === hideBtn || moved) return;
    resetIdle();
    root.classList.add("is-happy");
    clearTimeout(happyTimer);
    happyTimer = setTimeout(() => root.classList.remove("is-happy"), 1300);
    spawnFx(pick(["♥", "✦", "♪"]), pick(["#ef4444", "#a78bfa", "#f472b6", "#38bdf8"]));
    say(pick(pageQuotes));
  });

  wrap.addEventListener("dblclick", (e) => {
    if (e.target === hideBtn) return;
    root.classList.remove("is-jumping");
    void root.offsetWidth;
    root.classList.add("is-jumping");
    setTimeout(() => root.classList.remove("is-jumping"), 600);
    for (let i = 0; i < 3; i++) {
      setTimeout(() => spawnFx("✦", "#facc15"), i * 90);
    }
    say("boing!!", 1400);
  });

  // Subtle eye tracking on desktop (zero layout thrash)
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pupils = Array.from(wrap.querySelectorAll(".bear-pupil"));
  if (finePointer) {
    window.addEventListener("pointermove", (e) => {
      if (root.hidden || root.classList.contains("is-sleepy")) return;
      const rect = wrap.getBoundingClientRect();
      const bx = rect.left + rect.width / 2;
      const by = rect.top + rect.height / 2;
      const ang = Math.atan2(e.clientY - by, e.clientX - bx);
      const dist = Math.min(2.2, Math.hypot(e.clientX - bx, e.clientY - by) / 80);
      pupils.forEach((p) => {
        const cx = Number(p.dataset.cx);
        const cy = Number(p.dataset.cy);
        p.setAttribute("cx", (cx + Math.cos(ang) * dist).toFixed(2));
        p.setAttribute("cy", (cy + Math.sin(ang) * dist).toFixed(2));
      });
    }, { passive: true });
  }

  // Auto-duck while typing in any input/textarea/select so it NEVER steals clicks or focus
  function updateDuck(el) {
    const tag = el && el.tagName;
    const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (el && el.isContentEditable);
    root.classList.toggle("is-ducked", Boolean(isTyping));
  }
  document.addEventListener("focusin", (e) => updateDuck(e.target));
  document.addEventListener("focusout", () => {
    setTimeout(() => updateDuck(document.activeElement), 80);
  });

  // Auto-duck during active Aim Lab gameplay & vibe when audio plays (lightweight, paused when hidden)
  setInterval(() => {
    if (document.hidden) return;
    const arenaOverlay = document.getElementById("overlay");
    if (path.includes("aim-lab-web") && arenaOverlay && arenaOverlay.hidden) {
      root.classList.add("is-ducked");
    } else if (!document.activeElement || !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      root.classList.remove("is-ducked");
    }

    const audio = document.getElementById("bg-audio") || document.getElementById("viz-audio");
    const playing = audio && !audio.paused && audio.currentTime > 0;
    root.classList.toggle("is-vibing", Boolean(playing));
    if (playing) root.classList.remove("is-sleepy");
  }, 1200);

  window.addEventListener("resize", applyPosition);

  document.body.append(root, wakeBtn);
  applyPosition();
  applyVisibility();
  resetIdle();

  // Gentle greeting only once per session on main page
  try {
    if (!state.hidden && !sessionStorage.getItem("bear_greeted")) {
      sessionStorage.setItem("bear_greeted", "1");
      setTimeout(() => {
        if (!root.hidden && !root.classList.contains("is-ducked")) {
          say(pick(pageQuotes), 2800);
        }
      }, 2200);
    }
  } catch (_) {}

  window.BEAR_MASCOT = { say, spawnFx };
})();
