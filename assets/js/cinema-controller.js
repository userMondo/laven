// LAVEN Studio — Chapter-Driven Cinema Controller (Apple / Porsche Inertia-Gated Architecture)
// Every gentle laptop touchpad scroll or mobile swipe glides smoothly at 35–42 FPS directly
// between exact Cycles Act keyframes, then seamlessly releases into the page after the final Act.
import { createCyclesWebGLStage } from './laven-motion-gl.js?v=20261223a';

const PRESET_ACTS = {
  4: {
    chapterKey: 'chapters4',
    portalOnFinal: true,
    // Normalized Act keyframe anchors for 4-Act Sanctuary (72f -> [0, 26, 54, 71])
    anchors: [0.0, 0.37, 0.76, 1.0],
  },
  5: {
    chapterKey: 'chapters5',
    portalOnFinal: false,
    // Exact 5-Act Dark Real-Hardware Blender keyframes (144f -> f001, f042, f082, f114, f144)
    anchors: [0.0, 41 / 143, 81 / 143, 113 / 143, 1.0],
  },
};

// Gentle luxury cinema ease (soft start, steady mid-glide without whip-pan, velvety settle)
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

  const preset = PRESET_ACTS[manifest.acts] || (manifest.acts >= 5 ? PRESET_ACTS[5] : PRESET_ACTS[4]);
  const actCount = preset.anchors.length;
  const lastAct = actCount - 1;
  const maxFrameIdx = Math.max(1, manifest.frames - 1);
  const actFrames = preset.anchors.map((u) => Math.round(u * maxFrameIdx));
  const isFiveAct = actCount >= 5;

  document.documentElement.dataset.cinemaActs = String(actCount);
  [...beats, ...tlSteps].forEach((el) => {
    if (el && el.dataset && el.dataset.actExtra === '5') {
      el.hidden = !isFiveAct;
    }
  });
  const activeBeats = beats.filter((el) => !el.hidden);
  const activeSteps = tlSteps.filter((el) => !el.hidden);

  const filmDurationSec = manifest.frames / Math.max(1, manifest.fps);
  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedMq.matches;

  // Playback & gesture state
  let currentAct = 0;
  let currentFilmU = 0;
  let anim = null; // { fromAct, toAct, fromU, toU, startTs, durationMs }
  let rafId = null;
  let framesLoaded = 0;
  let framesExpected = 0;
  let framesSettled = false;
  let lastHudText = '';
  let lastRailText = '';
  let hoverActIdx = -1;
  let wasBelowCinema = window.scrollY > 8;
  let replayingToTop = false;

  // Touchpad inertia-gate state (prevents 1 trackpad swipe from double-skipping 2 Acts!)
  let wheelAccum = 0;
  let lastWheelTs = 0;
  let gestureCooldownUntil = 0;
  let releaseLockUntil = 0;

  // Mobile touch swipe state
  let touchStartY = 0;
  let touchStartX = 0;
  let touchTracking = false;
  let touchTriggered = false;

  function calcPortal(filmU) {
    if (!preset.portalOnFinal) return 0;
    return smoothstep(0.84, 0.98, filmU);
  }

  function getChapterLabel(actIdx) {
    const t = getDictionary();
    const list = (t && t[preset.chapterKey]) || [];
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

  function syncStepLabels() {
    activeSteps.forEach((btn, i) => {
      const label = getChapterLabel(i);
      btn.title = label;
      btn.setAttribute('aria-label', label);
    });
  }

  function syncRailAndHud(displayAct, filmU) {
    activeSteps.forEach((btn, i) => {
      const on = i === displayAct;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-current', on ? 'step' : 'false');
    });
    syncRailLabel(displayAct);
    if (progRail) progRail.style.transform = `scaleX(${filmU.toFixed(4)})`;
    if (scrubberFill) scrubberFill.style.transform = `scaleX(${filmU.toFixed(4)})`;
    if (scrollCueEl) scrollCueEl.classList.toggle('fade', displayAct > 0 || filmU > 0.02);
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
    const count = activeBeats.length;
    for (let i = 0; i < count; i++) {
      const isFinale = i === count - 1;
      const mappedAct = isFinale ? lastAct : Math.min(i, lastAct);
      applyBeatVisual(activeBeats[i], mappedAct === actIdx ? 1 : 0, 0, isFinale);
    }
  }

  function syncBeatsTransition(fromAct, toAct, t) {
    const count = activeBeats.length;
    const outOp = 1 - smoothstep(0.0, 0.22, t);
    const inOp = smoothstep(0.42, 0.76, t);
    const dir = toAct >= fromAct ? 1 : -1;
    for (let i = 0; i < count; i++) {
      const isFinale = i === count - 1;
      const mappedAct = isFinale ? lastAct : Math.min(i, lastAct);
      if (mappedAct === fromAct) {
        applyBeatVisual(activeBeats[i], outOp, -dir * (1 - outOp) * 16, isFinale);
      } else if (mappedAct === toAct) {
        applyBeatVisual(activeBeats[i], inOp, dir * (1 - inOp) * 18, isFinale);
      } else {
        applyBeatVisual(activeBeats[i], 0, 0, isFinale);
      }
    }
  }

  function predecodeAroundAct(actIdx) {
    const prevIdx = Math.max(0, actIdx - 1);
    const nextIdx = Math.min(lastAct, actIdx + 1);
    stage.predecodeRange(actFrames[prevIdx], actFrames[nextIdx], actFrames[actIdx]);
  }

  // Fast startup bootstrap: Act 01 + first half of Act 01->02 + all 5 Act hero keyframes
  const initialFrames = [];
  const act2Frame = actFrames[1] || Math.min(20, maxFrameIdx);
  for (let f = 0; f <= Math.min(act2Frame, 20); f++) initialFrames.push(f);
  for (let i = 0; i < actFrames.length; i++) initialFrames.push(actFrames[i]);

  const stage = createCyclesWebGLStage(canvas, stageEl, {
    totalFrames: manifest.frames,
    texWidth: manifest.width,
    texHeight: manifest.height,
    initialFrames,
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
      predecodeAroundAct(currentAct);
    },
    onFrameAvailable: () => {
      if (!anim && !document.hidden) {
        stage.render(currentFilmU, 0, reduced, calcPortal(currentFilmU));
      }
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
    currentFilmU = preset.anchors[currentAct];
    syncBeatsSettled(currentAct);
    syncRailAndHud(currentAct, currentFilmU);
    stage.render(currentFilmU, 0, reduced, calcPortal(currentFilmU));
    predecodeAroundAct(currentAct);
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
    stage.render(currentFilmU, 0, false, calcPortal(currentFilmU));

    if (rawT < 1) {
      rafId = requestAnimationFrame(stepAnim);
      return;
    }

    const landed = anim.toAct;
    anim = null;
    currentAct = landed;
    currentFilmU = preset.anchors[landed];
    syncBeatsSettled(landed);
    syncRailAndHud(landed, currentFilmU);
    stage.render(currentFilmU, 0, false, calcPortal(currentFilmU));

    const now = performance.now();
    gestureCooldownUntil = now + 260;
    if (landed === lastAct) {
      releaseLockUntil = now + 420;
    }
    predecodeAroundAct(landed);
  }

  function playToAct(targetActIdx) {
    const target = Math.max(0, Math.min(lastAct, targetActIdx));
    if (target === currentAct && !anim) return;

    if (reduced) {
      renderAtRest(target);
      return;
    }

    // Ensure full path of this transition is highest-priority in ImageBitmap cache
    const fromFrame = Math.round(currentFilmU * maxFrameIdx);
    const toFrame = actFrames[target];
    stage.predecodeRange(fromFrame, toFrame, fromFrame);

    const frameDist = Math.abs(toFrame - fromFrame);
    // Consistent luxury glide (~27-28 fps -> ~1.32–1.48s per Act, capped at 1.72s for multi-Act rail jumps)
    const durationMs = Math.max(1320, Math.min(1720, frameDist * 36));
    const fromAct = anim ? anim.toAct : currentAct;
    cancelAnim();
    anim = {
      fromAct,
      toAct: target,
      fromU: currentFilmU,
      toU: preset.anchors[target],
      startTs: performance.now(),
      durationMs,
    };
    currentAct = target;
    rafId = requestAnimationFrame(stepAnim);
  }

  function isGateOpen() {
    return document.body.classList.contains('gate-open');
  }

  function normalizeWheelDelta(e) {
    if (e.deltaMode === 1) return e.deltaY * 32;
    if (e.deltaMode === 2) return e.deltaY * window.innerHeight;
    return e.deltaY;
  }

  function onWheel(e) {
    if (isGateOpen()) return;
    if (window.scrollY > 4) {
      wheelAccum = 0;
      return;
    }
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.deltaY === 0) return;

    const now = performance.now();
    const gap = now - lastWheelTs;
    lastWheelTs = now;
    const dy = normalizeWheelDelta(e);

    // Scrolling down while settled on final Act -> release smoothly into #studies/#fees!
    if (dy > 0 && currentAct >= lastAct && !anim) {
      if (now < releaseLockUntil && gap < 120) {
        e.preventDefault();
      }
      return;
    }

    // Scrolling up while already settled at Act 01 -> allow native top overscroll
    if (dy < 0 && currentAct === 0 && !anim) {
      return;
    }

    // Inside cinema stage: intercept scroll and drive silky Act playback
    e.preventDefault();

    if (anim) return;

    // A deliberate pause (>= 120ms) proves the user started a fresh gesture; clear residual cooldown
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

  function onTouchStart(e) {
    if (isGateOpen() || e.touches.length !== 1) return;
    if (window.scrollY > 4) {
      touchTracking = false;
      return;
    }
    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
    touchTracking = true;
    touchTriggered = false;
  }

  function onTouchMove(e) {
    if (!touchTracking || touchTriggered || isGateOpen() || e.touches.length !== 1) return;
    if (window.scrollY > 4) {
      touchTracking = false;
      return;
    }
    const dy = touchStartY - e.touches[0].clientY; // positive = swipe up (next Act)
    const dx = Math.abs(touchStartX - e.touches[0].clientX);
    if (dx > Math.abs(dy) || Math.abs(dy) < 12) return;

    // Allow native page scroll down past Act 05, and native pull-to-refresh at Act 01
    if (dy > 0 && currentAct >= lastAct && !anim) return;
    if (dy < 0 && currentAct === 0 && !anim) return;

    e.preventDefault();
    if (anim) return;

    if (dy >= 34 && currentAct < lastAct) {
      touchTriggered = true;
      playToAct(currentAct + 1);
    } else if (dy <= -34 && currentAct > 0) {
      touchTriggered = true;
      playToAct(currentAct - 1);
    }
  }

  function onTouchEnd() {
    touchTracking = false;
    touchTriggered = false;
  }

  function onKeyDown(e) {
    if (isGateOpen() || window.scrollY > 4) return;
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
    } else if (wasBelowCinema && sy <= 4) {
      // Returned cleanly from #studies back to the top cinema stage -> land on Act 05 cleanly
      wasBelowCinema = false;
      gestureCooldownUntil = performance.now() + 300;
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

  window.addEventListener('wheel', onWheel, { passive: false });
  track.addEventListener('touchstart', onTouchStart, { passive: true });
  track.addEventListener('touchmove', onTouchMove, { passive: false });
  track.addEventListener('touchend', onTouchEnd, { passive: true });
  track.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  if (reducedMq.addEventListener) reducedMq.addEventListener('change', onReducedChange);

  const stepHandlers = [];
  activeSteps.forEach((btn, i) => {
    const targetAct = i === activeSteps.length - 1 ? lastAct : Math.min(i, lastAct);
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

  // If user landed deep-linked below #top (e.g. #fees or #studies), snap cinema silently to final Act
  if (window.scrollY > 8) {
    if (siteHeader) siteHeader.classList.add('solid');
    renderAtRest(lastAct);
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
      if (currentAct !== lastAct || anim) {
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
      stage.render(currentFilmU, 0, reduced, calcPortal(currentFilmU));
    },
    destroy() {
      cancelAnim();
      window.removeEventListener('wheel', onWheel);
      track.removeEventListener('touchstart', onTouchStart);
      track.removeEventListener('touchmove', onTouchMove);
      track.removeEventListener('touchend', onTouchEnd);
      track.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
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
