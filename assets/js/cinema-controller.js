// LAVEN Studio — Manifest-Driven Scroll Cinema Controller (Supports 4-Act Sanctuary & 5-Act Dark Hardware)
import { createCyclesWebGLStage } from './laven-motion-gl.js?v=20261216c';

const PRESET_CHOREO = {
  4: {
    portalStart: 0.85,
    chapterKey: 'chapters4',
    knots: [
      [0.00, 0.00],
      [0.14, 0.09],
      [0.44, 0.37],
      [0.80, 0.84],
      [0.93, 0.98],
      [1.00, 1.00],
    ],
    beats: [
      { max: 0.20, jump: 0.00, in0: -0.05, in1: 0.00, out0: 0.11, out1: 0.19 },
      { max: 0.47, jump: 0.32, in0: 0.19,  in1: 0.26, out0: 0.40, out1: 0.47 },
      { max: 0.84, jump: 0.62, in0: 0.47,  in1: 0.54, out0: 0.76, out1: 0.83 },
      { max: 1.01, jump: 0.94, in0: 0.84,  in1: 0.91, out0: 1.05, out1: 1.10 },
    ],
  },
  5: {
    // 5-Act Dark Real-Hardware keeps Act 05 hardware crisp on the right; left CTA sits in dark negative space
    portalStart: null,
    chapterKey: 'chapters5',
    knots: [
      [0.00, 0.000],
      [0.24, 0.287],
      [0.50, 0.566],
      [0.76, 0.790],
      [1.00, 1.000],
    ],
    beats: [
      { max: 0.18, jump: 0.00, in0: -0.05, in1: 0.00, out0: 0.10, out1: 0.17 },
      { max: 0.42, jump: 0.24, in0: 0.18,  in1: 0.23, out0: 0.35, out1: 0.41 },
      { max: 0.66, jump: 0.50, in0: 0.42,  in1: 0.48, out0: 0.60, out1: 0.65 },
      { max: 0.86, jump: 0.76, in0: 0.66,  in1: 0.72, out0: 0.81, out1: 0.85 },
      { max: 1.01, jump: 0.98, in0: 0.86,  in1: 0.92, out0: 1.05, out1: 1.10 },
    ],
  },
};

function computeHermiteTangents(knots) {
  const n = knots.length;
  const d = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((knots[i + 1][1] - knots[i][1]) / Math.max(1e-6, knots[i + 1][0] - knots[i][0]));
  }
  const m = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) * 0.5;
  }
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(d[i]) < 1e-6) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const s = 3 / h;
        m[i] = s * a * d[i];
        m[i + 1] = s * b * d[i];
      }
    }
  }
  return m;
}

function makeSplineEvaluator(knots) {
  const tangents = computeHermiteTangents(knots);
  return function evalSpline(p) {
    const x = Math.max(0, Math.min(1, p));
    for (let i = 0; i < knots.length - 1; i++) {
      const [x0, y0] = knots[i];
      const [x1, y1] = knots[i + 1];
      if (x <= x1 || i === knots.length - 2) {
        const h = Math.max(1e-6, x1 - x0);
        const t = Math.max(0, Math.min(1, (x - x0) / h));
        const t2 = t * t;
        const t3 = t2 * t;
        const h00 = 2 * t3 - 3 * t2 + 1;
        const h10 = t3 - 2 * t2 + t;
        const h01 = -2 * t3 + 3 * t2;
        const h11 = t3 - t2;
        return Math.max(0, Math.min(1, h00 * y0 + h10 * h * tangents[i] + h01 * y1 + h11 * h * tangents[i + 1]));
      }
    }
    return x;
  };
}

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / Math.max(1e-5, e1 - e0)));
  return t * t * (3 - 2 * t);
}

export function formatTimecode(progress, durationSec) {
  const sec = Math.max(0, Math.min(durationSec, progress * durationSec));
  const mins = Math.floor(sec / 60);
  const whole = Math.floor(sec % 60);
  const tenths = Math.floor((sec - Math.floor(sec)) * 10);
  return `${String(mins).padStart(2, '0')}:${String(whole).padStart(2, '0')}.${tenths}`;
}

export async function loadSequenceManifest(seqId) {
  const raw = String(seqId || '');
  const safeId = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(raw) && !raw.includes('..') ? raw : 'sanctuary-seq';
  const is5 = safeId.includes('5act');
  const fallback = {
    id: safeId,
    frames: is5 ? 144 : 72,
    pad: is5 ? 3 : 2,
    width: is5 ? 1920 : 1344,
    height: is5 ? 1080 : 756,
    fps: is5 ? 30 : 24,
    acts: is5 ? 5 : 4,
  };
  const clampInt = (v, min, max, def) => (Number.isInteger(v) && v >= min && v <= max ? v : def);
  try {
    const url = new URL(`../${safeId}/manifest.json`, import.meta.url).href;
    const res = await fetch(url, { credentials: 'same-origin' });
    if (!res.ok) return fallback;
    const data = await res.json();
    if (!data || typeof data !== 'object') return fallback;
    const parsedFps = Number.isFinite(data.fps) && data.fps >= 1 && data.fps <= 120 ? data.fps : fallback.fps;
    return {
      id: safeId,
      frames: clampInt(data.frames, 1, 2000, fallback.frames),
      pad: clampInt(data.pad, 1, 6, fallback.pad),
      width: clampInt(data.width, 64, 4096, fallback.width),
      height: clampInt(data.height, 64, 4096, fallback.height),
      fps: parsedFps,
      acts: clampInt(data.acts, 4, 5, fallback.acts),
    };
  } catch (_) {
    return fallback;
  }
}

export function createCinemaController({
  manifest,
  elements,
  getDictionary,
  onBootProgress,
}) {
  const {
    canvas,
    stageEl,
    track,
    siteHeader,
    stageLoadEl,
    stageLoadText,
    stageLoadFill,
    scrollCueEl,
    hudChapter,
    progRail,
    scrubberFill,
    beats,
    tlSteps,
  } = elements;

  if (!canvas || !stageEl || !track) {
    return {
      syncLanguage() {},
      measureAndSync() {},
      getCanvas() { return canvas; },
      pause() {},
      resume() {},
      destroy() {},
    };
  }

  const preset = PRESET_CHOREO[manifest.acts] || (manifest.acts >= 5 ? PRESET_CHOREO[5] : PRESET_CHOREO[4]);
  const BEATS = preset.beats;
  const isFiveAct = BEATS.length >= 5;

  // Expose active act count for CSS layout (5-act left-aligned finale) and toggle injected 5th-act nodes
  document.documentElement.dataset.cinemaActs = String(BEATS.length);
  [...beats, ...tlSteps].forEach((el) => {
    if (el && el.dataset && el.dataset.actExtra === '5') {
      el.hidden = !isFiveAct;
    }
  });
  const activeBeats = beats.filter((el) => !el.hidden);
  const activeSteps = tlSteps.filter((el) => !el.hidden);
  const beatWasHidden = new Array(activeBeats.length).fill(false);

  const scrollToFilmU = makeSplineEvaluator(preset.knots);
  const filmDurationSec = manifest.frames / Math.max(1, manifest.fps);
  const PORTAL_START = preset.portalStart;
  const IDLE_AMBIENT_TIMEOUT_MS = 12000;
  const IDLE_TICK_MS = 66;

  let activeBeat = 0;
  let framesLoaded = 0;
  let framesExpected = 0;
  let framesSettled = false;
  let trackTop = 0;
  let scrollableDist = 1;
  let targetProgress = 0;
  let currentProgress = 0;
  let prevFilmU = 0;
  let lastRenderedProg = -1;
  let lastTimecodeText = '';
  let stageVisible = true;
  let rafId = null;
  let idleTimerId = null;
  let lastTs = 0;
  let lastInteractionTs = performance.now();

  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedMq.matches;

  function calcPortal(progress) {
    return PORTAL_START === null ? 0 : smoothstep(PORTAL_START, 0.96, progress);
  }

  function formatChapterReadout(idx, progress) {
    const t = getDictionary();
    const list = (t && t[preset.chapterKey]) || [];
    const label = list[Math.min(idx, Math.max(0, list.length - 1))] || '';
    return `${label} · ${formatTimecode(progress, filmDurationSec)}`;
  }

  function syncLoadPill() {
    const pct = framesExpected > 0
      ? Math.min(1, framesLoaded / framesExpected)
      : (framesSettled ? 1 : 0);
    if (typeof onBootProgress === 'function') {
      onBootProgress(pct, framesSettled);
    }
    if (!stageLoadEl || !stageLoadText || !stageLoadFill) return;
    const t = getDictionary();
    stageLoadFill.style.transform = `scaleX(${pct.toFixed(3)})`;
    if (framesSettled && framesLoaded === 0) {
      stageLoadEl.hidden = false;
      stageLoadText.textContent = t.loadFailed;
    } else if (framesSettled) {
      stageLoadEl.hidden = true;
    } else {
      stageLoadEl.hidden = false;
      stageLoadText.textContent = framesExpected > 0
        ? `${t.loadingFrames} ${framesLoaded}/${framesExpected}`
        : t.loadingFrames;
    }
  }

  function measureTrack() {
    const rect = track.getBoundingClientRect();
    trackTop = rect.top + window.scrollY;
    scrollableDist = Math.max(1, track.offsetHeight - stageEl.offsetHeight);
  }

  function setBeat(idx) {
    if (idx === activeBeat) return;
    activeBeat = idx;
    activeSteps.forEach((s, i) => {
      const on = i === idx;
      s.classList.toggle('active', on);
      s.setAttribute('aria-current', on ? 'step' : 'false');
    });
  }

  function updateKineticBeats(progress, isReduced) {
    const count = activeBeats.length;
    for (let i = 0; i < count; i++) {
      const el = activeBeats[i];
      // Always map the final .beat-finale element to the true final Act so CTA never disappears
      const beatIdx = (i === count - 1) ? (BEATS.length - 1) : Math.min(i, BEATS.length - 1);
      const b = BEATS[beatIdx];
      if (!b) continue;
      if (isReduced) {
        const on = beatIdx === activeBeat;
        beatWasHidden[i] = !on;
        el.classList.toggle('active', on);
        el.classList.toggle('interactive', on);
        el.style.opacity = on ? '1' : '0';
        el.style.visibility = on ? 'visible' : 'hidden';
        el.style.setProperty('--beat-y', '0px');
        if (i === count - 1) el.style.setProperty('--beat-scale', '1');
        continue;
      }

      const fadeIn = b.in1 <= b.in0 ? 1 : smoothstep(b.in0, b.in1, progress);
      const fadeOut = b.out1 <= b.out0 ? 1 : 1 - smoothstep(b.out0, b.out1, progress);
      const op = Math.max(0, Math.min(1, fadeIn * fadeOut));
      const visible = op > 0.01;
      if (!visible && beatWasHidden[i]) continue;
      beatWasHidden[i] = !visible;
      const dy = (1 - fadeIn) * 28 - (1 - fadeOut) * 30;

      el.classList.toggle('active', visible);
      el.classList.toggle('interactive', op > 0.35);
      el.style.opacity = op.toFixed(3);
      el.style.visibility = visible ? 'visible' : 'hidden';
      el.style.setProperty('--beat-y', `${dy.toFixed(1)}px`);
      if (i === count - 1) {
        el.style.setProperty('--beat-scale', (0.96 + 0.04 * fadeIn).toFixed(4));
      }
    }
  }

  function syncHud(progress, isReduced) {
    const bIdx = BEATS.findIndex((b) => progress < b.max);
    const resolvedIdx = bIdx === -1 ? BEATS.length - 1 : bIdx;
    setBeat(resolvedIdx);

    if (Math.abs(progress - lastRenderedProg) > 1e-4) {
      if (progRail) progRail.style.transform = `scaleY(${progress.toFixed(4)})`;
      if (scrubberFill) scrubberFill.style.transform = `scaleX(${progress.toFixed(4)})`;
      updateKineticBeats(progress, isReduced);
      lastRenderedProg = progress;
    }

    if (hudChapter) {
      const label = formatChapterReadout(resolvedIdx, progress);
      if (label !== lastTimecodeText) {
        hudChapter.textContent = label;
        lastTimecodeText = label;
      }
    }
  }

  const stage = createCyclesWebGLStage(canvas, stageEl, {
    totalFrames: manifest.frames,
    texWidth: manifest.width,
    texHeight: manifest.height,
    portraitPan: 0.14,
    frameUrl: (idx) => new URL(
      `../${manifest.id}/f${String(idx + 1).padStart(manifest.pad, '0')}.webp`,
      import.meta.url
    ).href,
    onLoadProgress: (loaded, expected) => {
      framesLoaded = loaded;
      framesExpected = expected;
      syncLoadPill();
    },
    onReadyCount: (loaded, expected) => {
      framesLoaded = loaded;
      framesExpected = expected;
      framesSettled = true;
      syncLoadPill();
    },
    onFrameAvailable: () => {
      if (stageVisible && !document.hidden) wakeLoop(true);
    },
    onWakeNeeded: () => {
      lastInteractionTs = performance.now();
      if (stageVisible && !document.hidden && !reduced) wakeLoop(false);
    },
  });

  function cancelTimers() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (idleTimerId) {
      clearTimeout(idleTimerId);
      idleTimerId = null;
    }
  }

  function snapToScrollTarget() {
    currentProgress = targetProgress;
    prevFilmU = scrollToFilmU(currentProgress);
    lastRenderedProg = -1;
  }

  function renderOnce() {
    snapToScrollTarget();
    const portal = calcPortal(currentProgress);
    syncHud(currentProgress, true);
    stage.render(prevFilmU, 0, true, portal);
  }

  function loop(ts) {
    rafId = null;
    if (document.hidden || !stageVisible || reduced) return;

    const dt = lastTs ? Math.max(0, Math.min(0.05, (ts - lastTs) * 0.001)) : 1 / 60;
    lastTs = ts;

    // Snappy laptop touchpad & trackpad response (~75ms follow vs sluggish 4.2) while smoothing wheel clicks
    const alpha = 1 - Math.exp(-12.0 * dt);
    currentProgress += (targetProgress - currentProgress) * alpha;
    if (Math.abs(targetProgress - currentProgress) < 1e-4) {
      currentProgress = targetProgress;
    }

    const filmU = scrollToFilmU(currentProgress);
    const vel = dt > 0 ? ((filmU - prevFilmU) / Math.max(dt, 0.001)) * 1.45 : 0;
    prevFilmU = filmU;

    const scrollSettled = Math.abs(targetProgress - currentProgress) < 1e-4 && Math.abs(vel) < 1e-3;
    const pointerSettled = stage.isPointerSettled ? stage.isPointerSettled() : true;
    const isIdle = scrollSettled && pointerSettled;

    const portal = calcPortal(currentProgress);
    syncHud(currentProgress, false);
    stage.render(filmU, vel, false, portal);

    if (!isIdle) {
      rafId = requestAnimationFrame(loop);
      return;
    }

    lastTs = 0;
    // Pause at 0 FPS on mobile/Canvas2D or after 12s idle on desktop; otherwise use 15fps timer (never 60/120Hz rAF)
    const allowIdleEmbers = stage.backend === 'webgl2' && !stage.mobileTier
      && (performance.now() - lastInteractionTs) < IDLE_AMBIENT_TIMEOUT_MS;
    if (allowIdleEmbers) {
      idleTimerId = setTimeout(() => {
        idleTimerId = null;
        if (!document.hidden && stageVisible && !reduced && !rafId) {
          rafId = requestAnimationFrame(loop);
        }
      }, IDLE_TICK_MS);
    }
  }

  function wakeLoop(markActive) {
    if (markActive) lastInteractionTs = performance.now();
    if (document.hidden || !stageVisible) return;
    if (reduced) {
      renderOnce();
      return;
    }
    if (idleTimerId) {
      clearTimeout(idleTimerId);
      idleTimerId = null;
    }
    if (!rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  function updateScrollTarget() {
    const relScroll = window.scrollY - trackTop;
    const scrolled = Math.max(0, Math.min(scrollableDist, relScroll));
    targetProgress = scrolled / scrollableDist;
    if (siteHeader) siteHeader.classList.toggle('solid', relScroll > scrollableDist * 0.94);
    if (scrollCueEl) scrollCueEl.classList.toggle('fade', targetProgress > 0.025);
    wakeLoop(true);
  }

  function syncLoopState() {
    const shouldRun = !document.hidden && stageVisible && !reduced;
    stage.setActive(shouldRun);
    if (shouldRun) {
      wakeLoop(true);
    } else {
      cancelTimers();
    }
    if (reduced && stageVisible && !document.hidden) renderOnce();
  }

  const onResize = () => {
    measureTrack();
    updateScrollTarget();
  };
  const onReducedChange = (e) => {
    reduced = e.matches;
    lastRenderedProg = -1;
    beatWasHidden.fill(false);
    syncLoopState();
  };
  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', syncLoopState);
  if (reducedMq.addEventListener) reducedMq.addEventListener('change', onReducedChange);

  let trackObserver = null;
  if ('IntersectionObserver' in window) {
    trackObserver = new IntersectionObserver(
      (entries) => {
        const wasVisible = stageVisible;
        stageVisible = entries[0].isIntersecting;
        if (!wasVisible && stageVisible) {
          measureTrack();
          const relScroll = window.scrollY - trackTop;
          targetProgress = Math.max(0, Math.min(scrollableDist, relScroll)) / scrollableDist;
          snapToScrollTarget();
        }
        syncLoopState();
      },
      { rootMargin: '160px 0px' }
    );
    trackObserver.observe(track);
  }

  const stepHandlers = [];
  activeSteps.forEach((btn, i) => {
    const handler = () => {
      const beatIdx = (i === activeSteps.length - 1) ? (BEATS.length - 1) : Math.min(i, BEATS.length - 1);
      const b = BEATS[beatIdx];
      if (!b) return;
      measureTrack();
      const targetY = trackTop + Math.round(b.jump * scrollableDist);
      window.scrollTo({ top: targetY, behavior: reduced ? 'auto' : 'smooth' });
    };
    btn.addEventListener('click', handler);
    stepHandlers.push([btn, handler]);
  });

  measureTrack();
  updateScrollTarget();
  snapToScrollTarget();
  syncLoopState();

  return {
    getCanvas() {
      return stage.getCanvas ? stage.getCanvas() : canvas;
    },
    syncLanguage() {
      lastTimecodeText = '';
      if (hudChapter) {
        lastTimecodeText = formatChapterReadout(activeBeat, currentProgress);
        hudChapter.textContent = lastTimecodeText;
      }
      syncLoadPill();
    },
    measureAndSync() {
      measureTrack();
      updateScrollTarget();
    },
    pause() {
      cancelTimers();
      stage.setActive(false);
    },
    resume() {
      measureTrack();
      updateScrollTarget();
      snapToScrollTarget();
      syncLoopState();
    },
    destroy() {
      cancelTimers();
      if (trackObserver) trackObserver.disconnect();
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', syncLoopState);
      if (reducedMq.removeEventListener) reducedMq.removeEventListener('change', onReducedChange);
      stepHandlers.forEach(([btn, fn]) => btn.removeEventListener('click', fn));
      stage.destroy();
    },
  };
}
