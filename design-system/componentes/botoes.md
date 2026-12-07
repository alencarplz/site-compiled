# Botões

## Hierarquia

| Variação | Classe | Quando |
|---|---|---|
| **Principal** | `.btn .btn--primary` | A ação mais importante da tela. **Só um por área visível.** |
| **Principal sobre roxo** | `.btn .btn--primary` dentro de `.signup` | Ação principal dentro de um card de marca. Vira verde. |
| **Texto** | `.btn .btn--text` | Ação secundária ao lado da principal |
| **Navbar** | `.glass-action` | "Quero participar" na navbar |
| **Ícone** | `.icon-btn` | Ação sem texto (copiar). Exige `aria-label`. |

O texto do botão diz o que acontece: "Quero participar", "Seguir no Instagram", "Ver a primeira palestra". Nunca "Clique aqui" ou "Saiba mais".

## Principal

```html
<a class="btn btn--primary" href="#participar">
  Quero participar
  <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />
</a>
```

| Propriedade | Valor |
|---|---|
| Altura | `--control-l` (56) |
| Padding lateral | `--sp-24` |
| Raio | `--radius-pill` |
| Fundo | `--primary` (lilás no escuro, roxo no claro) |
| Texto | `--on-primary`, `--fs-16`, `--fw-strong`, `--tr-ui` |
| Ícone | 18 px, à direita, gap `--sp-8` |

### Estados

| Estado | O que acontece |
|---|---|
| Repouso | Fundo `--primary` |
| Hover | Sobe 4 px na diagonal com [sombra em pixel](../fundamentos/04-forma-e-elevacao.md#a-sombra-em-pixel-a-assinatura-de-hover) verde; fundo `--primary-hover`; a seta anda 2 px para cima e para a direita |
| Clique (`:active`) | Volta ao lugar, sombra some |
| Foco (teclado) | Anel de 2 px `--focus`, afastado 2 px |
| Desabilitado | `opacity: .48; pointer-events: none;` e `aria-disabled="true"`. O botão não some depois da ação: fica desabilitado com o estado escrito ("Enviando...") |

### Sobre o card roxo

Dentro do card de inscrição (`.signup`, fundo `--brand-surface`), o principal vira verde. É o 10% da regra 60-30-10 no ponto de ação:

```css
.signup .btn--primary { background: var(--accent); color: var(--mark-ink); }
.signup .btn--primary:hover { background: var(--c-green-300); box-shadow: var(--pixel-lift) var(--pixel-lift) 0 0 var(--on-brand); }
```

## Texto

```html
<a class="btn btn--text" href="#palestra">Ver a primeira palestra</a>
```

- Cor `--ink-muted`, sublinhado fino `--line-strong` afastado 6 px.
- Hover: texto vai para `--ink` e o sublinhado fica verde (`--accent-ink`).
- Altura mínima `--control-m` (48), mesmo sem fundo: a área de toque continua grande.

## Botão da navbar

```html
<a class="glass-action glass-action--nav" href="#participar">
  <span>Quero participar</span>
  <ArrowUpRight class="glass-action__arrow" aria-hidden="true" size={16} strokeWidth={1.8} />
</a>
```

- Altura `--control-s` (40), `--fs-14`, fundo `--primary`.
- Hover: sobe 2 px, ganha `--shadow-1`, e um brilho atravessa o botão da esquerda para a direita (`::before`).
- No celular ele sai da navbar e aparece como último item do menu (`.site-header-panel__cta`).

## Ícone

```tsx
<button type="button" className="icon-btn" onClick={copy} aria-label="Copiar e-mail">
  <Copy size={20} strokeWidth={1.8} aria-hidden="true" />
</button>
```

- 48 × 48, redondo, fundo `--veil-1`, hover `--veil-2`, clique encolhe para 94%.
- O `aria-label` muda com o estado ("Copiar e-mail" → "E-mail copiado").

## Regras

- **Um principal por tela.** Hero: "Quero participar" cheio, "Ver a primeira palestra" em texto. Card de inscrição: só "Seguir no Instagram".
- Botão que leva para fora do site tem a seta `ArrowUpRight` e `target="_blank" rel="noreferrer"`.
- `<a>` quando navega, `<button type="button">` quando faz algo na página.
- Nunca dois botões cheios lado a lado. Nunca botão com só ícone sem `aria-label`.
