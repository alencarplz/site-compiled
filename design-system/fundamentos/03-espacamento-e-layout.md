# Espaçamento e layout

## Grade de 4

Todo espaço é múltiplo de 4: margens, `gap`, `padding`, alturas de controle, raios e alturas de linha.

| Token | Valor | Uso típico |
|---|---|---|
| `--sp-4` | 4 | Entre rótulo e valor, ajuste fino |
| `--sp-8` | 8 | Entre ícone e texto, gap da lista da diretoria |
| `--sp-12` | 12 | Padding de chip e legenda, gap dos itens de meta |
| `--sp-16` | 16 | **Gap padrão de grade** (cards, galeria), padding interno pequeno |
| `--sp-20` | 20 | Padding lateral de botão pequeno |
| `--sp-24` | 24 | Padding de botão, de card no celular, gap entre blocos de texto |
| `--sp-32` | 32 | **Padding de card**, gap entre grupos |
| `--sp-40` | 40 | Padding do card de inscrição |
| `--sp-48` | 48 | Gap de colunas em cabeçalhos de seção |
| `--sp-64` | 64 | Entre cabeçalho de seção e conteúdo |
| `--sp-80` | 80 | Entre blocos grandes |
| `--sp-96` | 96 | Entre partes da mesma seção |
| `--sp-128` | 128 | Entre manifesto e números |
| `--sp-160` | 160 | Entre os números e o "por quê" |

### Como escolher

Mais perto = mais relacionado (proximidade da Gestalt). Dentro de um card, 8 a 24. Entre cards, 16. Entre o título da seção e o conteúdo, 64. Entre seções, `--section-y`.

```css
/* certo */
.card { padding: var(--sp-32); display: flex; flex-direction: column; gap: var(--sp-24); }

/* errado: 30 não é da grade, e o valor está solto */
.card { padding: 30px; gap: 22px; }
```

## Página

| Token | Valor | Para quê |
|---|---|---|
| `--page-inset` | `clamp(20px, 5vw, 64px)` | Margem lateral da página |
| `--page-max` | `1312px` | Largura máxima do conteúdo |
| `--section-y` | `clamp(96px, 14vw, 160px)` | Respiro vertical de cada seção |

```html
<section id="exemplo" class="section">
  <div class="wrap">
    <!-- conteúdo alinhado, com margem lateral e largura máxima -->
  </div>
</section>
```

```css
.section { position: relative; padding-block: var(--section-y); }
.wrap { width: 100%; max-width: calc(var(--page-max) + var(--page-inset) * 2); margin-inline: auto; padding-inline: var(--page-inset); }
```

Toda `section` com `id` tem `scroll-margin-top: 96px`, para o título não ficar embaixo da navbar quando alguém clica num link interno.

## Grade de 12 colunas

Galerias e grades de cards usam 12 colunas com `gap: var(--sp-16)`:

```css
.grade { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--sp-16); }
.grade > .grande { grid-column: span 8; }
.grade > .pequeno { grid-column: span 4; }
```

Cabeçalhos de seção dividem em 7 + 5 (título e texto de apoio):

```css
.secao__head { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: var(--sp-48); align-items: end; }
```

Use sempre `minmax(0, Nfr)` em vez de `Nfr`, para um texto longo não estourar a coluna.

## Pontos de quebra

| Largura | O que muda |
|---|---|
| **> 960** | Desktop: grades de 12, cabeçalhos em duas colunas |
| **≤ 960** | Tablet: cabeçalhos empilham, cards grandes ocupam a linha toda, galeria em 6 + 6 |
| **≤ 720** | Celular: navbar vira menu, galeria em 2 colunas, padding de card cai para 24 |

Confira toda mudança em **390**, **768** e **1440** px. Sem rolagem lateral e sem texto cortado.

## Tamanho de controle

| Token | Valor | Uso |
|---|---|---|
| `--control-s` | 40 | Botões da navbar (tema, menu, "Quero participar") |
| `--control-m` | 48 | Botão de ícone, botão padrão, CTA do menu do celular |
| `--control-l` | 56 | Botão principal |

Nenhuma área de toque fica abaixo de 40 × 40.

| Token | Valor |
|---|---|
| `--icon-s` | 16 |
| `--icon-m` | 20 |
| `--icon-l` | 24 |

Ícones são do [lucide-react](https://lucide.dev), todos em contorno, traço `1.8`, nos tamanhos 16, 18 (dentro de botão) e 20.
