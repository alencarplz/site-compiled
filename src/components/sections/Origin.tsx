import { origin } from '../../content'
import { Cascade, Item, LinesTitle } from '../Reveal'
import { Globe } from './Globe'

export function Origin() {
  return (
    <section id="origem" className="section origin">
      <div className="wrap origin__grid">
        <Cascade className="origin__text" stagger={0.08}>
          <LinesTitle className="h2" lines={origin.title} />
          <Item as="p" className="lead">{origin.body}</Item>
          <Item as="dl" className="facts">
            {origin.facts.map((f) => (
              <div className="facts__row" key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </Item>
        </Cascade>
        <Cascade className="origin__globe" amount={0.3}>
          <Item y={40}>
            <Globe lat={origin.lat} lon={origin.lon} label="Globo de pontos girando, com um marcador verde na Paraíba. Arraste ou use as setas para girar." />
          </Item>
          <Item as="p" className="caption origin__hint">Arraste para girar</Item>
        </Cascade>
      </div>
    </section>
  )
}
