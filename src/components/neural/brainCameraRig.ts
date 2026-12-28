import * as THREE from 'three'
import type { BrainRegionId } from '../../data/brainRegions'

export type CameraStageKey = 'hero' | BrainRegionId | 'neutral'

export interface CameraKeyframe {
  key: CameraStageKey
  position: THREE.Vector3
  lookAt: THREE.Vector3
  fov: number
  brainScale: number
  /** Progress threshold along the 0..1 cinematic scroll timeline */
  t: number
}

export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  {
    key: 'hero',
    position: new THREE.Vector3(-3.45, 0.32, 1.55),
    lookAt: new THREE.Vector3(0.0, -0.08, 0.02),
    fov: 36,
    brainScale: 1.0,
    t: 0.0,
  },
  {
    key: 'think',
    position: new THREE.Vector3(-2.35, 0.42, -2.05),
    lookAt: new THREE.Vector3(-0.08, 0.14, -0.48),
    fov: 33,
    brainScale: 1.05,
    t: 0.16,
  },
  {
    key: 'build',
    position: new THREE.Vector3(-3.48, 0.28, 0.25),
    lookAt: new THREE.Vector3(-0.28, 0.04, 0.02),
    fov: 34,
    brainScale: 1.04,
    t: 0.34,
  },
  {
    key: 'create',
    position: new THREE.Vector3(3.15, 0.62, 1.15),
    lookAt: new THREE.Vector3(0.22, 0.16, 0.06),
    fov: 34,
    brainScale: 1.03,
    t: 0.54,
  },
  {
    key: 'learn',
    position: new THREE.Vector3(0.55, 0.34, 3.45),
    lookAt: new THREE.Vector3(0.02, 0.02, 0.36),
    fov: 34,
    brainScale: 1.03,
    t: 0.72,
  },
  {
    key: 'experiment',
    position: new THREE.Vector3(-1.85, -0.92, 2.75),
    lookAt: new THREE.Vector3(0.0, -0.44, 0.22),
    fov: 33,
    brainScale: 1.06,
    t: 0.89,
  },
  {
    key: 'neutral',
    position: new THREE.Vector3(-3.45, 0.32, 1.55),
    lookAt: new THREE.Vector3(0.0, -0.08, 0.02),
    fov: 36,
    brainScale: 1.0,
    t: 1.0,
  },
]

const tmpDirA = new THREE.Vector3()
const tmpDirB = new THREE.Vector3()
const tmpOutDir = new THREE.Vector3()

/**
 * Evaluates a continuous spherical-radius-preserving camera pose along normalized
 * timeline progress t in [0, 1]. Spherical direction interpolation guarantees the
 * camera orbits cleanly around the outer perimeter of the brain (never clipping
 * through cortical geometry) in both forward and backward scrolling.
 */
export function sampleCameraTimeline(
  progress: number,
  outPos: THREE.Vector3,
  outLookAt: THREE.Vector3,
): { fov: number; brainScale: number; activeStageRegion: BrainRegionId | null } {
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
  // Smoothstep easing prevents harsh velocity discontinuities at keyframe boundaries
  const alpha = rawAlpha * rawAlpha * (3 - 2 * rawAlpha)

  const radiusA = kfA.position.length()
  const radiusB = kfB.position.length()
  const radius = THREE.MathUtils.lerp(radiusA, radiusB, alpha)

  tmpDirA.copy(kfA.position).normalize()
  tmpDirB.copy(kfB.position).normalize()

  // Spherical linear blend along unit sphere around origin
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

  const fov = THREE.MathUtils.lerp(kfA.fov, kfB.fov, alpha)
  const brainScale = THREE.MathUtils.lerp(kfA.brainScale, kfB.brainScale, alpha)

  let activeStageRegion: BrainRegionId | null = null
  if (t >= 0.07 && t < 0.25) activeStageRegion = 'think'
  else if (t >= 0.25 && t < 0.44) activeStageRegion = 'build'
  else if (t >= 0.44 && t < 0.63) activeStageRegion = 'create'
  else if (t >= 0.63 && t < 0.81) activeStageRegion = 'learn'
  else if (t >= 0.81 && t < 0.96) activeStageRegion = 'experiment'

  return { fov, brainScale, activeStageRegion }
}
