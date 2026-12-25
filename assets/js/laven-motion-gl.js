// LAVEN Studio — Zero-Copy Hardware 2D Canvas Cinema Engine
// Instant static-poster LCP handoff, strict mobile/reduced-motion keyframe-only mode (0 background bloat),
// and demand-triggered desktop WebP Blob caching with capped GPU ImageBitmap LRU.

export function isLowBandwidth() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  return !!(
    conn &&
    (conn.saveData ||
      conn.effectiveType === 'slow-2g' ||
      conn.effectiveType === '2g' ||
      conn.effectiveType === '3g')
  );
}

export function isMobileViewportOrTouch() {
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
  return coarse || lowCores || window.innerWidth <= 960;
}

function getSourceDims(src) {
  if (!src) return { w: 0, h: 0 };
  if (typeof ImageBitmap !== 'undefined' && src instanceof ImageBitmap) {
    return { w: src.width || 0, h: src.height || 0 };
  }
  return { w: src.naturalWidth || 0, h: src.naturalHeight || 0 };
}

function releaseSource(src) {
  if (!src) return;
  if (typeof ImageBitmap !== 'undefined' && src instanceof ImageBitmap) {
    try { src.close(); } catch (_) { /* already closed */ }
  } else if ('src' in src) {
    src.onload = null;
    src.onerror = null;
    try { src.src = ''; } catch (_) { /* ignore */ }
  }
}

function createFrameLoader({
  totalFrames,
  texWidth,
  texHeight,
  maxDecodeWidth,
  initialFrames,
  frameUrl,
  mobileTier,
  stillsOnly,
  onFrameLoaded,
  onProgress,
  onInitialReady,
}) {
  const supportsBitmap = typeof createImageBitmap === 'function' && typeof fetch === 'function';
  const decodeMaxW = maxDecodeWidth && texWidth > maxDecodeWidth ? maxDecodeWidth : 0;
  const decodeW = decodeMaxW || texWidth || 1920;
  const decodeH = decodeMaxW
    ? Math.max(1, Math.round((texHeight || 1080) * (decodeMaxW / Math.max(1, texWidth || 1920))))
    : (texHeight || 1080);
  const frameBytes = Math.max(1, decodeW * decodeH * 4);

  // Strict RAM cap: stillsOnly <= 6 bitmaps (~12-20 MiB); desktop <= ~180 MiB
  const maxCached = stillsOnly
    ? 6
    : mobileTier
      ? Math.min(20, Math.max(10, Math.floor(42_000_000 / frameBytes)))
      : Math.min(totalFrames, Math.max(36, Math.floor(180_000_000 / frameBytes)));

  const RETRY_COOLDOWN_MS = 8000;
  const cache = new Map();
  const blobCache = new Map();
  const inFlight = new Map();
  const bgInFlight = new Map();
  const failedUntil = new Map();
  const initialTargets = new Set();
  let initialSettled = 0;
  let initialLoaded = 0;
  let initialNotified = false;
  let bgStreamAllowed = false;
  let pinnedRange = [0, Math.min(totalFrames - 1, 20)];
  let bgNextIdx = 0;
  let destroyed = false;
  const MAX_CONCURRENCY = stillsOnly ? 2 : (mobileTier ? 4 : 6);
  const MAX_BG_CONCURRENCY = 3;
  const pendingQueue = [];
  const pendingSet = new Set();

  function clampIdx(idx) {
    return Math.max(0, Math.min(totalFrames - 1, idx));
  }

  function isInCooldown(idx) {
    const until = failedUntil.get(idx);
    if (!until) return false;
    if (performance.now() >= until) {
      failedUntil.delete(idx);
      return false;
    }
    return true;
  }

  function isPinned(k) {
    return k === 0 || (k >= pinnedRange[0] && k <= pinnedRange[1]);
  }

  function touchCache(idx, src) {
    const prev = cache.get(idx);
    if (prev && prev !== src) releaseSource(prev);
    cache.delete(idx);
    cache.set(idx, src);
    while (cache.size > maxCached) {
      let evictKey = null;
      for (const k of cache.keys()) {
        if (!isPinned(k)) {
          evictKey = k;
          break;
        }
      }
      if (evictKey === null) {
        for (const k of cache.keys()) {
          if (k !== 0 && k !== idx) {
            evictKey = k;
            break;
          }
        }
      }
      if (evictKey === null) break;
      const old = cache.get(evictKey);
      cache.delete(evictKey);
      releaseSource(old);
    }
  }

  function settleInitial(idx, ok) {
    if (!initialTargets.has(idx)) return;
    initialTargets.delete(idx);
    initialSettled++;
    if (ok) initialLoaded++;
    if (!destroyed && onProgress) onProgress(initialLoaded, initialExpected);
    if (!destroyed && !initialNotified && initialSettled >= initialExpected) {
      initialNotified = true;
      if (onInitialReady) onInitialReady(initialLoaded, initialExpected);
      if (bgStreamAllowed) pumpBgBlobs();
    }
  }

  function enqueue(idx, front = false) {
    const snapped = clampIdx(idx);
    if (cache.has(snapped) || inFlight.has(snapped) || pendingSet.has(snapped) || isInCooldown(snapped)) return;
    pendingSet.add(snapped);
    if (front) pendingQueue.unshift(snapped);
    else pendingQueue.push(snapped);
  }

  function decodeBlob(blob) {
    if (decodeMaxW > 0) {
      return createImageBitmap(blob, { resizeWidth: decodeMaxW, resizeQuality: 'high' })
        .catch(() => createImageBitmap(blob));
    }
    return createImageBitmap(blob);
  }

  function loadViaBitmap(idx) {
    const ctrl = new AbortController();
    inFlight.set(idx, ctrl);
    const cachedBlob = blobCache.get(idx);
    const blobPromise = cachedBlob
      ? Promise.resolve(cachedBlob)
      : fetch(frameUrl(idx), { signal: ctrl.signal, credentials: 'same-origin' })
          .then((res) => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.blob();
          })
          .then((blob) => {
            if (!destroyed && !stillsOnly) blobCache.set(idx, blob);
            return blob;
          });

    blobPromise
      .then((blob) => {
        if (destroyed || ctrl.signal.aborted) return null;
        return decodeBlob(blob);
      })
      .then((bmp) => {
        if (inFlight.get(idx) === ctrl) inFlight.delete(idx);
        if (!bmp || destroyed || ctrl.signal.aborted) {
          if (bmp) releaseSource(bmp);
          pump();
          return;
        }
        failedUntil.delete(idx);
        touchCache(idx, bmp);
        settleInitial(idx, true);
        if (onFrameLoaded) onFrameLoaded(idx, bmp);
        pump();
      })
      .catch((err) => {
        if (inFlight.get(idx) === ctrl) inFlight.delete(idx);
        if (destroyed || ctrl.signal.aborted || (err && err.name === 'AbortError')) {
          pump();
          return;
        }
        failedUntil.set(idx, performance.now() + RETRY_COOLDOWN_MS);
        settleInitial(idx, false);
        pump();
      });
  }

  function loadViaImage(idx) {
    const img = new Image();
    img.decoding = 'async';
    inFlight.set(idx, img);
    img.onload = () => {
      if (inFlight.get(idx) === img) inFlight.delete(idx);
      if (destroyed) {
        releaseSource(img);
        return;
      }
      const { w, h } = getSourceDims(img);
      if (w > 0 && h > 0) {
        failedUntil.delete(idx);
        touchCache(idx, img);
        settleInitial(idx, true);
        if (onFrameLoaded) onFrameLoaded(idx, img);
      } else {
        failedUntil.set(idx, performance.now() + RETRY_COOLDOWN_MS);
        settleInitial(idx, false);
      }
      pump();
    };
    img.onerror = () => {
      if (inFlight.get(idx) === img) inFlight.delete(idx);
      if (destroyed) return;
      failedUntil.set(idx, performance.now() + RETRY_COOLDOWN_MS);
      settleInitial(idx, false);
      pump();
    };
    img.src = frameUrl(idx);
  }

  // Only streams remaining frames on desktop broadband AFTER the user engages the cinema
  function pumpBgBlobs() {
    if (destroyed || stillsOnly || !bgStreamAllowed || !supportsBitmap || !initialNotified) return;
    if (pendingQueue.length > 0 || inFlight.size >= MAX_CONCURRENCY) return;
    while (!destroyed && bgInFlight.size < MAX_BG_CONCURRENCY && bgNextIdx < totalFrames) {
      const idx = bgNextIdx++;
      if (blobCache.has(idx) || inFlight.has(idx) || bgInFlight.has(idx) || isInCooldown(idx)) continue;
      const ctrl = new AbortController();
      bgInFlight.set(idx, ctrl);
      fetch(frameUrl(idx), { signal: ctrl.signal, credentials: 'same-origin' })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.blob();
        })
        .then((blob) => {
          if (bgInFlight.get(idx) === ctrl) bgInFlight.delete(idx);
          if (destroyed) return;
          blobCache.set(idx, blob);
          pumpBgBlobs();
        })
        .catch(() => {
          if (bgInFlight.get(idx) === ctrl) bgInFlight.delete(idx);
          if (!destroyed) pumpBgBlobs();
        });
    }
  }

  function pump() {
    while (!destroyed && inFlight.size < MAX_CONCURRENCY && pendingQueue.length > 0) {
      const idx = pendingQueue.shift();
      pendingSet.delete(idx);
      if (cache.has(idx) || inFlight.has(idx) || isInCooldown(idx)) continue;
      if (supportsBitmap) loadViaBitmap(idx);
      else loadViaImage(idx);
    }
    if (inFlight.size === 0 && pendingQueue.length === 0) {
      pumpBgBlobs();
    }
  }

  function predecodeRange(startIdx, endIdx, priorityCenter) {
    if (destroyed || stillsOnly) return;
    const lo = clampIdx(Math.min(startIdx, endIdx));
    const hi = clampIdx(Math.max(startIdx, endIdx));
    pinnedRange = [lo, hi];

    const remainingInitial = [];
    for (const k of initialTargets) {
      if (!cache.has(k) && !inFlight.has(k)) remainingInitial.push(k);
    }
    pendingQueue.length = 0;
    pendingSet.clear();

    const center = typeof priorityCenter === 'number'
      ? Math.max(lo, Math.min(hi, priorityCenter))
      : lo;
    enqueue(center);
    const span = Math.max(hi - center, center - lo);
    for (let step = 1; step <= span; step++) {
      if (center + step <= hi) enqueue(center + step);
      if (center - step >= lo) enqueue(center - step);
    }
    for (let i = 0; i < remainingInitial.length; i++) enqueue(remainingInitial[i]);
    pump();
  }

  function resolve(idx) {
    const snapped = clampIdx(idx);
    const exact = cache.get(snapped);
    if (exact) {
      const { w, h } = getSourceDims(exact);
      if (w > 0 && h > 0) {
        touchCache(snapped, exact);
        return { idx: snapped, src: exact };
      }
    }
    enqueue(snapped, true);
    pump();
    let bestIdx = -1;
    let bestDist = Infinity;
    for (const k of cache.keys()) {
      const d = Math.abs(k - snapped);
      if (d < bestDist) {
        const s = cache.get(k);
        const { w, h } = getSourceDims(s);
        if (w > 0 && h > 0) {
          bestDist = d;
          bestIdx = k;
        }
      }
    }
    return bestIdx >= 0 ? { idx: bestIdx, src: cache.get(bestIdx) } : null;
  }

  const bootList = Array.isArray(initialFrames) && initialFrames.length > 0 ? initialFrames : [0];
  for (let i = 0; i < bootList.length; i++) {
    const s = clampIdx(bootList[i]);
    if (!initialTargets.has(s)) {
      initialTargets.add(s);
      enqueue(s);
    }
  }
  const initialExpected = initialTargets.size;
  if (onProgress) onProgress(0, initialExpected);
  pump();

  return {
    resolve,
    predecodeRange,
    enableBackgroundStream() {
      if (stillsOnly || bgStreamAllowed) return;
      bgStreamAllowed = true;
      pumpBgBlobs();
    },
    destroy() {
      destroyed = true;
      pendingQueue.length = 0;
      pendingSet.clear();
      failedUntil.clear();
      for (const handle of inFlight.values()) {
        if (handle && typeof handle.abort === 'function') handle.abort();
        else releaseSource(handle);
      }
      inFlight.clear();
      for (const ctrl of bgInFlight.values()) ctrl.abort();
      bgInFlight.clear();
      blobCache.clear();
      for (const src of cache.values()) releaseSource(src);
      cache.clear();
    },
  };
}

function observeStageSize(stageEl, canvas, maxDpr, maxBackingDim, maxBackingPixels, onResize) {
  function sync(isInit) {
    const rect = stageEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    let w = Math.max(1, Math.floor(rect.width * dpr));
    let h = Math.max(1, Math.floor(rect.height * dpr));
    const maxDim = Math.max(w, h);
    if (maxDim > maxBackingDim) {
      const ratio = maxBackingDim / maxDim;
      w = Math.max(1, Math.floor(w * ratio));
      h = Math.max(1, Math.floor(h * ratio));
    }
    if (w * h > maxBackingPixels) {
      const ratio = Math.sqrt(maxBackingPixels / (w * h));
      w = Math.max(1, Math.floor(w * ratio));
      h = Math.max(1, Math.floor(h * ratio));
    }
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      onResize(w, h, isInit);
    }
  }
  const ro = new ResizeObserver(() => sync(false));
  ro.observe(stageEl);
  sync(true);
  return () => ro.disconnect();
}

export function createCyclesWebGLStage(
  canvas,
  stageEl,
  {
    totalFrames = 144,
    texWidth = 1920,
    texHeight = 1080,
    initialFrames = null,
    stillsOnly = false,
    frameUrl,
    onLoadProgress,
    onReadyCount,
    onFrameAvailable,
    onFirstFrameDrawn,
  }
) {
  const mobileTier = isMobileViewportOrTouch();
  const compactLaptop = !mobileTier && window.innerWidth <= 1600;
  const maxDpr = mobileTier ? 1.5 : (compactLaptop ? 1.25 : 1.5);
  const maxBackingDim = mobileTier ? 1024 : (compactLaptop ? 1600 : 1920);
  const maxBackingPixels = mobileTier ? 1024 * 768 : (compactLaptop ? 1600 * 1000 : 1920 * 1200);
  const maxDecodeWidth = mobileTier ? 960 : (compactLaptop ? 1440 : 1920);

  const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true }) || canvas.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
  }

  let lastDrawnIdx = -1;
  let lastDrawW = 0;
  let lastDrawH = 0;
  let firstFrameNotified = false;

  const loader = createFrameLoader({
    totalFrames,
    texWidth,
    texHeight,
    maxDecodeWidth,
    initialFrames,
    frameUrl,
    mobileTier,
    stillsOnly,
    onFrameLoaded: (idx) => {
      if (idx === 0 || lastDrawnIdx === -1) lastDrawnIdx = -1;
      if (onFrameAvailable) onFrameAvailable(idx);
    },
    onProgress: (loaded, expected) => {
      if (onLoadProgress) onLoadProgress(loaded, expected);
    },
    onInitialReady: (loaded, expected) => {
      if (onReadyCount) onReadyCount(loaded, expected);
    },
  });

  const stopResize = observeStageSize(stageEl, canvas, maxDpr, maxBackingDim, maxBackingPixels, (_w, _h, isInit) => {
    lastDrawnIdx = -1;
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    }
    if (!isInit && onFrameAvailable) onFrameAvailable(-1);
  });

  return {
    backend: 'canvas2d-zerocopy',
    mobileTier,
    stillsOnly,
    getCanvas() {
      return canvas;
    },
    enableBackgroundStream() {
      loader.enableBackgroundStream();
    },
    predecodeRange(startIdx, endIdx, priorityCenter) {
      loader.predecodeRange(startIdx, endIdx, priorityCenter);
    },
    render(progress) {
      if (!ctx) return;
      const targetIdx = Math.round(Math.max(0, Math.min(totalFrames - 1, progress * (totalFrames - 1))));
      const res = loader.resolve(targetIdx);
      const cw = canvas.width;
      const ch = canvas.height;
      if (!res) return;
      if (res.idx === lastDrawnIdx && cw === lastDrawW && ch === lastDrawH) {
        return;
      }

      const { w: iw, h: ih } = getSourceDims(res.src);
      if (iw <= 0 || ih <= 0) return;

      lastDrawnIdx = res.idx;
      lastDrawW = cw;
      lastDrawH = ch;

      const aspect = cw / Math.max(1, ch);
      const isLandscape = aspect >= 1.05;

      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, cw, ch);

      if (isLandscape) {
        const s = aspect < 1.76 ? (cw / iw) : Math.max(cw / iw, ch / ih);
        const dw = iw * s;
        const dh = ih * s;
        const dx = (cw - dw) * 0.5;
        const dy = aspect < 1.76
          ? Math.max(0, Math.round((ch - dh) * 0.22))
          : Math.round((ch - dh) * 0.5 - ch * 0.025);

        ctx.drawImage(res.src, dx, dy, dw, dh);

        if (dy > 0) {
          const topEnd = dy + Math.round(dh * 0.10);
          const topGrad = ctx.createLinearGradient(0, dy - 1, 0, topEnd);
          topGrad.addColorStop(0, '#050505');
          topGrad.addColorStop(1, 'rgba(5, 5, 5, 0)');
          ctx.fillStyle = topGrad;
          ctx.fillRect(0, dy - 1, cw, topEnd - dy + 2);
        }

        const imgBottom = Math.min(ch, dy + dh);
        const botStart = Math.max(0, imgBottom - Math.round(dh * 0.16));
        const botGrad = ctx.createLinearGradient(0, botStart, 0, imgBottom + 2);
        botGrad.addColorStop(0, 'rgba(5, 5, 5, 0)');
        botGrad.addColorStop(0.72, 'rgba(5, 5, 5, 0.72)');
        botGrad.addColorStop(1, '#050505');
        ctx.fillStyle = botGrad;
        ctx.fillRect(0, botStart, cw, imgBottom - botStart + 4);
      } else {
        const s = cw / iw;
        const dw = iw * s;
        const dh = ih * s;
        const dx = (cw - dw) * 0.5;
        const dy = Math.max(Math.round(ch * 0.15), Math.round((ch - dh) * 0.345));

        const amb = ctx.createRadialGradient(
          cw * 0.5, dy + dh * 0.62, cw * 0.06,
          cw * 0.5, dy + dh * 0.62, cw * 1.12
        );
        amb.addColorStop(0, 'rgba(216, 180, 116, 0.095)');
        amb.addColorStop(0.5, 'rgba(216, 180, 116, 0.03)');
        amb.addColorStop(1, 'rgba(5, 5, 5, 0)');
        ctx.fillStyle = amb;
        ctx.fillRect(0, 0, cw, ch);

        ctx.drawImage(res.src, dx, dy, dw, dh);

        const topFadeH = Math.round(dh * 0.17);
        const topGrad = ctx.createLinearGradient(0, dy - 1, 0, dy + topFadeH);
        topGrad.addColorStop(0, '#050505');
        topGrad.addColorStop(0.35, 'rgba(5, 5, 5, 0.55)');
        topGrad.addColorStop(1, 'rgba(5, 5, 5, 0)');
        ctx.fillStyle = topGrad;
        ctx.fillRect(0, dy - 1, cw, topFadeH + 2);

        const botFadeH = Math.round(dh * 0.24);
        const botY = dy + dh - botFadeH;
        const botGrad = ctx.createLinearGradient(0, botY, 0, dy + dh + 2);
        botGrad.addColorStop(0, 'rgba(5, 5, 5, 0)');
        botGrad.addColorStop(0.65, 'rgba(5, 5, 5, 0.68)');
        botGrad.addColorStop(1, '#050505');
        ctx.fillStyle = botGrad;
        ctx.fillRect(0, botY, cw, botFadeH + 3);
      }

      if (!firstFrameNotified) {
        firstFrameNotified = true;
        if (onFirstFrameDrawn) onFirstFrameDrawn();
      }
    },
    destroy() {
      stopResize();
      loader.destroy();
    },
  };
}
