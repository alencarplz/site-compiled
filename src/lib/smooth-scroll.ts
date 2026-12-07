// Scroll suave com Lenis (https://lenis.darkroom.engineering).
// O Lenis só suaviza a rolagem; a posição continua sendo a nativa da janela, então o
// useScroll do framer-motion (zoom da hero, manifesto, rodapé) segue funcionando igual.
// Com "reduzir movimento" ligado, não liga: a rolagem fica a do sistema.
import Lenis from 'lenis'

export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1, // quanto menor, mais "macio" (0.1 é o padrão do Lenis)
    wheelMultiplier: 1,
    // no toque o celular já tem inércia própria; suavizar de novo deixa a rolagem pesada
    syncTouch: false,
  })

  // Links internos (#sobre, #palestra...) rolam suave até a seção.
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
    // o "Pular para o conteúdo" precisa do comportamento nativo, que move o foco
    if (!link || link.classList.contains('skip-link')) return
    const id = link.hash.slice(1)
    const target = id === 'home' ? 0 : document.getElementById(id)
    if (target === null) return
    event.preventDefault()
    // o Lenis já desconta o scroll-margin-top da seção
    lenis.scrollTo(target, { duration: 1.4 })
    history.pushState(null, '', `#${id}`)
  }
  document.addEventListener('click', onClick)

  return () => {
    document.removeEventListener('click', onClick)
    lenis.destroy()
  }
}
