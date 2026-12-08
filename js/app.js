/* ============================================================================
   Md Towfiq — Geospatial Portfolio Engine
   Includes:
   - DeveloperFolio-inspired Cloud GIS Splash Loader
   - Google Antigravity Mouse + Scroll Magnetic Particle Field
   - Standalone App Stack Wave Swirl + Standalone Planetary Motion Orbital Radar
   - Minimal Next.js Curtain Wipe, AnimatedText, AnimatedNumbers & Scroll LiIcon
   ============================================================================ */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const VALID_ROUTES = ["home", "journey", "works", "certifications", "publications", "geopassion"];

  let currentRoute = "home";
  let sceneMap = null;
  let sceneMapLoaded = false;
  let sceneEngine = "none"; // "maplibre" | "leaflet"
  let sceneIs3D = true;
  let sceneMarkers = [];
  let scenePopup = null;
  let sceneFlightMarker = null;
  let sceneFlightAnimId = null;
  let sceneFlightTimer = null;
  let sceneTourTimer = null;
  let sceneTourPlaying = false;
  let activeJourneyId = null;
  let lastJourneyCoords = null;
  let leafletMap = null;
  let tileLayer = null;
  let labelLayer = null;
  let currentEsriLayer = "imagery";
  let markersById = {};
  let journeyPolylines = null;
  let activeJourneyFilter = "all";
  let revealObserver = null;
  let numbersAnimated = false;

  let globalMouse = { x: -9999, y: -9999, active: false };
  let scrollVelocity = 0;
  let lastScrollY = window.scrollY || 0;
  let orbitPaused = false;
  let orbitBoost = 0;
  let orbitHoveredIdx = -1;
  let activeEcoMode = "orbit";

  /* --------------------------------------------------------------------------
     DeveloperFolio-Style Cloud GIS Splash Loader
     -------------------------------------------------------------------------- */
  function initSplashScreen() {
    const splash = document.getElementById("splash-screen");
    if (!splash) return;
    let dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add("hidden");
      setTimeout(() => { splash.style.display = "none"; }, 700);
    }
    splash.addEventListener("click", dismiss);
    setTimeout(dismiss, 1850);
  }

  /* --------------------------------------------------------------------------
     Toast & Clipboard
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg), () => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(successMsg); } catch (_) { showToast("Copy failed"); }
    document.body.removeChild(ta);
  }

  /* --------------------------------------------------------------------------
     3-Layer Curtain Wipe Page Transition & Word-by-Word Heading Reveal
     -------------------------------------------------------------------------- */
  function triggerPageCurtain(onMidpoint) {
    const curtain = document.getElementById("page-curtain");
    if (!curtain) { if (onMidpoint) onMidpoint(); return; }
    curtain.classList.remove("animating");
    void curtain.offsetWidth;
    curtain.classList.add("animating");
    setTimeout(() => { if (onMidpoint) onMidpoint(); }, 260);
    setTimeout(() => { curtain.classList.remove("animating"); }, 1050);
  }

  function runAnimatedHeadings(scopeEl) {
    const root = scopeEl || document;
    root.querySelectorAll(".animated-heading").forEach((h) => {
      const raw = h.dataset.animText || h.textContent.trim();
      const words = raw.split(/\s+/);
      h.innerHTML = words
        .map((w, i) => {
          const isPeriodEnd = w.endsWith(".") && h.classList.contains("hero-title");
          const formatted = isPeriodEnd ? `${w.slice(0, -1)}<span class="accent-dot">.</span>` : w;
          return `<span class="anim-word" style="animation-delay:${(0.14 + i * 0.08).toFixed(3)}s">${formatted}</span>`;
        })
        .join(" ");
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Observer & Count-Up Metrics
     -------------------------------------------------------------------------- */
  function initRevealObserver() {
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            if (!numbersAnimated && entry.target.classList.contains("metrics-section")) {
              numbersAnimated = true;
              animateMetricNumbers();
            }
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal-item, .timeline-row").forEach((el) => revealObserver.observe(el));
  }

  function animateMetricNumbers() {
    const targets = [
      { idx: 0, start: 0, end: 3, suffix: "+ Yrs" },
      { idx: 1, start: 0, end: 2, suffix: "x Nat'l" },
      { idx: 2, start: 0, end: 91, suffix: "%" },
      { idx: 3, start: 30, end: 40, prefix: "30–", suffix: "%" }
    ];
    const els = document.querySelectorAll("#metrics-grid .metric-value");
    targets.forEach((cfg) => {
      const el = els[cfg.idx];
      if (!el) return;
      const startTime = performance.now();
      const duration = 1000;
      function frame(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(cfg.start + eased * (cfg.end - cfg.start));
        el.textContent = `${cfg.prefix || ""}${val}${cfg.suffix || ""}`;
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  /* --------------------------------------------------------------------------
     Navigation & Hash Router
     -------------------------------------------------------------------------- */
  function applyRoute(route, updateHash = true) {
    if (!VALID_ROUTES.includes(route)) route = "home";
    if (route !== "journey") stopSceneTour();
    currentRoute = route;

    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `view-${route}`);
    });

    document.querySelectorAll("[data-route]").forEach((btn) => {
      if (btn.classList.contains("nav-link")) {
        btn.classList.toggle("active", btn.dataset.route === route);
      }
    });

    document.getElementById("mobile-drawer")?.classList.remove("open");

    if (updateHash && window.location.hash !== `#${route}`) {
      history.replaceState(null, "", `#${route}`);
    }

    window.scrollTo({ top: 0, behavior: "instant" });

    const activePanel = document.getElementById(`view-${route}`);
    runAnimatedHeadings(activePanel);
    initRevealObserver();

    setTimeout(() => {
      activePanel?.querySelectorAll(".reveal-item, .timeline-row").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) el.classList.add("in-view");
      });
      if (route === "home" && !numbersAnimated) {
        numbersAnimated = true;
        animateMetricNumbers();
      }
      if (route === "journey") {
        initOrRefreshJourneyMap();
        updateTimelineScrollProgress();
      }
    }, 90);
  }

  function navigateTo(route, updateHash = true, withCurtain = true) {
    if (!VALID_ROUTES.includes(route)) route = "home";
    if (withCurtain && route !== currentRoute) {
      triggerPageCurtain(() => applyRoute(route, updateHash));
    } else {
      applyRoute(route, updateHash);
    }
  }

  function scrollToContact() {
    document.getElementById("mobile-drawer")?.classList.remove("open");
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  function initNavigation() {
    document.querySelectorAll("[data-route]").forEach((el) => {
      el.addEventListener("click", () => navigateTo(el.dataset.route, true, true));
    });

    document.getElementById("nav-contact-btn")?.addEventListener("click", scrollToContact);
    document.getElementById("mobile-contact-btn")?.addEventListener("click", scrollToContact);
    document.getElementById("hire-center-btn")?.addEventListener("click", scrollToContact);
    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      document.getElementById("mobile-drawer")?.classList.toggle("open");
    });

    document.getElementById("copy-email-btn")?.addEventListener("click", () =>
      copyText(DATA.profile.email, `Copied ${DATA.profile.email}`)
    );

    const rawHash = window.location.hash.replace("#", "").toLowerCase();
    if (rawHash === "contact") {
      applyRoute("home", false);
      setTimeout(scrollToContact, 400);
    } else if (VALID_ROUTES.includes(rawHash)) {
      applyRoute(rawHash, false);
    } else {
      applyRoute("home", false);
    }

    window.addEventListener("hashchange", () => {
      const h = window.location.hash.replace("#", "").toLowerCase();
      if (h === "contact") scrollToContact();
      else if (VALID_ROUTES.includes(h) && h !== currentRoute) navigateTo(h, false, true);
    });
  }

  /* --------------------------------------------------------------------------
     Theme Switcher & Subtle Ocean Bathymetry Parallax
     -------------------------------------------------------------------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.body.setAttribute("data-theme", theme);
    const label = document.getElementById("basemap-label");
    const icon = document.getElementById("basemap-icon");
    if (label) label.textContent = theme === "satellite" ? "Dark" : "Ocean";
    if (icon) icon.innerHTML = theme === "satellite" ? "&#127769;" : "&#127754;";
    try { localStorage.setItem("towfiq_gis_theme", theme); } catch (_) {}
    updateMapTilesForTheme(theme);
  }

  function initThemeAndParallax() {
    let saved = "topo";
    try { saved = localStorage.getItem("towfiq_gis_theme") || "topo"; } catch (_) {}
    applyTheme(saved);

    document.getElementById("basemap-toggle")?.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "satellite" ? "topo" : "satellite";
      applyTheme(next);
      showToast(next === "satellite" ? "Switched to Dark Mode" : "Switched to Ocean Mode");
    });

    const bgLayer = document.querySelector(".bg-bathymetry");
    if (bgLayer) {
      document.addEventListener("mousemove", (e) => {
        const mx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * -14;
        const my = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * -10;
        bgLayer.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0) scale(1.04)`;
      });
    }
  }

  /* --------------------------------------------------------------------------
     Hero Typing, Passions, Metrics & Live Coordinates
     -------------------------------------------------------------------------- */
  function initHero() {
    const bioEl = document.getElementById("hero-bio-text");
    if (bioEl) bioEl.textContent = DATA.profile.bio;

    const passionsEl = document.getElementById("hero-passions");
    if (passionsEl) {
      passionsEl.innerHTML = DATA.profile.passions.map((p) => `<span class="passion-chip">${p}</span>`).join("");
    }

    const metricsEl = document.getElementById("metrics-grid");
    if (metricsEl) {
      metricsEl.innerHTML = DATA.profile.metrics
        .map(
          (m) => `
          <div class="metric-card">
            <div class="metric-value">${m.value}</div>
            <div class="metric-label">${m.label}</div>
            <div class="metric-detail">${m.detail}</div>
          </div>`
        )
        .join("");
    }

    const target = document.getElementById("typing-text");
    if (target) {
      const lines = DATA.profile.typingLines;
      let lineIdx = 0;
      let charIdx = lines[0].length;
      let deleting = false;
      function tick() {
        const full = lines[lineIdx];
        if (!deleting) {
          charIdx++;
          target.textContent = full.slice(0, charIdx);
          if (charIdx >= full.length) { deleting = true; setTimeout(tick, 2200); return; }
          setTimeout(tick, 58);
        } else {
          charIdx--;
          target.textContent = full.slice(0, charIdx);
          if (charIdx <= 0) { deleting = false; lineIdx = (lineIdx + 1) % lines.length; setTimeout(tick, 340); return; }
          setTimeout(tick, 28);
        }
      }
      setTimeout(tick, 2000);
    }

    const coordEl = document.getElementById("live-coords");
    if (coordEl) {
      document.addEventListener("mousemove", (e) => {
        const normX = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
        const normY = 0.5 - e.clientY / Math.max(window.innerHeight, 1);
        const lat = (DATA.profile.coords.lat + normY * 14).toFixed(4);
        const lon = (DATA.profile.coords.lon + normX * 22).toFixed(4);
        coordEl.textContent = `${Math.abs(lat)}°${lat >= 0 ? "N" : "S"}, ${Math.abs(lon)}°${lon >= 0 ? "E" : "W"}`;
      });
    }
  }

  /* --------------------------------------------------------------------------
     GOOGLE ANTIGRAVITY MOUSE + SCROLL MAGNETIC PARTICLE FIELD
     -------------------------------------------------------------------------- */
  function initAntigravityMouseScrollField() {
    const canvas = document.getElementById("antigravity-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const PALETTE_OCEAN = ["#ffffff", "#7dd3fc", "#38bdf8", "#34d399", "#e0f2fe"];
    const PALETTE_DARK  = ["#38bdf8", "#00e5a0", "#7dd3fc", "#cbd5e1", "#fbbf24"];

    const COUNT = W < 780 ? 50 : 96;
    const particles = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      angle: Math.random() * Math.PI * 2,
      phase: Math.random() * Math.PI * 2,
      size: 2 + Math.random() * 2.8,
      len: 6 + Math.random() * 10,
      depth: 0.45 + Math.random() * 0.9,
      colorIdx: i % 5,
      orbitR: 72 + (i % 7) * 14
    }));

    document.addEventListener("mousemove", (e) => {
      globalMouse.x = e.clientX;
      globalMouse.y = e.clientY;
      globalMouse.active = true;
    });
    document.addEventListener("mouseleave", () => { globalMouse.active = false; });

    window.addEventListener(
      "scroll",
      () => {
        const nowY = window.scrollY || 0;
        const delta = nowY - lastScrollY;
        lastScrollY = nowY;
        scrollVelocity = Math.max(-42, Math.min(42, scrollVelocity + delta * 0.35));
      },
      { passive: true }
    );

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let t = 0;
    function tick() {
      if (!document.hidden) {
        t += 0.014;
        scrollVelocity *= 0.91;

        ctx.clearRect(0, 0, W, H);
        const isDark = document.documentElement.getAttribute("data-theme") === "satellite";
        const colors = isDark ? PALETTE_DARK : PALETTE_OCEAN;

        if (globalMouse.active) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(globalMouse.x, globalMouse.y, 106 + Math.sin(t * 2.4) * 5, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
          ctx.lineWidth = 1.1;
          ctx.setLineDash([5, 9]);
          ctx.stroke();
          ctx.restore();
        }

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const waveVx = Math.cos(t * 0.9 + p.phase) * 0.26 * p.depth;
          const waveVy = Math.sin(t * 1.1 + p.phase) * 0.22 * p.depth - scrollVelocity * 0.16 * p.depth;
          p.vx += (waveVx - p.vx) * 0.06;
          p.vy += (waveVy - p.vy) * 0.08;

          if (globalMouse.active) {
            const dx = p.x - globalMouse.x;
            const dy = p.y - globalMouse.y;
            const dist = Math.hypot(dx, dy) || 1;
            const influence = 220;
            if (dist < influence) {
              const nx = dx / dist;
              const ny = dy / dist;
              const radialForce = ((p.orbitR - dist) / influence) * 1.4;
              const swirlStrength = (1 - dist / influence) * 1.3;
              p.vx += nx * radialForce - ny * swirlStrength;
              p.vy += ny * radialForce + nx * swirlStrength;
            }
          }

          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -30) p.x = W + 30;
          if (p.x > W + 30) p.x = -30;
          if (p.y < -30) p.y = H + 30;
          if (p.y > H + 30) p.y = -30;

          const speed = Math.hypot(p.vx, p.vy);
          p.angle = speed > 0.15 ? Math.atan2(p.vy, p.vx) : p.angle + 0.01;

          const alpha = isDark ? 0.35 + p.depth * 0.3 : 0.28 + p.depth * 0.3;
          const drawLen = p.len + Math.min(18, Math.abs(scrollVelocity) * 0.45 + speed * 2.1);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = Math.min(0.78, alpha);
          ctx.strokeStyle = colors[p.colorIdx];
          ctx.lineWidth = p.size;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-drawLen * 0.5, 0);
          ctx.lineTo(drawLen * 0.5, 0);
          ctx.stroke();
          ctx.restore();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* --------------------------------------------------------------------------
     UNIFIED GEOSPATIAL ECOSYSTEM (Planetary Orbit Default <-> Wave Tools)
     -------------------------------------------------------------------------- */
  const PLANET_ORBITS = [
    { baseR: 88,  speed: 0.44,  startAngle: 0.2 },
    { baseR: 88,  speed: 0.44,  startAngle: 2.3 },
    { baseR: 88,  speed: 0.44,  startAngle: 4.4 },
    { baseR: 144, speed: -0.31, startAngle: 0.5 },
    { baseR: 144, speed: -0.31, startAngle: 2.07 },
    { baseR: 144, speed: -0.31, startAngle: 3.64 },
    { baseR: 144, speed: -0.31, startAngle: 5.21 },
    { baseR: 200, speed: 0.22,  startAngle: 0.9 },
    { baseR: 200, speed: 0.22,  startAngle: 2.47 },
    { baseR: 200, speed: 0.22,  startAngle: 4.04 },
    { baseR: 200, speed: 0.22,  startAngle: 5.61 },
    { baseR: 256, speed: -0.15, startAngle: 0.4 },
    { baseR: 256, speed: -0.15, startAngle: 1.97 },
    { baseR: 256, speed: -0.15, startAngle: 3.54 },
    { baseR: 256, speed: -0.15, startAngle: 5.11 }
  ];

  let planetNodes = [];
  let planetAngles = [];
  let swirlTopNodes = [];

  function setEcosystemMode(mode) {
    activeEcoMode = mode === "wave" ? "wave" : "orbit";
    const orbitPanel = document.getElementById("eco-panel-orbit");
    const wavePanel = document.getElementById("eco-panel-wave");
    const hudLabel = document.getElementById("orbit-active-label");

    document.querySelectorAll("[data-eco-mode]").forEach((btn) => {
      const isMatch = btn.dataset.ecoMode === activeEcoMode;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    if (orbitPanel && wavePanel) {
      orbitPanel.hidden = activeEcoMode !== "orbit";
      orbitPanel.classList.toggle("active", activeEcoMode === "orbit");
      wavePanel.hidden = activeEcoMode !== "wave";
      wavePanel.classList.toggle("active", activeEcoMode === "wave");
    }

    if (hudLabel) {
      hudLabel.textContent =
        activeEcoMode === "orbit"
          ? "Hover any orbiting icon to view details or click the GIS core to boost."
          : "Interactive wave swirl — move your cursor or scroll across the geospatial stack.";
    }
  }

  function initWaveSwirlAndPlanets() {
    const hudLabel = document.getElementById("orbit-active-label");
    const waveSpotText = document.getElementById("wave-spotlight-text");

    const swirlTrack = document.getElementById("wave-swirl-track");
    if (swirlTrack) {
      swirlTrack.innerHTML = DATA.techStack
        .map(
          (t, idx) => `
        <div class="swirl-orb" data-sidx="${idx}" tabindex="0" aria-label="${t.name}" title="${t.name}">
          ${t.svg}
          <span class="swirl-orb-tip">${t.name}</span>
        </div>`
        )
        .join("");
      swirlTopNodes = Array.from(swirlTrack.querySelectorAll(".swirl-orb"));

      swirlTopNodes.forEach((node, idx) => {
        const item = DATA.techStack[idx];
        node.addEventListener("mouseenter", () => {
          if (waveSpotText) waveSpotText.textContent = `${item.name} — ${item.sub}`;
          if (hudLabel && activeEcoMode === "wave") hudLabel.textContent = `${item.name} — ${item.sub}`;
        });
        node.addEventListener("mouseleave", () => {
          if (waveSpotText) waveSpotText.textContent = "Move cursor or scroll across the wave to interact with 15 geospatial technologies";
          if (hudLabel && activeEcoMode === "wave") {
            hudLabel.textContent = "Interactive wave swirl — move your cursor or scroll across the geospatial stack.";
          }
        });
      });
    }

    const orbitContainer = document.getElementById("orbit-nodes");
    if (orbitContainer) {
      orbitContainer.innerHTML = DATA.techStack
        .map(
          (t, idx) => `
        <div class="planet-icon-node" data-pidx="${idx}" tabindex="0" aria-label="${t.name}">
          ${t.svg}
          <div class="planet-label-pop">
            <strong>${t.name}</strong>
            <span>${t.sub}</span>
          </div>
        </div>`
        )
        .join("");
      planetNodes = Array.from(orbitContainer.querySelectorAll(".planet-icon-node"));
      planetAngles = DATA.techStack.map((_, i) => (PLANET_ORBITS[i] ? PLANET_ORBITS[i].startAngle : i * 0.6));

      planetNodes.forEach((node, idx) => {
        const item = DATA.techStack[idx];
        node.addEventListener("mouseenter", () => {
          orbitHoveredIdx = idx;
          if (hudLabel && activeEcoMode === "orbit") hudLabel.textContent = `${item.name} — ${item.sub}`;
        });
        node.addEventListener("mouseleave", () => {
          orbitHoveredIdx = -1;
          if (hudLabel && activeEcoMode === "orbit") {
            hudLabel.textContent = "Hover any orbiting icon to view details or click the GIS core to boost.";
          }
        });
      });
    }

    document.querySelectorAll("[data-eco-mode]").forEach((btn) => {
      btn.addEventListener("click", () => setEcosystemMode(btn.dataset.ecoMode));
    });

    document.getElementById("orbit-core-btn")?.addEventListener("click", () => {
      orbitBoost = 5.2;
      showToast("Orbital boost activated!");
    });

    const pauseBtn = document.getElementById("orbit-pause-btn");
    pauseBtn?.addEventListener("click", () => {
      orbitPaused = !orbitPaused;
      pauseBtn.textContent = orbitPaused ? "Resume Motion" : "Pause Motion";
    });

    const urlParams = new URLSearchParams(window.location.search);
    setEcosystemMode(urlParams.get("eco") === "wave" ? "wave" : "orbit");

    let lastTime = performance.now();
    let waveClock = 0;

    function animateFrame(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!document.hidden && currentRoute === "home") {
        if (!orbitPaused) waveClock += dt * 1.85;
        orbitBoost *= 0.94;
        const scrollImpulse = Math.max(-20, Math.min(20, scrollVelocity * 0.45));

        if (activeEcoMode === "wave") {
          for (let i = 0; i < swirlTopNodes.length; i++) {
            const el = swirlTopNodes[i];
            const phase = i * 0.56;
            let wy = Math.sin(waveClock * 1.4 + phase) * 34 + Math.cos(waveClock * 0.78 + phase * 0.5) * 10 + scrollImpulse * Math.sin(phase + 0.5) * 0.65;
            let wx = Math.cos(waveClock * 1.1 + phase) * 9;
            let rot = Math.sin(waveClock * 1.05 + phase) * 6;
            let sc = 0.96 + (Math.sin(waveClock * 1.4 + phase) + 1) * 0.06;

            if (globalMouse.active) {
              const rect = el.getBoundingClientRect();
              const cx = rect.left + rect.width * 0.5;
              const cy = rect.top + rect.height * 0.5;
              const d = Math.hypot(globalMouse.x - cx, globalMouse.y - cy);
              if (d < 145) {
                const lift = 1 - d / 145;
                wy -= lift * 22;
                sc += lift * 0.24;
              }
            }
            el.style.transform = `translate3d(${wx.toFixed(1)}px, ${wy.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
          }
        } else {
          const isMobile = window.innerWidth <= 780;
          const rScale = isMobile ? 0.66 : 1;
          const scrollSpin = scrollVelocity * 0.0045;

          for (let i = 0; i < planetNodes.length; i++) {
            const cfg = PLANET_ORBITS[i] || { baseR: 200, speed: 0.2 };
            const speedMul = orbitPaused ? 0 : (orbitHoveredIdx === i ? 0.12 : 1 + orbitBoost);
            planetAngles[i] += (cfg.speed * speedMul + (orbitPaused ? 0 : scrollSpin)) * dt;

            const a = planetAngles[i];
            const r = cfg.baseR * rScale;
            const x = Math.cos(a) * r;
            const y = Math.sin(a) * r;
            const pScale = orbitHoveredIdx === i ? 1.22 : 0.96 + (Math.sin(a) + 1) * 0.05;
            planetNodes[i].style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${pScale.toFixed(3)})`;
          }
        }
      }
      requestAnimationFrame(animateFrame);
    }
    requestAnimationFrame(animateFrame);
  }

  /* --------------------------------------------------------------------------
     My Works + Modal (No duplication on Home!)
     -------------------------------------------------------------------------- */
  function buildProjectCard(p) {
    const tagsHtml = p.tech.slice(0, 4).map((t) => `<span class="mini-tag">${t}</span>`).join("");
    return `
      <article class="work-card reveal-item" data-project-id="${p.id}" tabindex="0" role="button" aria-label="View project ${p.title}">
        <div class="work-thumb-wrap">
          <img src="${p.image}" alt="${p.title}" class="work-thumb" loading="lazy" />
          <span class="status-pill status-${p.statusTone}">${p.status}</span>
        </div>
        <div class="work-body">
          <h3 class="work-title">${p.title}</h3>
          <div class="work-sub">${p.subtitle}</div>
          <p class="work-desc">${p.shortDesc}</p>
          <div class="work-tags">${tagsHtml}</div>
          <div class="work-footer">
            <span>View Details</span>
            <span>&rarr;</span>
          </div>
        </div>
      </article>`;
  }

  function openProjectModal(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p) return;
    const modal = document.getElementById("project-modal");
    document.getElementById("modal-cover").src = p.image;
    document.getElementById("modal-cover").alt = p.title;
    document.getElementById("modal-sub").textContent = p.subtitle;
    const statusEl = document.getElementById("modal-status");
    statusEl.textContent = p.status;
    statusEl.className = `status-pill status-${p.statusTone}`;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-desc").textContent = p.fullDesc;
    document.getElementById("modal-impact").innerHTML = `<span style="color:var(--accent-azure);font-size:0.76rem;font-weight:700;display:block;margin-bottom:2px;">Impact</span>${p.impact}`;
    document.getElementById("modal-tech").innerHTML = p.tech.map((t) => `<span class="mini-tag">${t}</span>`).join("");
    document.getElementById("modal-links").innerHTML = p.links
      .map((l) => `<a class="${l.primary ? "btn-primary-gis" : "btn-secondary-gis"}" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`)
      .join("");
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    document.getElementById("project-modal")?.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderWorks(filter = "all") {
    const grid = document.getElementById("works-grid");
    if (!grid) return;
    const items = filter === "all" ? DATA.projects : DATA.projects.filter((p) => p.category === filter);
    grid.innerHTML = items.map(buildProjectCard).join("");
    grid.querySelectorAll(".work-card").forEach((card, idx) => {
      const open = () => openProjectModal(card.dataset.projectId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      card.style.transitionDelay = `${idx * 0.05}s`;
      setTimeout(() => card.classList.add("in-view"), 60);
    });
  }

  function initWorks() {
    renderWorks("all");
    const filters = document.getElementById("works-filters");
    filters?.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderWorks(btn.dataset.wfilter);
      });
    });
    document.getElementById("modal-close-btn")?.addEventListener("click", closeProjectModal);
    document.getElementById("project-modal")?.addEventListener("click", (e) => { if (e.target.id === "project-modal") closeProjectModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeProjectModal(); });
  }

  /* --------------------------------------------------------------------------
     Certifications 3D Flip Cards
     -------------------------------------------------------------------------- */
  const CERT_ICONS = {
    cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    map: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`
  };

  function renderCertifications(filter = "all") {
    const grid = document.getElementById("certs-grid");
    if (!grid) return;
    const items = filter === "all" ? DATA.certifications : DATA.certifications.filter((c) => c.category === filter);

    grid.innerHTML = items
      .map(
        (c, idx) => `
      <div class="flip-card reveal-item" style="transition-delay:${idx * 0.05}s" tabindex="0" role="button" aria-label="Flip credential card ${c.title}">
        <div class="flip-card-inner">
          <div class="flip-face flip-front">
            <div>
              <div class="cert-top-row">
                <span class="cert-icon-box">${CERT_ICONS[c.icon] || CERT_ICONS.award}</span>
                <span class="cert-badge cert-badge-${c.badgeColor}">${c.badge}</span>
              </div>
              <div class="cert-type">${c.type}</div>
              <h3 class="cert-title">${c.title}</h3>
              <div class="cert-issuer">${c.issuer}</div>
            </div>
            <div class="cert-flip-hint"><span>&#8635;</span> Click to see details</div>
          </div>

          <div class="flip-face flip-back">
            <div>
              <div style="font-size:0.72rem;color:#38bdf8;margin-bottom:8px;font-weight:700;">Verified Credential</div>
              <p class="cert-back-summary">${c.summary}</p>
              <div class="cert-back-skills">
                ${c.skills.map((s) => `<span class="cert-back-skill">${s}</span>`).join("")}
              </div>
            </div>
            <div class="cert-back-actions">
              <a class="cert-verify-link" href="${c.url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">
                View PDF &#8599;
              </a>
              <span class="cert-back-flip">&#8635; Flip back</span>
            </div>
          </div>
        </div>
      </div>`
      )
      .join("");

    grid.querySelectorAll(".flip-card").forEach((card) => {
      const toggle = () => card.classList.toggle("flipped");
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      setTimeout(() => card.classList.add("in-view"), 60);
    });
  }

  function initCertifications() {
    renderCertifications("all");
    const filters = document.getElementById("certs-filters");
    filters?.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCertifications(btn.dataset.cfilter);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Journey: ArcGIS Scene Viewer-Style 3D Globe + Rich Image Popups + Tour
     -------------------------------------------------------------------------- */
  const ESRI_LAYERS = {
    imagery: {
      base: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      labels: "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      attr: "Tiles &copy; Esri &mdash; World Imagery"
    },
    topo: {
      base: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      labels: null,
      attr: "Tiles &copy; Esri &mdash; World Topographic Map"
    },
    dark: {
      base: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
      labels: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
      attr: "Tiles &copy; Esri &mdash; World Dark Gray Canvas"
    }
  };

  const CAT_COLORS = {
    experience: "#10b981",
    research: "#38bdf8",
    education: "#f59e0b"
  };

  function getFilteredJourney() {
    return activeJourneyFilter === "all"
      ? DATA.journey
      : DATA.journey.filter((j) => j.type === activeJourneyFilter);
  }

  function formatCoords(lat, lon) {
    return `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? "E" : "W"}`;
  }

  /* Smooth quadratic curved geodesic arc between two [lon, lat] points */
  function buildGeodesicArc(from, to, steps = 44) {
    const [x1, y1] = from;
    const [x2, y2] = to;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.01) return [from, to];

    const mx = (x1 + x2) * 0.5;
    const my = (y1 + y2) * 0.5;
    const bend = Math.min(7.5, dist * 0.22);
    const nx = -dy / dist;
    const ny = dx / dist;
    const cx = mx + nx * bend;
    const cy = my + ny * bend;

    const coords = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      coords.push([
        u * u * x1 + 2 * u * t * cx + t * t * x2,
        u * u * y1 + 2 * u * t * cy + t * t * y2
      ]);
    }
    return coords;
  }

  function buildRouteGeoJSON(items) {
    const features = [];
    for (let i = 0; i < items.length - 1; i++) {
      const a = items[i];
      const b = items[i + 1];
      features.push({
        type: "Feature",
        properties: { idx: i },
        geometry: {
          type: "LineString",
          coordinates: buildGeodesicArc([a.lon, a.lat], [b.lon, b.lat], 36)
        }
      });
    }
    return { type: "FeatureCollection", features };
  }

  function buildRichPopupHTML(item, idx, total) {
    const tagsHtml = item.tags.slice(0, 3).map((t) => `<span class="popup-tag">${t}</span>`).join("");
    return `
      <div class="popup-card">
        <div class="popup-hero" style="background-image:url('${item.image}');background-size:cover;background-position:center;">
          <img src="${item.image}" alt="${item.org} — ${item.title}" decoding="sync" />
          <div class="popup-hero-grad"></div>
          <div class="popup-hero-badges">
            <span class="popup-cat-pill popup-cat-${item.type}">${item.categoryLabel || item.type}</span>
            <span class="popup-award-pill">${item.badge}</span>
          </div>
          <div class="popup-hero-caption">
            <span class="popup-caption-text">${item.photoCaption || item.location}</span>
            <span class="popup-coords-chip">${formatCoords(item.lat, item.lon)}</span>
          </div>
        </div>
        <div class="popup-body">
          <div class="popup-period">${item.period} &middot; ${item.shortCity || item.location}</div>
          <div class="popup-org">${item.org}</div>
          <div class="popup-role">${item.title}</div>
          <p class="popup-highlight">${item.highlights[0]}</p>
          <div class="popup-tags">${tagsHtml}</div>
          <div class="popup-footer">
            <button type="button" class="popup-nav-btn" data-scene-step="prev">&#8249; Prev</button>
            <span class="popup-stop-idx">Stop ${idx + 1} / ${total}</span>
            <button type="button" class="popup-nav-btn primary" data-scene-step="next">Fly Next &#8250;</button>
          </div>
        </div>
      </div>`;
  }

  function bindPopupStepButtons(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll("[data-scene-step]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        stopSceneTour();
        stepJourney(btn.dataset.sceneStep === "next" ? 1 : -1);
      });
    });
  }

  function updateSceneTelemetry() {
    const coordsEl = document.getElementById("tele-coords");
    const pitchEl = document.getElementById("tele-pitch");
    const bearingEl = document.getElementById("tele-bearing");
    const altEl = document.getElementById("tele-alt");
    const compassEl = document.getElementById("scene-compass-arrow");

    if (sceneEngine === "maplibre" && sceneMap) {
      const c = sceneMap.getCenter();
      const pitch = Math.round(sceneMap.getPitch());
      const bearing = Math.round(sceneMap.getBearing());
      const zoom = sceneMap.getZoom();
      const altKm = Math.max(4, Math.round(38000 / Math.pow(2, zoom)));
      if (coordsEl) coordsEl.textContent = formatCoords(c.lat, c.lng);
      if (pitchEl) pitchEl.textContent = `${pitch}°`;
      if (bearingEl) bearingEl.textContent = `${bearing}°`;
      if (altEl) altEl.textContent = altKm >= 1000 ? `${(altKm / 1000).toFixed(1)}k km` : `${altKm} km`;
      if (compassEl) compassEl.style.transform = `rotate(${-bearing}deg)`;
    } else if (sceneEngine === "leaflet" && leafletMap) {
      const c = leafletMap.getCenter();
      const zoom = leafletMap.getZoom();
      const altKm = Math.max(4, Math.round(38000 / Math.pow(2, zoom)));
      if (coordsEl) coordsEl.textContent = formatCoords(c.lat, c.lng);
      if (pitchEl) pitchEl.textContent = "0°";
      if (bearingEl) bearingEl.textContent = "0°";
      if (altEl) altEl.textContent = altKm >= 1000 ? `${(altKm / 1000).toFixed(1)}k km` : `${altKm} km`;
    }
  }

  function showFlightBanner(text) {
    const banner = document.getElementById("scene-flight-banner");
    const label = document.getElementById("scene-flight-text");
    if (!banner || !label) return;
    label.textContent = text;
    banner.classList.add("active");
    clearTimeout(sceneFlightTimer);
    sceneFlightTimer = setTimeout(() => banner.classList.remove("active"), 2100);
  }

  function setEsriBasemap(layerKey) {
    currentEsriLayer = ESRI_LAYERS[layerKey] ? layerKey : "imagery";
    document.querySelectorAll("[data-esri-layer]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.esriLayer === currentEsriLayer);
    });

    if (sceneEngine === "maplibre" && sceneMap && sceneMapLoaded) {
      const vis = (k) => (currentEsriLayer === k ? "visible" : "none");
      ["layer-imagery", "layer-labels"].forEach((id) => {
        if (sceneMap.getLayer(id)) sceneMap.setLayoutProperty(id, "visibility", vis("imagery"));
      });
      if (sceneMap.getLayer("layer-topo")) sceneMap.setLayoutProperty("layer-topo", "visibility", vis("topo"));
      ["layer-dark", "layer-dark-ref"].forEach((id) => {
        if (sceneMap.getLayer(id)) sceneMap.setLayoutProperty(id, "visibility", vis("dark"));
      });
      return;
    }

    if (sceneEngine === "leaflet" && leafletMap && typeof window.L !== "undefined") {
      if (tileLayer) leafletMap.removeLayer(tileLayer);
      if (labelLayer) { leafletMap.removeLayer(labelLayer); labelLayer = null; }
      const cfg = ESRI_LAYERS[currentEsriLayer];
      tileLayer = window.L.tileLayer(cfg.base, { attribution: cfg.attr, maxZoom: 18 }).addTo(leafletMap);
      if (cfg.labels) labelLayer = window.L.tileLayer(cfg.labels, { maxZoom: 18, opacity: 0.9 }).addTo(leafletMap);
    }
  }

  function updateMapTilesForTheme(_theme) {
    /* Preserve user's Scene Viewer basemap selection across Ocean / Dark theme toggles */
  }

  function renderSceneSlidesStrip(items) {
    const strip = document.getElementById("scene-slides-strip");
    const counter = document.getElementById("scene-step-counter");
    if (!strip) return;

    strip.innerHTML = items
      .map(
        (item, idx) => `
      <button type="button" class="scene-slide-card ${item.id === activeJourneyId ? "active" : ""}" data-slide-id="${item.id}" role="option" aria-selected="${item.id === activeJourneyId}">
        <img src="${item.image}" alt="${item.shortCity || item.location}" class="scene-slide-img" />
        <div class="scene-slide-overlay">
          <div class="scene-slide-top">
            <span class="scene-slide-dot" style="background:${CAT_COLORS[item.type] || "#38bdf8"};"></span>
            <span class="scene-slide-num">${String(idx + 1).padStart(2, "0")}</span>
          </div>
          <div>
            <div class="scene-slide-city">${item.shortCity || item.location}</div>
            <div class="scene-slide-org">${item.org}</div>
          </div>
        </div>
      </button>`
      )
      .join("");

    strip.querySelectorAll(".scene-slide-card").forEach((card) => {
      card.addEventListener("click", () => {
        stopSceneTour();
        flyToMilestone(card.dataset.slideId, { scrollTimeline: false });
      });
    });

    const activeIdx = Math.max(0, items.findIndex((x) => x.id === activeJourneyId));
    if (counter) counter.textContent = items.length ? `${activeJourneyId ? activeIdx + 1 : 0} / ${items.length}` : "0 / 0";
  }

  function createPinElement(item, idx) {
    const wrap = document.createElement("div");
    wrap.className = `scene-pin-wrap ${item.id === activeJourneyId ? "active" : ""}`;
    wrap.dataset.pinId = item.id;
    wrap.style.color = CAT_COLORS[item.type] || "#38bdf8";
    wrap.innerHTML = `
      <span class="scene-pin-pulse"></span>
      <span class="scene-pin-num">${idx + 1}</span>
      <div class="scene-pin scene-pin-${item.type}">
        <img src="${item.image}" alt="${item.shortCity || item.org}" />
      </div>
      <div class="scene-pin-label">${item.shortCity || item.org} &middot; ${item.org}</div>`;
    return wrap;
  }

  function animateGeodesicFlight(fromLonLat, toLonLat, durationMs = 1750) {
    if (sceneFlightAnimId) cancelAnimationFrame(sceneFlightAnimId);
    if (sceneEngine !== "maplibre" || !sceneMap || !sceneMapLoaded) return;

    const arc = buildGeodesicArc(fromLonLat, toLonLat, 56);
    const activeSrc = sceneMap.getSource("journey-route-active");

    if (!sceneFlightMarker && window.maplibregl) {
      const el = document.createElement("div");
      el.className = "scene-flight-craft";
      el.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`;
      sceneFlightMarker = new window.maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(arc[0]).addTo(sceneMap);
    }

    const startTime = performance.now();
    function step(now) {
      const rawT = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - rawT, 3);
      const count = Math.max(2, Math.floor(eased * (arc.length - 1)) + 1);
      const slice = arc.slice(0, count);

      if (activeSrc) {
        activeSrc.setData({
          type: "FeatureCollection",
          features: [{ type: "Feature", geometry: { type: "LineString", coordinates: slice } }]
        });
      }

      if (sceneFlightMarker) {
        const tip = slice[slice.length - 1];
        const prev = slice[Math.max(0, slice.length - 2)];
        const headingDeg = (Math.atan2(tip[0] - prev[0], tip[1] - prev[1]) * 180) / Math.PI;
        sceneFlightMarker.setLngLat(tip);
        const iconEl = sceneFlightMarker.getElement();
        iconEl.style.opacity = rawT < 0.96 ? "1" : "0";
        const svgEl = iconEl.querySelector("svg");
        if (svgEl) svgEl.style.transform = `rotate(${headingDeg.toFixed(1)}deg)`;
      }

      if (rawT < 1) {
        sceneFlightAnimId = requestAnimationFrame(step);
      } else {
        sceneFlightAnimId = null;
      }
    }
    sceneFlightAnimId = requestAnimationFrame(step);
  }

  function openMilestonePopup(item, items) {
    const idx = Math.max(0, items.findIndex((x) => x.id === item.id));
    const html = buildRichPopupHTML(item, idx, items.length);

    if (sceneEngine === "maplibre" && sceneMap && window.maplibregl) {
      if (scenePopup) scenePopup.remove();
      scenePopup = new window.maplibregl.Popup({
        offset: [0, -24],
        maxWidth: "344px",
        className: "scene-rich-popup",
        closeButton: true,
        closeOnClick: false,
        anchor: "bottom"
      })
        .setLngLat([item.lon, item.lat])
        .setHTML(html)
        .addTo(sceneMap);

      bindPopupStepButtons(scenePopup.getElement());
    } else if (sceneEngine === "leaflet" && leafletMap && markersById[item.id]) {
      markersById[item.id].setPopupContent(html).openPopup();
      setTimeout(() => {
        const popEl = markersById[item.id]?.getPopup()?.getElement();
        bindPopupStepButtons(popEl);
      }, 40);
    }
  }

  function flyToMilestone(id, opts = {}) {
    const items = getFilteredJourney();
    const idx = items.findIndex((x) => x.id === id);
    if (idx === -1) return;
    const item = items[idx];

    const originCoords = lastJourneyCoords || [76.5, 23.6];
    activeJourneyId = item.id;
    lastJourneyCoords = [item.lon, item.lat];

    /* Sync markers, slides, counter, toolbar caption & timeline */
    document.querySelectorAll(".scene-pin-wrap").forEach((el) => {
      el.classList.toggle("active", el.dataset.pinId === item.id);
    });
    document.querySelectorAll(".scene-slide-card").forEach((el) => {
      const isMatch = el.dataset.slideId === item.id;
      el.classList.toggle("active", isMatch);
      el.setAttribute("aria-selected", String(isMatch));
      if (isMatch) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });

    const counter = document.getElementById("scene-step-counter");
    if (counter) counter.textContent = `${idx + 1} / ${items.length}`;
    const caption = document.getElementById("scene-active-caption");
    if (caption) caption.textContent = `${item.shortCity || item.location} · ${item.org}`;

    highlightJourneyCard(item.id, opts.scrollTimeline !== false);

    const cam = item.camera || { zoom: 8.6, pitch: 56, bearing: -18 };
    const instant = Boolean(opts.instant);

    if (sceneEngine === "maplibre" && sceneMap) {
      if (scenePopup) scenePopup.remove();

      if (instant) {
        sceneMap.jumpTo({
          center: [item.lon, item.lat],
          zoom: cam.zoom,
          pitch: sceneIs3D ? cam.pitch : 0,
          bearing: sceneIs3D ? cam.bearing : 0,
          padding: { top: 360, bottom: 112, left: 30, right: 30 }
        });
        openMilestonePopup(item, items);
      } else {
        showFlightBanner(`Flying to ${item.shortCity || item.location} · ${item.org}`);
        animateGeodesicFlight(originCoords, [item.lon, item.lat], 1850);

        sceneMap.flyTo({
          center: [item.lon, item.lat],
          zoom: cam.zoom,
          pitch: sceneIs3D ? cam.pitch : 0,
          bearing: sceneIs3D ? cam.bearing : 0,
          curve: 1.85,
          speed: 0.82,
          duration: 2100,
          padding: { top: 360, bottom: 112, left: 30, right: 30 },
          essential: true
        });

        sceneMap.once("moveend", () => {
          if (activeJourneyId === item.id) openMilestonePopup(item, items);
        });
      }
    } else if (sceneEngine === "leaflet" && leafletMap) {
      showFlightBanner(`Flying to ${item.shortCity || item.location} · ${item.org}`);
      leafletMap.flyTo([item.lat, item.lon], Math.min(cam.zoom, 9), { duration: instant ? 0 : 1.35 });
      setTimeout(() => {
        if (activeJourneyId === item.id) openMilestonePopup(item, items);
      }, instant ? 60 : 950);
    }
  }

  function stepJourney(delta) {
    const items = getFilteredJourney();
    if (!items.length) return;
    const curIdx = items.findIndex((x) => x.id === activeJourneyId);
    const nextIdx = curIdx === -1 ? 0 : (curIdx + delta + items.length) % items.length;
    flyToMilestone(items[nextIdx].id, { scrollTimeline: false });
  }

  function fitSceneOverview(instant = false) {
    const items = getFilteredJourney();
    if (!items.length) return;
    if (scenePopup) { scenePopup.remove(); scenePopup = null; }
    activeJourneyId = null;
    document.querySelectorAll(".scene-pin-wrap, .scene-slide-card").forEach((el) => el.classList.remove("active"));
    const counter = document.getElementById("scene-step-counter");
    if (counter) counter.textContent = `0 / ${items.length}`;
    const caption = document.getElementById("scene-active-caption");
    if (caption) caption.textContent = "Click any pin, slide card, or Play 3D Tour to fly";

    if (sceneEngine === "maplibre" && sceneMap) {
      if (activeJourneyFilter === "all") {
        sceneMap.easeTo({
          center: [65.5, 22.8],
          zoom: 3.15,
          pitch: sceneIs3D ? 34 : 0,
          bearing: sceneIs3D ? -8 : 0,
          padding: { top: 44, bottom: 145, left: 30, right: 30 },
          duration: instant ? 0 : 1200
        });
      } else {
        const bounds = new window.maplibregl.LngLatBounds();
        items.forEach((it) => bounds.extend([it.lon, it.lat]));
        sceneMap.fitBounds(bounds, {
          padding: { top: 96, bottom: 165, left: 86, right: 86 },
          maxZoom: 5.4,
          pitch: sceneIs3D ? 36 : 0,
          bearing: sceneIs3D ? -10 : 0,
          duration: instant ? 0 : 1200
        });
      }
    } else if (sceneEngine === "leaflet" && leafletMap) {
      const latlngs = items.map((it) => [it.lat, it.lon]);
      leafletMap.fitBounds(window.L.latLngBounds(latlngs).pad(0.2), { maxZoom: 6 });
    }
  }

  function stopSceneTour() {
    sceneTourPlaying = false;
    clearTimeout(sceneTourTimer);
    sceneTourTimer = null;
    const btn = document.getElementById("scene-tour-play");
    const icon = document.getElementById("scene-tour-icon");
    const label = document.getElementById("scene-tour-label");
    if (btn) btn.classList.remove("playing");
    if (icon) icon.innerHTML = "&#9654;";
    if (label) label.textContent = "Play 3D Tour";
  }

  function startSceneTour() {
    const items = getFilteredJourney();
    if (!items.length) return;
    sceneTourPlaying = true;
    const btn = document.getElementById("scene-tour-play");
    const icon = document.getElementById("scene-tour-icon");
    const label = document.getElementById("scene-tour-label");
    if (btn) btn.classList.add("playing");
    if (icon) icon.innerHTML = "&#10074;&#10074;";
    if (label) label.textContent = "Pause Tour";

    function advance() {
      if (!sceneTourPlaying || currentRoute !== "journey") { stopSceneTour(); return; }
      stepJourney(1);
      sceneTourTimer = setTimeout(advance, 5600);
    }
    advance();
  }

  function syncSceneLayersAndMarkers(fitCamera = true) {
    const items = getFilteredJourney();
    renderSceneSlidesStrip(items);

    if (sceneEngine === "maplibre" && sceneMap && sceneMapLoaded) {
      sceneMarkers.forEach((m) => m.remove());
      sceneMarkers = [];
      if (scenePopup) { scenePopup.remove(); scenePopup = null; }

      const routeSrc = sceneMap.getSource("journey-route-full");
      if (routeSrc) routeSrc.setData(buildRouteGeoJSON(items));
      const activeSrc = sceneMap.getSource("journey-route-active");
      if (activeSrc) activeSrc.setData({ type: "FeatureCollection", features: [] });

      items.forEach((item, idx) => {
        const el = createPinElement(item, idx);
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          stopSceneTour();
          flyToMilestone(item.id, { scrollTimeline: true });
        });
        const marker = new window.maplibregl.Marker({ element: el, anchor: "center" })
          .setLngLat([item.lon, item.lat])
          .addTo(sceneMap);
        sceneMarkers.push(marker);
      });

      sceneMap.resize();
      if (fitCamera) fitSceneOverview(false);
      updateSceneTelemetry();
      return;
    }

    if (sceneEngine === "leaflet" && leafletMap && typeof window.L !== "undefined") {
      Object.values(markersById).forEach((m) => leafletMap.removeLayer(m));
      markersById = {};
      if (journeyPolylines) { leafletMap.removeLayer(journeyPolylines); journeyPolylines = null; }

      const latlngs = [];
      items.forEach((item, idx) => {
        latlngs.push([item.lat, item.lon]);
        const icon = window.L.divIcon({
          className: "",
          html: `<div class="scene-pin-wrap" data-pin-id="${item.id}" style="color:${CAT_COLORS[item.type]}"><span class="scene-pin-pulse"></span><div class="scene-pin scene-pin-${item.type}"><img src="${item.image}" alt="${item.org}"/></div><div class="scene-pin-label">${item.shortCity || item.org}</div></div>`,
          iconSize: [44, 44],
          iconAnchor: [22, 22]
        });
        const marker = window.L.marker([item.lat, item.lon], { icon })
          .addTo(leafletMap)
          .bindPopup(buildRichPopupHTML(item, idx, items.length), { className: "scene-rich-popup", maxWidth: 344 });
        marker.on("click", () => {
          stopSceneTour();
          flyToMilestone(item.id, { scrollTimeline: true, instant: true });
        });
        markersById[item.id] = marker;
      });

      if (latlngs.length > 1) {
        const arcLatLngs = [];
        for (let i = 0; i < items.length - 1; i++) {
          const seg = buildGeodesicArc([items[i].lon, items[i].lat], [items[i + 1].lon, items[i + 1].lat], 24);
          seg.forEach(([lon, lat]) => arcLatLngs.push([lat, lon]));
        }
        journeyPolylines = window.L.polyline(arcLatLngs, { color: "#38bdf8", weight: 2.8, opacity: 0.9, dashArray: "6, 7" }).addTo(leafletMap);
      }

      leafletMap.invalidateSize();
      if (fitCamera && latlngs.length > 0) fitSceneOverview(true);
      updateSceneTelemetry();
    }
  }

  function initLeafletFallback(mapEl) {
    if (typeof window.L === "undefined") return;
    sceneEngine = "leaflet";
    const badge = document.getElementById("scene-engine-label");
    if (badge) badge.textContent = "Interactive Map Tour";
    leafletMap = window.L.map(mapEl, { center: [23.6, 76.5], zoom: 4, scrollWheelZoom: false });
    setEsriBasemap(currentEsriLayer);
    leafletMap.on("move", updateSceneTelemetry);
    syncSceneLayersAndMarkers(true);
    const deepStop = new URLSearchParams(window.location.search).get("stop");
    if (deepStop) {
      setTimeout(() => flyToMilestone(deepStop, { scrollTimeline: false, instant: true }), 450);
    }
  }

  function initOrRefreshJourneyMap() {
    const mapEl = document.getElementById("journey-map");
    if (!mapEl) return;

    if (sceneEngine === "maplibre" && sceneMap) {
      sceneMap.resize();
      if (sceneMapLoaded) syncSceneLayersAndMarkers(false);
      return;
    }

    if (sceneEngine === "leaflet" && leafletMap) {
      leafletMap.invalidateSize();
      syncSceneLayersAndMarkers(false);
      return;
    }

    if (typeof window.maplibregl !== "undefined") {
      try {
        sceneEngine = "maplibre";
        const style = {
          version: 8,
          projection: { type: "globe" },
          sky: {
            "sky-color": "#06182c",
            "sky-horizon-blend": 0.45,
            "horizon-color": "#38bdf8",
            "horizon-fog-blend": 0.45,
            "fog-color": "#0b2540",
            "fog-ground-blend": 0.2
          },
          sources: {
            "esri-imagery": {
              type: "raster",
              tiles: [ESRI_LAYERS.imagery.base],
              tileSize: 256,
              maxzoom: 17,
              attribution: ESRI_LAYERS.imagery.attr
            },
            "esri-labels": {
              type: "raster",
              tiles: [ESRI_LAYERS.imagery.labels],
              tileSize: 256,
              maxzoom: 17
            },
            "esri-topo": {
              type: "raster",
              tiles: [ESRI_LAYERS.topo.base],
              tileSize: 256,
              maxzoom: 17,
              attribution: ESRI_LAYERS.topo.attr
            },
            "esri-dark": {
              type: "raster",
              tiles: [ESRI_LAYERS.dark.base],
              tileSize: 256,
              maxzoom: 16,
              attribution: ESRI_LAYERS.dark.attr
            },
            "esri-dark-ref": {
              type: "raster",
              tiles: [ESRI_LAYERS.dark.labels],
              tileSize: 256,
              maxzoom: 16
            }
          },
          layers: [
            { id: "layer-imagery",  type: "raster", source: "esri-imagery",  layout: { visibility: "visible" } },
            { id: "layer-labels",   type: "raster", source: "esri-labels",   layout: { visibility: "visible" }, paint: { "raster-opacity": 0.9 } },
            { id: "layer-topo",     type: "raster", source: "esri-topo",     layout: { visibility: "none" } },
            { id: "layer-dark",     type: "raster", source: "esri-dark",     layout: { visibility: "none" } },
            { id: "layer-dark-ref", type: "raster", source: "esri-dark-ref", layout: { visibility: "none" }, paint: { "raster-opacity": 0.9 } }
          ]
        };

        sceneMap = new window.maplibregl.Map({
          container: mapEl,
          style,
          center: [65.5, 22.8],
          zoom: 3.15,
          pitch: 34,
          bearing: -8,
          maxPitch: 70,
          attributionControl: { compact: true }
        });

        sceneMap.scrollZoom.disable();

        sceneMap.on("load", () => {
          sceneMapLoaded = true;

          sceneMap.addSource("journey-route-full", {
            type: "geojson",
            data: buildRouteGeoJSON(getFilteredJourney())
          });
          sceneMap.addLayer({
            id: "journey-route-full-casing",
            type: "line",
            source: "journey-route-full",
            layout: { "line-cap": "round", "line-join": "round" },
            paint: { "line-color": "#041526", "line-width": 6, "line-opacity": 0.62 }
          });
          sceneMap.addLayer({
            id: "journey-route-full-dash",
            type: "line",
            source: "journey-route-full",
            layout: { "line-cap": "round", "line-join": "round" },
            paint: { "line-color": "#38bdf8", "line-width": 2.8, "line-opacity": 0.96, "line-dasharray": [2.2, 1.8] }
          });

          sceneMap.addSource("journey-route-active", {
            type: "geojson",
            data: { type: "FeatureCollection", features: [] }
          });
          sceneMap.addLayer({
            id: "journey-route-active-glow",
            type: "line",
            source: "journey-route-active",
            layout: { "line-cap": "round" },
            paint: { "line-color": "#041526", "line-width": 8, "line-opacity": 0.65 }
          });
          sceneMap.addLayer({
            id: "journey-route-active-line",
            type: "line",
            source: "journey-route-active",
            layout: { "line-cap": "round" },
            paint: { "line-color": "#34d399", "line-width": 3.8, "line-opacity": 1 }
          });

          setEsriBasemap(currentEsriLayer);
          const deepStop = new URLSearchParams(window.location.search).get("stop");
          if (deepStop) {
            syncSceneLayersAndMarkers(false);
            flyToMilestone(deepStop, { scrollTimeline: false, instant: true });
            const targetItem = DATA.journey.find((j) => j.id === deepStop);
            if (targetItem) {
              const prevItem = DATA.journey[Math.max(0, DATA.journey.findIndex((j) => j.id === deepStop) - 1)] || DATA.journey[0];
              const activeSrc = sceneMap.getSource("journey-route-active");
              if (activeSrc && prevItem.id !== targetItem.id) {
                activeSrc.setData({
                  type: "FeatureCollection",
                  features: [{ type: "Feature", geometry: { type: "LineString", coordinates: buildGeodesicArc([prevItem.lon, prevItem.lat], [targetItem.lon, targetItem.lat], 48) } }]
                });
              }
            }
          } else {
            syncSceneLayersAndMarkers(true);
          }
        });

        sceneMap.on("move", updateSceneTelemetry);
        sceneMap.on("dragstart", stopSceneTour);
        return;
      } catch (_err) {
        sceneMap = null;
        sceneEngine = "none";
      }
    }

    initLeafletFallback(mapEl);
  }

  function updateTimelineScrollProgress() {
    if (currentRoute !== "journey") return;
    const wrap = document.getElementById("scroll-timeline-wrap");
    const fill = document.getElementById("timeline-rail-fill");
    if (!wrap || !fill) return;
    const rect = wrap.getBoundingClientRect();
    const viewH = window.innerHeight;
    const progress = Math.min(1, Math.max(0.08, (viewH * 0.65 - rect.top) / Math.max(rect.height, 1)));
    fill.style.transform = `scaleY(${progress.toFixed(3)})`;
  }

  function highlightJourneyCard(id, shouldScroll = true) {
    document.querySelectorAll(".timeline-card").forEach((c) => c.classList.toggle("active-pin", c.dataset.jid === id));
    if (shouldScroll) {
      document.querySelector(`.timeline-card[data-jid="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function renderJourneyTimeline(filter = "all") {
    activeJourneyFilter = filter;
    const container = document.getElementById("journey-timeline");
    if (!container) return;
    const items = getFilteredJourney();

    container.innerHTML = items
      .map(
        (j) => `
      <div class="timeline-row reveal-item">
        <svg class="li-icon-svg" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="26" class="li-ring-outer" />
          <circle cx="50" cy="50" r="20" class="li-ring-progress" />
          <circle cx="50" cy="50" r="9" class="li-core-dot" />
        </svg>
        <article class="timeline-card" data-jid="${j.id}">
          <div class="timeline-meta-row">
            <span class="timeline-period">${j.period}</span>
            <span class="timeline-badge">${j.badge}</span>
          </div>
          <h3 class="timeline-title">${j.title}</h3>
          <div class="timeline-org">${j.org}</div>
          <div class="timeline-coords">${j.location} &middot; ${formatCoords(j.lat, j.lon)}</div>
          <ul class="timeline-list">${j.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
          <div class="work-tags">${j.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}</div>
        </article>
      </div>`
      )
      .join("");

    container.querySelectorAll(".timeline-card").forEach((card) => {
      card.addEventListener("click", () => {
        stopSceneTour();
        const id = card.dataset.jid;
        document.querySelector(".journey-map-shell")?.scrollIntoView({ behavior: "smooth", block: "center" });
        flyToMilestone(id, { scrollTimeline: false });
      });
    });

    initRevealObserver();
    renderSceneSlidesStrip(items);
    if (currentRoute === "journey") {
      if (sceneEngine === "none") initOrRefreshJourneyMap();
      else syncSceneLayersAndMarkers(true);
      updateTimelineScrollProgress();
    }
  }

  function initJourney() {
    /* Preload Journey milestone thumbnails so rich image popups render instantaneously */
    DATA.journey.forEach((j) => {
      if (j.image) {
        const pre = new Image();
        pre.src = j.image;
      }
    });
    renderJourneyTimeline("all");

    document.getElementById("map-basemap-pills")?.querySelectorAll("[data-esri-layer]").forEach((btn) => {
      btn.addEventListener("click", () => setEsriBasemap(btn.dataset.esriLayer));
    });

    const tiltBtn = document.getElementById("scene-tilt-btn");
    tiltBtn?.addEventListener("click", () => {
      sceneIs3D = !sceneIs3D;
      tiltBtn.classList.toggle("active", sceneIs3D);
      tiltBtn.textContent = sceneIs3D ? "3D Tilt" : "2D Flat";
      if (sceneEngine === "maplibre" && sceneMap) {
        sceneMap.easeTo({ pitch: sceneIs3D ? 56 : 0, bearing: sceneIs3D ? -14 : 0, duration: 750 });
      }
    });

    document.getElementById("scene-compass-btn")?.addEventListener("click", () => {
      if (sceneEngine === "maplibre" && sceneMap) {
        sceneMap.easeTo({ bearing: 0, pitch: sceneIs3D ? 52 : 0, duration: 650 });
      }
    });

    document.getElementById("scene-zoom-in")?.addEventListener("click", () => {
      if (sceneEngine === "maplibre" && sceneMap) sceneMap.zoomIn({ duration: 400 });
      else if (leafletMap) leafletMap.zoomIn();
    });

    document.getElementById("scene-zoom-out")?.addEventListener("click", () => {
      if (sceneEngine === "maplibre" && sceneMap) sceneMap.zoomOut({ duration: 400 });
      else if (leafletMap) leafletMap.zoomOut();
    });

    document.getElementById("scene-overview-btn")?.addEventListener("click", () => {
      stopSceneTour();
      fitSceneOverview(false);
    });

    document.getElementById("scene-tour-play")?.addEventListener("click", () => {
      if (sceneTourPlaying) stopSceneTour();
      else startSceneTour();
    });

    document.getElementById("scene-prev-btn")?.addEventListener("click", () => {
      stopSceneTour();
      stepJourney(-1);
    });

    document.getElementById("scene-next-btn")?.addEventListener("click", () => {
      stopSceneTour();
      stepJourney(1);
    });

    const filters = document.getElementById("journey-filters");
    filters?.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSceneTour();
        filters.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderJourneyTimeline(btn.dataset.jfilter);
      });
    });

    window.addEventListener("scroll", updateTimelineScrollProgress, { passive: true });
  }

  /* --------------------------------------------------------------------------
     Publications (Strictly Academic Publication — Zero Redundant PDFs!)
     -------------------------------------------------------------------------- */
  function initPublications() {
    const spot = document.getElementById("publications-spotlight");
    if (!spot) return;
    spot.innerHTML = DATA.publications
      .map(
        (pub, i) => `
      <article class="pub-spotlight reveal-item">
        <div class="pub-grid-layout">
          <img src="${pub.image}" alt="${pub.title}" class="pub-cover-img" />
          <div class="pub-body">
            <div class="pub-badge-row">
              <span class="cert-badge cert-badge-azure">${pub.type}</span>
              <span class="cert-badge cert-badge-emerald">${pub.status}</span>
            </div>
            <h2 class="pub-title">${pub.title}</h2>
            <div class="pub-venue">${pub.venue}</div>
            <p class="pub-abstract">${pub.abstract}</p>
            <div class="pipeline-steps">
              ${pub.pipeline.map((step, idx) => `<div class="pipeline-step"><span>Step ${idx + 1}</span>${step}</div>`).join("")}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              ${(pub.links || []).map((l, lIdx) => `<a class="${lIdx === 0 ? "btn-primary-gis" : "btn-secondary-gis"}" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`).join("")}
              <button class="${(pub.links && pub.links.length) ? "btn-secondary-gis" : "btn-primary-gis"} copy-bibtex-btn" data-pub-idx="${i}">Copy BibTeX</button>
            </div>
          </div>
        </div>
      </article>`
      )
      .join("");

    spot.querySelectorAll(".copy-bibtex-btn").forEach((btn) => {
      btn.addEventListener("click", () => copyText(DATA.publications[Number(btn.dataset.pubIdx)].bibtex, "BibTeX citation copied!"));
    });
  }

  /* --------------------------------------------------------------------------
     GeoPassion (Strictly StoryMaps & Cartographic Essays — Zero Duplication!)
     -------------------------------------------------------------------------- */
  function initGeoPassion() {
    const grid = document.getElementById("geopassion-grid");
    if (!grid) return;
    grid.innerHTML = DATA.geopassion
      .map(
        (g, idx) => `
      <article class="geo-story-card reveal-item" style="transition-delay:${idx * 0.08}s">
        <img src="${g.image}" alt="${g.title}" class="geo-story-img" loading="lazy" />
        <div class="geo-story-body">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <span class="cert-badge cert-badge-emerald">${g.tag}</span>
            <span style="font-size:0.75rem;color:var(--text-muted);">${g.coords}</span>
          </div>
          <h3 style="font-size:1.25rem;font-weight:800;margin-bottom:10px;">${g.title}</h3>
          <p style="font-size:0.92rem;color:var(--text-secondary);margin-bottom:18px;flex:1;">${g.desc}</p>
          <div>
            <a class="btn-primary-gis" href="${g.url}" target="_blank" rel="noopener noreferrer">${g.cta}</a>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSplashScreen();
    initThemeAndParallax();
    initAntigravityMouseScrollField();
    initHero();
    initWaveSwirlAndPlanets();
    initWorks();
    initCertifications();
    initJourney();
    initPublications();
    initGeoPassion();
    initNavigation();
  });
})();
