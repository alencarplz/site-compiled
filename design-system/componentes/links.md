# Links

## Tipos

| Tipo | Onde | Aparência | Hover |
|---|---|---|---|
| **Navegação** | Navbar (`.site-nav a`) | `--ink`, `--fs-16`, `--fw-book` | Sobe 1 px, cor `--ink-strong` |
| **Seção atual** | Navbar (`aria-current="location"`) | Traço verde de 12 × 2 px embaixo | |
| **Linha clicável** | Contatos (`.contact__main`), diretoria (`.member`) | A linha inteira é o link | Fundo `--veil-1` ou `--surface`, seta verde anda 2 px |
| **Rodapé** | `.footer__nav a`, `.footer__contact a` | `--ink-muted` | Vira `--ink` |
| **Texto** | `.btn--text` | Sublinhado fino | Sublinhado verde (ver [botões](botoes.md#texto)) |
| **Pontos na ilustração** | `.room__spot` | Invisível; pisca um contorno verde tracejado uma vez ao carregar | Contorno verde + balão com o destino |

## Link interno (âncora)

```html
<a href="#palestra">Palestra</a>
```

- Rola suave com o Lenis (ver [movimento](../fundamentos/05-movimento.md#scroll-suave)).
- A seção de destino precisa de `id` e já recebe `scroll-margin-top: 96px` pelo `global.css`.
- A URL ganha o `#id`, então o link pode ser compartilhado.

## Link externo

```tsx
<a href={links.instagram} target="_blank" rel="noreferrer">
  @compiled.ifpb
  <ArrowUpRight className="contact__arrow" aria-hidden="true" size={20} strokeWidth={1.8} />
</a>
```

- Sempre `target="_blank" rel="noreferrer"`.
- Sempre a seta `ArrowUpRight` para avisar que sai do site.

## Linha clicável (padrão de contato)

```html
<a class="contact contact__main" href="https://instagram.com/compiled.ifpb" target="_blank" rel="noreferrer">
  <span class="contact__label">Instagram</span>
  <span class="contact__value">@compiled.ifpb</span>
  <ArrowUpRight class="contact__arrow" aria-hidden="true" size={20} strokeWidth={1.8} />
</a>
```

| Parte | Estilo |
|---|---|
| Linha | altura mínima 72, padding `--sp-12 --sp-16`, raio `--radius-16` |
| Rótulo | mono, `--fs-14`, `--ink-subtle`, 96 px de largura fixa (alinha os valores em coluna) |
| Valor | `--fs-20`, quebra em qualquer ponto (`overflow-wrap: anywhere`) para e-mail longo não estourar |
| Seta | `--ink-subtle`; no hover `--accent-ink` e anda 2 px |

No celular, rótulo e valor empilham e a seta fica presa à direita.

## Regras

- O link é sublinhado ou está num lugar que é claramente navegação (navbar, rodapé, linha com seta). Texto corrido com link solto e sem sublinhado não é permitido.
- Cor sozinha nunca indica link. Sempre há sublinhado, seta ou posição de navegação.
- Foco visível em todo link: anel `--focus` de 2 px.
