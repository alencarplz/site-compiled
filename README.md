<div align="center">

<img src="public/img/logo.png" alt="Compiled" width="360" />

**Comunidade acadêmica de computação do IFPB Campus João Pessoa.**
Feita por estudantes, aberta a todos os cursos.

`grow · share · connect · build`

[Demo em vídeo](demo/compiled-demo.mp4) · [Design system](design-system/README.md) · [Como rodar](#como-rodar) · [Estrutura](#estrutura-do-projeto) · [Como editar](#como-editar-o-conteúdo) · [Deploy](#deploy)

</div>

---

<a href="demo/compiled-demo.mp4"><img src="demo/compiled-demo.jpg" alt="O site num MacBook: título da hero com o marca-texto verde e a sala em pixel art com a TV ligada" /></a>

> Clique na imagem para ver a demo em vídeo (28 s).

## Sobre o site

Landing page da Compiled com tema claro e escuro, a identidade do Instagram (roxo nos títulos, verde do ∞ como marca-texto, títulos condensados), pixel art e muita micro-interação. O momento principal é a hero: uma sala em pixel art em que a TV liga e mostra um terminal. Ao rolar a página, a câmera entra na tela da TV até ela ocupar tudo, e o lema da comunidade toma a tela. A tela da TV tem a mesma cor do fundo do site, então a próxima seção começa "dentro do computador".

| Zoom na TV | Números em cards | Galeria em bento |
|---|---|---|
| <img src="docs/lema.jpg" alt="Lema grow, share, connect, build ocupando a tela depois do zoom" /> | <img src="docs/numeros.jpg" alt="Cards com os números da comunidade" /> | <img src="docs/galeria.jpg" alt="Galeria da primeira palestra em grade bento" /> |

| Diretoria | Mapa | Participar |
|---|---|---|
| <img src="docs/diretoria.jpg" alt="Lista da diretoria com avatares em pixel" /> | <img src="docs/mapa.jpg" alt="Mapa do Brasil em pontos com a Paraíba em verde e João Pessoa marcada" /> | <img src="docs/participar.jpg" alt="Seção de participação com passos e contatos" /> |

<p align="center"><img src="docs/mobile.jpg" alt="Hero no celular" width="260" /></p>

## Interações

**Abertura**
- Uma splash rápida: o ∞ da logo se desenha no meio da tela, como um traço só, e a página entra em cascata.
- Na navbar, o ∞ e a palavra "compiled" também se desenham pelo contorno.

**Hero**
- O título entra palavra por palavra, e "computação" ganha o marca-texto verde dos posts do Instagram.
- No fundo, uma grade de pixels esquenta em verde por onde o cursor passa e esfria sozinha.
- Na sala, a TV liga com efeito de tubo e o terminal digita "alguém precisava dar o primeiro passo." e "então nós decidimos ser esse alguém."
- O relógio da parede mostra a **hora real de João Pessoa**, desenhado no mesmo pixel da ilustração.
- Os pôsteres, os livros da estante, o globo e o servidor são clicáveis e levam às seções.

**Navegação**
- Scroll suave com [Lenis](https://lenis.darkroom.engineering), inclusive nos links do menu.
- Botão de tema claro e escuro: a cor nova cresce num círculo saindo do botão, e a escolha fica salva.
- A navbar é larga e transparente no topo, e vira uma cápsula de vidro ao rolar.
- A palavra "compiled" recolhe até sobrar o ∞, e a seção atual fica marcada.
- No celular, o menu abre em cascata e fecha com Esc ou com um toque fora.

**Seções**
- **Sobre:** o manifesto acende palavra por palavra conforme a leitura, e os números contam ao aparecer.
- **Palestra:** a data em pixel gigante, a galeria em bento com zoom e legenda no hover, e a linha do tempo que se desenha com o scroll.
- **Diretoria:** cada co-fundador tem a cor de um livro da estante, e o avatar "levanta" no hover.
- **Origem:** o mapa do Brasil em pontos, feito com a malha territorial do IBGE. A Paraíba fica em verde, e os pontos acendem em onda saindo de João Pessoa.
- **Participar:** os passos para entrar, o botão de copiar o e-mail com confirmação e as perguntas frequentes que abrem e fecham.

**Acessibilidade**
- Respeita "reduzir movimento" do sistema: sem splash, sem scroll suave, as animações são desligadas e o zoom vira uma hero estática.
- Todos os textos passam o contraste AA nos dois temas.
- Tem link "Pular para o conteúdo", foco visível e textos alternativos nas imagens.
- O título animado tem a frase completa para leitores de tela.

## Tecnologias

| | |
|---|---|
| Build | [Vite](https://vite.dev) |
| Interface | [React](https://react.dev) + TypeScript |
| Animação | [framer-motion](https://motion.dev) (scroll, cascata, transições) + Canvas 2D (grade de calor e mapa) |
| Scroll suave | [Lenis](https://lenis.darkroom.engineering) |
| Ícones | [lucide-react](https://lucide.dev) |
| Fontes | [Archivo](https://fonts.google.com/specimen/Archivo) (títulos condensados), [Geist, Geist Mono](https://vercel.com/font) e [Silkscreen](https://fonts.google.com/specimen/Silkscreen) pelo Google Fonts |
| Estilo | CSS puro com tokens em variáveis (sem framework de CSS) |

## Como rodar

### Pré-requisitos

- **Node.js 20.19 ou mais novo** (recomendado 22+). Confira com `node -v`.
- npm, que já vem com o Node.

### Passo a passo

```bash
# 1. clone o repositório
git clone https://github.com/alencarplz/site-compiled.git
cd site-compiled

# 2. instale as dependências (só na primeira vez)
npm install

# 3. suba o servidor de desenvolvimento
npm run dev
```

Abra **http://localhost:5173**. As mudanças no código aparecem na hora.

Se a porta estiver ocupada, o Vite escolhe outra e mostra o endereço no terminal.

### Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com recarga automática |
| `npm run build` | Checa os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Serve a `dist/` em http://localhost:4173 para conferir o build |
| `npm run lint` | Roda o oxlint no código |

## Estrutura do projeto

```
site-compiled/
├── demo/                     vídeo de demonstração e poster
├── design-system/            cores, tipografia, espaço, movimento, temas e componentes, em .md
├── docs/                     capturas usadas neste README
├── public/
│   ├── favicon.svg
│   └── img/
│       ├── room-1x.png       ilustração da sala (379x216, 1 pixel por pixel da arte)
│       ├── logo.png          logo completa com fundo transparente
│       ├── logo-mark.png     só o ∞
│       ├── logo-word.svg     palavra "compiled" vetorizada
│       ├── palco.jpg         foto dos palestrantes
│       └── plateia.jpg       foto da plateia
├── src/
│   ├── content.ts            todos os textos, links e dados
│   ├── App.tsx               ordem das seções
│   ├── styles/
│   │   ├── tokens.css        cores, fontes, espaços, raios, sombras, durações
│   │   └── global.css        estilos das seções
│   └── components/
│       ├── Header.tsx        navbar (+ header.css)
│       ├── Reveal.tsx        entradas em cascata, títulos e marca-texto
│       ├── Splash.tsx        abertura com o ∞
│       ├── ThemeToggle.tsx   botão de tema
│       ├── logo/             ∞ e palavra "compiled" com traçado animado
│       ├── glass/            superfície de vidro da navbar
│       ├── hero/             Hero, grade de calor, relógio
│       └── sections/         About, Talk, Team, Origin, BrazilMap, Join, Footer
│   └── lib/                  tema (claro e escuro) e scroll suave
└── index.html                meta tags, fontes e favicon
```

## Como editar o conteúdo

Quase tudo que é texto está em **`src/content.ts`**. Não é preciso mexer nos componentes para:

- trocar textos da hero, do manifesto, dos pilares e da seção de participação;
- atualizar a palestra (título, data, palestrantes, local);
- adicionar marcos na linha do tempo (`timeline`);
- editar a diretoria (`team`): nome, função, empresa, LinkedIn e cor do avatar;
- mudar e-mail, Instagram e GitHub (`links`);
- editar as perguntas frequentes (`faq`).

### Trocar fotos

Coloque as imagens em `public/img/` e atualize o `src` em `src/components/sections/Talk.tsx` (galeria) e `About.tsx` (card com foto). Use JPG com cerca de 1800 px no lado maior.

Os recortes de detalhe da galeria ficam em `global.css`, nas regras `.gallery__cell--screen img` e `.gallery__cell--mic img`. Ajuste `object-position` e `scale` para mirar a região certa.

### Cores e tipografia

Tudo vem de **`src/styles/tokens.css`**, em duas camadas:

1. **Primitivos:** a paleta crua (`--c-warm-*`, `--c-purple-*`, `--c-green-*`).
2. **Papéis:** o que os componentes usam (`--bg`, `--ink`, `--heading`, `--primary`, `--accent`...), definidos para cada tema.

A cor segue a regra 60-30-10: cinza quente, roxo e o verde da logo. O espaçamento segue uma grade de 4 px. Tudo isso está documentado, com código, na pasta [`design-system/`](design-system/README.md).

### Ajustar o zoom da hero

Em `src/components/hero/Hero.tsx`:

- `TV` guarda a posição da tela da TV na ilustração, em pixels da arte.
- O trecho do scroll em que o zoom acontece é `useTransform(scrollYProgress, [0.06, 0.82], ...)`.
- O lema começa a entrar em `const start = 0.62 + i * 0.05`.
- A altura da seção (quanto se rola até o zoom terminar) é `.hero { height: 300svh }` em `hero.css`.

## Deploy

O build gera um site estático em `dist/`, que pode ir para qualquer hospedagem:

- **Vercel:** importe o repositório. O preset Vite é detectado sozinho (build `npm run build`, saída `dist`).
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** rode `npm run build` e publique a pasta `dist/`. Se o site ficar em `https://<usuario>.github.io/site-compiled/`, adicione `base: '/site-compiled/'` em `vite.config.ts`.

## Pendências de conteúdo

Itens que estavam marcados para confirmar no material original:

- [ ] Confirmar o número "+100 estudantes na primeira palestra".
- [ ] Onde trabalham os palestrantes Felipe Duarte e Nicholas Rodrigues.
- [ ] Função ou empresa da Clara Alcântara.
- [ ] GitHub de cada co-fundador.
- [ ] Link do formulário do processo seletivo. Enquanto não existir, o botão de Participar leva ao Instagram.

## Contato

- E-mail: [compiled.jp@ifpb.edu.br](mailto:compiled.jp@ifpb.edu.br)
- Instagram: [@compiled.ifpb](https://instagram.com/compiled.ifpb)
- GitHub: [Compiledifpb](https://github.com/Compiledifpb)

Unidade Acadêmica de Informática · IFPB Campus João Pessoa · Av. Primeiro de Maio, 720, Jaguaribe, João Pessoa (PB)
