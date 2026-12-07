// Navbar portada do portfólio (PortfolioHeader): larga e transparente no topo,
// vira cápsula de vidro com um pouco de scroll e a marca recolhe até sobrar o ∞.
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import GlassSurface from './glass/GlassSurface'
import { LogoWord } from './logo/LogoWord'
import { InfinityMark } from './logo/InfinityMark'
import { ThemeToggle } from './ThemeToggle'
import { nav } from '../content'
import './header.css'

const easeCasa = [0.22, 1, 0.36, 1] as const
const easeIdaWidth = [0.65, 0, 0.35, 1] as const
const WORD_WIDTH = 124 // largura da palavra "compiled" na nav (504x99 em 24px de altura)

export function Header({ ready }: { ready: boolean }) {
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [wide, setWide] = useState(true)
  const [current, setCurrent] = useState<string | null>(null)

  // Seção atual: aria-current="location" no link da seção que ocupa o meio da tela.
  useEffect(() => {
    const ids = [...nav.map((n) => n.href.slice(1)), 'participar']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id) })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    const top = () => { if (window.scrollY < 200) setCurrent(null) }
    window.addEventListener('scroll', top, { passive: true })
    return () => { observer.disconnect(); window.removeEventListener('scroll', top) }
  }, [])

  // Mesma histerese do portfólio: desce e vira cápsula, sobe perto do topo e volta ao largo.
  useEffect(() => {
    let lastY = window.scrollY
    let direction = 0
    let dirDistance = 0
    const update = () => {
      const y = window.scrollY
      const diff = y - lastY
      if (Math.abs(diff) < 1) return
      const currentDir = diff > 0 ? 1 : -1
      if (currentDir === direction) dirDistance += Math.abs(diff)
      else { direction = currentDir; dirDistance = Math.abs(diff) }
      lastY = y
      if (y <= 8) setWide(true)
      else if (direction === 1 && y > 32 && dirDistance >= 8) setWide(false)
      else if (direction === -1 && y < 96 && dirDistance >= 8) setWide(true)
    }
    const first = requestAnimationFrame(() => setWide(window.scrollY <= 32))
    window.addEventListener('scroll', update, { passive: true })
    return () => { cancelAnimationFrame(first); window.removeEventListener('scroll', update) }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    const onPointer = (event: PointerEvent) => {
      if (!(event.target as Element | null)?.closest('.site-header, .site-header-panel')) setMenuOpen(false)
    }
    const media = window.matchMedia('(min-width: 721px)')
    const onMedia = () => { if (media.matches) setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    media.addEventListener('change', onMedia)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
      media.removeEventListener('change', onMedia)
    }
  }, [menuOpen])

  // Entrada em cascata: marca, links um a um, ação.
  const enter: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.06, delayChildren: reduceMotion ? 0 : 0.1 } },
  }
  const enterItem: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.5, ease: easeCasa } },
  }
  const listVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.06, delayChildren: reduceMotion ? 0 : 0.1 } },
  }
  const itemVariants: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.36, ease: easeCasa } },
  }
  const closeMenu = () => setMenuOpen(false)
  const isCurrent = (href: string) => (current && href === `#${current}` ? ('location' as const) : undefined)

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="site-header-scene" data-wide={wide}>
        <motion.header className="site-header" variants={enter} initial="hidden" animate={ready ? 'show' : 'hidden'}>
          <GlassSurface
            className="site-header__glass"
            width="100%"
            height="100%"
            borderRadius={999}
            borderWidth={0.045}
            distortionScale={-135}
            displace={0.22}
            blur={9}
            brightness={40}
            opacity={0.92}
            backgroundOpacity={0.14}
            saturation={1.18}
            refraction={false}
            greenOffset={4}
            blueOffset={8}
          />
          <motion.a className="site-header__name" href="#home" aria-label="Compiled, voltar ao início" variants={enterItem}>
            <InfinityMark className="site-header__mark" play={ready} duration={0.9} delay={0.15} />
            <motion.span
              className="site-header__word-clip"
              initial={false}
              animate={{ width: wide ? WORD_WIDTH : 0, opacity: wide ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0.15 } : wide
                ? { duration: 0.36, delay: 0.06, ease: easeCasa }
                : { duration: 0.32, ease: easeIdaWidth }}
              aria-hidden="true"
            >
              <LogoWord className="site-header__word" play={ready} delay={0.35} stagger={0.08} draw={0.7} />
            </motion.span>
          </motion.a>
          <nav className="site-nav" aria-label="Navegação principal">
            {nav.map((item) => (
              <motion.a key={item.href} href={item.href} aria-current={isCurrent(item.href)} variants={enterItem}>
                {item.label}
              </motion.a>
            ))}
          </nav>
          <motion.div className="site-header__actions" variants={enterItem}>
            <ThemeToggle />
            <a className="glass-action glass-action--nav" href="#participar" aria-current={isCurrent('#participar')}>
              <span>Quero participar</span>
              <ArrowUpRight className="glass-action__arrow" aria-hidden="true" size={16} strokeWidth={1.8} />
            </a>
          </motion.div>
          <motion.button
            type="button"
            className="site-header__menu"
            aria-expanded={menuOpen}
            aria-controls="site-header-panel"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen((open) => !open)}
            variants={enterItem}
          >
            <ChevronDown aria-hidden="true" size={20} strokeWidth={1.9} />
          </motion.button>
        </motion.header>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="site-header-panel"
              className="site-header-panel"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scaleY: 0.92 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scaleY: 0.96, transition: { duration: 0.18, ease: easeCasa } }}
              transition={{ duration: reduceMotion ? 0 : 0.34, ease: easeCasa }}
            >
              <motion.div className="site-header-panel__inner" variants={listVariants} initial="hidden" animate="show">
                <nav className="site-header-panel__links" aria-label="Navegação principal">
                  {nav.map((item) => (
                    <motion.div variants={itemVariants} key={item.href}>
                      <a href={item.href} onClick={closeMenu} aria-current={isCurrent(item.href)}>{item.label}</a>
                    </motion.div>
                  ))}
                </nav>
                <motion.div variants={itemVariants}>
                  <a className="site-header-panel__cta" href="#participar" onClick={closeMenu}>Quero participar</a>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
