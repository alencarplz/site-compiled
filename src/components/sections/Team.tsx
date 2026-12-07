import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { team } from '../../content'
import { Cascade, Item, LinesTitle } from '../Reveal'

export function Team() {
  return (
    <section id="diretoria" className="section team">
      <div className="wrap">
        <div className="team__head">
          <LinesTitle className="h2" lines={['Quem faz a Compiled acontecer']} highlight="acontecer" />
          <p className="lead">Os cinco co-fundadores por trás da Compiled no IFPB Campus João Pessoa.</p>
        </div>
        <Cascade as="ul" className="team__list" stagger={0.09} amount={0.15}>
          {team.map((p) => (
            <Item as="li" key={p.name}>
              <a className="member" href={p.linkedin} target="_blank" rel="noreferrer" style={{ '--member': p.color } as CSSProperties} aria-label={`${p.name}, ${p.role}. Abrir LinkedIn em nova aba`}>
                <span className="member__avatar" aria-hidden="true">
                  <span className="member__initials">{p.initials}</span>
                </span>
                <span className="member__info">
                  <span className="member__name">{p.name}</span>
                  <span className="member__role">{p.role}{p.work ? ` · ${p.work}` : ''}</span>
                </span>
                <span className="member__go" aria-hidden="true">
                  LinkedIn
                  <ArrowUpRight size={16} strokeWidth={1.8} />
                </span>
              </a>
            </Item>
          ))}
        </Cascade>
      </div>
    </section>
  )
}
