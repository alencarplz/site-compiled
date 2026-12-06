// Entrada em cascata ao entrar na tela: o grupo espera, os filhos entram em sequência.
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ElementType, ReactNode, CSSProperties } from 'react'

const ease = [0.22, 1, 0.36, 1] as const
// motion.create precisa ser estável entre renders, senão o elemento remonta.
const cache = new Map<ElementType, ElementType>()
const m = (tag: ElementType): ElementType => {
  if (!cache.has(tag)) cache.set(tag, motion.create(tag as never) as ElementType)
  return cache.get(tag)!
}

export function Cascade({ children, className, stagger = 0.08, delay = 0, as = 'div', amount = 0.25, style }: {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  as?: ElementType
  amount?: number
  style?: CSSProperties
}) {
  const reduce = useReducedMotion()
  const MotionTag = m(as)
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: reduce ? 0 : delay } },
  }
  return (
    <MotionTag className={className} style={style} variants={variants} initial="hidden" whileInView="show" viewport={{ once: true, amount }}>
      {children}
    </MotionTag>
  )
}

export function Item({ children, className, as = 'div', y = 24, style }: {
  children: ReactNode
  className?: string
  as?: ElementType
  y?: number
  style?: CSSProperties
}) {
  const reduce = useReducedMotion()
  const MotionTag = m(as)
  const variants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.7, ease } },
  }
  return <MotionTag className={className} style={style} variants={variants}>{children}</MotionTag>
}

// Título que sobe linha a linha por trás de uma máscara. Tem gatilho próprio.
export function LinesTitle({ lines, as = 'h2', className }: { lines: ReactNode[]; as?: ElementType; className?: string }) {
  const reduce = useReducedMotion()
  const Tag = m(as)
  const group: Variants = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.09 } } }
  const line: Variants = {
    hidden: reduce ? { opacity: 0 } : { y: '105%' },
    show: { y: '0%', opacity: 1, transition: { duration: reduce ? 0 : 0.8, ease } },
  }
  return (
    <Tag className={className} variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
      {lines.map((l, i) => (
        <span className="mask-line" key={i}>
          <motion.span className="mask-line__inner" variants={line}>{l}</motion.span>
        </span>
      ))}
    </Tag>
  )
}
