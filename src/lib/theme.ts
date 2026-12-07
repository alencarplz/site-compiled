// Tema claro e escuro.
// O tema fica em <html data-theme="dark|light">. Um script no index.html aplica o tema
// antes da primeira pintura (sem piscar): primeiro a escolha salva, senão a do sistema.
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

export type Theme = 'dark' | 'light'
const KEY = 'compiled-theme'
const EVENT = 'compiled:themechange'
// cor da barra do navegador no celular, igual ao --bg de cada tema
const CHROME: Record<Theme, string> = { dark: '#201f1d', light: '#f8f6f2' }

export const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CHROME[theme])
  window.dispatchEvent(new CustomEvent<Theme>(EVENT, { detail: theme }))
}

/** Troca o tema. Com `from` (ponto da tela), a nova cor cresce num círculo a partir dali. */
export function setTheme(theme: Theme, from?: { x: number; y: number }, onApply?: () => void) {
  try { localStorage.setItem(KEY, theme) } catch { /* modo privado: segue sem salvar */ }
  const run = () => { apply(theme); onApply?.() }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!from || reduce || !document.startViewTransition) { run(); return }

  const transition = document.startViewTransition(() => flushSync(run))
  const r = Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y))
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${from.x}px ${from.y}px)`, `circle(${r}px at ${from.x}px ${from.y}px)`] },
      { duration: 600, easing: 'cubic-bezier(.22, 1, .36, 1)', pseudoElement: '::view-transition-new(root)' },
    )
  })
}

/** Tema atual, atualizado a cada troca. Também segue o sistema enquanto a pessoa não escolheu. */
export function useTheme() {
  const [theme, setState] = useState<Theme>(getTheme)
  useEffect(() => {
    const onChange = (e: Event) => setState((e as CustomEvent<Theme>).detail)
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const onSystem = () => {
      let saved: string | null = null
      try { saved = localStorage.getItem(KEY) } catch { /* sem armazenamento */ }
      if (!saved) apply(media.matches ? 'light' : 'dark')
    }
    window.addEventListener(EVENT, onChange)
    media.addEventListener('change', onSystem)
    return () => { window.removeEventListener(EVENT, onChange); media.removeEventListener('change', onSystem) }
  }, [])
  return theme
}

/** Para canvas: chama `fn` agora e a cada troca de tema. */
export function onThemeChange(fn: () => void) {
  window.addEventListener(EVENT, fn)
  return () => window.removeEventListener(EVENT, fn)
}
