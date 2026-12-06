// Texto que decodifica de ruído para as letras reais, da esquerda para a direita.
// Ideia do "Scramble Text" (kevingirelli, 21st.dev), reescrita do zero.
import { useEffect, useState } from 'react'

const GLYPHS = '!<>-_\\/[]{}=+*^?#01'

export function Scramble({ text, start, duration = 900, className }: {
  text: string
  start: boolean
  duration?: number
  className?: string
}) {
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (!start) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOut(text); return }
    const t0 = performance.now()
    let raf = 0
    const frame = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const settled = Math.floor(p * text.length)
      let s = ''
      for (let i = 0; i < text.length; i++) {
        const c = text[i]
        if (i < settled || c === ' ') s += c
        else s += GLYPHS[(Math.random() * GLYPHS.length) | 0]
      }
      setOut(s)
      if (p < 1) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [start, text, duration])

  return (
    <span className={className}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}
