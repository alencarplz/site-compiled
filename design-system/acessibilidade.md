# Acessibilidade

Meta: **WCAG 2.1 AA** nos dois temas.

## Contraste

| Tipo | Mínimo |
|---|---|
| Texto normal | 4,5:1 |
| Texto grande (24 px, ou 19 px em negrito) | 3:1 |
| Ícone, borda de campo, anel de foco | 3:1 |

A tabela das combinações conferidas está em [cores](fundamentos/01-cores.md#contraste-conferido). Ao criar um par novo, confira **nos dois temas**.

Armadilhas conhecidas:

- Verde como texto: use `--accent-ink`, nunca `--accent` (ver [cores](fundamentos/01-cores.md)).
- Lilás `--c-purple-400` não passa em nenhum fundo para texto.
- Texto sobre foto só com o véu (`--scrim-*`) e `--on-scrim`.

## Teclado

- Tudo que é clicável é `<a>` ou `<button>`. Nada de `<div onClick>`.
- Ordem de foco segue a leitura: pular para o conteúdo, marca, navegação, tema, ação, conteúdo.
- Foco sempre visível: `outline: 2px solid var(--focus); outline-offset: 2px`.
- O menu do celular fecha com Esc.

## Leitores de tela

- `lang="pt-BR"` no `<html>`.
- Títulos animados palavra por palavra têm a frase inteira em `aria-label` e as partes com `aria-hidden`.
- Imagens de conteúdo têm `alt` que descreve a cena; decorativas têm `alt=""` ou `aria-hidden`.
- Botões só com ícone têm `aria-label`, e ele muda com o estado.
- Mudanças sem foco (e-mail copiado) avisam por região `aria-live="polite"`.
- A seção atual na navbar usa `aria-current="location"`.

## Movimento

Com `prefers-reduced-motion: reduce`:

- O scroll suave (Lenis) não liga.
- O zoom da hero vira uma hero estática.
- Cascatas viram fade curto ou nada.
- A logo aparece pronta, sem traçado.
- O tema troca sem círculo.
- Canvas (grade de calor, mapa) não anima sozinho: o mapa aparece inteiro, sem a onda.
- A splash de abertura não aparece.
- LED, cursor e dicas param de piscar.

Detalhes em [movimento](fundamentos/05-movimento.md#movimento-reduzido).

## Toque

- Área mínima de toque 40 × 40 (`--control-s`); botões de conteúdo 48 ou mais.
- Nada depende de hover: o que aparece no hover no desktop (legendas da galeria) fica visível no celular.
