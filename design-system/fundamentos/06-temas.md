# Temas claro e escuro

## Como funciona

O tema mora num atributo do `<html>`:

```html
<html lang="pt-BR" data-theme="dark">   <!-- ou "light" -->
```

O `tokens.css` define os papéis duas vezes:

```css
:root, [data-theme='dark'] { --bg: var(--c-warm-850); --heading: var(--ink); … }
[data-theme='light']       { --bg: var(--c-warm-50);  --heading: var(--c-purple-800); … }
```

Como os componentes só usam papéis, nenhum CSS de componente precisa saber qual tema está ativo.

## Qual tema abre

1. A escolha salva no navegador (`localStorage`, chave `compiled-theme`).
2. Se a pessoa nunca escolheu, o tema do sistema (`prefers-color-scheme`). E o site acompanha se o sistema mudar.
3. Se não der para ler nenhum dos dois, escuro.

Um script pequeno no `<head>` do `index.html` aplica isso **antes da primeira pintura**, para a página não piscar no tema errado. Ele também ajusta a `<meta name="theme-color">`, que pinta a barra do navegador no celular.

## Trocar o tema pelo código

Tudo está em `src/lib/theme.ts`:

```ts
import { getTheme, setTheme, useTheme, onThemeChange } from '../lib/theme'

getTheme()                     // 'dark' | 'light'
setTheme('light')              // troca na hora e salva a escolha
setTheme('light', { x, y })    // troca com o círculo crescendo a partir do ponto (x, y)

// em componente React: re-renderiza quando o tema muda
const theme = useTheme()

// em canvas ou código fora do React: avisa a cada troca
const parar = onThemeChange(() => { relerCores(); desenhar() })
parar()  // remove o aviso
```

A troca com círculo usa a [View Transitions API](https://developer.mozilla.org/docs/Web/API/View_Transition_API). Navegador sem suporte, ou com "reduzir movimento" ligado, troca na hora.

## Canvas e cores dinâmicas

Canvas não lê CSS sozinho. Leia o token com `getComputedStyle` e releia na troca de tema:

```ts
let cor = ''
const lerCores = () => { cor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() }
lerCores()
const parar = onThemeChange(() => { lerCores(); desenhar() })
```

É assim que fazem o mapa do Brasil (`BrazilMap.tsx`) e a grade de calor da hero (`PixelField.tsx`, que lê a rampa de quatro cores do token `--field-ramp`).

## O que muda e o que não muda

| Muda com o tema | Fixo nos dois |
|---|---|
| Fundo, superfícies, texto | Verde de preenchimento (`--accent`) |
| Títulos (creme no escuro, roxo no claro) | Marca-texto (verde com texto roxo) |
| Botão principal (lilás no escuro, roxo no claro) | Véu sobre fotos (`--scrim-*`) |
| Verde como texto (`--accent-ink`) | A ilustração em pixel art |
| Sombras (pretas no escuro, marrons no claro) | Cores dos avatares |
| Tela da TV na hero (sempre igual ao `--bg`) | |

A tela da TV acompanha o `--bg` de propósito: o zoom termina dentro da tela, e a próxima seção começa na mesma cor, como se a página estivesse "dentro do computador".

## Criar um token novo

1. Precisa de uma cor que não existe? Adicione o **primitivo** na escala certa (`--c-purple-500`, por exemplo), em `:root`.
2. Crie o **papel** nos dois blocos de tema, com nome que diz a função, não a cor:

```css
:root, [data-theme='dark'] { --badge-bg: var(--c-purple-850); }
[data-theme='light']       { --badge-bg: var(--c-purple-100); }
```

3. Use só o papel no componente: `.badge { background: var(--badge-bg); }`.
4. Confira o contraste nos **dois** temas (veja [cores](01-cores.md#contraste-conferido)).
5. Documente na tabela de papéis em [`01-cores.md`](01-cores.md).

Se o valor for o mesmo nos dois temas, ele pode ficar só no bloco `:root` de fixos (como `--accent`).
