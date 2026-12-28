import React, { useEffect, useRef } from 'react'
import type { DimensionCardSpec } from '../../data/brainRegions'
import type { ProjectedBrainBlueprint } from './brainNetworkBuilder'

interface BrainDimensionCanvasProps {
  spec: DimensionCardSpec
  blueprint: ProjectedBrainBlueprint | null
  isHovered: boolean
}

function projectPoint(
  x: number,
  y: number,
  z: number,
  viewMode: DimensionCardSpec['viewMode'],
  yawOffset: number,
): [number, number, number] {
  // Side view (Think), Superior dorsal view (Build), Opposite Posterior-Oblique (Create)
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
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hoveredRef = useRef(isHovered)
  hoveredRef.current = isHovered

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !blueprint) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animId = 0
    let isVisible = true
    const startTime = performance.now()
    let smoothHover = hoveredRef.current ? 1 : 0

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
      smoothHover += ((hoveredRef.current ? 1 : 0) - smoothHover) * 0.12

      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const cx = w * 0.5
      const cy = h * 0.52
      const scale = Math.min(w, h) * 0.35
      const yawOffset = reducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.08 + smoothHover * 0.24

      // Soft core halo
      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.28)
      if (spec.viewMode === 'posterior-oblique') {
        halo.addColorStop(0, 'rgba(255, 177, 86, 0.28)')
        halo.addColorStop(0.4, 'rgba(138, 92, 255, 0.18)')
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)')
      } else {
        halo.addColorStop(0, 'rgba(56, 123, 255, 0.20)')
        halo.addColorStop(0.55, 'rgba(103, 195, 255, 0.05)')
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)')
      }
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, w, h)

      const { nodes, edges } = blueprint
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

      // Draw crisp filaments (stride 2 avoids dense silhouette saturation while preserving anatomy)
      ctx.lineWidth = Math.max(0.6, w / 340)
      for (let e = 0; e < edges.length; e += 2) {
        const [ia, ib] = edges[e]
        const depth = (projZ[ia] + projZ[ib]) * 0.5
        if (depth < -0.2) continue

        const warmth = (nodes[ia].warmth + nodes[ib].warmth) * 0.5
        const alpha = (0.10 + Math.max(0, (depth + 0.4) * 0.24) + smoothHover * 0.2).toFixed(2)
        if (spec.viewMode === 'posterior-oblique' && warmth > 0.65) {
          ctx.strokeStyle = `rgba(255, 177, 86, ${alpha})`
        } else if (spec.viewMode === 'posterior-oblique' && warmth > 0.35) {
          ctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`
        } else {
          ctx.strokeStyle = `rgba(103, 195, 255, ${alpha})`
        }

        ctx.beginPath()
        ctx.moveTo(projX[ia], projY[ia])
        ctx.lineTo(projX[ib], projY[ib])
        ctx.stroke()
      }

      // Draw selective glowing synapses & subtle cortical nodes
      for (let i = 0; i < nodes.length; i += 2) {
        const n = nodes[i]
        const depth = projZ[i]
        if (depth < -0.15) continue
        if (!n.isSynapse && i % 4 !== 0) continue

        const pulse = reducedMotion ? 0.6 : 0.4 + 0.6 * Math.sin(elapsed * 2.1 + i * 0.43)
        const radius = n.isSynapse
          ? Math.max(1.5, (w / 155) * (0.85 + pulse * 0.5 + smoothHover * 0.35))
          : Math.max(0.75, w / 360)

        let color = `rgba(138, 212, 255, ${(0.28 + pulse * 0.48).toFixed(2)})`
        if (spec.viewMode === 'posterior-oblique' && n.warmth > 0.68) {
          color = `rgba(255, 186, 98, ${(0.5 + pulse * 0.5).toFixed(2)})`
        } else if (spec.viewMode === 'posterior-oblique' && n.warmth > 0.35) {
          color = `rgba(178, 152, 255, ${(0.4 + pulse * 0.45).toFixed(2)})`
        }

        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(projX[i], projY[i], radius, 0, Math.PI * 2)
        ctx.fill()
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
  }, [blueprint, spec.viewMode])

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
