import { useEffect, useRef, useState } from 'react'

const greetings = [
  'Hey, say hi!',
  'Namaste!',
  'What are you building?',
  'Got an AI idea?',
  'Let’s write some code!',
  'Tell me about it!',
]

const sheet = import.meta.env.PROD ? '/images/lr-wave.webp' : '/images/lr-wave.png'

export function ContactGreeting() {
  const [index, setIndex] = useState(0)
  const [winking, setWinking] = useState(false)
  const palm = useRef<HTMLSpanElement>(null)
  const reply = useRef<Animation | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const stop = () => reply.current?.cancel()
    preference.addEventListener('change', stop)
    return () => {
      preference.removeEventListener('change', stop)
      window.clearTimeout(timer.current)
      stop()
    }
  }, [])

  function waveBack() {
    const hand = palm.current
    if (!hand || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // The parent keeps its idle rhythm. On a second tap, start the reply at
    // the angle currently on screen, without resetting the wrist to zero.
    const start = getComputedStyle(hand).transform
    reply.current?.cancel()
    reply.current = hand.animate([
      { transform: start, offset: 0 },
      { transform: 'rotate(14deg)', offset: 0.22 },
      { transform: 'rotate(-5deg)', offset: 0.47 },
      { transform: 'rotate(11deg)', offset: 0.72 },
      { transform: 'rotate(0deg)', offset: 1 },
    ].map(frame => ({ ...frame, easing: 'ease-in-out' })), { duration: 940 })
  }

  function greet() {
    waveBack()
    setIndex(previous => (previous + 1) % greetings.length)
    setWinking(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setWinking(false), 680)
  }

  return (
    <button type="button" className="contact-hello" onClick={greet}
      aria-label="Wave back to Lakshith and show another greeting" data-winking={winking}>
      <span className="hello-bubble" aria-live="polite" aria-atomic="true">
        <span key={index}>{greetings[index]} <i aria-hidden="true">✦</i></span>
      </span>
      <span className="hello-pose" aria-hidden="true">
        <span className="hello-body"><img src={sheet} loading="lazy" decoding="async" draggable="false" alt="" /></span>
        <span className="hello-expression">
          <img src={sheet} loading="lazy" decoding="async" draggable="false" alt="" />
        </span>
        <span className="hello-hand">
          <span className="hello-palm" ref={palm}>
            <img src={sheet} loading="lazy" decoding="async" draggable="false" alt="" />
          </span>
        </span>
      </span>
      <span className="hello-hint" aria-hidden="true">Wave back ↗</span>
    </button>
  )
}
