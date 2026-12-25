// LAVEN Studio — 5-Act Cinema Controller
// Desktop broadband: inertia-gated smooth Act playback with on-demand frame streaming.
// Mobile / touch / low-bandwidth / reduced-motion: zero scroll-jacking, instant native scroll,
// and lightweight 5-keyframe chapter stepping (saves ~14MB on cellular connections).
import {
  createCyclesWebGLStage,
  isLowBandwidth,
  isMobileViewportOrTouch,
} from './laven-motion-gl.js?v=20261224a';

// Exact 5-Act Dark Real-Hardware Blender keyframes (144f -> f001, f042, f082, f114, f144)
const ACT_ANCHORS = [0.0, 41 / 143, 81 / 143, 113 / 143, 1.0];

function easeLuxuryGlide(t) {
  const x = Math.max(0, Math.min(1, t));
  const sine = 0.5 - 0.5 * Math.cos(Math.PI * x);
  return 0.72 * sine + 0.28 * (x * x * (3 - 2 * x));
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
  const safeId = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(raw) && !raw.includes('..')
    ? raw
    : 'dark-hardware-5act';
  const fallback = {
    id: safeId,
    frames: 144,
    pad: 3,
    width: 1920,
    height: 1080,
    fps: 30,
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
    };
  } catch (_) {
    return fallback;
  }
}

export function createCinemaController({
  manifest,
  elements,
  getDictionary,
}) {
  const {
    canvas,
    posterImg,
    stageEl,
    track,
    siteHeader,
    stageLoadEl,
    stageLoadText,
    stageLoadFill,
    scrollCueEl,
    hudChapter,
    railLabel,
    progRail,
    scrubberFill,
    beats,
    tlSteps,
  } = elements;

  if (!canvas || !stageEl || !track) {
    return {
      syncLanguage() {},
      measureAndSync() {},
      unlockForSection() {},
      replayFromStart() {},
      getCanvas() { return canvas; },
      pause() {},
      resume() {},
      destroy() {},
    };
  }

  const actCount = ACT_ANCHORS.length;
  const lastAct = actCount - 1;
  const maxFrameIdx = Math.max(1, manifest.frames - 1);
  const actFrames = ACT_ANCHORS.map((u) => Math.round(u * maxFrameIdx));
  const filmDurationSec = manifest.frames / Math.max(1, manifest.fps);
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedMq.matches;

  // On mobile, low-bandwidth (saveData / 2g / 3g), or reduced-motion:
  // never hijack scroll and never stream all 144 frames (~14.65MB). Load Act keyframes only!
  const stillsOnly = reduced || isLowBandwidth() || isMobileViewportOrTouch();

  let currentAct = 0;
  let currentFilmU = 0;
  let anim = null;
  let rafId = null;
  let framesLoaded = 0;
  let framesExpected = 0;
  let framesSettled = false;
  let lastHudText = '';
  let lastRailText = '';
  let hoverActIdx = -1;
  let wasBelowCinema = window.scrollY > 8;
  let replayingToTop = false;

  // Desktop touchpad inertia-gate state (unused in stillsOnly mode)
  let wheelAccum = 0;
  let lastWheelTs = 0;
  let gestureCooldownUntil = 0;
  let releaseLockUntil = 0;

  function getChapterLabel(actIdx) {
    const t = getDictionary();
    const list = (t && t.chapters5) || [];
    return list[Math.min(actIdx, Math.max(0, list.length - 1))] || `0${actIdx + 1}`;
  }

  function syncRailLabel(displayAct) {
    if (!railLabel) return;
    const isPreview = hoverActIdx >= 0 && hoverActIdx < actCount;
    const label = getChapterLabel(isPreview ? hoverActIdx : displayAct);
    railLabel.classList.toggle('preview', isPreview);
    if (label !== lastRailText) {
      railLabel.textContent = label;
      lastRailText = label;
    }
  }

  function formatChapterReadout(actIdx, filmU) {
    if (railLabel) {
      return `${formatTimecode(filmU, filmDurationSec)} / ${formatTimecode(1, filmDurationSec)}`;
    }
    return `${getChapterLabel(actIdx)} · ${formatTimecode(filmU, filmDurationSec)}`;
  }

  function syncLoadPill() {
    if (!stageLoadEl || !stageLoadText || !stageLoadFill) return;
    // Hide loader immediately in stillsOnly mode (static poster is already visible!)
    if (stillsOnly) {
      stageLoadEl.hidden = true;
      return;
    }
    const pct = framesExpected > 0
      ? Math.min(1, framesLoaded / framesExpected)
      : (framesSettled ? 1 : 0);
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

  function syncStepLabels() {
    tlSteps.forEach((btn, i) => {
      const label = getChapterLabel(i);
      btn.title = label;
      btn.setAttribute('aria-label', label);
    });
  }

  function syncRailAndHud(displayAct, filmU) {
    tlSteps.forEach((btn, i) => {
      const on = i === displayAct;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-current', on ? 'step' : 'false');
    });
    syncRailLabel(displayAct);
    if (progRail) progRail.style.transform = `scaleX(${filmU.toFixed(4)})`;
    if (scrubberFill) scrubberFill.style.transform = `scaleX(${filmU.toFixed(4)})`;
    if (scrollCueEl) scrollCueEl.classList.toggle('fade', displayAct > 0 || filmU > 0.02 || stillsOnly);
    if (hudChapter) {
      const label = formatChapterReadout(displayAct, filmU);
      if (label !== lastHudText) {
        hudChapter.textContent = label;
        lastHudText = label;
      }
    }
  }

  function applyBeatVisual(el, op, dy, isFinale) {
    const visible = op > 0.01;
    el.classList.toggle('active', visible);
    el.classList.toggle('interactive', op > 0.35);
    el.style.opacity = op.toFixed(3);
    el.style.visibility = visible ? 'visible' : 'hidden';
    el.style.setProperty('--beat-y', `${dy.toFixed(1)}px`);
    if (isFinale) {
      el.style.setProperty('--beat-scale', (0.97 + 0.03 * op).toFixed(4));
    }
  }

  function syncBeatsSettled(actIdx) {
    const count = beats.length;
    for (let i = 0; i < count; i++) {
      const isFinale = i === count - 1;
      const mappedAct = isFinale ? lastAct : Math.min(i, lastAct);
      applyBeatVisual(beats[i], mappedAct === actIdx ? 1 : 0, 0, isFinale);
    }
  }

  function syncBeatsTransition(fromAct, toAct, t) {
    const count = beats.length;
    const outOp = 1 - smoothstep(0.0, 0.22, t);
    const inOp = smoothstep(0.42, 0.76, t);
    const dir = toAct >= fromAct ? 1 : -1;
    for (let i = 0; i < count; i++) {
      const isFinale = i === count - 1;
      const mappedAct = isFinale ? lastAct : Math.min(i, lastAct);
      if (mappedAct === fromAct) {
        applyBeatVisual(beats[i], outOp, -dir * (1 - outOp) * 16, isFinale);
      } else if (mappedAct === toAct) {
        applyBeatVisual(beats[i], inOp, dir * (1 - inOp) * 18, isFinale);
      } else {
        applyBeatVisual(beats[i], 0, 0, isFinale);
      }
    }
  }

  function predecodeAroundAct(actIdx) {
    if (stillsOnly) return;
    const prevIdx = Math.max(0, actIdx - 1);
    const nextIdx = Math.min(lastAct, actIdx + 1);
    stage.predecodeRange(actFrames[prevIdx], actFrames[nextIdx], actFrames[actIdx]);
  }

  // In stillsOnly mode: fetch ONLY frame 0 initially (other 4 keyframes load on click).
  // In desktop broadband mode: fetch the 5 Act hero keyframes initially (~500KB), then stream on engagement.
  const initialFrames = stillsOnly ? [actFrames[0]] : actFrames.slice();

  const stage = createCyclesWebGLStage(canvas, stageEl, {
    totalFrames: manifest.frames,
    texWidth: manifest.width,
    texHeight: manifest.height,
    initialFrames,
    stillsOnly,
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
      if (!anim && !document.hidden) {
        stage.render(currentFilmU);
      }
    },
    onFirstFrameDrawn: () => {
      if (posterImg) posterImg.classList.add('canvas-ready');
    },
  });

  function cancelAnim() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    anim = null;
  }

  function renderAtRest(actIdx) {
    cancelAnim();
    currentAct = Math.max(0, Math.min(lastAct, actIdx));
    currentFilmU = ACT_ANCHORS[currentAct];
    syncBeatsSettled(currentAct);
    syncRailAndHud(currentAct, currentFilmU);
    stage.render(currentFilmU);
  }

  function stepAnim(ts) {
    rafId = null;
    if (!anim || document.hidden) return;
    const elapsed = Math.max(0, ts - anim.startTs);
    const rawT = Math.min(1, elapsed / anim.durationMs);
    const eased = easeLuxuryGlide(rawT);
    currentFilmU = anim.fromU + (anim.toU - anim.fromU) * eased;

    const displayAct = rawT >= 0.55 ? anim.toAct : anim.fromAct;
    syncBeatsTransition(anim.fromAct, anim.toAct, rawT);
    syncRailAndHud(displayAct, currentFilmU);
    stage.render(currentFilmU);

    if (rawT < 1) {
      rafId = requestAnimationFrame(stepAnim);
      return;
    }

    const landed = anim.toAct;
    anim = null;
    currentAct = landed;
    currentFilmU = ACT_ANCHORS[landed];
    syncBeatsSettled(landed);
    syncRailAndHud(landed, currentFilmU);
    stage.render(currentFilmU);

    const now = performance.now();
    gestureCooldownUntil = now + 220;
    if (landed === lastAct) {
      releaseLockUntil = now + 320;
    }
    predecodeAroundAct(landed);
  }

  function playToAct(targetActIdx) {
    const target = Math.max(0, Math.min(lastAct, targetActIdx));
    if (target === currentAct && !anim) return;

    if (reduced || stillsOnly) {
      renderAtRest(target);
      return;
    }

    stage.enableBackgroundStream();
    const fromFrame = Math.round(currentFilmU * maxFrameIdx);
    const toFrame = actFrames[target];
    stage.predecodeRange(fromFrame, toFrame, fromFrame);

    const frameDist = Math.abs(toFrame - fromFrame);
    const durationMs = Math.max(1150, Math.min(1550, frameDist * 32));
    const fromAct = anim ? anim.toAct : currentAct;
    cancelAnim();
    anim = {
      fromAct,
      toAct: target,
      fromU: currentFilmU,
      toU: ACT_ANCHORS[target],
      startTs: performance.now(),
      durationMs,
    };
    currentAct = target;
    rafId = requestAnimationFrame(stepAnim);
  }

  function normalizeWheelDelta(e) {
    if (e.deltaMode === 1) return e.deltaY * 32;
    if (e.deltaMode === 2) return e.deltaY * window.innerHeight;
    return e.deltaY;
  }

  function onWheel(e) {
    if (stillsOnly || reduced) return;
    if (window.scrollY > 4) {
      wheelAccum = 0;
      return;
    }
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.deltaY === 0) return;

    const now = performance.now();
    const gap = now - lastWheelTs;
    lastWheelTs = now;
    const dy = normalizeWheelDelta(e);

    if (dy > 0 && currentAct >= lastAct && !anim) {
      if (now < releaseLockUntil && gap < 120) e.preventDefault();
      return;
    }
    if (dy < 0 && currentAct === 0 && !anim) return;

    e.preventDefault();
    if (anim) return;

    if (now < gestureCooldownUntil) {
      if (gap >= 120) {
        gestureCooldownUntil = 0;
        wheelAccum = 0;
      } else {
        return;
      }
    }

    if (gap > 140 || (wheelAccum !== 0 && Math.sign(dy) !== Math.sign(wheelAccum))) {
      wheelAccum = 0;
    }
    wheelAccum += dy;

    if (wheelAccum >= 20 && currentAct < lastAct) {
      wheelAccum = 0;
      playToAct(currentAct + 1);
    } else if (wheelAccum <= -20 && currentAct > 0) {
      wheelAccum = 0;
      playToAct(currentAct - 1);
    }
  }

  function onKeyDown(e) {
    if (stillsOnly || reduced || window.scrollY > 4) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      if (currentAct < lastAct) {
        e.preventDefault();
        if (!anim) playToAct(currentAct + 1);
      }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      if (currentAct > 0) {
        e.preventDefault();
        if (!anim) playToAct(currentAct - 1);
      }
    }
  }

  function onScroll() {
    const sy = window.scrollY;
    if (siteHeader) siteHeader.classList.toggle('solid', sy > 36);
    if (replayingToTop) {
      if (sy <= 4) {
        replayingToTop = false;
        wasBelowCinema = false;
      }
      return;
    }
    if (sy > 8) {
      wasBelowCinema = true;
    } else if (wasBelowCinema && sy <= 4 && !stillsOnly) {
      wasBelowCinema = false;
      gestureCooldownUntil = performance.now() + 260;
      if (currentAct !== lastAct && !anim) {
        renderAtRest(lastAct);
      }
    }
  }

  function onVisibility() {
    if (document.hidden && anim) {
      renderAtRest(anim.toAct);
    }
  }

  function onReducedChange(e) {
    reduced = e.matches;
    if (anim) renderAtRest(anim.toAct);
    else renderAtRest(currentAct);
  }

  // Only bind wheel scroll-gate on desktop broadband (zero mobile/touch/reduced-motion scroll-jacking!)
  if (!stillsOnly) {
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  if (reducedMq.addEventListener) reducedMq.addEventListener('change', onReducedChange);

  const stepHandlers = [];
  tlSteps.forEach((btn, i) => {
    const targetAct = i === tlSteps.length - 1 ? lastAct : Math.min(i, lastAct);
    const onClick = () => {
      if (window.scrollY > 4) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      playToAct(targetAct);
    };
    const onEnter = () => {
      hoverActIdx = targetAct;
      syncRailLabel(currentAct);
    };
    const onLeave = () => {
      if (hoverActIdx === targetAct) {
        hoverActIdx = -1;
        syncRailLabel(currentAct);
      }
    };
    btn.addEventListener('click', onClick);
    btn.addEventListener('mouseenter', onEnter);
    btn.addEventListener('focus', onEnter);
    btn.addEventListener('mouseleave', onLeave);
    btn.addEventListener('blur', onLeave);
    stepHandlers.push([btn, onClick, onEnter, onLeave]);
  });

  if (window.scrollY > 8) {
    if (siteHeader) siteHeader.classList.add('solid');
    renderAtRest(stillsOnly ? 0 : lastAct);
  } else {
    renderAtRest(0);
  }

  return {
    getCanvas() {
      return stage.getCanvas ? stage.getCanvas() : canvas;
    },
    syncLanguage() {
      lastHudText = '';
      lastRailText = '';
      syncStepLabels();
      syncRailAndHud(currentAct, currentFilmU);
      syncLoadPill();
    },
    measureAndSync() {
      onScroll();
    },
    unlockForSection() {
      if (!stillsOnly && (currentAct !== lastAct || anim)) {
        renderAtRest(lastAct);
      }
      wasBelowCinema = true;
    },
    replayFromStart() {
      wasBelowCinema = false;
      replayingToTop = window.scrollY > 4;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      renderAtRest(0);
    },
    pause() {
      if (anim) renderAtRest(anim.toAct);
    },
    resume() {
      onScroll();
      stage.render(currentFilmU);
    },
    destroy() {
      cancelAnim();
      if (!stillsOnly) {
        window.removeEventListener('wheel', onWheel);
        window.removeEventListener('keydown', onKeyDown);
      }
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      if (reducedMq.removeEventListener) reducedMq.removeEventListener('change', onReducedChange);
      stepHandlers.forEach(([btn, onClick, onEnter, onLeave]) => {
        btn.removeEventListener('click', onClick);
        btn.removeEventListener('mouseenter', onEnter);
        btn.removeEventListener('focus', onEnter);
        btn.removeEventListener('mouseleave', onLeave);
        btn.removeEventListener('blur', onLeave);
      });
      stage.destroy();
    },
  };
}
