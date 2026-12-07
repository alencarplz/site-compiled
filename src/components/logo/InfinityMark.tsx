// O ∞ da logo como um traço só: começa na ponta de cima à esquerda, cruza o centro,
// dá a volta no laço da direita, cruza de novo e termina na ponta de baixo à esquerda.
// O caminho foi ajustado sobre public/img/logo-mark.png (84 x 39) até cobrir 96,6% dos pixels.
import { motion, useReducedMotion } from 'framer-motion'

export const INFINITY_VIEWBOX = '0 0 84 39'
export const INFINITY_PATH =
  'M3 9.25 C11.36 3.09 22.68 1.2 31.56 8.87 C36 11.97 37.29 19 40.28 23.49 C43.06 30 51.4 35.86 60 34.65 ' +
  'C70.27 34 78.71 27 80.29 18 C79.37 8.13 72.28 4.98 64.9 5.02 C54.96 5.55 47.75 10.23 41.95 14.63 ' +
  'C37 20.49 31.3 27.7 22 30.65 C14 33.37 8 31.22 5.91 28.95'
export const INFINITY_STROKE = 6.5

type Props = {
  className?: string
  /** desenha quando virar true */
  play?: boolean
  /** duração do traçado, em segundos */
  duration?: number
  delay?: number
  onDone?: () => void
}

export function InfinityMark({ className, play = true, duration = 1.1, delay = 0, onDone }: Props) {
  const reduce = useReducedMotion()
  return (
    <svg className={className} viewBox={INFINITY_VIEWBOX} fill="none" aria-hidden="true">
      <motion.path
        d={INFINITY_PATH}
        stroke="currentColor"
        strokeWidth={INFINITY_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        // pathSpacing fixo em 1: sem ele, o trecho seguinte do tracejado vira um ponto na ponta final
        initial={reduce ? false : { pathLength: 0, pathSpacing: 1, opacity: 0 }}
        animate={play ? { pathLength: 1, pathSpacing: 1, opacity: 1 } : undefined}
        transition={{
          pathLength: { duration: reduce ? 0 : duration, delay, ease: [0.65, 0, 0.35, 1] },
          opacity: { duration: 0.01, delay },
        }}
        onAnimationComplete={onDone}
      />
    </svg>
  )
}
