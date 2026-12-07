# Forma e elevação

## Raios

| Token | Valor | Uso |
|---|---|---|
| `--radius-4` | 4 | Balão de dica sobre a ilustração |
| `--radius-8` | 8 | Contorno de foco dentro da navbar |
| `--radius-12` | 12 | reservado |
| `--radius-16` | 16 | Linhas de contato clicáveis, links do menu do celular |
| `--radius-24` | 24 | Células da galeria, linha da diretoria |
| `--radius-28` | 28 | **Cards** (números, bento, inscrição, contatos), menu do celular |
| `--radius-32` | 32 | reservado |
| `--radius-pill` | 999 | Botões, navbar em cápsula, botão de ícone |

Regra de aninhamento: o raio de dentro é o raio de fora menos o padding. Um card com raio 28 e padding 16 leva itens com raio 12 a 16.

**O que é pixel não tem raio.** Avatares da diretoria, pontos da linha do tempo, LED e o quadrado de status são quadrados, como na pixel art.

## Sombras

| Token | Escuro | Claro | Uso |
|---|---|---|---|
| `--shadow-1` | preta, leve | marrom quente, leve | Botão da navbar em hover |
| `--shadow-2` | preta, funda | marrom quente, funda | Ilustração da hero, menu do celular |
| `--shadow-nav` | preta + brilho interno | quente + brilho interno | Cápsula de vidro da navbar |

No tema claro as sombras são marrons (`rgb(60 50 40 / …)`), não cinzas: sombra cinza sobre fundo creme fica suja.

## A sombra em pixel (a assinatura de hover)

Em vez de sombra difusa, os elementos principais ganham uma sombra dura deslocada, como um bloco em pixel art que "levanta":

```css
.elemento {
  transition: transform var(--dur-2) var(--steps-pixel), box-shadow var(--dur-2) var(--steps-pixel);
}
.elemento:hover {
  transform: translate(calc(var(--pixel-lift) * -1), calc(var(--pixel-lift) * -1));
  box-shadow: var(--pixel-lift) var(--pixel-lift) 0 0 var(--accent);
}
.elemento:active {
  transform: translate(0, 0);
  box-shadow: 0 0 0 0 var(--accent);
}
```

- `--pixel-lift` é `4px`.
- `--steps-pixel` (`steps(4, end)`) faz o movimento andar em 4 passos, como animação de pixel.
- Cor da sombra: `--accent` sobre fundo neutro, `--ink` no avatar da diretoria, `--on-brand` em botão sobre o card roxo.

Onde já está: botão principal, cards de números, avatar da diretoria.

## Divisórias

Divisória é último recurso. Separe por espaço, fundo (`--surface`, `--bg-sunken`) e hierarquia antes. Hoje só as perguntas frequentes usam linha (`1px solid var(--line)`), porque são uma lista longa de itens iguais.
