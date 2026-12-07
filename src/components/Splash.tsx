// Splash de abertura: só o ∞ se desenhando no meio da tela. Some quando o traço termina
// e as fontes estão prontas (o que vier por último). Com "reduzir movimento", não aparece.
import { motion } from 'framer-motion'
import { InfinityMark } from './logo/InfinityMark'

export function Splash({ onDrawn }: { onDrawn: () => void }) {
  return (
    <motion.div
      className="splash"
      role="status"
      aria-label="Carregando"
      data-lenis-prevent
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.4, 0, 1, 1] } }}
    >
      <motion.div
        className="splash__mark"
        exit={{ scale: 0.6, y: -16, transition: { duration: 0.45, ease: [0.65, 0, 0.35, 1] } }}
      >
        <InfinityMark className="splash__svg" duration={1.1} delay={0.15} onDone={onDrawn} />
      </motion.div>
    </motion.div>
  )
}
