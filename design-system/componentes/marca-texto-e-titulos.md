# Marca-texto e títulos

O marca-texto é o gesto mais reconhecível da identidade: nos posts, uma palavra do título ganha um bloco verde atrás ("Carreira **internacional**", "Todo mundo **começa**."). No site ele faz o mesmo, e o bloco cresce da esquerda para a direita quando o título aparece.

## Uso em título de seção

```tsx
import { LinesTitle } from '../Reveal'

<LinesTitle className="h2" lines={['Construindo carreira', 'internacional em computação']} highlight="internacional" />
```

- `lines`: cada item é uma linha que sobe por trás de uma máscara.
- `highlight`: a palavra que recebe o marca-texto (a primeira ocorrência).
- O marca-texto dispara junto com o título, 0,55 s depois.

Quando o texto vem do `src/content.ts`, a palavra também fica lá:

```ts
export const origin = {
  title: ['Da Paraíba', 'para o mundo'],
  highlight: 'mundo',
}
```

```tsx
<LinesTitle className="h2" lines={origin.title} highlight={origin.highlight} />
```

## Uso solto

Dentro de qualquer `LinesTitle` ou elemento com as variantes `hidden`/`show` do framer-motion:

```tsx
import { Highlight } from '../Reveal'

<Highlight>começa</Highlight>
```

Fora de um grupo animado, use a classe com o fundo já cheio:

```html
<span class="hl" style="background-size: 100% 100%; color: var(--mark-ink)">começa</span>
```

## Anatomia

```css
.hl {
  padding: 0 .1em;
  margin: 0 -.02em;
  background-image: linear-gradient(var(--mark-bg), var(--mark-bg));
  background-repeat: no-repeat;
  background-size: 0% 100%;          /* o Highlight anima até 100% */
  box-decoration-break: clone;       /* se quebrar linha, cada pedaço ganha seu bloco */
}
```

| Parte | Token |
|---|---|
| Fundo | `--mark-bg` (verde `#7ed957`) |
| Texto | `--mark-ink` (roxo `#2a1b47`, 8,9:1) |
| Antes de animar | Texto na cor do título (`--heading`), sem fundo |

## Variação da hero

Na hero, o título é montado palavra por palavra (cada uma sobe por trás de uma máscara), e a palavra de destaque recebe o `Highlight` dentro da própria máscara:

```tsx
{w === hero.highlight ? <Highlight delay={0.5}>{w}</Highlight> : w}
```

O bloco verde só cresce depois que a palavra subiu, então ele nunca aparece vazio antes do texto.

## Regras

- **Uma palavra por título.** Duas é o máximo, e só se forem vizinhas ("oportunidade excelente").
- Marque a palavra que carrega o sentido, não a primeira nem a última por padrão.
- Nunca em parágrafo, botão ou rótulo. Só em título (`h1`, `h2`) e no lema.
- Nunca troque o verde por outra cor. O marca-texto é sempre verde com texto roxo, nos dois temas.

## Títulos usados no site

| Seção | Título | Destaque |
|---|---|---|
| Hero | Comunidade acadêmica de computação do IFPB. | computação |
| Sobre | A comunidade acelera o resto | acelera |
| Palestra | Construindo carreira internacional em computação | internacional |
| Diretoria | Quem faz a Compiled acontecer | acontecer |
| Origem | Da Paraíba para o mundo | mundo |
| Participar | Quer somar na Compiled? | Compiled |
