# Logo

## Peças

| Arquivo | O que é | Onde |
|---|---|---|
| `src/components/logo/InfinityMark.tsx` | O ∞ como um traço só, com traçado animado | Navbar e splash de abertura |
| `public/img/logo-mark.png` | O ∞ original em imagem | Referência do traço; não é usado direto |
| `src/components/logo/word-paths.ts` | Contornos vetoriais da palavra "compiled" | `LogoWord` (navbar e rodapé) |
| `public/img/logo-word.svg` | A palavra "compiled" em retângulos | Fonte dos contornos; não é usada direto |
| `public/img/logo.png` | Logo completa | README e materiais |
| `public/favicon.svg` | ∞ verde em quadrado roxo-escuro arredondado | Aba do navegador |

## Cor

- **∞**: sempre no verde da logo, como está no arquivo.
- **"compiled"**: `--logo-ink`, que é creme no escuro e roxo `#3b2466` no claro, como nos posts.

Nunca aplique a logo em verde inteira, em lilás ou com contorno.

## `InfinityMark`: o ∞ com traçado

O ∞ não é um laço fechado: é um traço só. Começa na ponta de cima à esquerda, cruza o centro, dá a volta no laço da direita, cruza de novo e termina na ponta de baixo à esquerda. Por isso ele é animado como um caminho único, com `pathLength` de 0 a 1.

```tsx
import { InfinityMark } from './logo/InfinityMark'

<InfinityMark className="site-header__mark" play={ready} duration={0.9} delay={0.15} />
```

| Prop | Padrão | O que faz |
|---|---|---|
| `play` | `true` | Começa a desenhar quando vira `true` |
| `duration` | `1.1` | Duração do traçado, em segundos |
| `delay` | `0` | Espera antes de começar |
| `onDone` | | Chamado quando o traço termina (a splash usa para saber quando sair) |

- O caminho (`INFINITY_PATH`, em `viewBox 0 0 84 39`, traço 6,5 com pontas redondas) foi ajustado sobre o `logo-mark.png` até coincidir com 96,6% dos pixels.
- A cor vem de `currentColor`; na navbar e na splash é `var(--accent)`.
- `pathSpacing` fica fixo em 1. Sem isso, o framer-motion deixa um ponto na ponta final durante o traçado.

## Splash de abertura

`src/components/Splash.tsx`. Na primeira carga, o ∞ se desenha no meio da tela, sobre o `--bg`. A splash sai quando o traço termina **e** as fontes estão prontas (o que vier por último, com limite de 2,5 s para as fontes). Sai com fade, e o ∞ encolhe e sobe um pouco. Aí começa a cascata da página.

- Enquanto ela está na frente, a página não rola (`html.is-loading`).
- Tem `role="status"` e `aria-label="Carregando"`.
- Com "reduzir movimento", não aparece.

## `LogoWord`: a palavra com traçado

A palavra é desenhada como um caminho: o contorno de cada letra corre da esquerda para a direita e, quando fecha, a letra preenche.

```tsx
import { LogoWord } from './logo/LogoWord'

// desenha quando `play` virar true (ex.: depois que as fontes carregam)
<LogoWord className="site-header__word" play={ready} delay={0.35} stagger={0.08} draw={0.7} />

// desenha quando entra na tela, uma vez
<LogoWord className="footer__word" inView stagger={0.14} draw={1.1} />
```

| Prop | Padrão | O que faz |
|---|---|---|
| `play` | `true` | Começa a desenhar quando vira `true` |
| `inView` | `false` | Em vez de `play`, desenha ao aparecer na tela |
| `stagger` | `0.11` | Segundos entre uma letra e a próxima |
| `draw` | `0.9` | Duração do traçado de cada letra |
| `delay` | `0` | Espera antes da primeira letra |

### Como funciona

1. A palavra original é pixel art (54 retângulos). Um script juntou os retângulos e traçou o contorno de cada letra, com os buracos do "o", do "p", do "e" e do "d". O resultado são 9 caminhos (8 letras e o pingo do "i") em `word-paths.ts`.
2. Cada caminho é um `motion.path` do framer-motion com `pathLength` animado de 0 a 1: o traço "corre" pelo contorno.
3. O traço usa `vector-effect: non-scaling-stroke` com 1,5 px, então tem a mesma espessura na navbar (124 px) e no rodapé (largura da página).
4. Aos 75% do traçado, o preenchimento entra (`fillOpacity` 0 → 1) e o traço some.
5. Tudo usa `currentColor`: a cor vem do CSS (`color: var(--logo-ink)`).
6. Com "reduzir movimento", a palavra aparece pronta.

O SVG tem `aria-hidden="true"`. Quem dá o nome acessível é o link em volta (`aria-label="Compiled, voltar ao início"`).

### Regerar os contornos

Se a palavra mudar, gere de novo a partir do SVG de retângulos: rasterize os retângulos numa grade 504 × 99, siga as bordas entre pixel cheio e vazio, junte cada letra num caminho com `fill-rule="evenodd"` e ordene da esquerda para a direita. O formato esperado é:

```ts
export const WORD_VIEWBOX = '0 0 504 99'
export const WORD_PATHS: { part: number; d: string }[] = [
  { part: 0, d: 'M0 0 L10 0 …Z M2 2 …Z' },  // contorno e buracos da letra 1
  // …
]
```

## Área de respiro

Deixe ao redor da logo pelo menos a altura do ∞ livre de outros elementos. Na navbar, o gap entre ∞ e palavra é `--sp-8`.
