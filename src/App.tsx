import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/hero/Hero'
import { About } from './components/sections/About'
import { Talk } from './components/sections/Talk'
import { Origin } from './components/sections/Origin'
import { Team } from './components/sections/Team'
import { Join } from './components/sections/Join'
import { Footer } from './components/sections/Footer'

export default function App() {
  // A cascata de entrada só começa com as fontes prontas, para o título não pular.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let done = false
    const go = () => { if (!done) { done = true; setReady(true) } }
    document.fonts?.ready.then(go)
    const id = window.setTimeout(go, 900)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <>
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
