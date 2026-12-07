# Navbar

Veio do portfólio pessoal de quem fez o site e foi adaptada aos tokens da Compiled. Código em `src/components/Header.tsx` e `header.css`.

## Comportamento

| Momento | Aparência |
|---|---|
| **Topo da página** | Larga (até 1200 px) e transparente. A logo completa aparece: ∞ e "compiled". |
| **Rolando para baixo** (passou de 32 px) | Encolhe para uma cápsula de vidro de até 880 px. A palavra "compiled" recolhe até sobrar o ∞. |
| **Voltando ao topo** (menos de 96 px, subindo) | Abre de novo. |

A troca tem histerese (precisa de 8 px na mesma direção) para não ficar piscando com rolagem curta.

## Anatomia

```
[ ∞ compiled ]        Sobre  Palestra  Diretoria  Origem        [ ☾ ] [ Quero participar ↗ ]
   marca                        navegação                       tema      ação principal
```

| Parte | Detalhe |
|---|---|
| Marca | ∞ (44 × 20) + [`LogoWord`](logo.md) (124 × 24) com traçado ao carregar. Hover: o ∞ gira 180°. Leva ao topo. |
| Navegação | Links `--fs-16`. A seção que está no meio da tela ganha `aria-current="location"` e um traço verde de 12 × 2. |
| Tema | [Botão de tema](controles.md#botão-de-tema), 40 × 40 |
| Ação | [`.glass-action`](botoes.md#botão-da-navbar), 40 de altura |
| Vidro | `GlassSurface` do portfólio com fundo `--surface` a 82%, borda `--line`, sombra `--shadow-nav` |

## Entrada

Em cascata ao carregar: marca, cada link, ação. 0,06 s entre itens, cada um descendo 12 px. O traçado da logo começa 0,35 s depois.

## Celular (≤ 720 px)

```
[ ∞ compiled ]                       [ ☾ ] [ ⌄ ]
```

- Links e ação saem da barra; ficam a marca, o tema e o botão de menu (40 × 40).
- O menu abre embaixo da barra, em painel `--panel` com desfoque, e os itens entram em cascata.
- Fecha com Esc, com toque fora, ao escolher um link ou ao alargar a tela.
- O botão de menu gira a seta 180° quando aberto e tem `aria-expanded`.

## Acessibilidade

- Primeiro elemento da página: "Pular para o conteúdo" (`.skip-link`), visível só no foco por teclado.
- `<nav aria-label="Navegação principal">`.
- O link da marca tem `aria-label="Compiled, voltar ao início"`; as imagens dentro dele são decorativas.

## Exceção registrada

As larguras da cápsula (880 e 1200) e os parâmetros do `GlassSurface` vêm do portfólio e não seguem a grade de 4. Não mexa sem mexer no portfólio junto.
