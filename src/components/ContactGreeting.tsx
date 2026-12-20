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
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function greet() {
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
        <span className="hello-hand"><img src={sheet} loading="lazy" decoding="async" draggable="false" alt="" /></span>
      </span>
      <span className="hello-hint" aria-hidden="true">Wave back ↗</span>
    </button>
  )
}
