// LAVEN Studio — Zero-Freeze Dark Studio WebGL2 Cinema Engine (strict CSP)
// Full-sequence compressed WebP Blob cache (~15MB total, zero mid-scroll network stalls),
// viewport-matched off-main-thread ImageBitmap LRU, 16-slot desktop / 6-slot mobile GPU
// WebGLTexture LRU pool with predictive neighbor pre-upload (zero laptop touchpad stall),
// lightweight ALU shader, exact Linear->sRGB OETF (zero double AgX tonemapping), & Canvas2D fallback.

const VERT_SRC = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
    vec2 p = POS[gl_VertexID];
    vUv = p * 0.5 + 0.5;
    gl_Position = vec4(p, 0.0, 1.0);
}
`;

function buildFragSrc() {
  return `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uFrame;      // Hardware SRGB8_ALPHA8 (already Cycles AgX-tonemapped!)
uniform vec2 uResolution;
uniform vec2 uTexSize;
uniform vec2 uPointer;         // normalized [-1, 1] smoothed pointer
uniform float uTime;
uniform float uVelocity;       // scroll velocity impulse
uniform float uProgress;       // 0..1 normalized film progress
uniform float uPortal;         // 0..1 finale dive-through factor (0.0 on 5-Act Dark Hardware)
uniform int uFrameNum;
uniform float uPortraitPan;    // max Act I horizontal portrait centering offset (clamped safely)

const vec3 OBSIDIAN_VOID = vec3(0.0018, 0.0016, 0.0014);

// Luma-aware subtle CAS-style micro-sharpen (lifts fine typography & architectural edges)
vec3 sampleCrisp(vec2 uv) {
    vec2 px = 1.0 / max(uTexSize, vec2(1.0));
    vec3 c = texture(uFrame, uv).rgb;
    vec3 n = texture(uFrame, clamp(uv + vec2(0.0, px.y), 0.0, 1.0)).rgb;
    vec3 s = texture(uFrame, clamp(uv - vec2(0.0, px.y), 0.0, 1.0)).rgb;
    vec3 e = texture(uFrame, clamp(uv + vec2(px.x, 0.0), 0.0, 1.0)).rgb;
    vec3 w = texture(uFrame, clamp(uv - vec2(px.x, 0.0), 0.0, 1.0)).rgb;
    vec3 avg = (n + s + e + w) * 0.25;
    vec3 mn = min(c, min(min(n, s), min(e, w)));
    vec3 mx = max(c, max(max(n, s), max(e, w)));
    vec3 sharp = c + (c - avg) * 0.28;
    return clamp(sharp, mn * 0.97, mx * 1.03);
}

// Jarzynski & Olano PCG 3D integer hash
uvec3 pcg3d(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z;
    v.y += v.z * v.x;
    v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z;
    v.y += v.z * v.x;
    v.z += v.x * v.y;
    return v;
}

vec3 uintToUnit(uvec3 h) { return vec3(h >> 8u) * (1.0 / 16777216.0); }
vec3 hash33(vec3 p) { return uintToUnit(pcg3d(uvec3(ivec3(floor(p))))); }

// Exact Linear -> sRGB OETF (zero double-tonemapping on Blender AgX frames)
vec3 linearToSrgb(vec3 c) {
    c = clamp(c, 0.0, 1.0);
    vec3 lo = c * 12.92;
    vec3 hi = 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), c));
}

// Triangular-PDF +-1 LSB dither (prevents 8-bit gradient banding)
vec3 ditherTPDF(vec2 fragCoord, int frame) {
    vec3 a = hash33(vec3(fragCoord, float(frame & 1023)));
    vec3 b = hash33(vec3(fragCoord + vec2(37.0, 17.0), float((frame + 511) & 1023)));
    return (a - b) * (1.0 / 255.0);
}

// Edge-to-edge desktop cover + safe uncropped portrait framing (clamped so X never clips!)
vec2 mapCinemaUv(vec2 uv, out float inBounds) {
    float canvasAspect = uResolution.x / max(uResolution.y, 1.0);
    float texAspect = uTexSize.x / max(uTexSize.y, 1.0);

    vec2 coverScale = vec2(1.0);
    if (canvasAspect > texAspect) {
        coverScale.y = texAspect / canvasAspect;
    } else {
        coverScale.x = canvasAspect / texAspect;
    }

    vec2 containScale = vec2(1.0);
    if (canvasAspect > texAspect) {
        containScale.x = canvasAspect / texAspect;
    } else {
        containScale.y = texAspect / canvasAspect;
    }

    float isLandscape = smoothstep(0.65, 1.15, canvasAspect);
    float act1Weight = (1.0 - smoothstep(0.08, 0.24, uProgress)) * step(0.001, abs(uPortraitPan));
    float mobileAct1Zoom = 1.0 - 0.24 * act1Weight;
    vec2 mobileScale = containScale * 0.98 * mobileAct1Zoom;
    // True edge-to-edge desktop cover (0.985 slight overscan eliminates void border leaks)
    vec2 desktopScale = coverScale * 0.985;
    vec2 scale = mix(mobileScale, desktopScale, isLandscape);

    vec2 centered = (uv - 0.5) * scale;

    float velZoom = 1.0 - clamp(max(0.0, abs(uVelocity) - 0.35) * 0.015, 0.0, 0.020);
    float portalZoom = 1.0 - uPortal * 0.08;
    centered *= velZoom * portalZoom;

    // Subtle pointer perspective parallax
    float persp = 1.0 + centered.x * uPointer.x * 0.022 - centered.y * uPointer.y * 0.018;
    centered *= persp;
    centered += vec2(-uPointer.x * 0.009, uPointer.y * 0.007);

    // Clamp Act I portrait horizontal pan strictly inside available zoom slack -> zero right-edge clip!
    float maxSafePan = max(0.0, 0.5 * (1.0 - scale.x) - 0.015);
    float desiredPan = (1.0 - isLandscape) * act1Weight * uPortraitPan;
    centered.x += clamp(desiredPan, -maxSafePan, maxSafePan);
    centered.y += mix(-0.14, 0.012, isLandscape);

    vec2 mapped = centered + 0.5;
    mapped.y = 1.0 - mapped.y;

    vec2 edge = step(vec2(0.0), mapped) * step(mapped, vec2(1.0));
    inBounds = edge.x * edge.y;
    return clamp(mapped, 0.0, 1.0);
}

// Single-cell floating warm studio dust (1 hash per layer vs 9-cell loop -> 90% less laptop GPU ALU)
vec3 fastDustLayer(vec2 aspectUv, float density, float speed, float layerSeed, float blurSize, vec2 parallaxShift) {
    vec2 p = aspectUv * density + parallaxShift;
    p.y -= uTime * speed;
    p.x += sin(uTime * 0.24 + layerSeed) * 0.18;

    vec2 cell = floor(p);
    vec2 f = fract(p) - 0.5;
    vec3 h = hash33(vec3(cell, layerSeed));
    if (h.z < 0.62) return vec3(0.0);

    vec2 jitter = (h.xy - 0.5) * 0.52;
    jitter.x += sin(uTime * (0.42 + h.z * 0.55) + h.x * 6.2831) * 0.06;
    jitter.y += cos(uTime * (0.34 + h.y * 0.45) + h.y * 6.2831) * 0.05;

    float r = length(f - jitter);
    float rad = mix(0.028, 0.085, h.x) * blurSize;
    float disk = smoothstep(rad, rad * 0.15, r);
    float twinkle = 0.52 + 0.48 * sin(uTime * (1.1 + h.y * 2.1) + h.x * 24.0);
    vec3 tint = mix(vec3(1.0, 0.78, 0.44), vec3(1.0, 0.95, 0.84), h.y);
    return tint * disk * twinkle * (0.042 / blurSize);
}

void main() {
    vec2 aspectUv = (2.0 * gl_FragCoord.xy - uResolution) / max(uResolution.y, 1.0);
    float inBounds = 0.0;
    vec2 sampleUv = mapCinemaUv(vUv, inBounds);

    vec3 col = OBSIDIAN_VOID;
    if (inBounds > 0.5) {
        col = sampleCrisp(sampleUv);
    }

    // Feathered boundary melt into obsidian backdrop (seamless on portrait viewports)
    vec2 uvDist = min(sampleUv, 1.0 - sampleUv);
    float frameFeather = smoothstep(0.0, 0.016, uvDist.x) * smoothstep(0.0, 0.024, uvDist.y) * inBounds;
    col = mix(OBSIDIAN_VOID, col, frameFeather);

    float scrollSweep = sin(uProgress * 6.28318) * 0.26;
    vec2 lightPos = vec2(0.22 + uPointer.x * 0.34 + scrollSweep * 0.65, 0.56 - uPointer.y * 0.18);
    float lightDist = length((aspectUv - lightPos) * vec2(0.70, 1.15));
    float halo = exp(-lightDist * 2.15) * 0.030;

    float sweepAnchor = uPointer.x * 0.72 + scrollSweep * 1.15;
    float sweepLine = exp(-abs(aspectUv.x - sweepAnchor - aspectUv.y * 0.35) * 4.5);
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col += vec3(1.0, 0.84, 0.56) * (halo + sweepLine * smoothstep(0.10, 0.55, lum) * 0.028);

    vec3 dust = fastDustLayer(aspectUv, 3.2, 0.042, 29.0, 1.10, uPointer * 0.12)
              + fastDustLayer(aspectUv, 1.8, 0.064, 53.0, 1.75, uPointer * 0.22);
    col += dust * (0.34 + 2.2 * halo);

    float vig = 1.0 - 0.16 * smoothstep(0.62, 1.68, length(aspectUv * vec2(0.76, 1.0)));
    col *= vig;
    col *= mix(1.0, 0.16, smoothstep(0.0, 0.72, uPortal));

    col = linearToSrgb(col);
    col += ditherTPDF(gl_FragCoord.xy, uFrameNum);
    fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;
}

function isLowBandwidth() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  return !!(conn && (conn.saveData || conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g'));
}

function isMobileGpuTier() {
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
  return coarse || lowCores || window.innerWidth <= 900;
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

// OOM-safe byte-budgeted LRU frame loader with full-sequence compressed WebP Blob preloader (~15MB total!)
function createFrameLoader({ totalFrames, texWidth, texHeight, maxDecodeWidth, frameUrl, mobileTier, onFrameLoaded, onProgress, onInitialReady }) {
  const supportsBitmap = typeof createImageBitmap === 'function' && typeof fetch === 'function';
  const lowBandwidth = isLowBandwidth();
  const decodeMaxW = maxDecodeWidth && texWidth > maxDecodeWidth ? maxDecodeWidth : 0;
  const decodeW = decodeMaxW || texWidth || 1344;
  const decodeH = decodeMaxW
    ? Math.max(1, Math.round((texHeight || 756) * (decodeMaxW / Math.max(1, texWidth || 1344))))
    : (texHeight || 756);
  const frameBytes = Math.max(1, decodeW * decodeH * 4);
  const maxCached = mobileTier
    ? Math.min(16, Math.max(10, Math.floor(60_000_000 / frameBytes)))
    : Math.min(48, Math.max(24, Math.floor(220_000_000 / frameBytes)));
  const stride = lowBandwidth ? Math.max(1, Math.floor(totalFrames / 24)) : 1;
  const maxWindowDist = maxCached * stride;
  const initialWindow = Math.min(totalFrames, mobileTier ? 12 : 20);
  const RETRY_COOLDOWN_MS = 8000;

  const cache = new Map(); // idx -> ImageBitmap | HTMLImageElement (LRU ordered by insertion)
  const blobCache = new Map(); // idx -> compressed WebP Blob (~100KB each; ~15MB for all 144 frames!)
  const inFlight = new Map(); // idx -> AbortController | HTMLImageElement
  const bgInFlight = new Map(); // idx -> AbortController (gentle background Blob preloader)
  const failedUntil = new Map(); // idx -> timestamp allowing transient retry
  const initialTargets = new Set();
  let initialSettled = 0;
  let initialLoaded = 0;
  let initialNotified = false;
  let currentCenter = 0;
  let lastPrefetchCenter = -1;
  let bgNextIdx = 0;
  let destroyed = false;
  const MAX_CONCURRENCY = mobileTier ? 4 : 6;
  const MAX_BG_CONCURRENCY = mobileTier ? 2 : 4;
  const pendingQueue = [];
  const pendingSet = new Set();

  function snapIdx(idx) {
    const clamped = Math.max(0, Math.min(totalFrames - 1, idx));
    if (clamped === totalFrames - 1) return clamped;
    return Math.min(totalFrames - 1, Math.round(clamped / stride) * stride);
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

  function touchCache(idx, src) {
    const prev = cache.get(idx);
    if (prev && prev !== src) releaseSource(prev);
    cache.delete(idx);
    cache.set(idx, src);
    while (cache.size > maxCached) {
      let evictKey = null;
      for (const k of cache.keys()) {
        if (k === 0) continue;
        if (Math.abs(k - currentCenter) > 4 * stride) {
          evictKey = k;
          break;
        }
      }
      if (evictKey === null) {
        for (const k of cache.keys()) {
          if (k !== 0 && k !== currentCenter) {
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
      pumpBgBlobs();
    }
  }

  function enqueue(idx, front = false) {
    const snapped = snapIdx(idx);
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
            if (!destroyed) blobCache.set(idx, blob);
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

  // Gently stream all remaining compressed WebP Blobs (~15MB total) into RAM once Act I settles
  // Yields immediately whenever playhead decode work is active so scrolling always wins bandwidth
  function pumpBgBlobs() {
    if (destroyed || lowBandwidth || !supportsBitmap || !initialNotified) return;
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

  // Initial Act I window (preloads smoothly behind the entrance language curtain)
  for (let i = 0; i < initialWindow; i += stride) {
    const s = snapIdx(i);
    initialTargets.add(s);
    enqueue(s);
  }
  const initialExpected = initialTargets.size;
  if (onProgress) onProgress(0, initialExpected);
  pump();

  function prefetchAround(centerIdx) {
    if (destroyed) return;
    currentCenter = Math.max(0, Math.min(totalFrames - 1, centerIdx));
    lastPrefetchCenter = currentCenter;

    // Abort stale active fetches far from playhead (scaled by stride for low-bandwidth)
    for (const [k, handle] of inFlight.entries()) {
      if (k !== 0 && !initialTargets.has(k) && Math.abs(k - currentCenter) > maxWindowDist) {
        if (handle && typeof handle.abort === 'function') handle.abort();
        else releaseSource(handle);
        inFlight.delete(k);
      }
    }

    const remainingInitial = [];
    for (const k of initialTargets) {
      if (!cache.has(k) && !inFlight.has(k)) remainingInitial.push(k);
    }
    pendingQueue.length = 0;
    pendingSet.clear();

    enqueue(currentCenter, false);
    const lookAhead = mobileTier ? 8 : 16;
    const lookBack = mobileTier ? 4 : 8;
    for (let step = 1; step <= lookAhead; step++) enqueue(currentCenter + step * stride);
    for (let step = 1; step <= lookBack; step++) enqueue(currentCenter - step * stride);
    for (let i = 0; i < remainingInitial.length; i++) enqueue(remainingInitial[i]);
    pump();
  }

  function peekCached(idx) {
    const snapped = snapIdx(idx);
    const src = cache.get(snapped);
    if (!src) return null;
    const { w, h } = getSourceDims(src);
    return w > 0 && h > 0 ? { idx: snapped, src } : null;
  }

  function resolve(idx) {
    const clamped = Math.max(0, Math.min(totalFrames - 1, idx));
    const snapped = snapIdx(clamped);
    const exact = cache.get(snapped);
    if (clamped !== lastPrefetchCenter || (!exact && !inFlight.has(snapped) && !pendingSet.has(snapped) && !isInCooldown(snapped))) {
      prefetchAround(clamped);
    }
    if (exact) {
      const { w, h } = getSourceDims(exact);
      if (w > 0 && h > 0) {
        touchCache(snapped, exact);
        return { idx: snapped, src: exact };
      }
    }
    let bestIdx = -1;
    let bestDist = Infinity;
    for (const k of cache.keys()) {
      const d = Math.abs(k - clamped);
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

  return {
    resolve,
    peekCached,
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
    totalFrames = 72,
    texWidth = 1344,
    texHeight = 756,
    portraitPan = 0.14,
    frameUrl,
    onLoadProgress,
    onReadyCount,
    onFrameAvailable,
    onWakeNeeded,
  }
) {
  const mobileTier = isMobileGpuTier();
  const compactLaptop = !mobileTier && window.innerWidth <= 1600;
  const maxDpr = mobileTier ? 1.5 : (compactLaptop ? 1.25 : 1.5);
  const maxBackingDim = mobileTier ? 1280 : (compactLaptop ? 1600 : 1920);
  const maxBackingPixels = mobileTier ? 1280 * 960 : (compactLaptop ? 1600 * 1000 : 1920 * 1200);
  const maxDecodeWidth = mobileTier ? 1280 : (compactLaptop ? 1600 : 1920);
  const maxGpuTextures = mobileTier ? 6 : 16;
  const fragSrc = buildFragSrc();

  const fallbackTo2D = (targetCanvas) => createCanvas2DFallback(targetCanvas, stageEl, {
    totalFrames,
    texWidth,
    texHeight,
    maxDecodeWidth,
    frameUrl,
    maxDpr,
    maxBackingDim,
    maxBackingPixels,
    mobileTier,
    onLoadProgress,
    onReadyCount,
    onFrameAvailable,
  });

  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    powerPreference: 'default',
  });

  if (!gl) return fallbackTo2D(canvas);

  let prog = null;
  let seedTex = null;
  let boundTex = null;
  const texPool = new Map(); // frameIdx -> { tex, w, h } (LRU GPU texture cache -> 0ms micro-scrubs!)
  let lastRequestedIdx = 0;
  let uLoc = null;
  let texW = texWidth;
  let texH = texHeight;
  let contextLost = false;
  let active = true;

  function compile(type, src) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Laven GLSL compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function applyTexParams() {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }

  function initPipeline() {
    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return false;
    }
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error('Laven GLSL link error:', gl.getProgramInfoLog(p));
      gl.deleteProgram(p);
      return false;
    }

    prog = p;
    gl.useProgram(prog);
    uLoc = {
      frame: gl.getUniformLocation(prog, 'uFrame'),
      res: gl.getUniformLocation(prog, 'uResolution'),
      texSize: gl.getUniformLocation(prog, 'uTexSize'),
      pointer: gl.getUniformLocation(prog, 'uPointer'),
      time: gl.getUniformLocation(prog, 'uTime'),
      velocity: gl.getUniformLocation(prog, 'uVelocity'),
      progress: gl.getUniformLocation(prog, 'uProgress'),
      portal: gl.getUniformLocation(prog, 'uPortal'),
      frameNum: gl.getUniformLocation(prog, 'uFrameNum'),
      portraitPan: gl.getUniformLocation(prog, 'uPortraitPan'),
    };

    const seed = new Uint8Array([5, 5, 5, 255]);
    gl.activeTexture(gl.TEXTURE0);
    seedTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, seedTex);
    applyTexParams();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, seed);
    boundTex = seedTex;
    texPool.clear();

    gl.uniform1i(uLoc.frame, 0);
    gl.uniform2f(uLoc.res, canvas.width, canvas.height);
    gl.uniform2f(uLoc.texSize, texW, texH);
    gl.uniform1f(uLoc.portraitPan, portraitPan);
    gl.viewport(0, 0, canvas.width, canvas.height);
    return true;
  }

  if (!initPipeline()) {
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    return fallbackTo2D(fresh);
  }

  function bindEntry(entry) {
    if (boundTex !== entry.tex) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, entry.tex);
      boundTex = entry.tex;
    }
    if (texW !== entry.w || texH !== entry.h) {
      texW = entry.w;
      texH = entry.h;
      gl.uniform2f(uLoc.texSize, texW, texH);
    }
  }

  // Returns true if a GPU texSubImage2D upload was performed, false if served straight from VRAM pool
  function ensureTexture(idx, src, bindNow) {
    if (contextLost || !prog) return false;
    const existing = texPool.get(idx);
    if (existing) {
      texPool.delete(idx);
      texPool.set(idx, existing);
      if (bindNow) bindEntry(existing);
      return false;
    }

    const { w: iw, h: ih } = getSourceDims(src);
    if (iw <= 0 || ih <= 0) return false;

    let entry = null;
    if (texPool.size >= maxGpuTextures) {
      let evictKey = null;
      for (const k of texPool.keys()) {
        if (k !== lastRequestedIdx) {
          evictKey = k;
          break;
        }
      }
      if (evictKey !== null) {
        entry = texPool.get(evictKey);
        texPool.delete(evictKey);
      }
    }

    gl.activeTexture(gl.TEXTURE0);
    if (!entry || entry.w !== iw || entry.h !== ih) {
      if (entry && entry.tex) gl.deleteTexture(entry.tex);
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      applyTexParams();
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.SRGB8_ALPHA8, iw, ih);
      entry = { tex: t, w: iw, h: ih };
    } else {
      gl.bindTexture(gl.TEXTURE_2D, entry.tex);
    }
    boundTex = entry.tex;
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, src);
    texPool.set(idx, entry);
    if (bindNow) bindEntry(entry);
    return true;
  }

  function prewarmNeighbor(centerIdx) {
    if (contextLost || !prog) return;
    const candidates = [centerIdx + 1, centerIdx - 1, centerIdx + 2];
    for (let i = 0; i < candidates.length; i++) {
      const cIdx = candidates[i];
      if (cIdx < 0 || cIdx >= totalFrames || texPool.has(cIdx)) continue;
      const hit = loader.peekCached(cIdx);
      if (hit && !texPool.has(hit.idx)) {
        ensureTexture(hit.idx, hit.src, false);
        return; // At most ONE pre-warm upload per frame so 60fps pacing stays rock-solid
      }
    }
  }

  const loader = createFrameLoader({
    totalFrames,
    texWidth,
    texHeight,
    maxDecodeWidth,
    frameUrl,
    mobileTier,
    onFrameLoaded: (idx, src) => {
      if (idx === 0 && !texPool.has(0)) ensureTexture(0, src, true);
      if (onFrameAvailable) onFrameAvailable(idx);
    },
    onProgress: (loaded, expected) => {
      if (onLoadProgress) onLoadProgress(loaded, expected);
    },
    onInitialReady: (loaded, expected) => {
      if (onReadyCount) onReadyCount(loaded, expected);
    },
  });

  const stopResize = observeStageSize(stageEl, canvas, maxDpr, maxBackingDim, maxBackingPixels, (w, h, isInit) => {
    if (contextLost || !prog) return;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uLoc.res, w, h);
    if (!isInit && onFrameAvailable) onFrameAvailable(-1);
  });

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointerMove = (e) => {
    if (!active || e.pointerType === 'touch') return;
    pointer.tx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    pointer.ty = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    if (onWakeNeeded) onWakeNeeded();
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onContextLost = (e) => {
    e.preventDefault();
    contextLost = true;
    prog = null;
    seedTex = null;
    boundTex = null;
    texPool.clear();
    uLoc = null;
  };
  const onContextRestored = () => {
    const prevIdx = Math.max(0, lastRequestedIdx);
    if (!initPipeline()) return;
    contextLost = false;
    const res = loader.resolve(prevIdx);
    if (res) ensureTexture(res.idx, res.src, true);
    if (onFrameAvailable) onFrameAvailable(res ? res.idx : prevIdx);
  };
  canvas.addEventListener('webglcontextlost', onContextLost, false);
  canvas.addEventListener('webglcontextrestored', onContextRestored, false);

  let frameNum = 0;
  const startTime = performance.now();

  return {
    backend: 'webgl2',
    mobileTier,
    getCanvas() {
      return canvas;
    },
    setActive(flag) {
      active = !!flag;
    },
    isPointerSettled() {
      return Math.abs(pointer.tx - pointer.x) < 1e-3 && Math.abs(pointer.ty - pointer.y) < 1e-3;
    },
    render(progress, velocity, reducedMotion, portal = 0) {
      if (contextLost || !prog || !uLoc) return;
      if (!reducedMotion) {
        frameNum++;
        pointer.x += (pointer.tx - pointer.x) * 0.08;
        pointer.y += (pointer.ty - pointer.y) * 0.08;
      }

      const targetIdx = Math.round(Math.max(0, Math.min(totalFrames - 1, progress * (totalFrames - 1))));
      lastRequestedIdx = targetIdx;
      const res = loader.resolve(targetIdx);
      let didUpload = false;
      if (res) {
        didUpload = ensureTexture(res.idx, res.src, true);
      }

      const elapsed = reducedMotion ? 0 : (performance.now() - startTime) * 0.001;
      gl.uniform2f(uLoc.pointer, reducedMotion ? 0 : pointer.x, reducedMotion ? 0 : pointer.y);
      gl.uniform1f(uLoc.time, elapsed);
      gl.uniform1f(uLoc.velocity, reducedMotion ? 0 : velocity);
      gl.uniform1f(uLoc.progress, progress);
      gl.uniform1f(uLoc.portal, portal);
      gl.uniform1i(uLoc.frameNum, reducedMotion ? 0 : frameNum);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // Pre-upload 1 adjacent decoded frame into VRAM pool on non-upload ticks -> zero touchpad stall!
      if (!didUpload && res) {
        prewarmNeighbor(res.idx);
      }
    },
    destroy() {
      active = false;
      stopResize();
      loader.destroy();
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (!contextLost) {
        for (const entry of texPool.values()) {
          if (entry && entry.tex) gl.deleteTexture(entry.tex);
        }
        if (seedTex) gl.deleteTexture(seedTex);
        if (prog) gl.deleteProgram(prog);
      }
      texPool.clear();
      seedTex = null;
      boundTex = null;
      prog = null;
      uLoc = null;
    },
  };
}

function createCanvas2DFallback(
  canvas,
  stageEl,
  { totalFrames, texWidth, texHeight, maxDecodeWidth, frameUrl, maxDpr, maxBackingDim, maxBackingPixels, mobileTier, onLoadProgress, onReadyCount, onFrameAvailable }
) {
  const ctx = canvas.getContext('2d');
  let lastActualIdx = -1;
  let lastPortalQ = -1;

  const loader = createFrameLoader({
    totalFrames,
    texWidth,
    texHeight,
    maxDecodeWidth,
    frameUrl,
    mobileTier,
    onFrameLoaded: (idx) => {
      if (idx === 0) lastActualIdx = -1;
      if (onFrameAvailable) onFrameAvailable(idx);
    },
    onProgress: (loaded, expected) => {
      if (onLoadProgress) onLoadProgress(loaded, expected);
    },
    onInitialReady: (loaded, expected) => {
      if (onReadyCount) onReadyCount(loaded, expected);
    },
  });

  const stopResize = observeStageSize(stageEl, canvas, maxDpr || 1.5, maxBackingDim || 1920, maxBackingPixels || (1920 * 1200), (_w, _h, isInit) => {
    lastActualIdx = -1;
    if (!isInit && onFrameAvailable) onFrameAvailable(-1);
  });

  return {
    backend: 'canvas2d',
    mobileTier,
    getCanvas() {
      return canvas;
    },
    setActive() {},
    isPointerSettled() {
      return true;
    },
    render(progress, _velocity, _reducedMotion, portal = 0) {
      if (!ctx) return;
      const targetIdx = Math.round(Math.max(0, Math.min(totalFrames - 1, progress * (totalFrames - 1))));
      const res = loader.resolve(targetIdx);
      const portalQ = Math.round(Math.max(0, Math.min(1, portal)) * 100);
      if (!res || (res.idx === lastActualIdx && portalQ === lastPortalQ)) return;
      lastActualIdx = res.idx;
      lastPortalQ = portalQ;

      const cw = canvas.width;
      const ch = canvas.height;
      const { w: iw, h: ih } = getSourceDims(res.src);
      if (iw <= 0 || ih <= 0) return;
      const cover = cw / ch > 1.1;
      const s = cover ? Math.max(cw / iw, ch / ih) : Math.min(cw / iw, ch / ih);
      const dw = iw * s;
      const dh = ih * s;
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(res.src, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
      if (portalQ > 0) {
        const dim = Math.min(0.84, (portalQ / 100) * 0.84);
        ctx.fillStyle = `rgba(5, 5, 5, ${dim.toFixed(3)})`;
        ctx.fillRect(0, 0, cw, ch);
      }
    },
    destroy() {
      stopResize();
      loader.destroy();
    },
  };
}
