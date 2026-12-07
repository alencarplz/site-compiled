# Controles

## Botão de tema

`src/components/ThemeToggle.tsx`. Fica na navbar, antes de "Quero participar"; no celular, ao lado do menu.

```tsx
import { ThemeToggle } from './ThemeToggle'

<ThemeToggle />
```

| Parte | Detalhe |
|---|---|
| Tamanho | 40 × 40 (`--control-s`), redondo |
| Fundo | `--veil-1`, hover `--veil-2`, clique encolhe para 92% |
| Ícone | Lua no tema escuro, sol no claro. 18 px, traço 1,8 |
| Troca do ícone | O atual sai girando 90° e encolhendo, o novo entra girando de -90° (0,32 s) |
| Troca da página | A cor nova cresce num círculo saindo do centro do botão (0,6 s, View Transitions) |
| Rótulo | `aria-label` e `title` dizem o que vai acontecer: "Ativar modo claro" ou "Ativar modo escuro" |

O ícone mostra o tema **atual**, e o rótulo, a **ação**. Assim quem vê sabe onde está, e quem usa leitor de tela sabe o que o botão faz.

Com "reduzir movimento": sem giro e sem círculo, troca na hora.

## Botão de ícone

```tsx
<button type="button" className="icon-btn" aria-label="Copiar e-mail">
  <Copy size={20} strokeWidth={1.8} aria-hidden="true" />
</button>
```

48 × 48, redondo, `--veil-1`. Use para ação curta e óbvia ao lado de um conteúdo (copiar). Sempre com `aria-label`.

## Copiar e-mail

`CopyEmail` em `src/components/sections/Join.tsx`.

| Estado | O que a pessoa vê | O que o leitor de tela ouve |
|---|---|---|
| Repouso | Ícone de copiar | "Copiar e-mail" |
| Copiado | Ícone vira ✓ com troca em escala, por 1,6 s | "E-mail copiado" (região `aria-live="polite"`) |
| Falhou (navegador bloqueou) | Ícone continua | "Não deu para copiar. Selecione o endereço e copie manualmente." |

A linha inteira do e-mail também é um link `mailto:`, então copiar é um atalho, não o único caminho.

## Perguntas frequentes (sanfona)

`Faq` em `src/components/sections/Join.tsx`.

```tsx
<div className="faq__item" data-open={isOpen}>
  <h3 className="faq__q">
    <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={toggle}>
      {pergunta}
      <Plus aria-hidden="true" size={20} strokeWidth={1.8} />
    </button>
  </h3>
  <div className="faq__a" id={id} role="region" aria-hidden={!isOpen}>
    <div><p>{resposta}</p></div>
  </div>
</div>
```

| Detalhe | Como |
|---|---|
| Abrir e fechar | `grid-template-rows` de `0fr` para `1fr` em `--dur-2`: anima a altura real sem medir nada |
| Ícone | `+` gira 45° e vira × quando aberto; fica verde (`--accent-ink`) |
| Um aberto por vez | Abrir uma fecha a anterior. A primeira começa aberta |
| Linha | `1px solid var(--line)` entre itens: é a única divisória do site |
| Área de clique | A linha inteira, altura mínima 64 |

## Pontos clicáveis na ilustração

Na sala em pixel art, pôsteres, livros, globo e servidor são links (`.room__spot`) posicionados em pixels da arte (379 × 216).

- Ao carregar, cada ponto pisca um contorno tracejado verde uma vez, para mostrar que é clicável.
- No hover ou no foco: contorno verde, véu verde e um balão (`.room__tip`) com o destino, em pixel.
- No celular, o balão some; o toque leva direto.
