# Tipografia

## Famílias

| Token | Fonte | Para quê |
|---|---|---|
| `--font-display` | **Archivo**, condensada (largura 62%) e peso 700 | Títulos grandes: hero, h2, chamadas. É a fonte dos posts do Instagram. |
| `--font-sans` | **Geist** | Todo o resto: parágrafos, botões, navegação, h3 |
| `--font-mono` | **Geist Mono** | Rótulos técnicos, terminal, legendas, datas da linha do tempo |
| `--font-pixel` | **Silkscreen** | Pixel: números grandes, data da palestra, lema, rótulo do mapa |

As quatro vêm do Google Fonts, carregadas no `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&family=Geist:wght@300..700&family=Geist+Mono:wght@400..600&family=Silkscreen&display=swap" rel="stylesheet" />
```

A Archivo é variável em largura. A versão condensada sai assim:

```css
.titulo {
  font-family: var(--font-display);
  font-stretch: var(--display-stretch);   /* 62% */
  font-weight: var(--fw-display);         /* 700 */
  word-spacing: var(--display-word-gap);  /* .08em: a condensada aperta o espaço entre palavras */
  letter-spacing: var(--tr-display);      /* -.01em */
}
```

## Escala

Tamanho e altura de linha andam em par. A altura de linha é sempre múltipla de 4.

| Token | Tamanho | Altura de linha | Uso |
|---|---|---|---|
| `--fs-12` / `--lh-12` | 12 | 16 | Legendas, dica de rolagem, rótulo do relógio |
| `--fs-14` / `--lh-14` | 14 | 20 | Rótulos mono, botão da navbar, datas |
| `--fs-16` / `--lh-16` | 16 | 24 | **Corpo padrão**, botões, links da navbar |
| `--fs-18` / `--lh-18` | 18 | 28 | Texto de apoio em card, `.lead` no celular |
| `--fs-20` / `--lh-20` | 20 | 28 | `.lead`, perguntas frequentes, valores de contato |
| `--fs-24` / `--lh-24` | 24 | 32 | `.h3`, nome na linha do tempo |
| `--fs-32` / `--lh-32` | 32 | 36 | Status em pixel, números dos passos |

### Tamanhos de display (fluidos)

| Token | Valor | Uso |
|---|---|---|
| `--fs-display-s` | `clamp(40px, 6vw, 64px)` | `.h2` |
| `--fs-display` | `clamp(44px, 7.6vw, 112px)` | `.h2--big` |
| `--fs-mega` | `clamp(64px, 16vw, 240px)` | Data gigante da palestra |
| (hero) | `clamp(52px, 8.4vw, 128px)` | Título da hero, em `hero.css` |

Display usa altura de linha relativa (`--lh-display: .92`, `--lh-display-s: .96`). É a única exceção à grade de 4, porque o tamanho é fluido.

## Pesos

| Token | Valor | Uso |
|---|---|---|
| `--fw-regular` | 400 | Corpo, pixel |
| `--fw-book` | 450 | Links da navbar, manifesto, perguntas |
| `--fw-medium` | 500 | `.h3`, nomes, títulos de passos |
| `--fw-strong` | 540 | Botões |
| `--fw-display` | 700 | Títulos em Archivo |

Nada de 600 ou 800 solto. Se precisar de mais ênfase, troque o tamanho, não o peso.

## Espaçamento entre letras

| Token | Valor | Uso |
|---|---|---|
| `--tr-display` | `-.01em` | Archivo condensada |
| `--tr-title` | `-.045em` | Geist grande: manifesto, números, menu do celular |
| `--tr-heading` | `-.03em` | `.h3` e nomes |
| `--tr-ui` | `-.02em` | Corpo grande, botões, navbar |
| `--tr-pixel` | `-.02em` | Silkscreen |

## Classes prontas

```html
<h2 class="h2">Da Paraíba para o mundo</h2>        <!-- Archivo, roxo no claro -->
<h2 class="h2 h2--big">Quer somar na Compiled?</h2>  <!-- versão maior -->
<h3 class="h3">Projetos, pesquisa e código aberto</h3>
<p class="lead">Texto de apoio logo abaixo de um título.</p>
<p class="caption">Legenda em mono</p>
```

| Classe | Fonte | Cor |
|---|---|---|
| `.h2`, `.h2--big` | display | `--heading` |
| `.h3` | sans 500 | `--ink` |
| `.lead` | sans 20/28 | `--ink-muted` |
| `.caption` | mono 12/16 | `--ink-subtle` |

## Quando usar a pixel (Silkscreen)

Use em **números e palavras curtas** que ganham personalidade com o pixel: `+100`, `03.11`, `16h`, `1 2 3` dos passos, o lema `grow · share · connect · build`, status ("Inscrições em breve").

Não use em parágrafo, botão ou qualquer coisa com mais de quatro palavras. A Silkscreen só tem caixa alta e cansa a leitura.

> A Silkscreen quebra quando escalada com `transform: scale()` (os glifos viram barras). Para pixel grande, use `font-size` de verdade. Foi por isso que o lema da hero é uma camada separada e não a TV ampliada.

## Regras de quebra

- Títulos usam `text-wrap: balance` e parágrafos `text-wrap: pretty` (já está no `global.css` para `h1` a `h4` e `p`).
- Nenhuma linha termina com uma palavra sozinha. Confira em 390, 768 e 1440 px.
- Parágrafo com no máximo cerca de 52 caracteres por linha (`.lead { max-width: 52ch }`).
