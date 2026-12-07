# Checklist antes do pull request

## Tokens

- [ ] Nenhuma cor, espaço, raio, fonte, sombra ou duração solta no componente: tudo vem de `var(--…)`.
- [ ] Componentes usam papéis (`--bg`, `--ink`, `--primary`…), não primitivos (`--c-purple-800`).
- [ ] Espaços, alturas e raios são múltiplos de 4.
- [ ] Token novo foi criado nos dois temas e documentado em [`fundamentos/01-cores.md`](fundamentos/01-cores.md).

## Cor e hierarquia

- [ ] A tela respeita o 60-30-10: o verde aparece pouco e guia o olho.
- [ ] Verde como texto usa `--accent-ink`.
- [ ] No máximo um card roxo e um verde por seção.
- [ ] Um botão cheio por área visível.
- [ ] Título com marca-texto destaca **uma** palavra.

## Texto

- [ ] Sem sobretítulo pequeno acima do título.
- [ ] Sem texto que repete o óbvio.
- [ ] Botão diz o que acontece.
- [ ] Nenhuma palavra sozinha na última linha de título, em 390, 768 e 1440.
- [ ] Sem travessão nos textos da interface.

## Temas

- [ ] Conferido no tema escuro **e** no claro.
- [ ] Contraste AA nos dois.
- [ ] Canvas ou SVG com cor relê o token na troca de tema (`onThemeChange`).

## Movimento

- [ ] Só `transform` e `opacity` (ou `background-size` no marca-texto).
- [ ] Hover em 120 a 320 ms.
- [ ] Funciona com "reduzir movimento" ligado.
- [ ] Bloco novo entra em cascata (`Cascade` e `Item`) como os outros.

## Responsivo e qualidade

- [ ] Sem rolagem lateral em 360, 390, 768 e 1440.
- [ ] Console do navegador limpo.
- [ ] `npm run build` passa.
- [ ] `npm run lint` sem erro.
