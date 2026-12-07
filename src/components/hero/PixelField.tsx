// Grade de pixels que esquenta onde o cursor passa e esfria sozinha.
// Ideia do "Agency Hero / kiln-pixel-heat-hero" (Clevision, 21st.dev), reescrita do zero.
import { useEffect, useRef } from 'react'
import { onThemeChange } from '../../lib/theme'

const CELL = 16 // múltiplo do pixel da ilustração escalada
const GAP = 4
const RADIUS = 5 // em células
const DECAY = 0.94

// rampa de calor: vem do token --field-ramp de cada tema (frio, roxo, verde do ∞, ponta)
let RAMP: [number, number, number][] = [[44, 43, 40], [59, 36, 102], [126, 217, 87], [201, 242, 184]]
function readRamp() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--field-ramp')
  const hex = raw.match(/#[0-9a-f]{6}/gi)
  if (hex && hex.length >= 2) RAMP = hex.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number])
}
function ramp(t: number) {
  const x = Math.min(0.999, Math.max(0, t)) * (RAMP.length - 1)
  const i = Math.floor(x)
  const f = x - i
  const a = RAMP[i]
  const b = RAMP[i + 1]
  return `rgb(${a[0] + (b[0] - a[0]) * f | 0} ${a[1] + (b[1] - a[1]) * f | 0} ${a[2] + (b[2] - a[2]) * f | 0})`
}

export function PixelField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cols = 0
    let rows = 0
    let heat = new Float32Array(0)
    let seed = new Float32Array(0)
    let raf = 0
    let running = false
    let visible = true
    let last = { x: -1, y: -1 }
    const dpr = Math.min(2, window.devicePixelRatio || 1)

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      canvas.width = r.width * dpr
      canvas.height = r.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(r.width / CELL)
      rows = Math.ceil(r.height / CELL)
      heat = new Float32Array(cols * rows)
      seed = new Float32Array(cols * rows).map(() => Math.random())
      draw()
    }

    const draw = () => {
      const r = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, r.width, r.height)
      const size = CELL - GAP
      for (let y = 0; y < rows; y++) {
        // vinheta: some perto do topo, onde fica o texto
        const fade = Math.min(1, y / (rows * 0.5))
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x
          const h = heat[i]
          const s = seed[i]
          if (h < 0.02) {
            if (s > 0.86) {
              ctx.globalAlpha = 0.16 + 0.24 * fade * (s - 0.86) / 0.14
              ctx.fillStyle = ramp(0.05)
              ctx.fillRect(x * CELL, y * CELL, size, size)
            }
            continue
          }
          ctx.globalAlpha = Math.min(1, 0.25 + h)
          ctx.fillStyle = ramp(h * (0.7 + s * 0.3))
          ctx.fillRect(x * CELL, y * CELL, size, size)
        }
      }
      ctx.globalAlpha = 1
    }

    const tick = () => {
      let alive = false
      for (let i = 0; i < heat.length; i++) {
        if (heat[i] > 0.005) { heat[i] *= DECAY; alive = true } else heat[i] = 0
      }
      draw()
      if (alive && visible) raf = requestAnimationFrame(tick)
      else running = false
    }
    const wake = () => { if (!running && visible) { running = true; raf = requestAnimationFrame(tick) } }

    const stamp = (cx: number, cy: number, power: number) => {
      for (let dy = -RADIUS; dy <= RADIUS; dy++) {
        for (let dx = -RADIUS; dx <= RADIUS; dx++) {
          const x = cx + dx
          const y = cy + dy
          if (x < 0 || y < 0 || x >= cols || y >= rows) continue
          const d = Math.sqrt(dx * dx + dy * dy) / RADIUS
          if (d > 1) continue
          const i = y * cols + x
          heat[i] = Math.min(1, heat[i] + power * (1 - d) * (1 - d) * (0.6 + seed[i] * 0.4))
        }
      }
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const px = e.clientX - r.left
      const py = e.clientY - r.top
      if (px < 0 || py < 0 || px > r.width || py > r.height) return
      const cx = Math.floor(px / CELL)
      const cy = Math.floor(py / CELL)
      if (cx === last.x && cy === last.y) return
      // interpola para não deixar buracos em movimento rápido
      const steps = last.x < 0 ? 1 : Math.max(Math.abs(cx - last.x), Math.abs(cy - last.y))
      for (let s = 1; s <= steps; s++) {
        const ix = last.x < 0 ? cx : Math.round(last.x + ((cx - last.x) * s) / steps)
        const iy = last.y < 0 ? cy : Math.round(last.y + ((cy - last.y) * s) / steps)
        stamp(ix, iy, 0.22)
      }
      last = { x: cx, y: cy }
      wake()
    }
    const onLeave = () => { last = { x: -1, y: -1 } }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake() })
    io.observe(canvas)
    readRamp()
    const offTheme = onThemeChange(() => { readRamp(); draw() })
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }
    return () => {
      offTheme()
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
