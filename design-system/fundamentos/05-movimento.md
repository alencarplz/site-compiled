# Movimento

O movimento serve para três coisas: mostrar a ordem de leitura (entrada em cascata), confirmar uma ação (hover, clique, copiar) e contar a história da hero (o zoom na TV). Nada se mexe só para enfeitar.

## Durações e curvas

| Token | Valor | Uso |
|---|---|---|
| `--dur-1` | 120 ms | Clique, botão de ícone |
| `--dur-2` | 200 ms | **Hover padrão**, cor, sublinhado |
| `--dur-3` | 320 ms | Ícones que giram, nome que desliza |
| `--dur-4` | 600 ms | Zoom de foto, largura da navbar |
| `--ease-out` | `cubic-bezier(.22, 1, .36, 1)` | **Padrão**: entra rápido, assenta devagar |
| `--ease-spring` | `cubic-bezier(.2, .8, .2, 1)` | Botões que levantam |
| `--ease-standard` | `cubic-bezier(.4, 0, .2, 1)` | Transições de estado neutras |
| `--ease-in` | `cubic-bezier(.4, 0, 1, 1)` | Saídas |
| `--steps-pixel` | `steps(4, end)` | Tudo que é pixel: sombra em pixel, LED, dica |

No framer-motion a curva padrão é a mesma, em array: `const ease = [0.22, 1, 0.36, 1]`.

Anime só `transform` e `opacity` (e `background-size` no marca-texto). Nunca `width`, `top` ou `margin` em loop.

## Entrada em cascata

Cada bloco entra quando aparece na tela, com os filhos em sequência. Os componentes estão em `src/components/Reveal.tsx`.

### `Cascade` e `Item`

```tsx
import { Cascade, Item } from '../Reveal'

<Cascade className="cards" stagger={0.1} amount={0.25}>
  <Item className="card">Primeiro</Item>
  <Item className="card">Segundo, 0,1 s depois</Item>
  <Item className="card">Terceiro, 0,2 s depois</Item>
</Cascade>
```

| Prop | Padrão | O que faz |
|---|---|---|
| `Cascade.stagger` | `0.08` | Segundos entre um filho e o próximo |
| `Cascade.delay` | `0` | Espera antes do primeiro |
| `Cascade.amount` | `0.25` | Quanto do grupo precisa estar visível para começar (0 a 1) |
| `Cascade.as`, `Item.as` | `'div'` | Tag do elemento (`'ul'`, `'li'`, `'p'`...) |
| `Item.y` | `24` | De quantos px abaixo o item sobe |

Cada `Item` sobe `y` px e aparece em 0,7 s com `--ease-out`. Roda **uma vez** por visita.

### `LinesTitle`

Título que sobe linha a linha por trás de uma máscara. Tem gatilho próprio, então funciona fora de uma `Cascade`.

```tsx
<LinesTitle className="h2" lines={['Da Paraíba', 'para o mundo']} highlight="mundo" />
```

`highlight` marca uma palavra com o [marca-texto](../componentes/marca-texto-e-titulos.md), que cresce 0,55 s depois da linha.

### Valores usados no site

| Onde | stagger |
|---|---|
| Hero, palavras do título | 0,07 s |
| Navbar, itens | 0,06 s |
| Cards e passos | 0,1 s |
| Galeria | 0,09 s |
| Linhas de título | 0,09 s |

## Scroll suave

A rolagem usa o [Lenis](https://lenis.darkroom.engineering), ligado em `src/lib/smooth-scroll.ts` e iniciado no `App.tsx`:

```tsx
useEffect(() => startSmoothScroll(), [])
```

- **Roda da mouse e trackpad** deslizam com inércia (`lerp: 0.1`).
- **Toque no celular** fica com a inércia do próprio sistema (`syncTouch: false`): suavizar de novo deixaria pesado.
- **Links internos** (`href="#..."`) rolam suave em 1,4 s, respeitando o `scroll-margin-top` da seção. O "Pular para o conteúdo" fica de fora, porque precisa mover o foco do jeito nativo.
- O Lenis só suaviza a posição nativa da janela, então o `useScroll` do framer-motion (zoom da hero, manifesto, rodapé) continua funcionando sem mudança.
- Com **reduzir movimento**, o Lenis não liga.

Para impedir o scroll suave dentro de um elemento com rolagem própria (um modal, uma lista), use `data-lenis-prevent`:

```html
<div class="lista-longa" data-lenis-prevent>…</div>
```

## Animações de assinatura

| Animação | Onde | Como |
|---|---|---|
| Traçado da palavra | Navbar (ao carregar) e rodapé (ao aparecer) | [`LogoWord`](../componentes/logo.md): contorno corre letra a letra e preenche |
| Marca-texto | Palavras de destaque nos títulos | Fundo verde cresce da esquerda (`background-size` 0 → 100%) |
| Zoom na TV | Hero | Scroll de 300svh; a sala amplia até a tela da TV cobrir tudo |
| TV ligando | Hero | Linha branca de tubo CRT, depois o terminal digita |
| Splash | Abertura da página | O ∞ se desenha no meio da tela ([`InfinityMark`](../componentes/logo.md)) |
| Traçado do ∞ | Navbar, ao carregar | O mesmo traço, menor |
| Terminal da TV | Hero | Digita "alguém precisava dar o primeiro passo." e "então nós decidimos ser esse alguém." |
| Onda no mapa | Origem | Os pontos do Brasil acendem saindo de João Pessoa; perto do cursor, acendem mais |
| Grade de calor | Fundo da hero | Pixels esquentam do roxo ao verde onde o cursor passa (`PixelField.tsx`) |
| Manifesto | Sobre | Palavra a palavra acende com o scroll |
| Contagem | Números | Conta de 0 até o valor em 1,1 s |
| Troca de tema | Botão de tema | A cor nova cresce num círculo saindo do botão |

## Movimento reduzido

Toda animação respeita `prefers-reduced-motion: reduce`:

- Em CSS, o `global.css` zera durações e repetições no fim do arquivo.
- Em React, use `useReducedMotion()` do framer-motion e troque o movimento por um fade curto ou por nada:

```tsx
const reduce = useReducedMotion()
const variants = {
  hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.7 } },
}
```

- Em canvas, leia `window.matchMedia('(prefers-reduced-motion: reduce)')` e não rode o loop.
- O zoom da hero vira uma hero estática, e a logo aparece já preenchida.
