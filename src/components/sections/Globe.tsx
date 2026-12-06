// Globo de pontos que gira sozinho e com arraste, com o marcador na Paraíba.
import { useEffect, useRef } from 'react'

const N = 1400
const GOLDEN = Math.PI * (3 - Math.sqrt(5))

export function Globe({ lat, lon, label }: { lat: number; lon: number; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const css = getComputedStyle(document.documentElement)
    const ACCENT = css.getPropertyValue('--accent').trim()
    const ON_ACCENT = css.getPropertyValue('--on-accent').trim()
    const DOT = css.getPropertyValue('--ink-muted').trim()
    const pts: [number, number, number][] = []
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = GOLDEN * i
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r])
    }
    const la = (lat * Math.PI) / 180
    const lo = (lon * Math.PI) / 180
    const mark: [number, number, number] = [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]

    // começa com a Paraíba de frente, levemente girada
    let rotY = -lo + 0.6
    const rotX = 0.18
    let vel = reduce ? 0 : 0.0022
    let dragging = false
    let lastX = 0
    let raf = 0
    let visible = true
    let size = 0
    let t = 0

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      size = r.width
      canvas.width = r.width * dpr
      canvas.height = r.width * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const project = (p: [number, number, number]) => {
      const cy = Math.cos(rotY), sy = Math.sin(rotY)
      const x1 = p[0] * cy + p[2] * sy
      const z1 = -p[0] * sy + p[2] * cy
      const cx = Math.cos(rotX), sx = Math.sin(rotX)
      const y2 = p[1] * cx - z1 * sx
      const z2 = p[1] * sx + z1 * cx
      return [x1, y2, z2]
    }
    const draw = () => {
      const R = size * 0.46
      const c = size / 2
      ctx.clearRect(0, 0, size, size)
      for (const p of pts) {
        const [x, y, z] = project(p)
        if (z < -0.15) continue
        const a = Math.max(0, z) * 0.75 + 0.08
        ctx.globalAlpha = a
        ctx.fillStyle = DOT
        const s = 1.2 + Math.max(0, z) * 1.6
        ctx.fillRect(c + x * R - s / 2, c - y * R - s / 2, s, s)
      }
      ctx.globalAlpha = 1
      const [mx, my, mz] = project(mark)
      if (mz > 0) {
        const px = c + mx * R
        const py = c - my * R
        const pulse = reduce ? 0.5 : (Math.sin(t / 18) + 1) / 2
        ctx.globalAlpha = 0.25 * (1 - pulse)
        ctx.fillStyle = ACCENT
        const ring = 8 + pulse * 18
        ctx.fillRect(px - ring / 2, py - ring / 2, ring, ring)
        ctx.globalAlpha = 1
        ctx.fillStyle = ACCENT
        ctx.fillRect(px - 5, py - 5, 10, 10)
        // rótulo do marcador, sempre do lado de dentro do globo
        ctx.font = '12px Silkscreen, monospace'
        const text = 'João Pessoa'
        const tw = ctx.measureText(text).width
        const left = px > c
        const tx = left ? px - 16 - tw - 16 : px + 16
        ctx.globalAlpha = Math.min(1, mz * 3)
        ctx.fillStyle = ACCENT
        ctx.fillRect(tx, py - 12, tw + 16, 24)
        ctx.fillStyle = ON_ACCENT
        ctx.fillText(text, tx + 8, py + 4)
        ctx.globalAlpha = 1
      }
    }
    const loop = () => {
      t++
      if (!dragging) rotY += vel
      draw()
      if (visible) raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(loop)
    })
    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId) }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      lastX = e.clientX
      rotY += dx * 0.008
      vel = reduce ? 0 : Math.max(-0.02, Math.min(0.02, dx * 0.0006)) || 0.0022
      if (reduce) draw()
    }
    const up = () => { dragging = false }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { rotY -= 0.15; draw() }
      if (e.key === 'ArrowRight') { rotY += 0.15; draw() }
    }

    resize()
    draw()
    const ro = new ResizeObserver(() => { resize(); draw() })
    ro.observe(canvas)
    io.observe(canvas)
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    canvas.addEventListener('keydown', key)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      canvas.removeEventListener('keydown', key)
    }
  }, [lat, lon])

  return <canvas ref={ref} className="globe" tabIndex={0} role="img" aria-label={label} />
}
