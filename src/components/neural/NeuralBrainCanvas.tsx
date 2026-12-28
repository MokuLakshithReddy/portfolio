import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { BRAIN_REGION_MAP, type BrainRegionId } from '../../data/brainRegions'
import { MOTION_SYSTEM } from '../../data/motionTokens'
import {
  buildNeuralBrainFromParts,
  disposeBuiltNeuralBrain,
  loadAnatomicalBrainAsset,
  type ProjectedBrainBlueprint,
} from './brainNetworkBuilder'
import {
  createCortexShellMaterial,
  createNeuronPointMaterial,
  createPathwayMaterial,
  createSignalPulseMaterial,
  disposeBrainShaders,
  REGION_INDEX,
} from './brainShaders'
import { sampleCameraTimeline } from './brainCameraRig'
import { BrainFallbackSvg } from './BrainFallbackSvg'

interface NeuralBrainCanvasProps {
  activeRegion: BrainRegionId | null
  hoveredRegion: BrainRegionId | null
  scrollStageRegion?: BrainRegionId | null
  scrollProgressRef?: React.MutableRefObject<number>
  scrollTimelineRef?: React.MutableRefObject<number>
  onHoverRegion: (id: BrainRegionId | null) => void
  onSelectRegion: (id: BrainRegionId | null) => void
  onBlueprintReady?: (blueprint: ProjectedBrainBlueprint) => void
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(-3.45, 0.32, 1.55)
const DEFAULT_LOOK_AT = new THREE.Vector3(0.0, -0.08, 0.02)

export const NeuralBrainCanvas: React.FC<NeuralBrainCanvasProps> = ({
  activeRegion,
  hoveredRegion,
  scrollStageRegion = null,
  scrollProgressRef,
  scrollTimelineRef,
  onHoverRegion,
  onSelectRegion,
  onBlueprintReady,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglStatus, setWebglStatus] = useState<'loading' | 'ready' | 'fallback'>('loading')

  // Refs avoid tearing down WebGL context when React selection/hover props change
  const activeRegionRef = useRef<BrainRegionId | null>(activeRegion)
  const hoveredRegionRef = useRef<BrainRegionId | null>(hoveredRegion)
  const scrollStageRegionRef = useRef<BrainRegionId | null>(scrollStageRegion)
  const onHoverRef = useRef(onHoverRegion)
  const onSelectRef = useRef(onSelectRegion)
  const onBlueprintReadyRef = useRef(onBlueprintReady)

  activeRegionRef.current = activeRegion
  hoveredRegionRef.current = hoveredRegion
  scrollStageRegionRef.current = scrollStageRegion
  onHoverRef.current = onHoverRegion
  onSelectRef.current = onSelectRegion
  onBlueprintReadyRef.current = onBlueprintReady

  const pulseTriggerTimeRef = useRef<number>(-10)
  const prevActiveRef = useRef<BrainRegionId | null>(null)
  const effectivePulseTarget = activeRegion ?? scrollStageRegion
  useEffect(() => {
    if (effectivePulseTarget && effectivePulseTarget !== prevActiveRef.current) {
      pulseTriggerTimeRef.current = -999 // Sentinel picked up inside frame loop using timer.getElapsed()
    }
    prevActiveRef.current = effectivePulseTarget
  }, [effectivePulseTarget])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    let renderer: THREE.WebGLRenderer | null = null

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglStatus('fallback')
      return
    }

    const gl = renderer.getContext()
    if (!gl) {
      renderer.dispose()
      setWebglStatus('fallback')
      return
    }

    const isMobile = window.matchMedia('(max-width: 767px)').matches
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReduced = reducedMotionQuery.matches

    const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    renderer.setPixelRatio(pixelRatio)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.className = 'block h-full w-full touch-pan-y select-none outline-none'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    container.appendChild(renderer.domElement)

    const scaleDist = isMobile ? 1.14 : 1.0
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40)
    camera.position.copy(DEFAULT_CAMERA_POS).multiplyScalar(scaleDist)
    const currentLookAt = DEFAULT_LOOK_AT.clone()
    camera.lookAt(currentLookAt)

    const shellMaterial = createCortexShellMaterial()
    const pathwayMaterial = createPathwayMaterial()
    const neuronMaterial = createNeuronPointMaterial(isMobile ? 12 : 14, false)
    const synapseMaterial = createNeuronPointMaterial(isMobile ? 25 : 29, true)
    const signalMaterial = createSignalPulseMaterial()

    neuronMaterial.uniforms.uPixelRatio.value = pixelRatio
    synapseMaterial.uniforms.uPixelRatio.value = pixelRatio
    signalMaterial.uniforms.uPixelRatio.value = pixelRatio

    const resize = () => {
      if (!container || !renderer) return
      const width = Math.max(1, container.clientWidth)
      const height = Math.max(1, container.clientHeight)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)
    resize()

    // Pointer & raycaster interaction state (zero per-frame allocations)
    const raycaster = new THREE.Raycaster()
    const pointerNdc = new THREE.Vector2(99, 99)
    const pointerTarget = new THREE.Vector2(0, 0)
    const pointerSmooth = new THREE.Vector2(0, 0)
    const cursorLocalSmooth = new THREE.Vector3(0, 0, 0)
    const targetCameraPos = DEFAULT_CAMERA_POS.clone()
    const targetLookAt = DEFAULT_LOOK_AT.clone()

    let isPointerInside = false
    let hoverIntensity = 0
    let raycastRegionHover: BrainRegionId | null = null
    let builtBrain: ReturnType<typeof buildNeuralBrainFromParts> | null = null

    // Non-blocking optional pointer drag orbit state
    let isDragging = false
    let dragMoved = false
    let dragStartX = 0
    let dragStartY = 0
    let dragYaw = 0
    let dragPitch = 0
    let revealProgress = prefersReduced ? 1 : 0.15

    const invBrainMatrix = new THREE.Matrix4()
    const tmpVec = new THREE.Vector3()
    const brainSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1.35)

    const updatePointerFromEvent = (event: PointerEvent) => {
      const rect = renderer!.domElement.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1
      pointerNdc.set(nx, ny)
      pointerTarget.set(nx, ny)
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return
      isDragging = true
      dragMoved = false
      dragStartX = event.clientX
      dragStartY = event.clientY
      updatePointerFromEvent(event)
      renderer!.domElement.style.cursor = 'grabbing'
    }

    const handlePointerEnter = (event: PointerEvent) => {
      isPointerInside = true
      updatePointerFromEvent(event)
    }

    const handlePointerMove = (event: PointerEvent) => {
      isPointerInside = true
      updatePointerFromEvent(event)

      if (isDragging && !prefersReduced) {
        const dx = event.clientX - dragStartX
        const dy = event.clientY - dragStartY
        if (Math.hypot(dx, dy) > 6) {
          dragMoved = true
        }
        // Only engage drag yaw if user is moving horizontally more than vertically on touch
        if (event.pointerType !== 'touch' || Math.abs(dx) > Math.abs(dy)) {
          dragYaw = THREE.MathUtils.clamp(
            dragYaw + dx * 0.0045,
            -MOTION_SYSTEM.camera.dragMaxYaw,
            MOTION_SYSTEM.camera.dragMaxYaw,
          )
          dragPitch = THREE.MathUtils.clamp(
            dragPitch + dy * 0.0032,
            -MOTION_SYSTEM.camera.dragMaxPitch,
            MOTION_SYSTEM.camera.dragMaxPitch,
          )
        }
        dragStartX = event.clientX
        dragStartY = event.clientY
      }

      if (!builtBrain) return

      raycaster.setFromCamera(pointerNdc, camera)
      const hits = raycaster.intersectObjects(builtBrain.regionProxies, false)
      const nextRegion = hits.length > 0 ? (hits[0].object.userData.regionId as BrainRegionId) : null
      if (nextRegion !== raycastRegionHover) {
        raycastRegionHover = nextRegion
        onHoverRef.current(nextRegion)
      }

      if (!isDragging) {
        renderer!.domElement.style.cursor = nextRegion ? 'pointer' : 'grab'
      }
    }

    const handlePointerUp = () => {
      isDragging = false
      renderer!.domElement.style.cursor = raycastRegionHover ? 'pointer' : isPointerInside ? 'grab' : 'default'
    }

    const handlePointerLeave = () => {
      isPointerInside = false
      isDragging = false
      pointerTarget.set(0, 0)
      if (raycastRegionHover !== null) {
        raycastRegionHover = null
        onHoverRef.current(null)
      }
      renderer!.domElement.style.cursor = 'default'
    }

    const handleClick = (event: PointerEvent) => {
      if (dragMoved) {
        dragMoved = false
        return
      }
      if (!builtBrain) return
      updatePointerFromEvent(event)
      raycaster.setFromCamera(pointerNdc, camera)
      const hits = raycaster.intersectObjects(builtBrain.regionProxies, false)
      if (hits.length > 0) {
        const clickedId = hits[0].object.userData.regionId as BrainRegionId
        onSelectRef.current(clickedId === activeRegionRef.current ? null : clickedId)
      }
    }

    const domEl = renderer.domElement
    domEl.addEventListener('pointerdown', handlePointerDown)
    domEl.addEventListener('pointerenter', handlePointerEnter)
    domEl.addEventListener('pointermove', handlePointerMove)
    domEl.addEventListener('pointerup', handlePointerUp)
    domEl.addEventListener('pointercancel', handlePointerUp)
    domEl.addEventListener('pointerleave', handlePointerLeave)
    domEl.addEventListener('click', handleClick)

    const onContextLost = (e: Event) => {
      e.preventDefault()
      renderer?.setAnimationLoop(null)
    }
    const onContextRestored = () => {
      if (!disposed) {
        startLoop()
      }
    }
    domEl.addEventListener('webglcontextlost', onContextLost)
    domEl.addEventListener('webglcontextrestored', onContextRestored)

    const timer = new THREE.Timer()
    timer.connect(document)

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches
      if (prefersReduced && renderer && builtBrain) {
        renderer.render(scene, camera)
      }
    }
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange)

    let isVisible = true
    const handleVisibilityChange = () => {
      if (document.hidden || !isVisible) {
        renderer?.setAnimationLoop(null)
      } else if (!disposed && builtBrain) {
        timer.update()
        startLoop()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (!isVisible) {
          renderer?.setAnimationLoop(null)
        } else if (!disposed && builtBrain && !document.hidden) {
          timer.update()
          startLoop()
        }
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(container)

    const updateSignalsAndFlashes = (dt: number) => {
      if (!builtBrain) return
      const {
        signalTrackers,
        signalPositions,
        signalPosAttr,
        nodes,
        adjacency,
        synapseNodes,
        synapseFlashArray,
        synapseFlashAttr,
      } = builtBrain

      // Decay synaptic flashes exponentially
      let flashDirty = false
      for (let i = 0; i < synapseFlashArray.length; i++) {
        if (synapseFlashArray[i] > 0.01) {
          synapseFlashArray[i] *= Math.exp(-4.5 * dt)
          flashDirty = true
        } else if (synapseFlashArray[i] !== 0) {
          synapseFlashArray[i] = 0
          flashDirty = true
        }
      }

      const activeReg = hoveredRegionRef.current ?? activeRegionRef.current
      const speedBoost = isPointerInside || activeReg ? 1.32 : 1.0
      const trailLen = 4

      for (let p = 0; p < signalTrackers.length; p++) {
        const tracker = signalTrackers[p]
        if (tracker.delay > 0) {
          tracker.delay -= dt
          continue
        }

        const currIdx = tracker.waypoints[tracker.hopIndex]
        const nextIdx = tracker.waypoints[tracker.hopIndex + 1]
        if (currIdx === undefined || nextIdx === undefined) {
          // Restart completed cascade on a new random neighbor chain
          const fallbackStart = p % nodes.length
          tracker.waypoints.length = 1
          tracker.waypoints[0] = fallbackStart
          tracker.hopIndex = 0
          tracker.t = 0
          continue
        }

        const nA = nodes[currIdx]
        const nB = nodes[nextIdx]
        tracker.t += dt * tracker.speed * speedBoost * (nA.regionId === activeReg ? 1.38 : 1.0)

        if (tracker.t >= 1) {
          tracker.t = 0
          tracker.hopIndex++

          // Trigger glow on nearby synapse when signal reaches waypoint node
          if (nB.isSynapse) {
            const synIdx = p % Math.max(1, synapseNodes.length)
            synapseFlashArray[synIdx] = Math.min(1, synapseFlashArray[synIdx] + 0.85)
            flashDirty = true
          }

          if (tracker.hopIndex + 1 >= tracker.waypoints.length) {
            // Extend or branch seamlessly at end of chain
            const seedNode = tracker.waypoints[tracker.waypoints.length - 1]
            const newChain = [seedNode]
            let cursor = seedNode
            for (let h = 0; h < 4; h++) {
              const nbrs = adjacency[cursor]
              if (!nbrs || nbrs.length === 0) break
              const next = nbrs[(p + h * 3 + Math.floor(tracker.speed * 10)) % nbrs.length]
              newChain.push(next)
              cursor = next
            }
            tracker.waypoints = newChain.length > 1 ? newChain : [0, 1]
            tracker.hopIndex = 0
            tracker.delay = 0.08 + ((p % 7) * 0.04)
          }
        }

        // Write head and wake trail positions without allocations
        for (let k = 0; k < trailLen; k++) {
          const sampleT = Math.max(0, tracker.t - k * 0.14)
          const vi = p * trailLen + k
          signalPositions[vi * 3] = nA.x + (nB.x - nA.x) * sampleT
          signalPositions[vi * 3 + 1] = nA.y + (nB.y - nA.y) * sampleT
          signalPositions[vi * 3 + 2] = nA.z + (nB.z - nA.z) * sampleT
        }
      }

      signalPosAttr.needsUpdate = true
      if (flashDirty) {
        synapseFlashAttr.needsUpdate = true
      }
    }

    const renderFrame = (dt: number, elapsed: number) => {
      if (!renderer || !builtBrain) return

      const currentFocus =
        hoveredRegionRef.current ?? activeRegionRef.current ?? scrollStageRegionRef.current
      const focusIdx = currentFocus ? REGION_INDEX[currentFocus] : -1

      if (pulseTriggerTimeRef.current === -999) {
        pulseTriggerTimeRef.current = elapsed
        pathwayMaterial.uniforms.uPulseWaveTime.value = elapsed
      }

      // Smoothly transition animation intensities across 6 states
      const targetHover = isPointerInside ? 1.0 : currentFocus ? 0.5 : 0.0
      hoverIntensity = THREE.MathUtils.lerp(hoverIntensity, targetHover, 1 - Math.exp(-5.5 * dt))

      pointerSmooth.lerp(pointerTarget, 1 - Math.exp(-4.5 * dt))

      // Camera State Priority:
      // 1. Direct user region click focus
      // 2. Scroll stage timeline choreography (Hero -> Think -> Build -> Create -> Learn -> Experiment -> Neutral)
      // 3. Hero initial 3/4 default pose
      const scrollT = scrollTimelineRef?.current ?? 0
      const selectedRegionSpec = activeRegionRef.current ? BRAIN_REGION_MAP[activeRegionRef.current] : null
      let targetFov = 36
      let targetBrainScale = 1.0

      if (selectedRegionSpec) {
        targetCameraPos
          .set(
            selectedRegionSpec.cameraOffset.position[0],
            selectedRegionSpec.cameraOffset.position[1],
            selectedRegionSpec.cameraOffset.position[2],
          )
          .multiplyScalar(scaleDist)
        targetLookAt.set(
          selectedRegionSpec.cameraOffset.lookAt[0],
          selectedRegionSpec.cameraOffset.lookAt[1],
          selectedRegionSpec.cameraOffset.lookAt[2],
        )
        targetFov = 33.5
        targetBrainScale = 1.04
      } else if (scrollT > 0.002) {
        const sampled = sampleCameraTimeline(scrollT, targetCameraPos, targetLookAt)
        targetCameraPos.multiplyScalar(scaleDist)
        targetFov = sampled.fov
        targetBrainScale = sampled.brainScale
      } else {
        targetCameraPos.copy(DEFAULT_CAMERA_POS).multiplyScalar(scaleDist)
        targetLookAt.copy(DEFAULT_LOOK_AT)
      }

      const camAlpha = prefersReduced ? 1 : 1 - Math.exp(-MOTION_SYSTEM.camera.dampingLambda * dt)
      if (!prefersReduced) {
        // Controlled parallax response to cursor
        targetCameraPos.x += pointerSmooth.x * MOTION_SYSTEM.camera.parallaxStrength
        targetCameraPos.y += pointerSmooth.y * (MOTION_SYSTEM.camera.parallaxStrength * 0.72)
      }
      camera.position.lerp(targetCameraPos, camAlpha)
      currentLookAt.lerp(targetLookAt, camAlpha)
      camera.lookAt(currentLookAt)
      if (Math.abs(camera.fov - targetFov) > 0.02) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, camAlpha)
        camera.updateProjectionMatrix()
      }

      // Progressive neural reveal wave on first activation
      if (!prefersReduced && revealProgress < 1) {
        revealProgress = Math.min(1, revealProgress + dt / MOTION_SYSTEM.heroEntrance.brainRevealSec)
      } else if (prefersReduced) {
        revealProgress = 1
      }

      // Gently decay manual drag orbit after release so selected/resting angle restores
      if (!isDragging && (Math.abs(dragYaw) > 0.001 || Math.abs(dragPitch) > 0.001)) {
        const decay = Math.exp(-MOTION_SYSTEM.camera.dragReturnLambda * dt)
        dragYaw *= decay
        dragPitch *= decay
      }

      // Update cursor projection onto brain surface for local neural responsiveness
      if (isPointerInside) {
        raycaster.setFromCamera(pointerNdc, camera)
        if (raycaster.ray.intersectSphere(brainSphere, tmpVec)) {
          invBrainMatrix.copy(builtBrain.rootGroup.matrixWorld).invert()
          tmpVec.applyMatrix4(invBrainMatrix)
          cursorLocalSmooth.lerp(tmpVec, 1 - Math.exp(-8 * dt))
        }
      }

      // Subtle anatomical float, drag orbit, pointer tilt, and smooth scale interpolation
      const legacyExploreRot = (scrollProgressRef?.current ?? 0) * Math.PI * 0.35
      if (!prefersReduced) {
        const idleSpin = Math.sin(elapsed * 0.22) * (scrollT > 0.02 ? 0.04 : 0.09)
        const baseRotY = -0.14 + idleSpin + pointerSmooth.x * 0.14 + legacyExploreRot + dragYaw
        const baseRotX = 0.06 - pointerSmooth.y * 0.08 + dragPitch
        builtBrain.rootGroup.rotation.y = THREE.MathUtils.lerp(
          builtBrain.rootGroup.rotation.y,
          baseRotY,
          1 - Math.exp(-4.5 * dt),
        )
        builtBrain.rootGroup.rotation.x = THREE.MathUtils.lerp(
          builtBrain.rootGroup.rotation.x,
          baseRotX,
          1 - Math.exp(-4.5 * dt),
        )
        builtBrain.rootGroup.position.y = Math.sin(elapsed * 0.85) * 0.03
        const nextScale = THREE.MathUtils.lerp(
          builtBrain.rootGroup.scale.x,
          targetBrainScale,
          camAlpha,
        )
        builtBrain.rootGroup.scale.setScalar(nextScale)
        builtBrain.orbitalGroup.rotation.y = elapsed * 0.06
        builtBrain.orbitalGroup.rotation.z = Math.sin(elapsed * 0.35) * 0.04
        builtBrain.ambientGroup.rotation.y = -elapsed * 0.025 + pointerSmooth.x * 0.05
      } else {
        builtBrain.rootGroup.rotation.set(0.06, -0.14 + legacyExploreRot, 0)
        builtBrain.rootGroup.position.y = 0
        builtBrain.rootGroup.scale.setScalar(targetBrainScale)
      }

      // Synchronize shared uniforms without reallocating materials
      for (const mat of [shellMaterial, pathwayMaterial, neuronMaterial, synapseMaterial]) {
        mat.uniforms.uTime.value = elapsed
        mat.uniforms.uHoverIntensity.value = hoverIntensity
        mat.uniforms.uFocusRegion.value = focusIdx
        mat.uniforms.uCursorLocal.value.copy(cursorLocalSmooth)
        mat.uniforms.uReveal.value = revealProgress
      }
      signalMaterial.uniforms.uFocusRegion.value = focusIdx
      signalMaterial.uniforms.uHoverIntensity.value = hoverIntensity
      signalMaterial.uniforms.uCursorLocal.value.copy(cursorLocalSmooth)
      signalMaterial.uniforms.uReveal.value = revealProgress

      if (!prefersReduced) {
        updateSignalsAndFlashes(dt)
      }

      renderer.render(scene, camera)
    }

    const startLoop = () => {
      if (!renderer || !builtBrain) return
      if (prefersReduced) {
        renderFrame(0.016, 0)
        return
      }
      renderer.setAnimationLoop(() => {
        if (document.hidden) return
        timer.update()
        const dt = Math.min(timer.getDelta(), 0.05)
        const elapsed = timer.getElapsed()
        renderFrame(dt, elapsed)
      })
    }

    loadAnatomicalBrainAsset()
      .then(({ parts }) => {
        if (disposed || !renderer) return
        builtBrain = buildNeuralBrainFromParts(parts, { isMobile })

        builtBrain.shellGroup.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            ;(obj as THREE.Mesh).material = shellMaterial
          }
        })
        builtBrain.pathwayLines.material = pathwayMaterial
        builtBrain.neuronPoints.material = neuronMaterial
        builtBrain.synapsePoints.material = synapseMaterial
        builtBrain.signalPoints.material = signalMaterial

        // Orient Frontal pole smoothly toward hero text on left while revealing Cerebellum + Right Hemisphere
        builtBrain.rootGroup.rotation.set(0.06, -0.14, 0)
        scene.add(builtBrain.rootGroup)

        onBlueprintReadyRef.current?.(builtBrain.blueprint)
        setWebglStatus('ready')
        renderFrame(0.016, 0)
        startLoop()
      })
      .catch(() => {
        if (!disposed) {
          setWebglStatus('fallback')
        }
      })

    return () => {
      disposed = true
      renderer?.setAnimationLoop(null)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      timer.dispose()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange)

      domEl.removeEventListener('pointerdown', handlePointerDown)
      domEl.removeEventListener('pointerenter', handlePointerEnter)
      domEl.removeEventListener('pointermove', handlePointerMove)
      domEl.removeEventListener('pointerup', handlePointerUp)
      domEl.removeEventListener('pointercancel', handlePointerUp)
      domEl.removeEventListener('pointerleave', handlePointerLeave)
      domEl.removeEventListener('click', handleClick)
      domEl.removeEventListener('webglcontextlost', onContextLost)
      domEl.removeEventListener('webglcontextrestored', onContextRestored)

      if (builtBrain) {
        disposeBuiltNeuralBrain(builtBrain)
      }

      disposeBrainShaders([
        shellMaterial,
        pathwayMaterial,
        neuronMaterial,
        synapseMaterial,
        signalMaterial,
      ])

      renderer?.dispose()
      if (domEl.parentNode === container) {
        container.removeChild(domEl)
      }
    }
  }, [scrollProgressRef])

  // Render static fallback immediately on fallback, or overlay softly before ready
  return (
    <div ref={containerRef} className="relative h-full w-full" data-brain-status={webglStatus}>
      {webglStatus !== 'ready' && (
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            webglStatus === 'loading' ? 'opacity-80' : 'opacity-100'
          }`}
        >
          <BrainFallbackSvg
            activeRegion={activeRegion}
            hoveredRegion={hoveredRegion}
            onHoverRegion={onHoverRegion}
            onSelectRegion={(id) => onSelectRegion(id === activeRegion ? null : id)}
          />
        </div>
      )}

      {/* Region status screen-reader announcement */}
      <div className="sr-only" aria-live="polite">
        {activeRegion
          ? `Focused brain region: ${BRAIN_REGION_MAP[activeRegion].regionSubtitle}. ${BRAIN_REGION_MAP[activeRegion].description}`
          : 'Interactive neural brain idle overview.'}
      </div>
    </div>
  )
}
