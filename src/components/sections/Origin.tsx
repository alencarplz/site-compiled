import { origin } from '../../content'
import { Cascade, Item, LinesTitle } from '../Reveal'
import { BrazilMap } from './BrazilMap'

export function Origin() {
  return (
    <section id="origem" className="section origin">
      <div className="wrap origin__grid">
        <Cascade className="origin__text" stagger={0.08}>
          <LinesTitle className="h2" lines={origin.title} highlight={origin.highlight} />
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
        <Cascade className="origin__map" amount={0.3}>
          <Item y={40}>
            <BrazilMap label="Mapa do Brasil em pontos, com a Paraíba em verde e um marcador em João Pessoa." />
          </Item>
        </Cascade>
      </div>
    </section>
  )
}
