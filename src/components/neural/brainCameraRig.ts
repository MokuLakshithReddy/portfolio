import * as THREE from 'three'
import type { BrainRegionId } from '../../data/brainRegions'

export type BrainMotionState =
  | 'IDLE'
  | 'POINTER_INTERACTION'
  | 'SCROLL_ZOOM'
  | 'SCROLL_REPOSITION'
  | 'SCROLL_CINEMATIC'
  | 'PARTICLE_DISSOLVE'
  | 'PARTICLE_FIELD'
  | 'REGION_SELECTED'

export type CameraStageKey = 'hero' | BrainRegionId | 'neutral'

export interface CameraKeyframe {
  key: CameraStageKey
  position: THREE.Vector3
  lookAt: THREE.Vector3
  brainPosition: THREE.Vector3
  fov: number
  brainScale: number
  dissolve: number
  /** Progress threshold along the 0..1 cinematic scroll timeline */
  t: number
}

/**
 * 4-Phase Nously-inspired scroll-driven choreography:
 * - Phase 01 (0.00 - 0.20): Hero Introduction — brain on right side, stable 3/4 view
 * - Phase 02 (0.20 - 0.55): Zoom & Reposition — brain scales up & glides toward center
 * - Phase 03 (0.55 - 0.78): Left-Side Cinematic — large oblique brain on left, story on right
 * - Phase 04 (0.78 - 1.00): Particle Dissolve — brain disintegrates into full-screen particle field
 */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  {
    key: 'hero',
    position: new THREE.Vector3(-3.35, 0.30, 1.65),
    lookAt: new THREE.Vector3(0.0, -0.06, 0.02),
    brainPosition: new THREE.Vector3(0.82, 0.02, 0.0),
    fov: 37,
    brainScale: 0.96,
    dissolve: 0.0,
    t: 0.0,
  },
  {
    key: 'think',
    position: new THREE.Vector3(-2.65, 0.34, -1.35),
    lookAt: new THREE.Vector3(-0.04, 0.06, -0.18),
    brainPosition: new THREE.Vector3(0.68, 0.04, 0.0),
    fov: 35.5,
    brainScale: 1.04,
    dissolve: 0.0,
    t: 0.16,
  },
  {
    key: 'build',
    position: new THREE.Vector3(-3.35, 0.28, 0.45),
    lookAt: new THREE.Vector3(-0.04, 0.02, 0.0),
    brainPosition: new THREE.Vector3(0.14, 0.02, 0.04),
    fov: 35.5,
    brainScale: 1.14,
    dissolve: 0.0,
    t: 0.34,
  },
  {
    key: 'create',
    position: new THREE.Vector3(3.15, 0.52, 1.85),
    lookAt: new THREE.Vector3(0.06, 0.04, 0.04),
    brainPosition: new THREE.Vector3(-0.68, 0.0, 0.04),
    fov: 37.5,
    brainScale: 1.18,
    dissolve: 0.0,
    t: 0.56,
  },
  {
    key: 'learn',
    position: new THREE.Vector3(0.85, 0.32, 3.65),
    lookAt: new THREE.Vector3(0.0, 0.02, 0.12),
    brainPosition: new THREE.Vector3(-0.65, 0.0, 0.04),
    fov: 37.5,
    brainScale: 1.18,
    dissolve: 0.18,
    t: 0.74,
  },
  {
    key: 'experiment',
    position: new THREE.Vector3(-1.15, -0.35, 3.55),
    lookAt: new THREE.Vector3(0.0, -0.04, 0.04),
    brainPosition: new THREE.Vector3(-0.10, 0.0, 0.0),
    fov: 40.0,
    brainScale: 1.15,
    dissolve: 0.88,
    t: 0.88,
  },
  {
    key: 'neutral',
    position: new THREE.Vector3(-0.35, 0.08, 3.85),
    lookAt: new THREE.Vector3(0.0, 0.0, 0.0),
    brainPosition: new THREE.Vector3(0.0, 0.0, 0.0),
    fov: 42.0,
    brainScale: 1.12,
    dissolve: 1.0,
    t: 1.0,
  },
]

const tmpDirA = new THREE.Vector3()
const tmpDirB = new THREE.Vector3()
const tmpOutDir = new THREE.Vector3()

export interface SampledCameraTimeline {
  fov: number
  brainScale: number
  dissolve: number
  phase: 1 | 2 | 3 | 4
  motionState: BrainMotionState
  activeStageRegion: BrainRegionId | null
}

/**
 * Evaluates a continuous spherical-radius-preserving camera pose, horizontal brain
 * placement, scale, and particle dissolve progress along normalized timeline t in [0, 1].
 * Reverses cleanly in backward scrolling.
 */
export function sampleCameraTimeline(
  progress: number,
  outPos: THREE.Vector3,
  outLookAt: THREE.Vector3,
  outBrainPos: THREE.Vector3,
): SampledCameraTimeline {
  const t = THREE.MathUtils.clamp(progress, 0, 1)

  let segIdx = 0
  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    if (t >= CAMERA_KEYFRAMES[i].t && t <= CAMERA_KEYFRAMES[i + 1].t) {
      segIdx = i
      break
    }
  }

  const kfA = CAMERA_KEYFRAMES[segIdx]
  const kfB = CAMERA_KEYFRAMES[Math.min(segIdx + 1, CAMERA_KEYFRAMES.length - 1)]
  const span = Math.max(0.0001, kfB.t - kfA.t)
  const rawAlpha = THREE.MathUtils.clamp((t - kfA.t) / span, 0, 1)
  const alpha = rawAlpha * rawAlpha * (3 - 2 * rawAlpha)

  const radiusA = kfA.position.length()
  const radiusB = kfB.position.length()
  const radius = THREE.MathUtils.lerp(radiusA, radiusB, alpha)

  tmpDirA.copy(kfA.position).normalize()
  tmpDirB.copy(kfB.position).normalize()

  const dot = THREE.MathUtils.clamp(tmpDirA.dot(tmpDirB), -0.9999, 1)
  const omega = Math.acos(dot)
  if (omega < 0.001) {
    tmpOutDir.copy(tmpDirA).lerp(tmpDirB, alpha).normalize()
  } else {
    const sinOmega = Math.sin(omega)
    const wA = Math.sin((1 - alpha) * omega) / sinOmega
    const wB = Math.sin(alpha * omega) / sinOmega
    tmpOutDir
      .set(
        tmpDirA.x * wA + tmpDirB.x * wB,
        tmpDirA.y * wA + tmpDirB.y * wB,
        tmpDirA.z * wA + tmpDirB.z * wB,
      )
      .normalize()
  }

  outPos.copy(tmpOutDir).multiplyScalar(radius)
  outLookAt.copy(kfA.lookAt).lerp(kfB.lookAt, alpha)
  outBrainPos.copy(kfA.brainPosition).lerp(kfB.brainPosition, alpha)

  const fov = THREE.MathUtils.lerp(kfA.fov, kfB.fov, alpha)
  const brainScale = THREE.MathUtils.lerp(kfA.brainScale, kfB.brainScale, alpha)
  const dissolve = THREE.MathUtils.lerp(kfA.dissolve, kfB.dissolve, alpha)

  let phase: 1 | 2 | 3 | 4 = 1
  let motionState: BrainMotionState = 'IDLE'
  if (t >= 0.78) {
    phase = 4
    motionState = t >= 0.94 ? 'PARTICLE_FIELD' : 'PARTICLE_DISSOLVE'
  } else if (t >= 0.55) {
    phase = 3
    motionState = 'SCROLL_CINEMATIC'
  } else if (t >= 0.20) {
    phase = 2
    motionState = t >= 0.35 ? 'SCROLL_REPOSITION' : 'SCROLL_ZOOM'
  }

  let activeStageRegion: BrainRegionId | null = null
  if (t >= 0.065 && t < 0.25) activeStageRegion = 'think'
  else if (t >= 0.25 && t < 0.44) activeStageRegion = 'build'
  else if (t >= 0.44 && t < 0.63) activeStageRegion = 'create'
  else if (t >= 0.63 && t < 0.81) activeStageRegion = 'learn'
  else if (t >= 0.81 && t <= 1.0) activeStageRegion = 'experiment'

  return { fov, brainScale, dissolve, phase, motionState, activeStageRegion }
}
