# Cores e a regra 60-30-10

## A regra

| Fatia | Cor | Onde aparece |
|---|---|---|
| **60%** | Cinza quente | Fundo da página, seções afundadas, cards comuns, rodapé |
| **30%** | Roxo da identidade | Títulos (no tema claro), botão principal, cards de marca, logo |
| **10%** | Verde do ∞ | Marca-texto, números de destaque, ícones ativos, foco, indicador da navbar, sombra em pixel do hover |

Na prática, se uma tela parecer verde, tem verde demais. O verde é para guiar o olho até uma palavra ou uma ação por bloco, não para pintar áreas grandes. O único bloco inteiro de verde permitido é o card de informação da galeria, um por seção.

## Primitivos

Ficam em `src/styles/tokens.css` e **não são usados direto em componente**.

### Cinza quente

| Token | Hex | Uso pelo papel |
|---|---|---|
| `--c-warm-0` | `#fdfcfa` | reservado (superfície branca) |
| `--c-warm-25` | `#f5f2ec` | texto no escuro, texto sobre roxo e sobre foto |
| `--c-warm-50` | `#f8f6f2` | fundo do tema claro |
| `--c-warm-100` | `#efebe5` | superfície e seção afundada no claro |
| `--c-warm-200` | `#e2ddd4` | texto secundário sobre foto |
| `--c-warm-300` | `#b8b2a8` | texto secundário no escuro |
| `--c-warm-400` | `#a39d93` | texto terciário no escuro |
| `--c-warm-500` | `#68625a` | texto terciário no claro |
| `--c-warm-600` | `#4a4743` | texto secundário no claro |
| `--c-warm-700` | `#33312e` | reservado |
| `--c-warm-800` | `#292826` | superfície no escuro |
| `--c-warm-850` | `#201f1d` | fundo do tema escuro |
| `--c-warm-900` | `#191817` | seção afundada no escuro |
| `--c-warm-925` | `#1c1b19` | texto do tema claro |
| `--c-warm-950` | `#121110` | texto forte no claro |

### Roxo

| Token | Hex | Uso pelo papel |
|---|---|---|
| `--c-purple-100` | `#e9e2f6` | botão principal em hover (escuro) |
| `--c-purple-200` | `#c9b8f5` | botão principal (escuro), texto secundário sobre roxo |
| `--c-purple-300` | `#b9a6e0` | reservado |
| `--c-purple-400` | `#8c6eba` | lilás dos posts, reservado para ilustração |
| `--c-purple-600` | `#6e5398` | reservado |
| `--c-purple-700` | `#5b4386` | reservado |
| `--c-purple-800` | `#3b2466` | **o roxo da marca**: títulos, botão e logo no claro, card de marca |
| `--c-purple-850` | `#2e2150` | card de marca no escuro |
| `--c-purple-900` | `#2a1b47` | texto sobre verde, botão em hover (claro) |
| `--c-purple-950` | `#1c1230` | reservado |

### Verde

| Token | Hex | Uso pelo papel |
|---|---|---|
| `--c-green-50` | `#effbe9` | reservado |
| `--c-green-300` | `#a6e88f` | foco no escuro, hover do botão verde |
| `--c-green-400` | `#7ed957` | **o verde do ∞**: preenchimentos, marca-texto, verde como texto no escuro |
| `--c-green-700` | `#276f17` | verde como texto no tema claro (o 400 não passa contraste sobre fundo claro) |
| `--c-green-900` | `#0b3014` | texto sobre verde (alternativa) |

### Ilustração

`--c-night-800`, `--c-pixel-digit` e `--c-book-*` existem só para combinar com a arte em pixel da sala (`public/img/room-1x.png`) e para as cores dos avatares da diretoria. Não usar em interface.

## Papéis

Os componentes usam estes nomes. O valor muda com o tema.

| Papel | Escuro | Claro | Para quê |
|---|---|---|---|
| `--bg` | warm-850 | warm-50 | Fundo da página (o 60%) |
| `--bg-sunken` | warm-900 | warm-100 | Seções que "afundam" (Origem, rodapé) |
| `--surface` | warm-800 | warm-100 | Cards comuns, células de galeria |
| `--ink` | warm-25 | warm-925 | Texto principal |
| `--ink-strong` | branco | warm-950 | Texto em hover na navbar |
| `--ink-muted` | warm-300 | warm-600 | Texto secundário, parágrafos de apoio |
| `--ink-subtle` | warm-400 | warm-500 | Rótulos, legendas, ícones em repouso |
| `--heading` | warm-25 | **purple-800** | Títulos grandes (h1, h2, manifesto, data) |
| `--logo-ink` | warm-25 | **purple-800** | Palavra "compiled" |
| `--primary` | purple-200 | **purple-800** | Fundo do botão principal |
| `--primary-hover` | purple-100 | purple-900 | Botão principal em hover |
| `--on-primary` | purple-900 | branco | Texto do botão principal |
| `--brand-surface` | purple-850 | purple-800 | Card de marca (o roxo em área) |
| `--on-brand` | warm-25 | warm-25 | Texto sobre o card de marca |
| `--on-brand-muted` | purple-200 | purple-200 | Texto secundário sobre o card de marca |
| `--accent` | green-400 | green-400 | Verde como **preenchimento** |
| `--accent-ink` | green-400 | **green-700** | Verde como **texto ou ícone** sobre o fundo |
| `--mark-bg` | green-400 | green-400 | Fundo do marca-texto |
| `--mark-ink` | purple-900 | purple-900 | Texto dentro do marca-texto e sobre verde |
| `--focus` | green-300 | green-700 | Anel de foco |
| `--line`, `--line-strong` | creme 10%, 22% | grafite 10%, 22% | Divisórias (último recurso) e sublinhados |
| `--veil-1..3` | creme 6, 12, 16% | grafite 5, 9, 13% | Fundo de botão de ícone e hover discreto |
| `--scrim-strong`, `--scrim-soft` | fixos | fixos | Escurecer foto para ler texto por cima |
| `--on-scrim`, `--on-scrim-muted` | fixos | fixos | Texto sobre foto |
| `--panel` | warm-800 97% | warm-0 97% | Menu do celular |

### A regra mais importante: `--accent` ou `--accent-ink`?

- **Preenche uma área** (fundo, barra, ponto, sombra): `--accent`.
- **É texto ou ícone** sobre o fundo da página: `--accent-ink`.

O verde `#7ed957` tem contraste 9,4:1 sobre o fundo escuro e só 1,6:1 sobre o claro. O `--accent-ink` resolve isso sozinho: no claro ele vira `#276f17` (5:1).

```css
/* certo */
.step__n { color: var(--accent-ink); }
.timeline__progress { background: var(--accent); }

/* errado: some no tema claro */
.step__n { color: var(--accent); }
```

A exceção é verde como texto sobre o **card roxo** (`--brand-surface`). Ali o `--accent` passa nos dois temas (7,3:1 e 8,2:1).

## Contraste conferido

| Combinação | Razão | Nível |
|---|---|---|
| `--ink` sobre `--bg` (escuro) | 14,7:1 | AAA |
| `--ink-muted` sobre `--bg` (escuro) | 7,8:1 | AAA |
| `--ink-subtle` sobre `--bg` (escuro) | 5,5:1 | AA |
| `--accent` sobre `--bg` (escuro) | 9,4:1 | AAA |
| `--ink` sobre `--bg` (claro) | 15,9:1 | AAA |
| `--heading` sobre `--bg` (claro) | 11,9:1 | AAA |
| `--ink-muted` sobre `--bg` (claro) | 8,6:1 | AAA |
| `--ink-subtle` sobre `--bg` (claro) | 5,6:1 | AA |
| `--accent-ink` sobre `--bg` (claro) | 5,0:1 | AA |
| `--accent-ink` sobre `--surface` (claro) | 4,5:1 | AA (no limite: não use em texto menor que 14px) |
| `--mark-ink` sobre `--mark-bg` | 8,9:1 | AAA |
| `--on-primary` sobre `--primary` (claro) | 12,9:1 | AAA |
| `--on-primary` sobre `--primary` (escuro) | 8,7:1 | AAA |
| `--on-brand-muted` sobre `--brand-surface` | 7,2:1 e 8,0:1 | AAA |
| `--on-brand` sobre `--brand-surface` (escuro) | 13,0:1 | AAA |

Para conferir uma combinação nova, use qualquer verificador WCAG (por exemplo o do WebAIM) com os hex da tabela de primitivos.

## Não faça

- Pintar uma seção inteira de verde ou de roxo médio. Roxo em área é só o `--brand-surface`, em cards.
- Usar o lilás (`--c-purple-400`) para texto: ele não passa contraste em nenhum dos fundos.
- Criar um cinza frio. Todo neutro é quente (tem um pouco de amarelo e vermelho).
- Usar `--white` ou `#000` para texto. Use `--ink` e `--ink-strong`.
