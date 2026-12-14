// LAVEN Studio — WebGL2 GLSL ES 3.00 Cinema Compositor & Atmospheric VFX Engine
// Hardware SRGB8_ALPHA8 single-texture pipeline, selective anamorphic specular bloom,
// cursor-reactive volumetric light shaft, PCG-hashed bokeh dust motes,
// Khronos PBR Neutral highlight compression, TPDF dithering, bounded 4G loader,
// context-loss recovery, and safe Canvas2D fallback.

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

function buildFragSrc(mobileTier) {
  const streakTaps = mobileTier ? 2 : 5;
  const dustLayers = mobileTier ? 1 : 3;
  return `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uFrame;     // Hardware SRGB8_ALPHA8 (free linear decode in sampler)
uniform vec2 uResolution;
uniform vec2 uTexSize;
uniform vec2 uPointer;        // normalized [-1, 1]
uniform float uTime;
uniform float uVelocity;      // scroll velocity impulse
uniform int uFrameNum;

// Verified Jarzynski & Olano PCG 3D integer hash (bit-exact across GPUs)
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

// Exact Linear -> sRGB OETF
vec3 linearToSrgb(vec3 c) {
    c = clamp(c, 0.0, 1.0);
    vec3 lo = c * 12.92;
    vec3 hi = 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), c));
}

// Khronos PBR Neutral highlight compression (tames specular glare while preserving AgX midtones)
vec3 tonemapNeutral(vec3 c) {
    const float startCompression = 0.72;
    const float desaturation = 0.16;
    c = max(c, 0.0);
    float x = min(c.r, min(c.g, c.b));
    float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
    c -= offset;
    float peak = max(c.r, max(c.g, c.b));
    if (peak < startCompression) return c;
    const float d = 1.0 - startCompression;
    float newPeak = 1.0 - d * d / (peak + d - startCompression);
    c *= newPeak / peak;
    float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
    return mix(c, vec3(newPeak), g);
}

// Triangular-PDF +-1 LSB dither (eliminates 8-bit dark obsidian banding)
vec3 ditherTPDF(vec2 fragCoord, int frame) {
    vec3 a = hash33(vec3(fragCoord, float(frame & 1023)));
    vec3 b = hash33(vec3(fragCoord + vec2(37.0, 17.0), float((frame + 511) & 1023)));
    return (a - b) * (1.0 / 255.0);
}

// Aspect-preserving framing: crisp contain on desktop, bolder fill on narrow mobile viewports
vec2 mapContainUv(vec2 uv, out float inBounds) {
    float canvasAspect = uResolution.x / max(uResolution.y, 1.0);
    float texAspect = uTexSize.x / max(uTexSize.y, 1.0);
    vec2 scale = vec2(1.0);
    if (canvasAspect > texAspect) {
        scale.x = canvasAspect / texAspect;
    } else {
        scale.y = texAspect / canvasAspect;
    }
    vec2 centered = (uv - 0.5) * scale;
    float baseFill = mix(1.08, 0.96, smoothstep(0.75, 1.35, canvasAspect));
    float zoom = (1.0 / baseFill) * (1.0 - clamp(abs(uVelocity) * 0.015, 0.0, 0.014));
    centered *= zoom;
    centered += vec2(-uPointer.x, uPointer.y) * 0.008;

    vec2 mapped = centered + 0.5;
    mapped.y = 1.0 - mapped.y;

    vec2 edge = step(vec2(0.0), mapped) * step(mapped, vec2(1.0));
    inBounds = edge.x * edge.y;
    return clamp(mapped, 0.0, 1.0);
}

// Procedural atmospheric bokeh dust motes
vec3 bokehDustLayer(vec2 aspectUv, float density, float speed, float layerSeed, float blurSize, vec2 parallaxShift) {
    vec2 p = aspectUv * density + parallaxShift;
    p.y -= uTime * speed;
    p.x += sin(uTime * 0.25 + layerSeed) * 0.18;

    vec2 cell = floor(p);
    vec2 f = fract(p) - 0.5;
    vec3 acc = vec3(0.0);

    for (int oy = -1; oy <= 1; oy++) {
        for (int ox = -1; ox <= 1; ox++) {
            vec2 nb = cell + vec2(float(ox), float(oy));
            vec3 h = hash33(vec3(nb, layerSeed));
            if (h.z < 0.72) continue;

            vec2 jitter = (h.xy - 0.5) * 0.68;
            jitter.x += sin(uTime * (0.45 + h.z * 0.5) + h.x * 6.2831) * 0.08;
            jitter.y += cos(uTime * (0.35 + h.y * 0.4) + h.y * 6.2831) * 0.06;

            vec2 d = f - (vec2(float(ox), float(oy)) + jitter);
            float r = length(d);
            float rad = mix(0.035, 0.095, h.x) * blurSize;
            float disk = smoothstep(rad, rad * 0.15, r);
            float twinkle = 0.55 + 0.45 * sin(uTime * (1.2 + h.y * 2.0) + h.x * 24.0);
            vec3 tint = mix(vec3(1.0, 0.84, 0.56), vec3(1.0, 0.96, 0.88), h.y);
            acc += tint * disk * twinkle * (0.042 / blurSize);
        }
    }
    return acc;
}

void main() {
    vec2 aspectUv = (2.0 * gl_FragCoord.xy - uResolution) / max(uResolution.y, 1.0);
    float inBounds = 0.0;
    vec2 sampleUv = mapContainUv(vUv, inBounds);

    // Warm Smoked Teak (#161412) linear studio surround (eliminates pitch-black void)
    const vec3 teakSurround = vec3(0.0080, 0.0070, 0.0060);
    vec3 col = teakSurround;
    if (inBounds > 0.5) {
        vec3 base = texture(uFrame, sampleUv).rgb;
        vec2 fromCenter = sampleUv - 0.5;
        float edgeFactor = smoothstep(0.36, 0.76, length(fromCenter));

        if (edgeFactor > 0.001) {
            vec2 caShift = fromCenter * edgeFactor * 0.0018;
            float rCh = texture(uFrame, clamp(sampleUv + caShift, 0.0, 1.0)).r;
            float bCh = texture(uFrame, clamp(sampleUv - caShift, 0.0, 1.0)).b;
            col = vec3(mix(base.r, rCh, 0.55), base.g, mix(base.b, bCh, 0.55));
        } else {
            col = base;
        }

        // Ultra-restrained specular bloom (0.90 threshold prevents glare streaks over plaque text)
        vec3 streak = vec3(0.0);
        const float weights[5] = float[5](0.26, 0.21, 0.14, 0.08, 0.04);
        for (int i = 1; i <= ${streakTaps}; i++) {
            float off = float(i) * (5.0 / max(uTexSize.x, 1.0));
            vec3 sL = texture(uFrame, clamp(sampleUv - vec2(off, 0.0), 0.0, 1.0)).rgb;
            vec3 sR = texture(uFrame, clamp(sampleUv + vec2(off, 0.0), 0.0, 1.0)).rgb;
            streak += (max(sL - vec3(0.90), 0.0) + max(sR - vec3(0.90), 0.0)) * weights[i - 1];
        }
        col += streak * vec3(1.04, 0.88, 0.64) * 0.08;
        // Soft shoulder compression on intense grazing reflections before rim light
        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        if (luma > 0.74) {
            float compressed = 0.74 + (luma - 0.74) / (1.0 + (luma - 0.74) * 1.4);
            col *= compressed / max(luma, 1e-4);
        }
        // Lift deepest Cycles black shadows subtly into Smoked Teak plinth floor
        col = max(col, teakSurround * 0.82);
    }

    // Feathered transition into Smoked Teak architectural surround
    vec2 uvDist = min(sampleUv, 1.0 - sampleUv);
    float frameFeather = smoothstep(0.0, 0.03, uvDist.x) * smoothstep(0.0, 0.025, uvDist.y) * inBounds;
    col = mix(teakSurround, col, frameFeather);

    // Subtle warm studio rim light (never washes out bright card text)
    vec2 lightPos = vec2(0.18 + uPointer.x * 0.28, 0.54 - uPointer.y * 0.14);
    float lightDist = length((aspectUv - lightPos) * vec2(0.74, 1.15));
    float shaft = exp(-lightDist * 2.4) * 0.018;
    float beamAngle = dot(aspectUv - vec2(0.0, 0.8), normalize(vec2(0.45, -0.89)));
    float beamSpread = exp(-abs(dot(aspectUv - vec2(0.1 + uPointer.x * 0.14, 0.85), normalize(vec2(0.89, 0.45)))) * 2.6);
    float volumetric = clamp(beamAngle, 0.0, 1.4) * beamSpread * 0.008;
    col += vec3(0.94, 0.77, 0.52) * (shaft + volumetric);

    // Floating atmospheric bokeh dust motes
    vec3 dust = vec3(0.0);
    dust += bokehDustLayer(aspectUv, 3.2, 0.042, 29.0, 1.15, uPointer * 0.10);
    ${dustLayers >= 3 ? `
    dust += bokehDustLayer(aspectUv, 4.4, 0.028, 11.0, 0.82, uPointer * 0.05);
    dust += bokehDustLayer(aspectUv, 1.7, 0.068, 53.0, 1.85, uPointer * 0.18);
    ` : ''}
    col += dust * (0.35 + 2.1 * (shaft + volumetric));

    // Gentle perimeter vignette preserving warm Smoked Teak tone
    float vig = 1.0 - 0.16 * smoothstep(0.62, 1.70, length(aspectUv * vec2(0.75, 1.0)));
    col *= vig;

    col = tonemapNeutral(col);
    col = linearToSrgb(col);
    col += ditherTPDF(gl_FragCoord.xy, uFrameNum);

    fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;
}

function isLowBandwidthOrReduced() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && (conn.saveData || conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g')) {
    return true;
  }
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isMobileGpuTier() {
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
  return coarse || lowCores || window.innerWidth <= 900;
}

// Shared bounded-concurrency frame loader (max 4 concurrent fetches, Lao 4G safe)
function createFrameLoader({ totalFrames, frameUrl, onFrameLoaded, onProgress, onAllSettled }) {
  const images = new Array(totalFrames).fill(null);
  const stride = isLowBandwidthOrReduced() ? Math.max(1, Math.floor(totalFrames / 16)) : 1;

  // Build priority-ordered load queue: Frame 0 -> 4 quarter milestones -> remaining strided frames
  const scheduled = new Set();
  const queue = [];
  const enqueue = (idx) => {
    const clamped = Math.max(0, Math.min(totalFrames - 1, idx));
    if (!scheduled.has(clamped)) {
      scheduled.add(clamped);
      queue.push(clamped);
    }
  };

  enqueue(0);
  [0.5, 1.0, 0.25, 0.75].forEach((f) => enqueue(Math.round(f * (totalFrames - 1))));
  for (let i = 0; i < totalFrames; i += stride) enqueue(i);
  enqueue(totalFrames - 1);

  const expectedCount = queue.length;
  let loadedCount = 0;
  let settledCount = 0;
  let active = 0;
  let destroyed = false;
  let readyNotified = false;
  const MAX_CONCURRENCY = 4;

  function checkSettled() {
    if (!readyNotified && settledCount >= expectedCount) {
      readyNotified = true;
      if (onAllSettled) onAllSettled(loadedCount, expectedCount);
    }
  }

  function pump() {
    while (!destroyed && active < MAX_CONCURRENCY && queue.length > 0) {
      const idx = queue.shift();
      active++;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        active--;
        loadedCount++;
        settledCount++;
        if (!destroyed && onFrameLoaded) onFrameLoaded(idx, img);
        if (!destroyed && onProgress) onProgress(loadedCount, expectedCount);
        checkSettled();
        pump();
      };
      img.onerror = () => {
        active--;
        settledCount++;
        images[idx] = null;
        if (!destroyed && onProgress) onProgress(loadedCount, expectedCount);
        checkSettled();
        pump();
      };
      images[idx] = img;
      img.src = frameUrl(idx);
    }
  }
  pump();

  function resolve(idx) {
    const clamped = Math.max(0, Math.min(totalFrames - 1, idx));
    const exact = images[clamped];
    if (exact && exact.complete && exact.naturalWidth > 0) {
      return { idx: clamped, img: exact };
    }
    for (let step = 1; step < totalFrames; step++) {
      if (clamped - step >= 0) {
        const lo = images[clamped - step];
        if (lo && lo.complete && lo.naturalWidth > 0) return { idx: clamped - step, img: lo };
      }
      if (clamped + step < totalFrames) {
        const hi = images[clamped + step];
        if (hi && hi.complete && hi.naturalWidth > 0) return { idx: clamped + step, img: hi };
      }
    }
    return null;
  }

  return {
    resolve,
    destroy() {
      destroyed = true;
      queue.length = 0;
      for (let i = 0; i < images.length; i++) {
        if (images[i]) {
          images[i].onload = null;
          images[i].onerror = null;
        }
        images[i] = null;
      }
    },
  };
}

function observeStageSize(stageEl, canvas, maxDpr, onResize) {
  function sync(isInit) {
    const rect = stageEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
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

export function createCyclesWebGLStage(canvas, stageEl, { totalFrames = 64, frameUrl, onLoadProgress, onReadyCount, onFrameAvailable }) {
  const mobileTier = isMobileGpuTier();
  const maxDpr = mobileTier ? 1.5 : 2;
  const fragSrc = buildFragSrc(mobileTier);

  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    powerPreference: 'default',
  });

  if (!gl) {
    return createCanvas2DFallback(canvas, stageEl, { totalFrames, frameUrl, maxDpr, onLoadProgress, onReadyCount, onFrameAvailable });
  }

  let prog = null;
  let tex = null;
  let texAllocatedW = 0;
  let texAllocatedH = 0;
  let uLoc = null;
  let uploadedIdx = -1;
  let texW = 1280;
  let texH = 720;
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
    // Shaders can be deleted immediately after link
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
      frameNum: gl.getUniformLocation(prog, 'uFrameNum'),
    };

    tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([22, 20, 18, 255]));
    texAllocatedW = 0;
    texAllocatedH = 0;
    uploadedIdx = -1;

    gl.uniform1i(uLoc.frame, 0);
    gl.uniform2f(uLoc.res, canvas.width, canvas.height);
    gl.uniform2f(uLoc.texSize, texW, texH);
    gl.viewport(0, 0, canvas.width, canvas.height);
    return true;
  }

  if (!initPipeline()) {
    // Canvas is permanently locked to webgl2 — replace node cleanly before creating 2D context
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    return createCanvas2DFallback(fresh, stageEl, { totalFrames, frameUrl, maxDpr, onLoadProgress, onReadyCount, onFrameAvailable });
  }

  function uploadFrame(idx, img) {
    if (contextLost || !tex) return;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    if (iw <= 0 || ih <= 0) return;

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (texAllocatedW !== iw || texAllocatedH !== ih) {
      // Re-create texture with immutable SRGB8_ALPHA8 storage once dimensions are known
      gl.deleteTexture(tex);
      tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.SRGB8_ALPHA8, iw, ih);
      texAllocatedW = iw;
      texAllocatedH = ih;
      texW = iw;
      texH = ih;
      gl.uniform2f(uLoc.texSize, texW, texH);
    }
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, img);
    uploadedIdx = idx;
  }

  const loader = createFrameLoader({
    totalFrames,
    frameUrl,
    onFrameLoaded: (idx, img) => {
      if (idx === 0 && uploadedIdx === -1) uploadFrame(0, img);
      if (onFrameAvailable) onFrameAvailable(idx);
    },
    onProgress: (loaded, expected) => {
      if (onLoadProgress) onLoadProgress(loaded, expected);
    },
    onAllSettled: (loaded, expected) => {
      if (onReadyCount) onReadyCount(loaded, expected);
    },
  });

  const stopResize = observeStageSize(stageEl, canvas, maxDpr, (w, h, isInit) => {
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
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onContextLost = (e) => {
    e.preventDefault();
    contextLost = true;
  };
  const onContextRestored = () => {
    contextLost = false;
    const prevIdx = Math.max(0, uploadedIdx);
    if (initPipeline()) {
      const res = loader.resolve(prevIdx);
      if (res) uploadFrame(res.idx, res.img);
      if (onFrameAvailable) onFrameAvailable(res ? res.idx : prevIdx);
    }
  };
  canvas.addEventListener('webglcontextlost', onContextLost, false);
  canvas.addEventListener('webglcontextrestored', onContextRestored, false);

  let frameNum = 0;
  const startTime = performance.now();

  return {
    backend: 'webgl2',
    setActive(flag) {
      active = !!flag;
    },
    render(progress, velocity, reducedMotion) {
      if (contextLost || !prog) return;
      if (!reducedMotion) {
        frameNum++;
        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;
      }

      const targetIdx = Math.round(Math.max(0, Math.min(totalFrames - 1, progress * (totalFrames - 1))));
      const res = loader.resolve(targetIdx);
      if (res && res.idx !== uploadedIdx) {
        uploadFrame(res.idx, res.img);
      }

      const elapsed = reducedMotion ? 0 : (performance.now() - startTime) * 0.001;
      gl.uniform2f(uLoc.pointer, reducedMotion ? 0 : pointer.x, reducedMotion ? 0 : pointer.y);
      gl.uniform1f(uLoc.time, elapsed);
      gl.uniform1f(uLoc.velocity, reducedMotion ? 0 : velocity);
      gl.uniform1i(uLoc.frameNum, reducedMotion ? 0 : frameNum);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      active = false;
      stopResize();
      loader.destroy();
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (!contextLost) {
        if (tex) gl.deleteTexture(tex);
        if (prog) gl.deleteProgram(prog);
      }
      tex = null;
      prog = null;
    },
  };
}

function createCanvas2DFallback(canvas, stageEl, { totalFrames, frameUrl, maxDpr, onLoadProgress, onReadyCount, onFrameAvailable }) {
  const ctx = canvas.getContext('2d');
  let lastActualIdx = -1;

  const loader = createFrameLoader({
    totalFrames,
    frameUrl,
    onFrameLoaded: (idx) => {
      if (idx === 0) lastActualIdx = -1;
      if (onFrameAvailable) onFrameAvailable(idx);
    },
    onProgress: (loaded, expected) => {
      if (onLoadProgress) onLoadProgress(loaded, expected);
    },
    onAllSettled: (loaded, expected) => {
      if (onReadyCount) onReadyCount(loaded, expected);
    },
  });

  const stopResize = observeStageSize(stageEl, canvas, maxDpr || 1.5, (_w, _h, isInit) => {
    lastActualIdx = -1;
    if (!isInit && onFrameAvailable) onFrameAvailable(-1);
  });

  return {
    backend: 'canvas2d',
    setActive() {},
    render(progress) {
      if (!ctx) return;
      const targetIdx = Math.round(Math.max(0, Math.min(totalFrames - 1, progress * (totalFrames - 1))));
      const res = loader.resolve(targetIdx);
      if (!res || res.idx === lastActualIdx) return;
      lastActualIdx = res.idx;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = res.img.naturalWidth;
      const ih = res.img.naturalHeight;
      const s = Math.min(cw / iw, ch / ih) * 0.95;
      const dw = iw * s;
      const dh = ih * s;
      ctx.fillStyle = '#161412';
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(res.img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
    },
    destroy() {
      stopResize();
      loader.destroy();
    },
  };
}
