/* Shared theme sync + toast + clipboard helper for /projects/* */
(function () {
  "use strict";

  const PRESETS = [
    { id: "bloodmoon", label: "Bloodmoon", a: "#ef4444", ar: "239, 68, 68", b: "#a78bfa", br: "167, 139, 250" },
    { id: "violet", label: "Violet", a: "#a78bfa", ar: "167, 139, 250", b: "#38bdf8", br: "56, 189, 248" },
    { id: "arctic", label: "Arctic", a: "#38bdf8", ar: "56, 189, 248", b: "#818cf8", br: "129, 140, 248" },
  ];

  let idx = 0;
  try {
    const saved = localStorage.getItem("bio_theme_preset");
    const found = PRESETS.findIndex((p) => p.id === saved);
    if (found >= 0) idx = found;
  } catch (_) {}

  function apply(p) {
    const r = document.documentElement.style;
    r.setProperty("--accent", p.a);
    r.setProperty("--accent-rgb", p.ar);
    r.setProperty("--accent-2", p.b);
    r.setProperty("--accent-2-rgb", p.br);
  }

  apply(PRESETS[idx]);

  function toast(msg) {
    let wrap = document.getElementById("proj-toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "proj-toast-wrap";
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const pill = document.createElement("div");
    pill.className = "toast-pill";
    pill.textContent = msg;
    wrap.appendChild(pill);
    requestAnimationFrame(() => requestAnimationFrame(() => pill.classList.add("is-visible")));
    setTimeout(() => {
      pill.classList.remove("is-visible");
      setTimeout(() => pill.remove(), 260);
    }, 2200);
  }

  async function copy(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast(label || "Copied to clipboard");
        return true;
      }
    } catch (_) {}
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove();
    toast(ok ? (label || "Copied to clipboard") : "Could not copy");
    return ok;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("shared-theme-btn");
    if (btn) {
      btn.title = `Theme: ${PRESETS[idx].label}`;
      btn.addEventListener("click", () => {
        idx = (idx + 1) % PRESETS.length;
        apply(PRESETS[idx]);
        try { localStorage.setItem("bio_theme_preset", PRESETS[idx].id); } catch (_) {}
        btn.title = `Theme: ${PRESETS[idx].label}`;
        toast(`Theme: ${PRESETS[idx].label}`);
      });
    }
  });

  window.PROJ = { toast, copy, presets: PRESETS };
})();
