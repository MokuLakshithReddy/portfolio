import * as THREE from 'three'

export const REGION_INDEX: Record<string, number> = {
  think: 0,
  build: 1,
  create: 2,
  learn: 3,
  experiment: 4,
}

export const REGION_COLORS = {
  think: new THREE.Color(0x67c3ff), // Bright ice blue (Frontal)
  build: new THREE.Color(0x387bff), // Electric blue (Left cortex)
  create: new THREE.Color(0xa78bfa), // Restrained violet (Right superior/parietal)
  learn: new THREE.Color(0xffb156), // Warm amber highlight (Posterior/junction)
  experiment: new THREE.Color(0x4ea3ff), // Cool deep blue (Cerebellum / Brainstem)
}

/**
 * Layer 0 shader: volumetric dark-matter cortical occlusion core.
 * Writes to the depth buffer (depthWrite: true) slightly inset inside the outer cortex
 * so far-side axons and neurons are naturally occluded, creating genuine 3D volume,
 * sculpted sulci shadows, and front-to-back anatomical depth separation.
 */
export function createCorticalCoreMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexColors: true,
    transparent: false,
    depthWrite: true,
    depthTest: true,
    side: THREE.FrontSide,
    uniforms: {
      uTime: { value: 0 },
      uFocusRegion: { value: -1 },
      uReveal: { value: 1 },
      uDissolve: { value: 0 },
    },
    vertexShader: /* glsl */ `
      attribute float aRegionId;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      varying float vCurvature;
      varying float vRegionId;

      void main() {
        vLocalPos = position;
        vCurvature = color.r;
        vRegionId = aRegionId;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uFocusRegion;
      uniform float uReveal;
      uniform float uDissolve;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      varying float vCurvature;
      varying float vRegionId;

      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewDir);

        // Three-point studio lighting in view space for real 3D sculptural form
        vec3 keyDir = normalize(vec3(-0.55, 0.72, 0.45));
        vec3 fillDir = normalize(vec3(0.65, -0.25, 0.55));
        float keyLight = max(dot(n, keyDir), 0.0);
        float fillLight = max(dot(n, fillDir), 0.0);
        float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.2);

        // Sulci crevices stay near-black (#010206); gyri ridges catch subtle deep cobalt
        float ridge = smoothstep(0.32, 0.85, vCurvature);
        float isFocused = (uFocusRegion >= -0.5)
          ? (1.0 - smoothstep(0.0, 0.5, abs(vRegionId - uFocusRegion)))
          : 0.0;

        vec3 sulcusCol = vec3(0.004, 0.008, 0.02);
        vec3 gyrusCol = vec3(0.024, 0.062, 0.145);
        vec3 col = mix(sulcusCol, gyrusCol, ridge * (0.45 + keyLight * 0.65));
        col += vec3(0.015, 0.045, 0.11) * fillLight * ridge;
        col += vec3(0.06, 0.18, 0.42) * fresnel * (0.55 + isFocused * 0.55);

        float revealDist = length(vLocalPos - vec3(-0.35, 0.1, -0.5));
        float revealMask = smoothstep(uReveal * 2.9, uReveal * 2.9 - 0.65, revealDist);
        float dissolveFade = 1.0 - smoothstep(0.05, 0.68, uDissolve);
        if (dissolveFade < 0.01) discard;

        gl_FragColor = vec4(col * revealMask * dissolveFade, dissolveFade);
      }
    `,
  })
}

/**
 * Layer 1 shader: translucent anatomical cortical shell highlighting real gyri ridges,
 * 3D studio specular micro-sheen, Fresnel rim contours, and regional color gradients.
 */
export function createCortexShellMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.FrontSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uHoverIntensity: { value: 0 },
      uFocusRegion: { value: -1 },
      uCursorLocal: { value: new THREE.Vector3(0, 0, 0) },
      uScrollFactor: { value: 0 },
      uReveal: { value: 1 },
      uDissolve: { value: 0 },
    },
    vertexShader: /* glsl */ `
      attribute float aRegionId;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      varying float vCurvature;
      varying float vRegionId;

      void main() {
        vLocalPos = position;
        vCurvature = color.r;
        vRegionId = aRegionId;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uHoverIntensity;
      uniform float uFocusRegion;
      uniform vec3 uCursorLocal;
      uniform float uReveal;
      uniform float uDissolve;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      varying float vCurvature;
      varying float vRegionId;

      vec3 paletteForRegion(float rid, vec3 pos) {
        vec3 thinkCol = vec3(0.32, 0.72, 1.0);
        vec3 buildCol = vec3(0.18, 0.45, 0.98);
        vec3 createCol = vec3(0.62, 0.42, 0.98);
        vec3 learnCol = vec3(1.0, 0.64, 0.24);
        vec3 expCol = vec3(0.24, 0.56, 0.95);

        vec3 base = buildCol;
        if (rid < 0.5) base = thinkCol;
        else if (rid < 1.5) base = buildCol;
        else if (rid < 2.5) base = mix(buildCol, createCol, 0.85);
        else if (rid < 3.5) base = mix(createCol, learnCol, 0.55);
        else base = expCol;

        // Soft anatomical regional warmth accents calibrated for left-lateral 3/4 view
        float violetSpot = smoothstep(0.95, 0.08, length(pos - vec3(-0.32, 0.34, 0.24)));
        float amberSpot = smoothstep(0.68, 0.05, length(pos - vec3(-0.22, -0.14, 0.42)));
        base = mix(base, createCol, violetSpot * 0.72);
        base = mix(base, learnCol, amberSpot * 0.85);
        return base;
      }

      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewDir);
        float ndotv = max(dot(n, v), 0.0);
        float fresnel = pow(1.0 - ndotv, 2.25);

        // Key-light specular micro-sheen on outer cortical gyri
        vec3 keyDir = normalize(vec3(-0.48, 0.75, 0.45));
        vec3 halfVec = normalize(keyDir + v);
        float spec = pow(max(dot(n, halfVec), 0.0), 28.0);
        float gyrus = smoothstep(0.38, 0.84, vCurvature);

        // Smooth organic 3D spatial focus falloff (eliminates hard polygon seams between lobes)
        vec3 focusCenter = vec3(0.0, 0.0, 0.0);
        if (uFocusRegion < 0.5) focusCenter = vec3(0.0, 0.05, -0.58);      // think (frontal)
        else if (uFocusRegion < 1.5) focusCenter = vec3(-0.46, 0.12, 0.02); // build (left)
        else if (uFocusRegion < 2.5) focusCenter = vec3(0.46, 0.14, 0.02);  // create (right)
        else if (uFocusRegion < 3.5) focusCenter = vec3(0.0, 0.08, 0.58);   // learn (posterior)
        else focusCenter = vec3(0.0, -0.45, 0.25);                          // experiment (cerebellum)

        float spatialFocus = (uFocusRegion >= -0.5)
          ? smoothstep(0.92, 0.16, length(vLocalPos - focusCenter))
          : 0.0;
        float regionScale = (uFocusRegion < -0.5) ? 1.0 : mix(0.35, 1.38, spatialFocus);

        float cursorDist = length(vLocalPos - uCursorLocal);
        float cursorBoost = uHoverIntensity * smoothstep(0.95, 0.08, cursorDist);

        vec3 col = paletteForRegion(vRegionId, vLocalPos);
        float wave = 0.92 + 0.08 * sin(uTime * 0.9 + vLocalPos.x * 2.5 + vLocalPos.z * 2.2);
        float revealDist = length(vLocalPos - vec3(-0.35, 0.1, -0.5));
        float revealMask = smoothstep(uReveal * 2.9, uReveal * 2.9 - 0.65, revealDist);

        float dissolveFade = 1.0 - smoothstep(0.04, 0.65, uDissolve);
        float alpha = (fresnel * 0.22 + gyrus * 0.052 + spec * 0.095 * gyrus + cursorBoost * 0.09) * regionScale * wave * revealMask * dissolveFade;
        alpha = clamp(alpha, 0.0, 0.27);

        vec3 litCol = col * (0.78 + gyrus * 0.55 + spatialFocus * 0.35 + cursorBoost * 0.35) + vec3(0.75, 0.9, 1.0) * spec * 0.34 * gyrus;
        gl_FragColor = vec4(litCol, alpha);
      }
    `,
  })
}

/**
 * Layer 2 shader: dense interconnected neural axons & white-matter filaments.
 * Supports view-depth attenuation, traveling luminosity variation, and region isolation.
 */
export function createPathwayMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uHoverIntensity: { value: 0 },
      uFocusRegion: { value: -1 },
      uCursorLocal: { value: new THREE.Vector3(0, 0, 0) },
      uPulseWaveTime: { value: -10 },
      uReveal: { value: 1 },
      uDissolve: { value: 0 },
    },
    vertexShader: /* glsl */ `
      attribute float aRegionId;
      attribute float aSeed;
      attribute float aWarmth;
      attribute float aProgress;
      varying float vRegionId;
      varying float vSeed;
      varying float vWarmth;
      varying float vProgress;
      varying vec3 vLocalPos;
      varying float vDepthFade;

      void main() {
        vRegionId = aRegionId;
        vSeed = aSeed;
        vWarmth = aWarmth;
        vProgress = aProgress;
        vLocalPos = position;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        // Subtle 3D perspective depth falloff from front surface to side horizon
        vDepthFade = clamp(smoothstep(5.4, 2.2, -mvPosition.z), 0.35, 1.15);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uHoverIntensity;
      uniform float uFocusRegion;
      uniform vec3 uCursorLocal;
      uniform float uPulseWaveTime;
      uniform float uReveal;
      uniform float uDissolve;

      varying float vRegionId;
      varying float vSeed;
      varying float vWarmth;
      varying float vProgress;
      varying vec3 vLocalPos;
      varying float vDepthFade;

      void main() {
        vec3 iceBlue = vec3(0.45, 0.80, 1.0);
        vec3 electricBlue = vec3(0.20, 0.49, 1.0);
        vec3 violet = vec3(0.64, 0.45, 1.0);
        vec3 amber = vec3(1.0, 0.67, 0.28);

        vec3 baseCol = mix(electricBlue, iceBlue, 0.45 + 0.35 * sin(vSeed * 6.2831 + uTime * 0.4));
        if (vWarmth > 0.35 && vWarmth < 0.72) {
          baseCol = mix(baseCol, violet, (vWarmth - 0.35) * 2.1);
        } else if (vWarmth >= 0.72) {
          baseCol = mix(violet, amber, (vWarmth - 0.72) * 3.5);
        }

        // Subtle electrical shimmer streaming along pathway directions
        float stream = pow(0.5 + 0.5 * sin(vProgress * 9.0 - uTime * (1.2 + vSeed * 1.6) + vSeed * 12.0), 4.0);

        float isFocused = (uFocusRegion >= -0.5)
          ? (1.0 - smoothstep(0.0, 0.5, abs(vRegionId - uFocusRegion)))
          : 0.0;
        float regionGain = (uFocusRegion < -0.5) ? 1.0 : mix(0.22, 1.95, isFocused);

        float cursorDist = length(vLocalPos - uCursorLocal);
        float cursorGain = uHoverIntensity * smoothstep(0.85, 0.08, cursorDist);

        // Cascade radial pulse ring on region click
        float ringAge = uTime - uPulseWaveTime;
        float ringBoost = 0.0;
        if (ringAge > 0.0 && ringAge < 1.8 && isFocused > 0.2) {
          float wavePos = fract(ringAge * 0.85);
          ringBoost = smoothstep(0.22, 0.0, abs(vProgress - wavePos)) * (1.0 - ringAge / 1.8) * 1.25;
        }

        float revealDist = length(vLocalPos - vec3(-0.35, 0.1, -0.5));
        float revealMask = smoothstep(uReveal * 2.9, uReveal * 2.9 - 0.55, revealDist);

        float dissolveFade = 1.0 - smoothstep(0.08, 0.72, uDissolve);
        float intensity = (0.32 + stream * 0.48 + cursorGain * 0.8 + ringBoost) * regionGain * revealMask * vDepthFade * dissolveFade;
        float alpha = clamp(intensity * 0.38, 0.0, 0.82);

        gl_FragColor = vec4(baseCol * (0.95 + stream * 0.55 + cursorGain * 0.55), alpha);
      }
    `,
  })
}

/**
 * Layer 3 & 4 shader: radial soft-glow neurons & high-intensity synaptic nodes
 * with optical cross-flare diffraction on active synaptic hubs.
 */
export function createNeuronPointMaterial(baseSize: number, isSynapse: boolean): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uBaseSize: { value: baseSize },
      uHoverIntensity: { value: 0 },
      uFocusRegion: { value: -1 },
      uCursorLocal: { value: new THREE.Vector3(0, 0, 0) },
      uIsSynapse: { value: isSynapse ? 1.0 : 0.0 },
      uReveal: { value: 1 },
      uDissolve: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uBaseSize;
      uniform float uHoverIntensity;
      uniform float uFocusRegion;
      uniform vec3 uCursorLocal;
      uniform float uIsSynapse;
      uniform float uReveal;
      uniform float uDissolve;

      attribute float aRegionId;
      attribute float aPhase;
      attribute float aScale;
      attribute float aWarmth;
      attribute float aFlash;

      varying float vAlpha;
      varying vec3 vColor;
      varying float vIsSynapse;

      void main() {
        vIsSynapse = uIsSynapse;
        vec3 iceBlue = vec3(0.68, 0.88, 1.0);
        vec3 electricBlue = vec3(0.24, 0.54, 1.0);
        vec3 violet = vec3(0.72, 0.52, 1.0);
        vec3 amber = vec3(1.0, 0.72, 0.34);

        vec3 col = mix(electricBlue, iceBlue, 0.4 + 0.6 * sin(aPhase * 3.1));
        if (aWarmth > 0.35 && aWarmth < 0.70) {
          col = mix(col, violet, (aWarmth - 0.35) * 2.4);
        } else if (aWarmth >= 0.70) {
          col = mix(col, amber, min(1.0, (aWarmth - 0.68) * 3.2));
        }

        float pulse = pow(0.5 + 0.5 * sin(uTime * (1.1 + fract(aPhase) * 1.9) + aPhase * 6.2831), uIsSynapse > 0.5 ? 2.5 : 4.0);
        float isFocused = (uFocusRegion >= -0.5)
          ? (1.0 - smoothstep(0.0, 0.5, abs(aRegionId - uFocusRegion)))
          : 0.0;
        float regionGain = (uFocusRegion < -0.5) ? 1.0 : mix(0.25, 1.85, isFocused);

        float cursorDist = length(position - uCursorLocal);
        float cursorGain = uHoverIntensity * smoothstep(0.78, 0.05, cursorDist);

        float revealDist = length(position - vec3(-0.35, 0.1, -0.5));
        float revealMask = smoothstep(uReveal * 2.9, uReveal * 2.9 - 0.55, revealDist);

        float flashBoost = aFlash * 1.35;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        float depthFade = clamp(smoothstep(5.4, 2.2, -mvPos.z), 0.4, 1.15);
        float dissolveFade = 1.0 - smoothstep(0.12, 0.82, uDissolve);
        float totalEnergy = (0.38 + pulse * 0.68 + cursorGain * 1.05 + flashBoost) * regionGain * revealMask * depthFade * dissolveFade;

        float sz = uBaseSize * aScale * (0.78 + pulse * 0.48 + isFocused * 0.25 + flashBoost * 0.55) * uPixelRatio;
        gl_PointSize = clamp(sz / max(-mvPos.z, 0.6), 1.2, uIsSynapse > 0.5 ? 26.0 : 12.0);
        gl_Position = projectionMatrix * mvPos;

        vAlpha = clamp(totalEnergy * (uIsSynapse > 0.5 ? 0.72 : 0.48), 0.0, 0.96);
        vColor = mix(col, vec3(1.0), clamp(flashBoost * 0.48 + pulse * 0.22, 0.0, 0.7));
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      varying vec3 vColor;
      varying float vIsSynapse;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;
        float core = exp(-d * d * 20.0);
        float halo = smoothstep(0.5, 0.0, d);
        float shape = core * 0.78 + pow(halo, 2.2) * 0.48;

        // Subtle optical diffraction spike on synaptic convergence hubs
        if (vIsSynapse > 0.5) {
          float spikeX = exp(-abs(uv.y) * 26.0) * exp(-abs(uv.x) * 7.5);
          float spikeY = exp(-abs(uv.x) * 26.0) * exp(-abs(uv.y) * 7.5);
          shape += (spikeX + spikeY) * 0.24;
        }

        gl_FragColor = vec4(vColor, clamp(shape, 0.0, 1.0) * vAlpha);
      }
    `,
  })
}

/**
 * Layer 5 shader: high-speed directional action-potential signal pulses traveling
 * along real multi-hop cortical axons.
 */
export function createSignalPulseMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uPixelRatio: { value: 1 },
      uFocusRegion: { value: -1 },
      uHoverIntensity: { value: 0 },
      uCursorLocal: { value: new THREE.Vector3(0, 0, 0) },
      uReveal: { value: 1 },
      uDissolve: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uPixelRatio;
      uniform float uFocusRegion;
      uniform float uHoverIntensity;
      uniform vec3 uCursorLocal;
      uniform float uReveal;
      uniform float uDissolve;

      attribute float aRegionId;
      attribute float aTailFade;
      attribute float aWarmth;
      varying float vAlpha;
      varying vec3 vColor;

      void main() {
        vec3 iceBlue = vec3(0.75, 0.93, 1.0);
        vec3 violet = vec3(0.76, 0.58, 1.0);
        vec3 amber = vec3(1.0, 0.76, 0.36);

        vec3 col = iceBlue;
        if (aWarmth > 0.4 && aWarmth < 0.72) col = violet;
        else if (aWarmth >= 0.72) col = amber;

        float isFocused = (uFocusRegion >= -0.5)
          ? (1.0 - smoothstep(0.0, 0.5, abs(aRegionId - uFocusRegion)))
          : 0.0;
        float regionGain = (uFocusRegion < -0.5) ? 1.0 : mix(0.28, 1.75, isFocused);

        float cursorDist = length(position - uCursorLocal);
        float cursorGain = uHoverIntensity * smoothstep(0.75, 0.06, cursorDist);

        float revealDist = length(position - vec3(-0.35, 0.1, -0.5));
        float revealMask = smoothstep(uReveal * 2.9, uReveal * 2.9 - 0.5, revealDist);

        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        float depthFade = clamp(smoothstep(5.4, 2.2, -mvPos.z), 0.45, 1.15);
        float size = (9.5 + aTailFade * 15.0) * (1.0 + uHoverIntensity * 0.25 + cursorGain * 0.35) * uPixelRatio;
        gl_PointSize = clamp(size / max(-mvPos.z, 0.6), 2.0, 28.0);
        gl_Position = projectionMatrix * mvPos;

        float dissolveFade = 1.0 - smoothstep(0.12, 0.80, uDissolve);
        vAlpha = clamp(aTailFade * (0.95 + cursorGain * 0.35) * regionGain * revealMask * depthFade * dissolveFade, 0.0, 1.0);
        vColor = mix(col, vec3(1.0), aTailFade * 0.56);
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      varying vec3 vColor;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float glow = exp(-d * d * 20.0);
        gl_FragColor = vec4(vColor, glow * vAlpha);
      }
    `,
  })
}

export function disposeBrainShaders(materials: THREE.ShaderMaterial[]): void {
  for (const mat of materials) {
    mat.dispose()
  }
}
