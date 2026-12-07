import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { MapPin, Mic } from 'lucide-react'
import { talk, timeline } from '../../content'
import { Cascade, Item, LinesTitle } from '../Reveal'

export function Talk() {
  const reduce = useReducedMotion()
  const line = useRef<HTMLOListElement>(null)
  const { scrollYProgress: lineP } = useScroll({ target: line, offset: ['start 80%', 'end 60%'] })
  const lineScale = useTransform(lineP, [0, 1], [0, 1])

  return (
    <section id="palestra" className="section talk">
      <div className="wrap">
        <Cascade className="talk__head" stagger={0.08}>
          <Item as="p" className="talk__date" y={40}>
            <span>{talk.date}</span>
            <span className="talk__year">{talk.year}</span>
          </Item>
          <div className="talk__intro">
            <LinesTitle className="h2" lines={['Construindo carreira', 'internacional em computação']} highlight="internacional" />
            <Item as="p" className="lead">{talk.body}</Item>
            <Item as="ul" className="talk__meta">
              <li><Mic aria-hidden="true" size={20} strokeWidth={1.6} />{talk.speakers.join(' e ')}</li>
              <li><MapPin aria-hidden="true" size={20} strokeWidth={1.6} />{talk.where} · {talk.campus}</li>
            </Item>
          </div>
        </Cascade>

        {/* Galeria em bento: a foto do palco é a peça principal, o resto orbita em tamanhos diferentes */}
        <Cascade as="ul" className="gallery" stagger={0.09} amount={0.15} aria-label="Fotos da primeira palestra">
          <Item as="li" className="gallery__cell gallery__cell--stage" y={40}>
            <figure className="gallery__fig">
              <img src="/img/palco.jpg" alt="Felipe Duarte e Nicholas Rodrigues sentados no palco, um deles falando ao microfone" loading="lazy" width={1800} height={1350} />
              <figcaption className="gallery__cap">No palco: Felipe Duarte e Nicholas Rodrigues</figcaption>
            </figure>
          </Item>
          <Item as="li" className="gallery__cell gallery__cell--crowd" y={40}>
            <figure className="gallery__fig">
              <img src="/img/plateia.jpg" alt="Plateia da primeira palestra reunida para a foto em frente ao telão" loading="lazy" width={1050} height={1400} />
              <figcaption className="gallery__cap">A plateia da primeira edição</figcaption>
            </figure>
          </Item>
          <Item as="li" className="gallery__cell gallery__cell--info" y={40}>
            <p className="gallery__time">16h</p>
            <p className="gallery__where">{talk.date}.{talk.year}<br />{talk.where.split(' · ')[0]}</p>
          </Item>
          <Item as="li" className="gallery__cell gallery__cell--screen" y={40}>
            <figure className="gallery__fig">
              <img src="/img/plateia.jpg" alt="Detalhe do telão com o cartaz da palestra" loading="lazy" width={1050} height={1400} />
              <figcaption className="gallery__cap">O telão da palestra</figcaption>
            </figure>
          </Item>
          <Item as="li" className="gallery__cell gallery__cell--mic" y={40}>
            <figure className="gallery__fig">
              <img src="/img/palco.jpg" alt="Detalhe de um dos palestrantes falando ao microfone" loading="lazy" width={1800} height={1350} />
              <figcaption className="gallery__cap">Conversa aberta, ao microfone</figcaption>
            </figure>
          </Item>
        </Cascade>

        <div className="timeline">
          <LinesTitle className="h3 timeline__title" lines={['O que já construímos juntos']} />
          <div className="timeline__rail">
          <div className="timeline__track" aria-hidden="true">
            <motion.span className="timeline__progress" style={reduce ? undefined : { scaleX: lineScale }} />
          </div>
          <ol ref={line} className="timeline__list">
            {timeline.map((t) => (
              <li key={t.title} className="timeline__item" data-done={t.done}><Cascade amount={0.6}>
                <Item className="timeline__dot" y={0}><span /></Item>
                <Item as="p" className="timeline__date">{t.date}</Item>
                <Item as="h4" className="timeline__name">{t.title}</Item>
                <Item as="p" className="timeline__body">{t.body}</Item>
              </Cascade></li>
            ))}
          </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
