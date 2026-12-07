import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { links, nav } from '../../content'
import { LogoWord } from '../logo/LogoWord'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])
  return (
    <footer ref={ref} className="footer">
      <div className="wrap footer__grid">
        <p className="footer__lema">grow · share · connect · build</p>
        <nav className="footer__nav" aria-label="Rodapé">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a href="#participar">Participar</a>
        </nav>
        <div className="footer__contact">
          <a href={`mailto:${links.email}`}>{links.email}</a>
          <a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <p className="footer__place">Unidade Acadêmica de Informática · IFPB Campus João Pessoa</p>
      </div>
      <div className="footer__mark" aria-hidden="true">
        <motion.div style={reduce ? undefined : { y }}>
          <LogoWord className="footer__word" inView stagger={0.14} draw={1.1} />
        </motion.div>
      </div>
    </footer>
  )
}
