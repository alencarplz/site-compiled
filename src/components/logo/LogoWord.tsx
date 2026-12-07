// Palavra "compiled" desenhada por traçado: o contorno de cada letra corre como um caminho,
// da esquerda para a direita, e no fim a letra preenche. Usa a cor do texto (currentColor),
// então acompanha o tema. Com "reduzir movimento", aparece pronta.
import { motion, useReducedMotion, type Transition } from 'framer-motion'
import { WORD_PATHS, WORD_VIEWBOX } from './word-paths'

type Props = {
  className?: string
  /** quando começa a desenhar (ex.: fontes prontas). Ignorado se `inView` for usado. */
  play?: boolean
  /** desenha ao entrar na tela, uma vez */
  inView?: boolean
  /** segundos entre uma letra e a próxima */
  stagger?: number
  /** duração do traçado de cada letra, em segundos */
  draw?: number
  delay?: number
}

export function LogoWord({ className, play = true, inView = false, stagger = 0.11, draw = 0.9, delay = 0 }: Props) {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <svg className={className} viewBox={WORD_VIEWBOX} fill="currentColor" fillRule="evenodd" aria-hidden="true">
        {WORD_PATHS.map((p, i) => <path key={i} d={p.d} />)}
      </svg>
    )
  }

  const hidden = { pathLength: 0, fillOpacity: 0, strokeOpacity: 1 }
  const shown = { pathLength: 1, fillOpacity: 1, strokeOpacity: 0 }
  const timing = (part: number): Transition => {
    const start = delay + part * stagger
    return {
      pathLength: { duration: draw, delay: start, ease: [0.65, 0, 0.35, 1] },
      fillOpacity: { duration: 0.4, delay: start + draw * 0.75, ease: 'linear' },
      strokeOpacity: { duration: 0.3, delay: start + draw + 0.1 },
    }
  }
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.5 } }
    : { initial: 'hidden', animate: play ? 'shown' : 'hidden' }

  return (
    <motion.svg className={className} viewBox={WORD_VIEWBOX} fill="currentColor" fillRule="evenodd" aria-hidden="true" {...trigger}>
      {WORD_PATHS.map((p, i) => (
        <motion.path
          key={i}
          d={p.d}
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
          variants={{ hidden, shown: { ...shown, transition: timing(p.part) } }}
        />
      ))}
    </motion.svg>
  )
}
