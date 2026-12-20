import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { paintGlobe } from './globeRenderer'

export function HeroOrbitVisual() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const longitude = useRef(0.78)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const followPreference = () => setPlaying(!preference.matches)
    preference.addEventListener('change', followPreference)
    return () => preference.removeEventListener('change', followPreference)
  }, [])

  useEffect(() => {
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx) return

    let frame = 0
    let previous = 0
    let visible = false
    let drag: { id: number, x: number, start: number } | undefined
    const draw = () => paintGlobe(ctx, longitude.current, document.documentElement.dataset.theme === 'dark')

    const tick = (now: number) => {
      if (now - previous >= 1000 / 30) {
        longitude.current += Math.min(60, now - previous) * 0.000105
        previous = now
        draw()
      }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (visible && playing && !drag && !document.hidden) {
        previous = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    const resize = () => {
      const scale = Math.min(2, window.devicePixelRatio || 1)
      surface.width = Math.max(1, Math.round(surface.clientWidth * scale))
      surface.height = Math.max(1, Math.round(surface.clientHeight * scale))
      draw()
    }
    const startDrag = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return
      surface.setPointerCapture(event.pointerId)
      drag = { id: event.pointerId, x: event.clientX, start: longitude.current }
      sync()
    }
    const turn = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return
      longitude.current = drag.start + (drag.x - event.clientX) * 4 / surface.clientWidth
      draw()
    }
    const release = () => {
      drag = undefined
      sync()
    }
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      longitude.current += event.key === 'ArrowLeft' ? 0.2 : -0.2
      draw()
    }

    const size = new ResizeObserver(resize)
    const theme = new MutationObserver(draw)
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    resize()
    size.observe(surface)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    viewport.observe(surface)
    document.addEventListener('visibilitychange', sync)
    surface.addEventListener('pointerdown', startDrag)
    surface.addEventListener('pointermove', turn)
    surface.addEventListener('lostpointercapture', release)
    surface.addEventListener('keydown', key)
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      theme.disconnect()
      viewport.disconnect()
      document.removeEventListener('visibilitychange', sync)
      surface.removeEventListener('pointerdown', startDrag)
      surface.removeEventListener('pointermove', turn)
      surface.removeEventListener('lostpointercapture', release)
      surface.removeEventListener('keydown', key)
    }
  }, [playing])

  return (
    <div className="hero-earth">
      <canvas ref={canvas} width={640} height={440} role="img" tabIndex={0}
        aria-label="Blue globe with dotted continents. Drag or use the left and right arrows to rotate." />
      <button onClick={() => setPlaying(current => !current)}
        aria-label={playing ? 'Pause globe rotation' : 'Play globe rotation'}>
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>
    </div>
  )
}
