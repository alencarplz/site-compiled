import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Plus } from 'lucide-react'
import { faq, join, links } from '../../content'
import { Cascade, Item, LinesTitle } from '../Reveal'

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const reduce = useReducedMotion()
  const [failed, setFailed] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setFailed(false)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setFailed(true)
    }
  }
  return (
    <div className="contact">
      <a className="contact__main" href={`mailto:${links.email}`}>
        <span className="contact__label">E-mail</span>
        <span className="contact__value">{links.email}</span>
      </a>
      <button type="button" className="icon-btn" onClick={copy} aria-label={copied ? 'E-mail copiado' : 'Copiar e-mail'}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ? 'ok' : 'copy'} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: reduce ? 0 : 0.15 }}>
            {copied ? <Check size={20} strokeWidth={1.8} aria-hidden="true" /> : <Copy size={20} strokeWidth={1.8} aria-hidden="true" />}
          </motion.span>
        </AnimatePresence>
      </button>
      <span className="visually-hidden" aria-live="polite">{copied ? 'E-mail copiado' : failed ? 'Não deu para copiar. Selecione o endereço e copie manualmente.' : ''}</span>
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <div className="faq">
      {faq.map((f, i) => {
        const isOpen = open === i
        return (
          <div className="faq__item" key={f.q} data-open={isOpen}>
            <h3 className="faq__q">
              <button type="button" aria-expanded={isOpen} aria-controls={`${base}-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                {f.q}
                <Plus aria-hidden="true" size={20} strokeWidth={1.8} />
              </button>
            </h3>
            <div className="faq__a" id={`${base}-${i}`} role="region" aria-hidden={!isOpen}>
              <div><p>{f.a}</p></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Join() {
  return (
    <section id="participar" className="section join">
      <div className="wrap">
        <div className="join__top">
          <div className="join__intro">
            <LinesTitle className="h2 h2--big" lines={join.title} highlight={join.highlight} />
            <p className="lead">{join.body}</p>
          </div>
          <Cascade as="ol" className="steps" stagger={0.1}>
            {join.steps.map((s, i) => (
              <Item as="li" className="step" key={s.title}>
                <span className="step__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="step__title">{s.title}</h3>
                  <p className="step__body">{s.body}</p>
                </div>
              </Item>
            ))}
          </Cascade>
        </div>

        <Cascade className="join__grid" stagger={0.1}>
          <Item className="signup">
            <p className="signup__status"><span className="signup__dot" aria-hidden="true" />{join.status}</p>
            <p className="signup__body">{join.statusBody}</p>
            <a className="btn btn--primary btn--lg" href={links.instagram} target="_blank" rel="noreferrer">
              {join.cta}
              <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />
            </a>
          </Item>
          <Item className="contacts">
            <CopyEmail />
            <a className="contact contact__main" href={links.instagram} target="_blank" rel="noreferrer">
              <span className="contact__label">Instagram</span>
              <span className="contact__value">{links.instagramHandle}</span>
              <ArrowUpRight className="contact__arrow" aria-hidden="true" size={20} strokeWidth={1.8} />
            </a>
            <a className="contact contact__main" href={links.github} target="_blank" rel="noreferrer">
              <span className="contact__label">GitHub</span>
              <span className="contact__value">{links.githubHandle}</span>
              <ArrowUpRight className="contact__arrow" aria-hidden="true" size={20} strokeWidth={1.8} />
            </a>
          </Item>
          <Item className="join__faq">
            <h3 className="h3">Dúvidas comuns</h3>
            <Faq />
          </Item>
        </Cascade>
      </div>
    </section>
  )
}
