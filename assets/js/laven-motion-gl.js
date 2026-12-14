// LAVEN Studio — Full-Screen 60FPS WebGL2 GLSL ES 3.00 Cinema Engine
// Dual-texture hardware SRGB8_ALPHA8 ping-pong sub-frame linear interpolation,
// edge-to-edge cinema framing, scroll-velocity optical radial zoom blur & prism
// dispersion, cursor + scroll-synced specular light blade & perspective tilt,
// 3-layer volumetric bokeh embers, dive-through portal veil, ARRI 35mm grain,
// Khronos PBR Neutral rolloff, TPDF dithering, bounded loader & Canvas2D fallback.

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
  const blurTaps = mobileTier ? 2 : 4;
  const dustLayers = mobileTier ? 2 : 3;
  return `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uFrameA;    // Hardware SRGB8_ALPHA8 slot 0 (free GPU linear decode)
uniform sampler2D uFrameB;    // Hardware SRGB8_ALPHA8 slot 1 (ping-pong sub-frame blend)
uniform float uBlend;         // 0..1 linear-light crossfade between uFrameA and uFrameB
uniform vec2 uResolution;
uniform vec2 uTexSize;
uniform vec2 uPointer;        // normalized [-1, 1] smoothed pointer
uniform float uTime;
uniform float uVelocity;      // scroll velocity impulse
uniform float uProgress;      // 0..1 normalized film progress (for smart portrait pan & light sweep)
uniform float uPortal;        // 0..1 Act IV dive-through veil & bloom
uniform int uFrameNum;

vec3 sampleFilm(vec2 uv) {
    if (uBlend <= 0.002) return texture(uFrameA, uv).rgb;
    if (uBlend >= 0.998) return texture(uFrameB, uv).rgb;
    return mix(texture(uFrameA, uv).rgb, texture(uFrameB, uv).rgb, uBlend);
}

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

// Khronos PBR Neutral highlight compression (preserves Cycles AgX midtones & gold luster)
vec3 tonemapNeutral(vec3 c) {
    const float startCompression = 0.76;
    const float desaturation = 0.14;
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

// Full-bleed edge-to-edge cinema UV mapping:
// Landscape desktop: edge-to-edge fill with subtle header clearance;
// Portrait mobile: uncropped wide-safe framing positioned cleanly below the header,
// with dynamic horizontal centering on Act I so the LAVEN monolith sits dead-center.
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
    // Desktop: edge-to-edge cover with 5% breathing margin so OLED top bezels clear the 68px header
    // Mobile portrait: true full-width contain (0.96) so Act III shows all 3 deliverables uncropped,
    // zooming gracefully on Act I where the single LAVEN monolith is centered
    float mobileAct1Zoom = 1.0 - 0.30 * (1.0 - smoothstep(0.08, 0.26, uProgress));
    vec2 mobileScale = containScale * 0.98 * mobileAct1Zoom;
    vec2 desktopScale = coverScale * 1.05;
    vec2 scale = mix(mobileScale, desktopScale, isLandscape);

    vec2 centered = (uv - 0.5) * scale;

    // Gentle living cinema breathing + scroll-coupled dolly push + Act IV forward dive
    float breath = 1.0 - 0.005 * sin(uTime * 0.45);
    float velZoom = 1.0 - clamp(abs(uVelocity) * 0.032, 0.0, 0.044);
    float portalZoom = 1.0 - uPortal * 0.13;
    centered *= breath * velZoom * portalZoom;

    // Subtle pointer perspective keystone + parallax pan
    float persp = 1.0 + centered.x * uPointer.x * 0.030 - centered.y * uPointer.y * 0.024;
    centered *= persp;
    centered += vec2(-uPointer.x * 0.012, uPointer.y * 0.009);

    // Desktop subtle downward shift clears floating header; portrait mobile lifts artwork cleanly
    // right under the 68px header and centers Act I's right-offset monolith horizontally!
    float portraitAct1Pan = (1.0 - isLandscape) * (1.0 - smoothstep(0.08, 0.26, uProgress)) * 0.19;
    float verticalOffset = mix(-0.18, 0.024, isLandscape);
    centered.x += portraitAct1Pan;
    centered.y += verticalOffset;

    vec2 mapped = centered + 0.5;
    mapped.y = 1.0 - mapped.y;

    vec2 edge = step(vec2(0.0), mapped) * step(mapped, vec2(1.0));
    inBounds = edge.x * edge.y;
    return clamp(mapped, 0.0, 1.0);
}

// 3-layer volumetric floating bokeh embers (warm candlelight & champagne gold)
vec3 bokehEmberLayer(vec2 aspectUv, float density, float speed, float layerSeed, float blurSize, vec2 parallaxShift) {
    vec2 p = aspectUv * density + parallaxShift;
    p.y -= uTime * speed;
    p.x += sin(uTime * 0.24 + layerSeed) * 0.22;

    vec2 cell = floor(p);
    vec2 f = fract(p) - 0.5;
    vec3 acc = vec3(0.0);

    for (int oy = -1; oy <= 1; oy++) {
        for (int ox = -1; ox <= 1; ox++) {
            vec2 nb = cell + vec2(float(ox), float(oy));
            vec3 h = hash33(vec3(nb, layerSeed));
            if (h.z < 0.70) continue;

            vec2 jitter = (h.xy - 0.5) * 0.72;
            jitter.x += sin(uTime * (0.42 + h.z * 0.55) + h.x * 6.2831) * 0.09;
            jitter.y += cos(uTime * (0.34 + h.y * 0.45) + h.y * 6.2831) * 0.07;

            vec2 d = f - (vec2(float(ox), float(oy)) + jitter);
            float r = length(d);
            float rad = mix(0.032, 0.105, h.x) * blurSize;
            float disk = smoothstep(rad, rad * 0.12, r);
            float twinkle = 0.50 + 0.50 * sin(uTime * (1.1 + h.y * 2.2) + h.x * 24.0);
            vec3 tint = mix(vec3(1.0, 0.78, 0.44), vec3(1.0, 0.95, 0.84), h.y);
            acc += tint * disk * twinkle * (0.048 / blurSize);
        }
    }
    return acc;
}

void main() {
    vec2 aspectUv = (2.0 * gl_FragCoord.xy - uResolution) / max(uResolution.y, 1.0);
    float inBounds = 0.0;
    vec2 sampleUv = mapCinemaUv(vUv, inBounds);

    const vec3 obsidianVoid = vec3(0.0018, 0.0016, 0.0014);
    vec3 col = obsidianVoid;

    if (inBounds > 0.5) {
        vec2 fromCenter = sampleUv - 0.5;
        float dist = length(fromCenter);
        float velMag = clamp(abs(uVelocity), 0.0, 1.5);

        // Scroll-velocity optical radial zoom blur + edge prism dispersion
        if (velMag > 0.025) {
            vec3 acc = sampleFilm(sampleUv);
            float wSum = 1.0;
            float blurAmt = velMag * 0.022;
            for (int i = 1; i <= ${blurTaps}; i++) {
                float fi = float(i) / float(${blurTaps});
                float w = 1.0 - fi * 0.55;
                vec2 stepUv = fromCenter * fi * blurAmt;
                acc += sampleFilm(clamp(sampleUv - stepUv, 0.0, 1.0)) * w;
                wSum += w;
            }
            col = acc / wSum;

            // Velocity-amplified RGB optical dispersion near lens periphery
            vec2 caShift = fromCenter * (0.0022 + velMag * 0.0062) * smoothstep(0.18, 0.72, dist);
            float rCh = sampleFilm(clamp(sampleUv + caShift, 0.0, 1.0)).r;
            float bCh = sampleFilm(clamp(sampleUv - caShift, 0.0, 1.0)).b;
            col = vec3(mix(col.r, rCh, 0.65), col.g, mix(col.b, bCh, 0.65));
        } else {
            vec3 base = sampleFilm(sampleUv);
            float edgeFactor = smoothstep(0.38, 0.76, dist);
            if (edgeFactor > 0.001) {
                vec2 caShift = fromCenter * edgeFactor * 0.0016;
                float rCh = sampleFilm(clamp(sampleUv + caShift, 0.0, 1.0)).r;
                float bCh = sampleFilm(clamp(sampleUv - caShift, 0.0, 1.0)).b;
                col = vec3(mix(base.r, rCh, 0.5), base.g, mix(base.b, bCh, 0.5));
            } else {
                col = base;
            }
        }

        // Selective horizontal anamorphic champagne-gold flare on metallic highlights
        vec3 streak = vec3(0.0);
        const float weights[5] = float[5](0.26, 0.21, 0.14, 0.08, 0.04);
        for (int i = 1; i <= ${streakTaps}; i++) {
            float off = float(i) * (5.5 / max(uTexSize.x, 1.0));
            vec3 sL = sampleFilm(clamp(sampleUv - vec2(off, 0.0), 0.0, 1.0));
            vec3 sR = sampleFilm(clamp(sampleUv + vec2(off, 0.0), 0.0, 1.0));
            streak += (max(sL - vec3(0.86), 0.0) + max(sR - vec3(0.86), 0.0)) * weights[i - 1];
        }
        col += streak * vec3(1.10, 0.90, 0.60) * (0.14 + uPortal * 0.18);
    }

    // Feathered boundary melt into pure midnight obsidian (seamless on portrait viewports)
    vec2 uvDist = min(sampleUv, 1.0 - sampleUv);
    float frameFeather = smoothstep(0.0, 0.024, uvDist.x) * smoothstep(0.0, 0.032, uvDist.y) * inBounds;
    col = mix(obsidianVoid, col, frameFeather);

    // Real-time cursor + scroll-coupled sanctuary god ray & grazing champagne sheen
    float scrollSweep = sin(uProgress * 6.28318) * 0.26;
    vec2 lightPos = vec2(0.22 + uPointer.x * 0.34 + scrollSweep * 0.65, 0.56 - uPointer.y * 0.18);
    float lightDist = length((aspectUv - lightPos) * vec2(0.70, 1.15));
    float halo = exp(-lightDist * 2.15) * 0.036;

    float beamAxis = dot(aspectUv - vec2(-0.08, 0.92), normalize(vec2(0.42, -0.91)));
    float beamPerp = abs(dot(aspectUv - vec2(0.12 + uPointer.x * 0.22 + scrollSweep * 0.5, 0.92), normalize(vec2(0.91, 0.42))));
    float godRay = clamp(beamAxis, 0.0, 1.6) * exp(-beamPerp * 2.4) * 0.022;

    // Secondary specular sheen reacting to both pointer movement and scroll scrub
    float sweepAnchor = uPointer.x * 0.72 + scrollSweep * 1.15;
    float sweepLine = exp(-abs(aspectUv.x - sweepAnchor - aspectUv.y * 0.35) * 4.5);
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col += vec3(1.0, 0.84, 0.56) * (halo + godRay + sweepLine * smoothstep(0.10, 0.55, lum) * 0.038);

    // 3-layer depth-sorted bokeh embers rising through the dark sanctuary light
    vec3 dust = vec3(0.0);
    dust += bokehEmberLayer(aspectUv, 3.0, 0.044, 29.0, 1.15, uPointer * 0.12);
    dust += bokehEmberLayer(aspectUv, 1.6, 0.070, 53.0, 1.90, uPointer * 0.24);
    ${dustLayers >= 3 ? `
    dust += bokehEmberLayer(aspectUv, 4.6, 0.028, 11.0, 0.80, uPointer * 0.06);
    ` : ''}
    col += dust * (0.40 + 2.8 * (halo + godRay));

    // Restrained cinema lens vignette + bottom velvet melt into dark atelier
    float vig = 1.0 - 0.22 * smoothstep(0.58, 1.65, length(aspectUv * vec2(0.76, 1.0)));
    col *= vig;

    // Act IV dive-through velvet obsidian veil (ensures razor-sharp contrast behind centered CTA)
    col *= mix(1.0, 0.12, smoothstep(0.0, 0.72, uPortal));

    col = tonemapNeutral(col);
    col = linearToSrgb(col);

    // Subtle ARRI-style 35mm cinema micro-grain (tactile luxury texture in dark shadows)
    vec3 grain = (hash33(vec3(gl_FragCoord.xy, float(uFrameNum & 511))) - 0.5) * 0.012;
    col += grain * (1.0 - 0.5 * smoothstep(0.4, 0.9, dot(col, vec3(0.333))));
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

// Bounded-concurrency priority frame loader (Frame 0 -> quarter milestones -> full 72 sequence)
function createFrameLoader({ totalFrames, frameUrl, onFrameLoaded, onProgress, onAllSettled }) {
  const images = new Array(totalFrames).fill(null);
  const stride = isLowBandwidthOrReduced() ? Math.max(1, Math.floor(totalFrames / 18)) : 1;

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
  [0.25, 0.5, 0.75, 1.0, 0.125, 0.375, 0.625, 0.875].forEach((f) => enqueue(Math.round(f * (totalFrames - 1))));
  for (let i = 0; i < totalFrames; i += stride) enqueue(i);
  enqueue(totalFrames - 1);

  const expectedCount = queue.length;
  let loadedCount = 0;
  let settledCount = 0;
  let active = 0;
  let destroyed = false;
  let readyNotified = false;
  const MAX_CONCURRENCY = 6;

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

export function createCyclesWebGLStage(canvas, stageEl, { totalFrames = 72, frameUrl, onLoadProgress, onReadyCount, onFrameAvailable }) {
  const mobileTier = isMobileGpuTier();
  const maxDpr = mobileTier ? 1.75 : 2;
  const fragSrc = buildFragSrc(mobileTier);

  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
  });

  if (!gl) {
    return createCanvas2DFallback(canvas, stageEl, { totalFrames, frameUrl, maxDpr, onLoadProgress, onReadyCount, onFrameAvailable });
  }

  let prog = null;
  const slots = [
    { unit: gl.TEXTURE0, tex: null, w: 0, h: 0, idx: -1 },
    { unit: gl.TEXTURE1, tex: null, w: 0, h: 0, idx: -1 },
  ];
  let uLoc = null;
  let texW = 1344;
  let texH = 756;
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
      frameA: gl.getUniformLocation(prog, 'uFrameA'),
      frameB: gl.getUniformLocation(prog, 'uFrameB'),
      blend: gl.getUniformLocation(prog, 'uBlend'),
      res: gl.getUniformLocation(prog, 'uResolution'),
      texSize: gl.getUniformLocation(prog, 'uTexSize'),
      pointer: gl.getUniformLocation(prog, 'uPointer'),
      time: gl.getUniformLocation(prog, 'uTime'),
      velocity: gl.getUniformLocation(prog, 'uVelocity'),
      progress: gl.getUniformLocation(prog, 'uProgress'),
      portal: gl.getUniformLocation(prog, 'uPortal'),
      frameNum: gl.getUniformLocation(prog, 'uFrameNum'),
    };

    const seedPixel = new Uint8Array([5, 5, 5, 255]);
    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      s.tex = gl.createTexture();
      gl.activeTexture(s.unit);
      gl.bindTexture(gl.TEXTURE_2D, s.tex);
      applyTexParams();
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, seedPixel);
      s.w = 0;
      s.h = 0;
      s.idx = -1;
    }

    gl.uniform1i(uLoc.frameA, 0);
    gl.uniform1i(uLoc.frameB, 1);
    gl.uniform1f(uLoc.blend, 0);
    gl.uniform2f(uLoc.res, canvas.width, canvas.height);
    gl.uniform2f(uLoc.texSize, texW, texH);
    gl.viewport(0, 0, canvas.width, canvas.height);
    return true;
  }

  if (!initPipeline()) {
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    return createCanvas2DFallback(fresh, stageEl, { totalFrames, frameUrl, maxDpr, onLoadProgress, onReadyCount, onFrameAvailable });
  }

  function uploadToSlot(slot, idx, img) {
    if (contextLost || !slot.tex) return;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    if (iw <= 0 || ih <= 0) return;

    gl.activeTexture(slot.unit);
    gl.bindTexture(gl.TEXTURE_2D, slot.tex);
    if (slot.w !== iw || slot.h !== ih) {
      gl.deleteTexture(slot.tex);
      slot.tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, slot.tex);
      applyTexParams();
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.SRGB8_ALPHA8, iw, ih);
      slot.w = iw;
      slot.h = ih;
      if (texW !== iw || texH !== ih) {
        texW = iw;
        texH = ih;
        gl.uniform2f(uLoc.texSize, texW, texH);
      }
    }
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, img);
    slot.idx = idx;
  }

  let motionEnergy = 0;

  function syncFilmPair(progress, velocity) {
    const clampedP = Math.max(0, Math.min(1, progress));
    const fPos = clampedP * (totalFrames - 1);
    const idxA = Math.floor(fPos);
    const idxB = Math.min(totalFrames - 1, idxA + 1);
    const rawFrac = fPos - idxA;

    // Velocity-gated sub-frame blending:
    // Butter-smooth linear optical crossfade while scrolling; smoothly settles onto
    // the exact nearest razor-sharp Cycles frame when paused (zero double-text ghosting!).
    const targetMotion = Math.min(1, Math.abs(velocity) / 0.14);
    motionEnergy += (targetMotion - motionEnergy) * (targetMotion > motionEnergy ? 0.35 : 0.10);
    const halfWidth = 0.012 + 0.448 * motionEnergy;
    const loEdge = 0.5 - halfWidth;
    const t = Math.max(0, Math.min(1, (rawFrac - loEdge) / Math.max(0.001, halfWidth * 2)));
    const smoothFrac = t * t * (3 - 2 * t);

    const resA = loader.resolve(idxA);
    if (!resA) return 0;
    const resB = idxB !== idxA ? loader.resolve(idxB) : resA;

    // Single-frame fast path (boundaries, settled crisp frame, or neighbor still streaming)
    if (!resB || resB.idx === resA.idx || smoothFrac <= 0.002) {
      if (slots[0].idx === resA.idx) return 0;
      if (slots[1].idx === resA.idx) return 1;
      uploadToSlot(slots[0], resA.idx, resA.img);
      return 0;
    }
    if (smoothFrac >= 0.998) {
      if (slots[0].idx === resB.idx) return 0;
      if (slots[1].idx === resB.idx) return 1;
      uploadToSlot(slots[0], resB.idx, resB.img);
      return 0;
    }

    // Dual-texture ping-pong caching: avoids re-uploading the surviving frame across boundaries
    if (slots[0].idx === resA.idx && slots[1].idx === resB.idx) {
      return smoothFrac;
    }
    if (slots[1].idx === resA.idx && slots[0].idx === resB.idx) {
      return 1 - smoothFrac;
    }
    if (slots[1].idx === resA.idx) {
      uploadToSlot(slots[0], resB.idx, resB.img);
      return 1 - smoothFrac;
    }
    if (slots[0].idx === resB.idx) {
      uploadToSlot(slots[1], resA.idx, resA.img);
      return 1 - smoothFrac;
    }
    if (slots[0].idx !== resA.idx) uploadToSlot(slots[0], resA.idx, resA.img);
    if (slots[1].idx !== resB.idx) uploadToSlot(slots[1], resB.idx, resB.img);
    return smoothFrac;
  }

  const loader = createFrameLoader({
    totalFrames,
    frameUrl,
    onFrameLoaded: (idx, img) => {
      if (idx === 0 && slots[0].idx === -1) uploadToSlot(slots[0], 0, img);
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
    const prevIdx = Math.max(0, slots[0].idx);
    if (initPipeline()) {
      const res = loader.resolve(prevIdx);
      if (res) uploadToSlot(slots[0], res.idx, res.img);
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
    render(progress, velocity, reducedMotion, portal = 0) {
      if (contextLost || !prog) return;
      if (!reducedMotion) {
        frameNum++;
        pointer.x += (pointer.tx - pointer.x) * 0.055;
        pointer.y += (pointer.ty - pointer.y) * 0.055;
      }

      const blend = reducedMotion
        ? (() => {
            const idx = Math.round(Math.max(0, Math.min(totalFrames - 1, progress * (totalFrames - 1))));
            const res = loader.resolve(idx);
            if (res && slots[0].idx !== res.idx) uploadToSlot(slots[0], res.idx, res.img);
            return 0;
          })()
        : syncFilmPair(progress, velocity);

      const elapsed = reducedMotion ? 0 : (performance.now() - startTime) * 0.001;
      gl.uniform1f(uLoc.blend, blend);
      gl.uniform2f(uLoc.pointer, reducedMotion ? 0 : pointer.x, reducedMotion ? 0 : pointer.y);
      gl.uniform1f(uLoc.time, elapsed);
      gl.uniform1f(uLoc.velocity, reducedMotion ? 0 : velocity);
      gl.uniform1f(uLoc.progress, progress);
      gl.uniform1f(uLoc.portal, portal);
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
        for (let i = 0; i < slots.length; i++) {
          if (slots[i].tex) gl.deleteTexture(slots[i].tex);
        }
        if (prog) gl.deleteProgram(prog);
      }
      slots[0].tex = null;
      slots[1].tex = null;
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
      const cover = cw / ch > 1.1;
      const s = cover ? Math.max(cw / iw, ch / ih) : Math.min(cw / iw, ch / ih);
      const dw = iw * s;
      const dh = ih * s;
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(res.img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
    },
    destroy() {
      stopResize();
      loader.destroy();
    },
  };
}
