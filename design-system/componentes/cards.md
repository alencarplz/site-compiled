# Cards

Todos os cards têm raio `--radius-28`, padding `--sp-32` (24 no celular) e ficam em grade com `gap: var(--sp-16)`. Nenhum tem borda: a separação vem do fundo.

## Tipos

| Tipo | Classe | Fundo | Quando |
|---|---|---|---|
| **Comum** | `.bento__card`, `.stat` | `--surface` | Conteúdo padrão |
| **Marca** | `.stat:first-child`, `.bento__card--ask`, `.signup` | `--brand-surface` (roxo) | O destaque do grupo, **um por grupo** |
| **Foto** | `.bento__card--photo` | Foto com véu escuro embaixo | Pilar com imagem |
| **Verde** | `.gallery__cell--info` | `--accent` | Informação curta de destaque, um por seção |
| **Célula de galeria** | `.gallery__cell` | `--surface` enquanto a foto carrega | Fotos em bento |

## Card comum

```html
<div class="bento__card">
  <div class="bento__text">
    <h3 class="h3">Projetos, pesquisa e código aberto</h3>
    <p>Grupos para tirar ideias do papel e publicar no GitHub.</p>
  </div>
</div>
```

```css
.bento__card { display: flex; flex-direction: column; justify-content: flex-end; gap: var(--sp-24); padding: var(--sp-32); border-radius: var(--radius-28); background: var(--surface); }
.bento__text p { color: var(--ink-muted); }
```

O texto fica no pé do card (`justify-content: flex-end`). O topo é para o elemento visual (código, ícone em pixel, foto).

## Card de marca (o roxo em área)

```css
.card--marca { background: var(--brand-surface); color: var(--on-brand); }
.card--marca p { color: var(--on-brand-muted); }
.card--marca .numero { color: var(--accent); }  /* verde sobre roxo passa nos dois temas */
```

Use um por grupo, no item mais importante. Em três cards de números, o `+100` é roxo e os outros dois ficam neutros.

## Card de número

```html
<li class="stat">
  <span class="stat__value">+100</span>
  <span class="stat__label">estudantes na primeira palestra</span>
</li>
```

- Valor em pixel, `clamp(64px, 8vw, 120px)`; o primeiro card é maior (`clamp(80px, 12vw, 184px)`).
- Grade 6 / 3 / 3 no desktop; o primeiro ocupa a linha toda no tablet.
- Hover: [sombra em pixel](../fundamentos/04-forma-e-elevacao.md#a-sombra-em-pixel-a-assinatura-de-hover) verde.
- O número conta de 0 até o valor quando aparece (`Count` em `About.tsx`).

## Card de foto

```css
.bento__card--photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.bento__card--photo::after { background: linear-gradient(to top, var(--scrim-strong) 0%, var(--scrim-soft) 38%, transparent 64%); }
.bento__card--photo .bento__text { color: var(--on-scrim); }
```

- Texto sobre foto sempre usa `--on-scrim`, fixo nos dois temas, porque o véu é sempre escuro.
- Hover: a foto amplia 4% em `--dur-4`.

## Galeria em bento

```html
<ul class="gallery">
  <li class="gallery__cell gallery__cell--stage">…foto principal, 8 × 3…</li>
  <li class="gallery__cell gallery__cell--crowd">…4 × 3…</li>
  <li class="gallery__cell gallery__cell--info">…card verde, 4 × 2…</li>
  <li class="gallery__cell gallery__cell--screen">…recorte, 4 × 2…</li>
  <li class="gallery__cell gallery__cell--mic">…recorte, 4 × 2…</li>
</ul>
```

- Grade de 12 colunas, linhas de 200 px (160 no celular, em 2 colunas).
- A legenda (`.gallery__cap`) aparece no hover e no foco, em pílula escura; no celular fica sempre visível.
- Recortes de detalhe ampliam uma região da mesma foto com `object-position` e `scale`, ajustados em `global.css`.

## Regras

- Um card de marca e um card verde por seção, no máximo.
- Sem borda e sem sombra difusa em card. Destaque é fundo e sombra em pixel no hover.
- Card inteiro clicável só quando ele leva a um lugar só; aí o card é o `<a>`.
