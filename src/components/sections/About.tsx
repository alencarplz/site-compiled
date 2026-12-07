import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { manifesto, stats, why } from '../../content'
import { Cascade, Item, LinesTitle } from '../Reveal'

// Palavra que acende conforme a leitura avança com o scroll.
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return <motion.span className="manifesto__word" style={{ opacity }}>{children} </motion.span>
}

function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = manifesto.split(' ')
  if (reduce) return <p className="manifesto">{manifesto}</p>
  return (
    <p ref={ref} className="manifesto" aria-label={manifesto}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
        ))}
      </span>
    </p>
  )
}

function Count({ to, prefix }: { to: number; prefix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1100)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, to])
  return <span ref={ref}>{prefix}{n}</span>
}

export function About() {
  return (
    <section id="sobre" className="section about">
      <div className="wrap">
        <Manifesto />

        <Cascade className="stats" as="ul" stagger={0.1}>
          {stats.map((s) => (
            <Item as="li" className="stat" key={s.label}>
              <span className="stat__value"><Count to={s.value} prefix={s.prefix} /></span>
              <span className="stat__label">{s.label}</span>
            </Item>
          ))}
        </Cascade>

        <Cascade className="why" stagger={0.1}>
          <div className="why__head">
            <LinesTitle className="h2" lines={['A comunidade', 'acelera o resto']} highlight="acelera" />
            <Item as="p" className="lead">{why.body}</Item>
          </div>
          <div className="bento">
            <Item className="bento__card bento__card--photo">
              <img src="/img/plateia.jpg" alt="Estudantes reunidos no Auditório José Marques depois da primeira palestra" loading="lazy" width={1050} height={1400} />
              <div className="bento__text">
                <h3 className="h3">{why.pillars[0].title}</h3>
                <p>{why.pillars[0].body}</p>
              </div>
            </Item>
            <Item className="bento__card bento__card--code">
              <pre className="bento__code" aria-hidden="true">{`git checkout -b ideia
git commit -m "primeiro passo"
git push origin compiled`}</pre>
              <div className="bento__text">
                <h3 className="h3">{why.pillars[1].title}</h3>
                <p>{why.pillars[1].body}</p>
              </div>
            </Item>
            <Item className="bento__card bento__card--ask">
              <span className="bento__ask" aria-hidden="true">?</span>
              <div className="bento__text">
                <h3 className="h3">{why.pillars[2].title}</h3>
                <p>{why.pillars[2].body}</p>
              </div>
            </Item>
          </div>
        </Cascade>
      </div>
    </section>
  )
}
