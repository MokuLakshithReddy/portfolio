import * as THREE from 'three'
import { classifyAnatomicalPoint } from './brainNetworkBuilder'

export interface BuiltTriangleSurface {
  instancedMesh: THREE.InstancedMesh
  material: THREE.ShaderMaterial
  count: number
}

function createMulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Nously-inspired restrained spectral palette:
 * Soft white, champagne gold, muted yellow, subtle lavender, restrained violet, small teal accents.
 */
function pickSpectralClusterColor(
  x: number,
  y: number,
  z: number,
  regionIdx: number,
  rng: () => number,
): [number, number, number] {
  const r = rng()
  // Soft white (majority base)
  if (r < 0.44) {
    return [0.92 + rng() * 0.08, 0.94 + rng() * 0.06, 0.99]
  }
  // Champagne gold / muted yellow
  if (r < 0.68 || (regionIdx === 0 && r < 0.78) || (regionIdx === 3 && r < 0.76)) {
    return r < 0.56 ? [0.96, 0.84, 0.56] : [0.91, 0.77, 0.42]
  }
  // Subtle lavender / restrained violet (clustered slightly toward superior/right cortex)
  if (r < 0.90 || (regionIdx === 2 && r < 0.95) || (y > 0.18 && x > -0.1 && r < 0.94)) {
    return r < 0.80 ? [0.77, 0.71, 0.99] : [0.62, 0.48, 0.92]
  }
  // Small teal accents (~10%)
  if (z < 0.25 || regionIdx === 1 || regionIdx === 4) {
    return [0.22, 0.80, 0.78]
  }
  return [0.85, 0.90, 0.98]
}

export function createTriangleParticleMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uHoverIntensity: { value: 0 },
      uFocusRegion: { value: -1 },
      uScrollStage: { value: -1 },
      uDispersion: { value: 0 },
      uDissolve: { value: 0 },
      uCursorLocal: { value: new THREE.Vector3(0, 0, 0) },
      uReveal: { value: 1 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uHoverIntensity;
      uniform float uFocusRegion;
      uniform float uScrollStage;
      uniform float uDispersion;
      uniform float uDissolve;
      uniform vec3 uCursorLocal;
      uniform float uReveal;

      attribute float aRegionId;
      attribute float aSeed;
      attribute vec3 aColorCluster;
      attribute vec3 aNormal;
      attribute float aAmbientFlag;
      attribute vec3 aDispersedPos;
      attribute vec2 aDissolveTiming;

      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        // Instance center in brain-local space
        vec4 instCenter4 = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vec3 instCenter = instCenter4.xyz;

        // Apply instance scale/rotation to local triangle vertex
        vec3 localOffset = (instanceMatrix * vec4(position, 0.0)).xyz;

        // Deterministic micro-spin around local surface normal
        float spinAngle = uTime * (0.28 + aSeed * 0.45) * (aSeed > 0.5 ? 1.0 : -1.0);
        float c = cos(spinAngle);
        float s = sin(spinAngle);
        vec3 n = normalize(aNormal);
        // Rodrigues rotation of localOffset around n
        localOffset = localOffset * c + cross(n, localOffset) * s + n * dot(n, localOffset) * (1.0 - c);

        // Idle organic breathing along normal
        float breathe = sin(uTime * (0.85 + aSeed * 1.1) + aSeed * 6.2831) * 0.012;
        vec3 displacedCenter = instCenter + n * breathe;

        // Subtle ambient drift for ~4% outer floating triangles
        if (aAmbientFlag > 0.5) {
          float t = uTime * (0.25 + aSeed * 0.35) + aSeed * 12.0;
          displacedCenter += vec3(
            sin(t * 1.1) * 0.14,
            cos(t * 0.85) * 0.12,
            sin(t * 0.95 + 1.4) * 0.14
          );
          // Gentle pointer attraction/parallax on ambient triangles
          displacedCenter += (uCursorLocal - displacedCenter) * (uHoverIntensity * 0.06);
        } else {
          // Cursor-reactive localized displacement (gentle separation, never exploding)
          vec3 toCursor = displacedCenter - uCursorLocal;
          float cursorDist = length(toCursor);
          float cursorField = uHoverIntensity * smoothstep(0.68, 0.04, cursorDist);
          vec3 pushDir = normalize(n + normalize(toCursor + vec3(0.0001)) * 0.45);
          displacedCenter += pushDir * cursorField * (0.045 + aSeed * 0.04);

          // Scroll-transition subtle dispersion / reassembly (deterministic per-particle seed)
          if (uDispersion > 0.001) {
            float dispMask = smoothstep(0.18, 0.92, aSeed);
            vec3 swirl = vec3(
              sin(aSeed * 19.0 + uTime * 0.7),
              cos(aSeed * 23.0 + uTime * 0.6),
              sin(aSeed * 31.0 - uTime * 0.65)
            );
            displacedCenter += (n * 0.28 + swirl * 0.14) * uDispersion * dispMask;
          }

          // Phase 04 Signature Particle Dissolve into full-screen geometric particle field
          if (uDissolve > 0.001) {
            float delay = aDissolveTiming.x;
            float speed = aDissolveTiming.y;
            float localProgress = clamp((uDissolve - delay) / max(0.2, 1.0 - delay), 0.0, 1.0);
            float eased = localProgress * localProgress * (3.0 - 2.0 * localProgress);
            float progress = clamp(eased * speed, 0.0, 1.0);

            vec3 driftWave = vec3(
              sin(uTime * (0.45 + aSeed * 0.5) + aSeed * 17.0),
              cos(uTime * (0.38 + aSeed * 0.45) + aSeed * 23.0),
              sin(uTime * (0.42 + aSeed * 0.4) + aSeed * 31.0)
            ) * (0.18 * progress);

            displacedCenter = mix(displacedCenter, aDispersedPos + driftWave, progress);
            localOffset *= (1.0 + progress * 0.55);
          }
        }

        vec3 finalPos = displacedCenter + localOffset;
        vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        // Spectral color + stage-specific accent tuning
        vec3 col = aColorCluster;
        if (uScrollStage >= -0.5) {
          if (uScrollStage < 0.5 && aRegionId < 0.5) {
            // THINK: soft white & champagne gold
            col = mix(col, vec3(0.98, 0.87, 0.58), 0.45);
          } else if (uScrollStage >= 0.5 && uScrollStage < 1.5 && abs(aRegionId - 1.0) < 0.5) {
            // BUILD: crisp white & teal-blue precision
            col = mix(col, vec3(0.55, 0.88, 0.98), 0.45);
          } else if (uScrollStage >= 1.5 && uScrollStage < 2.5 && abs(aRegionId - 2.0) < 0.5) {
            // CREATE: subtle lavender & restrained violet
            col = mix(col, vec3(0.78, 0.66, 0.99), 0.55);
          } else if (uScrollStage >= 2.5 && uScrollStage < 3.5 && abs(aRegionId - 3.0) < 0.5) {
            // LEARN: soft white & muted gold
            col = mix(col, vec3(0.95, 0.81, 0.48), 0.50);
          } else if (uScrollStage >= 3.5 && aRegionId > 3.5) {
            // EXPERIMENT: bright synaptic white-teal
            col = mix(col, vec3(0.75, 0.94, 1.0), 0.52);
          }
        }

        // Asynchronous shimmer
        float shimmer = 0.62 + 0.38 * pow(0.5 + 0.5 * sin(uTime * (1.2 + aSeed * 2.1) + aSeed * 18.0), 2.0);

        // Region focus & hover gain
        float isFocused = (uFocusRegion >= -0.5)
          ? (1.0 - smoothstep(0.0, 0.5, abs(aRegionId - uFocusRegion)))
          : 0.0;
        float regionGain = (uFocusRegion < -0.5) ? 1.0 : mix(0.42, 1.55, isFocused);

        float cursorGain = (aAmbientFlag < 0.5)
          ? uHoverIntensity * smoothstep(0.72, 0.06, length(instCenter - uCursorLocal)) * 0.75
          : 0.0;

        // Depth-aware brightness falloff
        float depthFade = clamp(smoothstep(5.5, 2.1, -mvPosition.z), 0.32, 1.12);

        float revealDist = length(instCenter - vec3(-0.35, 0.1, -0.5));
        float revealMask = smoothstep(uReveal * 2.9, uReveal * 2.9 - 0.55, revealDist);

        float baseAlpha = (aAmbientFlag > 0.5) ? 0.38 : 0.68;
        float dissolveBoost = 1.0 + uDissolve * 0.38;
        vAlpha = clamp(baseAlpha * shimmer * regionGain * (1.0 + cursorGain) * depthFade * revealMask * dissolveBoost, 0.0, 0.96);
        vColor = mix(col, vec3(1.0), clamp(cursorGain * 0.5 + isFocused * 0.18, 0.0, 0.65));
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        gl_FragColor = vec4(vColor, vAlpha);
      }
    `,
  })
}

/**
 * Samples area-weighted cortical surface positions & normals from the licensed human-brain.glb
 * parts and builds a single GPU InstancedMesh of crisp triangular geometric particles.
 */
export function buildTriangleParticleSurface(
  parts: { name: string; geometry: THREE.BufferGeometry }[],
  options: { isMobile?: boolean } = {},
): BuiltTriangleSurface {
  const isMobile = Boolean(options.isMobile)
  const rng = createMulberry32(9021042)

  const surfaceTargetCount = isMobile ? 2850 : 7000
  const ambientTargetCount = 0
  const totalCount = surfaceTargetCount

  // Build cumulative triangle area table across all anatomical parts for true area-weighted sampling
  interface TriRef {
    partName: string
    ax: number
    ay: number
    az: number
    bx: number
    by: number
    bz: number
    cx: number
    cy: number
    cz: number
    nx: number
    ny: number
    nz: number
    cumArea: number
  }

  const tris: TriRef[] = []
  let totalArea = 0
  const vA = new THREE.Vector3()
  const vB = new THREE.Vector3()
  const vC = new THREE.Vector3()
  const edge1 = new THREE.Vector3()
  const edge2 = new THREE.Vector3()
  const crossN = new THREE.Vector3()

  for (const part of parts) {
    const pos = part.geometry.getAttribute('position')
    const idx = part.geometry.getIndex()
    const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(pos.count / 3)

    for (let t = 0; t < triCount; t++) {
      const i0 = idx ? idx.getX(t * 3) : t * 3
      const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1
      const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2

      vA.fromBufferAttribute(pos, i0)
      vB.fromBufferAttribute(pos, i1)
      vC.fromBufferAttribute(pos, i2)

      edge1.subVectors(vB, vA)
      edge2.subVectors(vC, vA)
      crossN.crossVectors(edge1, edge2)
      const area = crossN.length() * 0.5
      if (area < 1e-6) continue

      crossN.normalize()
      totalArea += area
      tris.push({
        partName: part.name,
        ax: vA.x,
        ay: vA.y,
        az: vA.z,
        bx: vB.x,
        by: vB.y,
        bz: vB.z,
        cx: vC.x,
        cy: vC.y,
        cz: vC.z,
        nx: crossN.x,
        ny: crossN.y,
        nz: crossN.z,
        cumArea: totalArea,
      })
    }
  }

  // Shared equilateral triangle glyph geometry (single draw call via InstancedMesh)
  const glyphGeo = new THREE.BufferGeometry()
  const r = isMobile ? 0.016 : 0.0125
  const h = r * Math.sqrt(3) * 0.5
  const glyphVerts = new Float32Array([
    0, r, 0,
    -h, -r * 0.5, 0,
    h, -r * 0.5, 0,
  ])
  glyphGeo.setAttribute('position', new THREE.BufferAttribute(glyphVerts, 3))

  const regionAttr = new Float32Array(totalCount)
  const seedAttr = new Float32Array(totalCount)
  const colorAttr = new Float32Array(totalCount * 3)
  const normalAttr = new Float32Array(totalCount * 3)
  const ambientAttr = new Float32Array(totalCount)
  const dispersedAttr = new Float32Array(totalCount * 3)
  const dissolveTimingAttr = new Float32Array(totalCount * 2)

  const material = createTriangleParticleMaterial()
  const instancedMesh = new THREE.InstancedMesh(glyphGeo, material, totalCount)
  instancedMesh.name = 'Layer2B_TriangleParticleSurface'
  instancedMesh.renderOrder = 2
  instancedMesh.frustumCulled = false

  const dummyPos = new THREE.Vector3()
  const dummyNorm = new THREE.Vector3()
  const dummyQuat = new THREE.Quaternion()
  const rollQuat = new THREE.Quaternion()
  const dummyScale = new THREE.Vector3()
  const dummyMat = new THREE.Matrix4()
  const zAxis = new THREE.Vector3(0, 0, 1)

  const pickTriangle = (targetArea: number): TriRef => {
    let lo = 0
    let hi = tris.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (tris[mid].cumArea < targetArea) lo = mid + 1
      else hi = mid
    }
    return tris[lo]
  }

  // 1. Area-weighted cortical surface triangular particles
  for (let i = 0; i < surfaceTargetCount; i++) {
    const tri = pickTriangle(rng() * totalArea)
    // Uniform barycentric point inside triangle
    let u = rng()
    let v = rng()
    if (u + v > 1) {
      u = 1 - u
      v = 1 - v
    }
    const w = 1 - u - v

    const px = tri.ax * u + tri.bx * v + tri.cx * w
    const py = tri.ay * u + tri.by * v + tri.cy * w
    const pz = tri.az * u + tri.bz * v + tri.cz * w

    const surfaceLift = 0.012 + rng() * 0.016
    dummyPos.set(px + tri.nx * surfaceLift, py + tri.ny * surfaceLift, pz + tri.nz * surfaceLift)
    dummyNorm.set(tri.nx, tri.ny, tri.nz).normalize()

    dummyQuat.setFromUnitVectors(zAxis, dummyNorm)
    rollQuat.setFromAxisAngle(dummyNorm, rng() * Math.PI * 2)
    dummyQuat.premultiply(rollQuat)

    const s = 0.55 + rng() * 0.9
    dummyScale.set(s, s, s)
    dummyMat.compose(dummyPos, dummyQuat, dummyScale)
    instancedMesh.setMatrixAt(i, dummyMat)

    const { regionIdx } = classifyAnatomicalPoint(px, py, pz, tri.partName)
    const [cr, cg, cb] = pickSpectralClusterColor(px, py, pz, regionIdx, rng)

    regionAttr[i] = regionIdx
    seedAttr[i] = rng()
    colorAttr[i * 3] = cr
    colorAttr[i * 3 + 1] = cg
    colorAttr[i * 3 + 2] = cb
    normalAttr[i * 3] = dummyNorm.x
    normalAttr[i * 3 + 1] = dummyNorm.y
    normalAttr[i * 3 + 2] = dummyNorm.z
    ambientAttr[i] = 0

    // Deterministic organic full-viewport target for Phase 04 Particle Dissolve
    const spreadX = (rng() - 0.5) * 8.4 + dummyNorm.x * 1.15
    const spreadY = (rng() - 0.5) * 5.0 + dummyNorm.y * 0.85
    const spreadZ = (rng() - 0.5) * 3.6 + dummyNorm.z * 0.95
    dispersedAttr[i * 3] = spreadX
    dispersedAttr[i * 3 + 1] = spreadY
    dispersedAttr[i * 3 + 2] = spreadZ
    dissolveTimingAttr[i * 2] = rng() * 0.42
    dissolveTimingAttr[i * 2 + 1] = 0.78 + rng() * 0.45
  }

  // 2. Subtle outer ambient geometric drift particles (~4%)
  for (let k = 0; k < ambientTargetCount; k++) {
    const i = surfaceTargetCount + k
    const theta = rng() * Math.PI * 2
    const phi = Math.acos(2 * rng() - 1)
    const rad = 1.48 + rng() * 0.72
    const px = rad * Math.sin(phi) * Math.cos(theta) * 1.15
    const py = rad * Math.cos(phi) * 0.88
    const pz = rad * Math.sin(phi) * Math.sin(theta) * 1.05

    dummyPos.set(px, py, pz)
    dummyNorm.set(px, py, pz).normalize()
    dummyQuat.setFromUnitVectors(zAxis, dummyNorm)
    rollQuat.setFromAxisAngle(dummyNorm, rng() * Math.PI * 2)
    dummyQuat.premultiply(rollQuat)

    const s = 0.45 + rng() * 0.65
    dummyScale.set(s, s, s)
    dummyMat.compose(dummyPos, dummyQuat, dummyScale)
    instancedMesh.setMatrixAt(i, dummyMat)

    const [cr, cg, cb] = pickSpectralClusterColor(px, py, pz, 1, rng)
    regionAttr[i] = Math.floor(rng() * 5)
    seedAttr[i] = rng()
    colorAttr[i * 3] = cr
    colorAttr[i * 3 + 1] = cg
    colorAttr[i * 3 + 2] = cb
    normalAttr[i * 3] = dummyNorm.x
    normalAttr[i * 3 + 1] = dummyNorm.y
    normalAttr[i * 3 + 2] = dummyNorm.z
    ambientAttr[i] = 1
  }

  instancedMesh.instanceMatrix.needsUpdate = true
  glyphGeo.setAttribute('aRegionId', new THREE.InstancedBufferAttribute(regionAttr, 1))
  glyphGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seedAttr, 1))
  glyphGeo.setAttribute('aColorCluster', new THREE.InstancedBufferAttribute(colorAttr, 3))
  glyphGeo.setAttribute('aNormal', new THREE.InstancedBufferAttribute(normalAttr, 3))
  glyphGeo.setAttribute('aAmbientFlag', new THREE.InstancedBufferAttribute(ambientAttr, 1))
  glyphGeo.setAttribute('aDispersedPos', new THREE.InstancedBufferAttribute(dispersedAttr, 3))
  glyphGeo.setAttribute('aDissolveTiming', new THREE.InstancedBufferAttribute(dissolveTimingAttr, 2))

  return {
    instancedMesh,
    material,
    count: totalCount,
  }
}

export function disposeTriangleSurface(surface: BuiltTriangleSurface): void {
  surface.instancedMesh.geometry.dispose()
  surface.material.dispose()
  surface.instancedMesh.dispose()
}
