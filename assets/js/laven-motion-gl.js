// LAVEN Studio — WebGL2 GLSL ES 3.00 Real-Time Cinema Compositor & Volumetric VFX Engine
// Combines 64 raytraced Blender Cycles CUDA frames with sub-frame interpolation,
// selective anamorphic specular bloom, cursor-tracked volumetric studio light,
// 3-depth PCG-hashed bokeh dust motes, Khronos PBR Neutral highlight rolloff, and TPDF dithering.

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

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uFrameA;
uniform sampler2D uFrameB;
uniform float uBlend;
uniform vec2 uResolution;
uniform vec2 uTexSize;
uniform vec2 uPointer;      // normalized [-1, 1]
uniform float uTime;
uniform float uScroll;      // [0, 1]
uniform float uVelocity;    // scroll velocity impulse
uniform int uFrameNum;

// --- Verified Jarzynski & Olano PCG Integer Hashes (shader-art-coding/glsl/hash.glsl) ---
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

// --- Exact sRGB <-> Linear EOTF / OETF ---
vec3 srgbToLinear(vec3 c) {
    vec3 lo = c / 12.92;
    vec3 hi = pow(max((c + 0.055) / 1.055, 0.0), vec3(2.4));
    return mix(lo, hi, step(vec3(0.04045), c));
}

vec3 linearToSrgb(vec3 c) {
    c = clamp(c, 0.0, 1.0);
    vec3 lo = c * 12.92;
    vec3 hi = 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), c));
}

// --- Khronos PBR Neutral Highlight Compression (preserves Cycles AgX midtones) ---
vec3 tonemapNeutral(vec3 c) {
    const float startCompression = 0.78;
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

// --- Triangular-PDF +-1 LSB Dither (eliminates 8-bit dark obsidian banding) ---
vec3 ditherTPDF(vec2 fragCoord, int frame) {
    vec3 a = hash33(vec3(fragCoord, float(frame & 1023)));
    vec3 b = hash33(vec3(fragCoord + vec2(37.0, 17.0), float((frame + 511) & 1023)));
    return (a - b) * (1.0 / 255.0);
}

// Compute letterbox-free contain UV with subtle pointer micro-perspective + velocity breath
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

    // Subtle pointer perspective parallax + scroll velocity optical breath + 0.94 framing margin
    float zoom = (1.0 / 0.95) * (1.0 - clamp(abs(uVelocity) * 0.018, 0.0, 0.016));
    centered *= zoom;
    centered += vec2(-uPointer.x, uPointer.y) * 0.009;

    vec2 mapped = centered + 0.5;
    // Flip Y for WebGL image coordinate convention
    mapped.y = 1.0 - mapped.y;

    vec2 edge = step(vec2(0.0), mapped) * step(mapped, vec2(1.0));
    inBounds = edge.x * edge.y;
    return clamp(mapped, 0.0, 1.0);
}

vec3 sampleBlendedLinear(vec2 uv) {
    vec3 a = texture(uFrameA, uv).rgb;
    vec3 b = texture(uFrameB, uv).rgb;
    return srgbToLinear(mix(a, b, uBlend));
}

// 3-Depth Procedural Atmospheric Gold Bokeh Dust Motes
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
            if (h.z < 0.72) continue; // sparse, restrained luxury motes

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

    // Subtle edge-only optical chromatic dispersion (outer 12% of frame)
    vec2 fromCenter = sampleUv - 0.5;
    float edgeFactor = smoothstep(0.32, 0.72, length(fromCenter));
    vec2 caShift = fromCenter * edgeFactor * 0.0022;

    vec3 col = vec3(0.0028, 0.0024, 0.0021); // deep linear obsidian studio surround
    if (inBounds > 0.5) {
        vec3 base = sampleBlendedLinear(sampleUv);
        float rCh = sampleBlendedLinear(clamp(sampleUv + caShift, 0.0, 1.0)).r;
        float bCh = sampleBlendedLinear(clamp(sampleUv - caShift, 0.0, 1.0)).b;
        col = vec3(mix(base.r, rCh, 0.65), base.g, mix(base.b, bCh, 0.65));

        // Selective horizontal anamorphic specular streak on gold foil & bright glass glints
        vec3 streak = vec3(0.0);
        float weights[5] = float[5](0.26, 0.21, 0.14, 0.08, 0.04);
        for (int i = 1; i <= 5; i++) {
            float off = float(i) * (6.0 / max(uTexSize.x, 1.0));
            vec3 sL = sampleBlendedLinear(clamp(sampleUv - vec2(off, 0.0), 0.0, 1.0));
            vec3 sR = sampleBlendedLinear(clamp(sampleUv + vec2(off, 0.0), 0.0, 1.0));
            vec3 hiL = max(sL - vec3(0.76), 0.0);
            vec3 hiR = max(sR - vec3(0.76), 0.0);
            streak += (hiL + hiR) * weights[i - 1];
        }
        col += streak * vec3(1.12, 0.92, 0.62) * 0.24;
    }

    // Soft feathered seamless edge blend into obsidian surround when aspect differs
    vec2 uvDist = min(sampleUv, 1.0 - sampleUv);
    float frameFeather = smoothstep(0.0, 0.025, uvDist.x) * smoothstep(0.0, 0.02, uvDist.y) * inBounds;
    col = mix(vec3(0.0025, 0.0021, 0.0019), col, frameFeather);

    // Motivated volumetric warm studio top-right rim shaft + cursor-reactive glow
    vec2 lightPos = vec2(0.18 + uPointer.x * 0.35, 0.52 - uPointer.y * 0.18);
    float lightDist = length((aspectUv - lightPos) * vec2(0.68, 1.15));
    float shaft = exp(-lightDist * 2.1) * 0.052;
    // Diagonal subtle architectural gobo beam
    float beamAngle = dot(aspectUv - vec2(0.0, 0.8), normalize(vec2(0.45, -0.89)));
    float beamSpread = exp(-abs(dot(aspectUv - vec2(0.1 + uPointer.x * 0.18, 0.85), normalize(vec2(0.89, 0.45)))) * 2.4);
    float volumetric = clamp(beamAngle, 0.0, 1.4) * beamSpread * 0.022;
    col += vec3(0.95, 0.76, 0.48) * (shaft + volumetric);

    // 3-Depth Atmospheric Floating Gold Dust Motes (far / mid / near parallax)
    vec3 dust = vec3(0.0);
    dust += bokehDustLayer(aspectUv, 4.2, 0.032, 11.0, 0.85, uPointer * 0.06);
    dust += bokehDustLayer(aspectUv, 2.7, 0.052, 29.0, 1.25, uPointer * 0.14);
    dust += bokehDustLayer(aspectUv, 1.6, 0.078, 53.0, 1.95, uPointer * 0.24);
    // Modulate dust brightness gently by the volumetric studio light cone so motes catch light realistically
    col += dust * (0.45 + 2.6 * (shaft + volumetric));

    // Subtle cinema lens vignette
    float vig = 1.0 - 0.24 * smoothstep(0.55, 1.65, length(aspectUv * vec2(0.75, 1.0)));
    col *= vig;

    // Highlight compression -> linearToSrgb -> PCG TPDF Dither
    col = tonemapNeutral(col);
    col = linearToSrgb(col);
    col += ditherTPDF(gl_FragCoord.xy, uFrameNum);

    fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function createCyclesWebGLStage(canvas, stageEl, { totalFrames = 64, frameUrl, onReadyCount }) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) {
    return createCanvas2DFallback(canvas, stageEl, { totalFrames, frameUrl, onReadyCount });
  }

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Laven GLSL compile error:', gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) {
    return createCanvas2DFallback(canvas, stageEl, { totalFrames, frameUrl, onReadyCount });
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error('Laven GLSL link error:', gl.getProgramInfoLog(prog));
    return createCanvas2DFallback(canvas, stageEl, { totalFrames, frameUrl, onReadyCount });
  }
  gl.useProgram(prog);

  const uLoc = {
    frameA: gl.getUniformLocation(prog, 'uFrameA'),
    frameB: gl.getUniformLocation(prog, 'uFrameB'),
    blend: gl.getUniformLocation(prog, 'uBlend'),
    res: gl.getUniformLocation(prog, 'uResolution'),
    texSize: gl.getUniformLocation(prog, 'uTexSize'),
    pointer: gl.getUniformLocation(prog, 'uPointer'),
    time: gl.getUniformLocation(prog, 'uTime'),
    scroll: gl.getUniformLocation(prog, 'uScroll'),
    velocity: gl.getUniformLocation(prog, 'uVelocity'),
    frameNum: gl.getUniformLocation(prog, 'uFrameNum'),
  };

  function makeTex(unit) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // 1x1 obsidian placeholder until frame 0 loads
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([8, 7, 6, 255]));
    return tex;
  }

  const texA = makeTex(0);
  const texB = makeTex(1);
  gl.uniform1i(uLoc.frameA, 0);
  gl.uniform1i(uLoc.frameB, 1);

  const images = new Array(totalFrames);
  let loaded = 0;
  let uploadedA = -1;
  let texW = 1280, texH = 720;
  let frame0Uploaded = false;

  function uploadFrameImmediate(idx, img) {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texA);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    uploadedA = idx;
    if (idx === 0) frame0Uploaded = true;
  }

  function loadIdx(i) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      loaded++;
      if (img.naturalWidth > 0) { texW = img.naturalWidth; texH = img.naturalHeight; }
      if (i === 0 && uploadedA === -1) {
        uploadFrameImmediate(0, img);
      }
      if (onReadyCount && frame0Uploaded) onReadyCount(loaded, totalFrames);
    };
    img.src = frameUrl(i);
    images[i] = img;
  }
  loadIdx(0);
  [31, 63, 15, 47].forEach(loadIdx);
  for (let i = 1; i < totalFrames; i++) {
    if (!images[i]) loadIdx(i);
  }

  function resolveLoadedImage(idx) {
    const im = images[idx];
    if (im && im.complete && im.naturalWidth > 0) return { idx, img: im };
    // Nearest already-loaded fallback so scrubbing never blanks
    for (let step = 1; step < totalFrames; step++) {
      if (idx - step >= 0 && images[idx - step]?.complete && images[idx - step].naturalWidth > 0) {
        return { idx: idx - step, img: images[idx - step] };
      }
      if (idx + step < totalFrames && images[idx + step]?.complete && images[idx + step].naturalWidth > 0) {
        return { idx: idx + step, img: images[idx + step] };
      }
    }
    return null;
  }

  function resize() {
    const rect = stageEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }
  new ResizeObserver(resize).observe(stageEl);
  resize();

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.tx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    pointer.ty = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
  }, { passive: true });

  let frameNum = 0;
  const startTime = performance.now();

  return {
    backend: 'webgl2',
    render(progress, velocity, reducedMotion) {
      frameNum++;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const fFloat = Math.max(0, Math.min(totalFrames - 1, progress * (totalFrames - 1)));
      // Crisp nearest-frame selection eliminates double-exposure ghosting on sharp 2D UI text inside 3D plates
      const idxA = Math.round(fFloat);
      const resA = resolveLoadedImage(idxA);

      if (resA && resA.idx !== uploadedA) {
        uploadFrameImmediate(resA.idx, resA.img);
        if (onReadyCount && loaded === totalFrames) onReadyCount(loaded, totalFrames);
      }

      const elapsed = reducedMotion ? 0 : (performance.now() - startTime) * 0.001;
      gl.useProgram(prog);
      gl.uniform1f(uLoc.blend, 0.0);
      gl.uniform2f(uLoc.res, canvas.width, canvas.height);
      gl.uniform2f(uLoc.texSize, texW, texH);
      gl.uniform2f(uLoc.pointer, reducedMotion ? 0 : pointer.x, reducedMotion ? 0 : pointer.y);
      gl.uniform1f(uLoc.time, elapsed);
      gl.uniform1f(uLoc.scroll, progress);
      gl.uniform1f(uLoc.velocity, reducedMotion ? 0 : velocity);
      gl.uniform1i(uLoc.frameNum, frameNum);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

function createCanvas2DFallback(canvas, stageEl, { totalFrames, frameUrl, onReadyCount }) {
  const ctx = canvas.getContext('2d');
  const images = new Array(totalFrames);
  let loaded = 0;
  let lastIdx = -1;
  for (let i = 0; i < totalFrames; i++) {
    const img = new Image();
    img.onload = () => { loaded++; if (onReadyCount) onReadyCount(loaded, totalFrames); };
    img.src = frameUrl(i);
    images[i] = img;
  }
  function resize() {
    const r = stageEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(r.width * dpr));
    canvas.height = Math.max(1, Math.floor(r.height * dpr));
    lastIdx = -1;
  }
  new ResizeObserver(resize).observe(stageEl);
  resize();
  return {
    backend: 'canvas2d',
    render(progress) {
      const idx = Math.min(totalFrames - 1, Math.max(0, Math.round(progress * (totalFrames - 1))));
      const img = images[idx]?.complete && images[idx].naturalWidth > 0 ? images[idx] : images[0];
      if (!img || !img.complete || img.naturalWidth === 0 || idx === lastIdx) return;
      lastIdx = idx;
      const cw = canvas.width, ch = canvas.height;
      const s = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      ctx.fillStyle = '#050404';
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
    },
  };
}
