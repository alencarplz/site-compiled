// Relógio digital da ilustração com a hora real de João Pessoa, desenhado
// no mesmo pixel lógico da arte (dígitos 3x5).
import { useEffect, useState } from 'react'

const DIGITS: Record<string, string[]> = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '011', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
}

function now() {
  const parts = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'America/Fortaleza' }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '00'
  return { hh: get('hour'), mm: get('minute'), ss: Number(get('second')) }
}

export function PixelClock() {
  const [t, setT] = useState(now)
  useEffect(() => {
    const id = window.setInterval(() => setT(now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const rects: { x: number; y: number }[] = []
  const put = (ch: string, ox: number) => {
    DIGITS[ch].forEach((row, y) => row.split('').forEach((b, x) => { if (b === '1') rects.push({ x: ox + x, y }) }))
  }
  put(t.hh[0], 0); put(t.hh[1], 4); put(t.mm[0], 10); put(t.mm[1], 14)
  const colon = t.ss % 2 === 0

  return (
    <svg className="room__clock" viewBox="0 0 17 5" shapeRendering="crispEdges" role="img" aria-label={`Agora são ${t.hh}:${t.mm} em João Pessoa`}>
      {rects.map((r, i) => <rect key={i} x={r.x} y={r.y} width={1} height={1} />)}
      {colon && (<><rect x={8} y={1} width={1} height={1} /><rect x={8} y={3} width={1} height={1} /></>)}
    </svg>
  )
}
