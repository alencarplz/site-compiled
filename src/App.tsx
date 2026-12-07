import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Header } from './components/Header'
import { Splash } from './components/Splash'
import { Hero } from './components/hero/Hero'
import { About } from './components/sections/About'
import { Talk } from './components/sections/Talk'
import { Origin } from './components/sections/Origin'
import { Team } from './components/sections/Team'
import { Join } from './components/sections/Join'
import { Footer } from './components/sections/Footer'
import { startSmoothScroll } from './lib/smooth-scroll'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  // Ordem de abertura: splash desenha o ∞ e as fontes carregam; quando os dois terminam,
  // a splash sai e a cascata da página começa (assim o título não pula de fonte).
  const [fonts, setFonts] = useState(false)
  const [drawn, setDrawn] = useState(reduceMotion)
  const ready = fonts && drawn

  useEffect(() => startSmoothScroll(), [])
  useEffect(() => {
    let done = false
    const go = () => { if (!done) { done = true; setFonts(true) } }
    document.fonts?.ready.then(go)
    const id = window.setTimeout(go, 2500)
    return () => window.clearTimeout(id)
  }, [])
  // a página não rola enquanto a splash está na frente
  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !ready)
  }, [ready])

  return (
    <>
      <AnimatePresence>{!ready && !reduceMotion() && <Splash key="splash" onDrawn={() => setDrawn(true)} />}</AnimatePresence>
      <Header ready={ready} />
      <main id="conteudo">
        <Hero ready={ready} />
        <About />
        <Talk />
        <Team />
        <Origin />
        <Join />
      </main>
      <Footer />
    </>
  )
}
