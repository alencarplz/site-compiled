// Mapa do Brasil em pontos (malha oficial do IBGE, ver brazil-dots.ts).
// Ao aparecer, os pontos acendem em onda saindo de João Pessoa. A Paraíba fica no verde
// da identidade, João Pessoa tem um marcador pulsando, e os pontos perto do cursor acendem.
import { useEffect, useRef } from 'react'
import { onThemeChange } from '../../lib/theme'
import { JOAO_PESSOA, MAP_COLS, MAP_ROWS, MAP_RUNS } from './brazil-dots'

type Dot = { x: number; y: number; pb: boolean; d: number }

// expande as faixas (linha, coluna inicial, coluna final, tipo) em pontos
const DOTS: Dot[] = []
for (let i = 0; i < MAP_RUNS.length; i += 4) {
  const [row, c0, c1, kind] = MAP_RUNS.slice(i, i + 4)
  for (let col = c0; col <= c1; col++) {
    const d = Math.hypot(col - JOAO_PESSOA.col, row - JOAO_PESSOA.row)
    DOTS.push({ x: col, y: row, pb: kind === 2, d })
  }
}
const MAX_D = Math.max(...DOTS.map((p) => p.d))
const WAVE = 1400 // ms para a onda cruzar o país
const LABEL = 'João Pessoa'

export function BrazilMap({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(2, window.devicePixelRatio || 1)

    let INK = '', ACCENT = '', MARK_INK = ''
    const readColors = () => {
      const css = getComputedStyle(document.documentElement)
      INK = css.getPropertyValue('--heading').trim()
      ACCENT = css.getPropertyValue('--accent').trim()
      MARK_INK = css.getPropertyValue('--mark-ink').trim()
    }
    readColors()

    let W = 0, H = 0, cell = 0
    let started = -1 // instante em que a onda começou
    let visible = false
    let raf = 0
    let pointer = { x: -999, y: -999 }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      W = r.width
      H = r.height
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cell = Math.min(W / MAP_COLS, H / MAP_ROWS)
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, W, H)
      const ox = (W - cell * MAP_COLS) / 2
      const oy = (H - cell * MAP_ROWS) / 2
      const size = Math.max(1, cell * 0.62)
      const elapsed = reduce ? Infinity : started < 0 ? 0 : now - started

      for (const p of DOTS) {
        // onda: cada ponto acende quando a frente passa por ele, com um brilho que assenta
        const t = (elapsed - (p.d / MAX_D) * WAVE) / 260
        if (t <= 0) continue
        const settle = Math.min(1, t)
        const cx = ox + (p.x + 0.5) * cell
        const cy = oy + (p.y + 0.5) * cell
        const near = Math.max(0, 1 - Math.hypot(cx - pointer.x, cy - pointer.y) / (cell * 7))
        const flash = t < 1 ? 1 - t : 0
        if (p.pb) {
          ctx.globalAlpha = 1
          ctx.fillStyle = ACCENT
        } else {
          ctx.globalAlpha = Math.min(1, (0.26 + near * 0.6) * settle + flash * 0.5)
          ctx.fillStyle = flash > 0.3 ? ACCENT : INK
        }
        const s = size * (1 + near * 0.35)
        ctx.fillRect(cx - s / 2, cy - s / 2, s, s)
      }

      // marcador em João Pessoa, depois que a onda saiu dele
      if (elapsed > 200) {
        const mx = ox + (JOAO_PESSOA.col + 0.5) * cell
        const my = oy + (JOAO_PESSOA.row + 0.5) * cell
        const pulse = reduce ? 0.5 : ((now / 1400) % 1)
        ctx.globalAlpha = 0.35 * (1 - pulse)
        ctx.fillStyle = ACCENT
        const ring = cell * (2 + pulse * 5)
        ctx.fillRect(mx - ring / 2, my - ring / 2, ring, ring)
        ctx.globalAlpha = 1
        const m = cell * 1.8
        ctx.fillRect(mx - m / 2, my - m / 2, m, m)

        // rótulo acima do marcador, alinhado pela direita: à esquerda ele cobriria a Paraíba
        const fs = Math.max(11, Math.round(cell * 1.9))
        ctx.font = `${fs}px Silkscreen, monospace`
        const tw = ctx.measureText(LABEL).width
        const pad = fs * 0.6
        const bw = tw + pad * 2
        const bh = fs * 1.9
        const bx = mx + m / 2 - bw
        const by = my - m / 2 - cell * 1.2 - bh
        ctx.fillStyle = ACCENT
        ctx.fillRect(bx, by, bw, bh)
        ctx.fillStyle = MARK_INK
        ctx.textBaseline = 'middle'
        ctx.fillText(LABEL, bx + pad, by + bh / 2 + fs * 0.06)
      }
      ctx.globalAlpha = 1
    }

    const loop = (now: number) => {
      draw(now)
      if (visible && !reduce) raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && e.intersectionRatio > 0.3 && started < 0) started = performance.now()
      if (visible) raf = requestAnimationFrame(loop)
    }, { threshold: [0, 0.3] })

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const leave = () => { pointer = { x: -999, y: -999 } }

    resize()
    draw(performance.now())
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()) })
    ro.observe(canvas)
    io.observe(canvas)
    const offTheme = onThemeChange(() => { readColors(); draw(performance.now()) })
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      offTheme()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={ref} className="brazil-map" role="img" aria-label={label} />
}
