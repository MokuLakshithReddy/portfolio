import React, { useEffect, useRef } from 'react'
import type { DimensionCardSpec } from '../../data/brainRegions'
import type { ProjectedBrainBlueprint } from './brainNetworkBuilder'

interface BrainDimensionCanvasProps {
  spec: DimensionCardSpec
  blueprint: ProjectedBrainBlueprint | null
  isHovered: boolean
  isStageActive?: boolean
}

function projectPoint(
  x: number,
  y: number,
  z: number,
  viewMode: DimensionCardSpec['viewMode'],
  yawOffset: number,
): [number, number, number] {
  let rx = 0.08
  let ry = -1.24 + yawOffset
  if (viewMode === 'superior') {
    rx = 1.48
    ry = 0.04 + yawOffset * 0.5
  } else if (viewMode === 'posterior-oblique') {
    rx = 0.14
    ry = 1.32 + yawOffset
  }

  const cosY = Math.cos(ry)
  const sinY = Math.sin(ry)
  const x1 = x * cosY + z * sinY
  const z1 = -x * sinY + z * cosY

  const cosX = Math.cos(rx)
  const sinX = Math.sin(rx)
  const y2 = y * cosX - z1 * sinX
  const z2 = y * sinX + z1 * cosX

  return [x1, y2, z2]
}

export const BrainDimensionCanvas: React.FC<BrainDimensionCanvasProps> = ({
  spec,
  blueprint,
  isHovered,
  isStageActive = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hoveredRef = useRef(isHovered)
  const stageActiveRef = useRef(isStageActive)
  hoveredRef.current = isHovered
  stageActiveRef.current = isStageActive

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !blueprint) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animId = 0
    let isVisible = true
    const startTime = performance.now()
    let smoothFocus = hoveredRef.current ? 1 : stageActiveRef.current ? 0.55 : 0

    // Pre-select deterministic axon edge sparks specific to each dimension's active region
    const activeEdgeIndices: number[] = []
    for (let e = 0; e < blueprint.edges.length; e += 2) {
      const [ia, ib] = blueprint.edges[e]
      const na = blueprint.nodes[ia]
      const nb = blueprint.nodes[ib]
      const matchesDimension =
        (spec.id === 'think' && (na.regionId === 'think' || nb.regionId === 'learn')) ||
        (spec.id === 'build' &&
          (na.regionId === 'build' || Math.abs(na.x) < 0.22 || Math.abs(nb.x) < 0.22)) ||
        (spec.id === 'create' &&
          (na.regionId === 'create' || na.warmth > 0.35 || nb.warmth > 0.35))
      if (matchesDimension && activeEdgeIndices.length < 36) {
        activeEdgeIndices.push(e)
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const w = Math.max(120, Math.round(rect.width * dpr))
      const h = Math.max(120, Math.round(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
    }

    const renderFrame = (now: number) => {
      resize()
      const elapsed = (now - startTime) / 1000
      const targetFocus = hoveredRef.current ? 1 : stageActiveRef.current ? 0.55 : 0
      smoothFocus += (targetFocus - smoothFocus) * 0.12

      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const cx = w * 0.5
      const cy = h * 0.52
      const scale = Math.min(w, h) * 0.355
      const yawOffset = reducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.08 + smoothFocus * 0.24

      // Soft dimension-specific core halo
      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.32)
      if (spec.viewMode === 'posterior-oblique') {
        halo.addColorStop(0, `rgba(255, 177, 86, ${(0.24 + smoothFocus * 0.12).toFixed(2)})`)
        halo.addColorStop(0.42, `rgba(138, 92, 255, ${(0.18 + smoothFocus * 0.1).toFixed(2)})`)
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)')
      } else if (spec.viewMode === 'superior') {
        halo.addColorStop(0, `rgba(56, 123, 255, ${(0.22 + smoothFocus * 0.12).toFixed(2)})`)
        halo.addColorStop(0.55, 'rgba(103, 195, 255, 0.07)')
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)')
      } else {
        halo.addColorStop(0, `rgba(103, 195, 255, ${(0.22 + smoothFocus * 0.12).toFixed(2)})`)
        halo.addColorStop(0.55, 'rgba(56, 123, 255, 0.06)')
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)')
      }
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, w, h)

      const { nodes, edges, outlineSample } = blueprint

      // Volumetric anatomical dark-matter cortical shading from real GLB outlineSample
      for (let i = 0; i < outlineSample.length; i++) {
        const o = outlineSample[i]
        const [ox, oy, oz] = projectPoint(o.x, o.y, o.z, spec.viewMode, yawOffset)
        if (oz < -0.35) continue
        const sx = cx + ox * scale
        const sy = cy - oy * scale
        const r = Math.max(2.2, scale * 0.068)
        const ridge = Math.max(0, Math.min(1, (o.curvature - 0.35) * 1.8))
        const depthNorm = Math.max(0, Math.min(1, (oz + 0.5) * 0.75))

        if (oz > 0.05 && ridge > 0.35) {
          const rimAlpha = (0.04 + ridge * depthNorm * (0.08 + smoothFocus * 0.06)).toFixed(3)
          ctx.fillStyle =
            spec.viewMode === 'posterior-oblique' && o.warmth > 0.55
              ? `rgba(167, 139, 250, ${rimAlpha})`
              : `rgba(56, 123, 255, ${rimAlpha})`
        } else {
          ctx.fillStyle = `rgba(3, 8, 22, ${(0.35 + depthNorm * 0.35).toFixed(2)})`
        }
        ctx.beginPath()
        ctx.arc(sx, sy, r, 0, Math.PI * 2)
        ctx.fill()
      }

      const projX = new Float32Array(nodes.length)
      const projY = new Float32Array(nodes.length)
      const projZ = new Float32Array(nodes.length)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const [px, py, pz] = projectPoint(n.x, n.y, n.z, spec.viewMode, yawOffset)
        projX[i] = cx + px * scale
        projY[i] = cy - py * scale
        projZ[i] = pz
      }

      // Draw cortical filaments with dimension-specific regional emphasis
      ctx.lineWidth = Math.max(0.6, w / 340)
      for (let e = 0; e < edges.length; e += 2) {
        const [ia, ib] = edges[e]
        const depth = (projZ[ia] + projZ[ib]) * 0.5
        if (depth < -0.22) continue

        const na = nodes[ia]
        const nb = nodes[ib]
        const isPriorityEdge =
          (spec.id === 'think' && (na.regionId === 'think' || nb.regionId === 'learn')) ||
          (spec.id === 'build' &&
            (na.regionId === 'build' || Math.abs(na.x) < 0.22 || Math.abs(nb.x) < 0.22)) ||
          (spec.id === 'create' && (na.regionId === 'create' || na.warmth > 0.35))

        const warmth = (na.warmth + nb.warmth) * 0.5
        const regionBoost = isPriorityEdge ? 0.14 + smoothFocus * 0.18 : -0.03
        const alpha = Math.max(
          0.04,
          Math.min(0.72, 0.09 + Math.max(0, (depth + 0.4) * 0.2) + regionBoost),
        ).toFixed(2)

        if (spec.viewMode === 'posterior-oblique' && warmth > 0.65) {
          ctx.strokeStyle = `rgba(255, 177, 86, ${alpha})`
        } else if (spec.viewMode === 'posterior-oblique' && warmth > 0.35) {
          ctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`
        } else if (spec.id === 'think' && isPriorityEdge) {
          ctx.strokeStyle = `rgba(128, 212, 255, ${alpha})`
        } else {
          ctx.strokeStyle = `rgba(74, 154, 255, ${alpha})`
        }

        ctx.beginPath()
        ctx.moveTo(projX[ia], projY[ia])
        ctx.lineTo(projX[ib], projY[ib])
        ctx.stroke()
      }

      // Draw selective glowing synapses & regional highlights
      for (let i = 0; i < nodes.length; i += 2) {
        const n = nodes[i]
        const depth = projZ[i]
        if (depth < -0.15) continue
        if (!n.isSynapse && i % 4 !== 0) continue

        const isPriorityNode =
          (spec.id === 'think' && (n.regionId === 'think' || n.regionId === 'learn')) ||
          (spec.id === 'build' && (n.regionId === 'build' || Math.abs(n.x) < 0.24)) ||
          (spec.id === 'create' && (n.regionId === 'create' || n.warmth > 0.35))

        const pulse = reducedMotion ? 0.6 : 0.4 + 0.6 * Math.sin(elapsed * 2.2 + i * 0.43)
        const baseRadius = n.isSynapse ? w / 155 : w / 360
        const radius = Math.max(
          0.75,
          baseRadius * (0.85 + pulse * 0.45 + (isPriorityNode ? smoothFocus * 0.42 : 0)),
        )

        const alpha = (isPriorityNode ? 0.42 + pulse * 0.48 : 0.2 + pulse * 0.3).toFixed(2)
        let color = `rgba(138, 212, 255, ${alpha})`
        if (spec.viewMode === 'posterior-oblique' && n.warmth > 0.68) {
          color = `rgba(255, 186, 98, ${Math.min(1, Number(alpha) + 0.15).toFixed(2)})`
        } else if (spec.viewMode === 'posterior-oblique' && n.warmth > 0.35) {
          color = `rgba(178, 152, 255, ${alpha})`
        }

        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(projX[i], projY[i], radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // Travelling electrical signal packets along active dimension pathways
      if (!reducedMotion && activeEdgeIndices.length > 0) {
        for (let s = 0; s < activeEdgeIndices.length; s += 2) {
          const edgeIdx = activeEdgeIndices[s]
          const [ia, ib] = edges[edgeIdx]
          const speed = 0.75 + (s % 5) * 0.22 + smoothFocus * 0.45
          const t = (elapsed * speed + s * 0.17) % 1
          const sx = projX[ia] + (projX[ib] - projX[ia]) * t
          const sy = projY[ia] + (projY[ib] - projY[ia]) * t
          const sparkAlpha = (0.45 + Math.sin(t * Math.PI) * 0.5).toFixed(2)

          ctx.fillStyle =
            spec.id === 'create'
              ? `rgba(255, 206, 128, ${sparkAlpha})`
              : `rgba(220, 244, 255, ${sparkAlpha})`
          ctx.beginPath()
          ctx.arc(sx, sy, Math.max(1.3, w / 210), 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const tick = (now: number) => {
      if (!isVisible || document.hidden || reducedMotion) {
        animId = 0
        return
      }
      renderFrame(now)
      animId = requestAnimationFrame(tick)
    }

    renderFrame(performance.now())
    if (!reducedMotion) {
      animId = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible && !reducedMotion && !animId && !document.hidden) {
          animId = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.05 },
    )
    io.observe(canvas)

    const onVisibility = () => {
      if (!document.hidden && isVisible && !reducedMotion && !animId) {
        animId = requestAnimationFrame(tick)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      if (animId) cancelAnimationFrame(animId)
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [blueprint, spec.id, spec.viewMode])

  return (
    <div className="relative h-full w-full flex items-center justify-center">
      {blueprint ? (
        <canvas
          ref={canvasRef}
          className="h-full w-full"
          aria-label={`${spec.title} neural brain projection (${spec.viewMode} view)`}
        />
      ) : (
        <svg viewBox="0 0 180 180" className="h-4/5 w-4/5 opacity-80" aria-hidden="true">
          <circle cx="90" cy="90" r="56" fill="none" stroke={spec.accentHex} strokeOpacity="0.35" strokeDasharray="3 4" />
          <circle cx="90" cy="90" r="24" fill={spec.secondaryHex ?? spec.accentHex} fillOpacity="0.18" />
        </svg>
      )}
    </div>
  )
}
