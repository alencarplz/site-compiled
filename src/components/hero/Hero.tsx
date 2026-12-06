// Hero: título em cascata, sala em pixel art com a TV ligando, e ao rolar a câmera
// entra na tela da TV. A tela tem a mesma cor do fundo da página, então a próxima
// seção começa "dentro" do computador.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { hero, links } from '../../content'
import { PixelField } from './PixelField'
import { Scramble } from './Scramble'
import { PixelClock } from './PixelClock'
import './hero.css'

const ease = [0.22, 1, 0.36, 1] as const
// Tela da TV na ilustração (379 x 216 pixels lógicos): x 131, y 58, 116 x 62.
const TV = { x: 131 / 379, y: 58 / 216, w: 116 / 379, h: 62 / 216 }

const hotspots = [
  { href: '#sobre', label: 'Grow, share, connect, build', x: 5, y: 18, w: 64, h: 40 },
  { href: '#palestra', label: 'A primeira palestra', x: 77, y: 14, w: 40, h: 56 },
  { href: '#diretoria', label: 'Quem faz a Compiled', x: 22, y: 90, w: 42, h: 18 },
  { href: '#origem', label: 'Onde tudo começou', x: 86, y: 88, w: 16, h: 20 },
  { href: links.github, label: 'GitHub da Compiled', x: 7, y: 178, w: 24, h: 32, external: true },
]
const pct = (v: number, total: number) => `${(v / total) * 100}%`

// No fim do zoom, o lema entra palavra a palavra na tela que agora ocupa tudo.
function LemaWord({ word, i, progress }: { word: string; i: number; progress: MotionValue<number> }) {
  const start = 0.62 + i * 0.05
  const opacity = useTransform(progress, [start, start + 0.05], [0, 1])
  const y = useTransform(progress, [start, start + 0.06], [24, 0])
  return <motion.span style={{ opacity, y }}>{word}{i === 3 && <i className="tv__cursor" />}</motion.span>
}

export function Hero({ ready }: { ready: boolean }) {
  const reduce = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const sticky = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const [geo, setGeo] = useState({ dx: 0, dy: 0, s: 1 })
  const [booted, setBooted] = useState(false)

  // Mede onde a TV está e quanto ampliar para ela cobrir a tela inteira.
  useLayoutEffect(() => {
    const measure = () => {
      const st = sticky.current
      const r = room.current
      if (!st || !r) return
      // soma os offsets até o sticky (offsetTop ignora transform, então a medida é estável)
      let L = 0
      let T = 0
      let el: HTMLElement | null = r
      while (el && el !== st) { L += el.offsetLeft; T += el.offsetTop; el = el.offsetParent as HTMLElement | null }
      const W = r.offsetWidth
      const H = r.offsetHeight
      const vw = st.clientWidth
      const vh = st.clientHeight
      const tcx = L + W * (TV.x + TV.w / 2)
      const tcy = T + H * (TV.y + TV.h / 2)
      const s = Math.max(vw / (W * TV.w), vh / (H * TV.h)) * 1.06
      setGeo({ dx: vw / 2 - tcx, dy: vh / 2 - tcy, s })
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (sticky.current) ro.observe(sticky.current)
    if (room.current) ro.observe(room.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!ready) return
    const id = window.setTimeout(() => setBooted(true), reduce ? 0 : 1250)
    return () => window.clearTimeout(id)
  }, [ready, reduce])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const k = useTransform(scrollYProgress, [0.06, 0.82], [0, 1], { clamp: true })
  const kEased = useTransform(k, (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2))
  const scale = useTransform(kEased, (v) => Math.pow(geo.s, v))
  const x = useTransform(kEased, (v) => geo.dx * v)
  const y = useTransform(kEased, (v) => geo.dy * v)
  const copyOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0])
  const copyY = useTransform(scrollYProgress, [0, 0.2], [0, -48])
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0])
  const termOpacity = useTransform(k, [0.5, 0.7], [1, 0])
  const tvLemaOpacity = useTransform(k, [0.1, 0.25], [1, 0])
  const lemaWords = ['grow', 'share', 'connect', 'build']

  const words: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: reduce ? 0 : 0.25 } },
  }
  const word: Variants = {
    hidden: reduce ? { opacity: 0 } : { y: '110%' },
    show: { y: '0%', opacity: 1, transition: { duration: reduce ? 0 : 0.8, ease } },
  }
  const after = (delay: number): Variants => ({
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease } },
  })

  const firstLine = hero.title[0].split(' ')
  const state = ready ? 'show' : 'hidden'

  return (
    <section id="home" ref={section} className="hero" data-reduce={reduce || undefined}>
      <div ref={sticky} className="hero__sticky">
        <motion.div className="hero__field" style={{ opacity: reduce ? 1 : fieldOpacity }}>
          <PixelField className="hero__field-canvas" />
        </motion.div>

        <motion.div className="hero__head" style={reduce ? undefined : { opacity: copyOpacity, y: copyY }}>
          <motion.h1 className="hero__title" variants={words} initial="hidden" animate={state} aria-label={hero.title.join(' ')}>
            <span className="hero__line" aria-hidden="true">
              {firstLine.map((w, i) => (
                <span className="hero__mask" key={i}><motion.span className="hero__word" variants={word}>{w}</motion.span></span>
              ))}
            </span>
            <span className="hero__line" aria-hidden="true">
              <span className="hero__mask"><motion.span className="hero__word" variants={word}>o</motion.span></span>
              <span className="hero__mask">
                <motion.span className="hero__word hero__word--pixel" variants={word}>
                  <Scramble text="primeiro passo." start={ready} duration={1100} />
                </motion.span>
              </span>
            </span>
          </motion.h1>

        </motion.div>

        <div className="hero__lower">
          <motion.div className="hero__aside" style={reduce ? undefined : { opacity: copyOpacity, y: copyY }}>
            <motion.p className="hero__body" variants={after(0.75)} initial="hidden" animate={state}>{hero.body}</motion.p>
            <motion.div className="hero__actions" variants={after(0.9)} initial="hidden" animate={state}>
              <a className="btn btn--primary" href="#participar">
                {hero.cta}
                <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />
              </a>
              <a className="btn btn--text" href="#palestra">{hero.secondary}</a>
            </motion.div>
          </motion.div>
        <div className="hero__stage">
          <motion.div
            ref={room}
            className="room"
            style={reduce ? undefined : { x, y, scale, originX: TV.x + TV.w / 2, originY: TV.y + TV.h / 2 }}
          >
            <motion.div
              className="room__art"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={ready ? { opacity: 1, y: 0, clipPath: 'inset(-40% -10% -10% -10%)' } : undefined}
              transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.45, ease: [0.65, 0, 0.35, 1] }}
            >
              <img src="/img/room-1x.png" alt="Ilustração em pixel art de um quarto à noite: TV, teclado, livros na estante, pôster da palestra de 03.11 e um quadro com grow, share, connect, build." width={379} height={216} />
              {/* relógio com a hora real, por cima dos dígitos da arte */}
              <span className="room__clock-face" style={{ left: pct(130, 379), top: pct(24, 216), width: pct(21, 379), height: pct(7, 216) }} />
              <span className="room__clock-slot" style={{ left: pct(132, 379), top: pct(25, 216), width: pct(17, 379), height: pct(5, 216) }}>
                <PixelClock />
              </span>
              <span className="room__led" style={{ left: pct(134, 379), top: pct(124, 216), width: pct(2, 379), height: pct(2, 216) }} />

              <div className="room__screen" data-on={booted} style={{ left: pct(TV.x * 379, 379), top: pct(TV.y * 216, 216), width: pct(TV.w * 379, 379), height: pct(TV.h * 216, 216) }} aria-hidden="true">
                <div className="tv">
                  <motion.div className="tv__term" style={reduce ? undefined : { opacity: termOpacity }}>
                    <p className="tv__line" style={{ ['--d' as string]: 0 }}><span className="tv__prompt">visitor@compiled:~$</span> compiled --start</p>
                    <p className="tv__line" style={{ ['--d' as string]: 1 }}>carregando comunidade...</p>
                    <p className="tv__line tv__line--ok" style={{ ['--d' as string]: 2 }}>pronto.</p>
                  </motion.div>
                  <motion.p className="tv__lema" style={reduce ? undefined : { opacity: tvLemaOpacity }}>
                    <span>grow</span><span>share</span><span>connect</span><span>build<i className="tv__cursor" /></span>
                  </motion.p>
                </div>
              </div>

              {hotspots.map((h) => (
                <a
                  key={h.label}
                  className="room__spot"
                  href={h.href}
                  {...(h.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  style={{ left: pct(h.x, 379), top: pct(h.y, 216), width: pct(h.w, 379), height: pct(h.h, 216) }}
                >
                  <span className="room__tip">{h.label}</span>
                </a>
              ))}
            </motion.div>
          </motion.div>
        </div>
        </div>

        {!reduce && (
          <p className="hero__lema" aria-hidden="true">
            {lemaWords.map((w, i) => <LemaWord key={w} word={w} i={i} progress={scrollYProgress} />)}
          </p>
        )}

        <motion.div className="hero__hint" style={{ opacity: hintOpacity }}>
          <motion.a href="#sobre" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ delay: reduce ? 0 : 2.2 }}>
            <ArrowDown aria-hidden="true" size={16} strokeWidth={1.8} />
            Role para entrar na tela
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
