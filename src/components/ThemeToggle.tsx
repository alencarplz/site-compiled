// Botão de tema: lua no escuro, sol no claro. O ícone gira na troca e a página
// muda num círculo que cresce a partir do botão (View Transitions, com fallback instantâneo).
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { setTheme, useTheme } from '../lib/theme'

export function ThemeToggle() {
  const theme = useTheme()
  const reduce = useReducedMotion()
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'light' ? 'Ativar modo claro' : 'Ativar modo escuro'

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    setTheme(next, { x: box.left + box.width / 2, y: box.top + box.height / 2 })
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={theme}
          className="theme-toggle__icon"
          initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          {theme === 'dark'
            ? <Moon aria-hidden="true" size={18} strokeWidth={1.8} />
            : <Sun aria-hidden="true" size={18} strokeWidth={1.8} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
