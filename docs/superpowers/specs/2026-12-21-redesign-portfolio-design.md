# Redesign do portfólio — design

## Intenção
Portfólio de um dev full stack que precisa parecer **impecável**: animações e efeitos de alto nível, mas com **os trabalhos como protagonistas**. Serve tanto para atrair clientes de freela quanto propostas de vaga (leitura do Claude, a confirmar).

## Objetivos
- Visual com identidade própria (sair do "template escuro + azul + Geist").
- Projetos aparecem logo após o Hero e com peso visual (capas, preview, case study).
- Peça central no Hero: **crachá 3D pendurado num cordão** com física real.
- Animações fluidas e consistentes em todo o site.

## Não-objetivos
- Não mudar o conteúdo/textos de forma substancial (só reorganizar e enxugar o Hero).
- Sem CMS, sem backend novo.

## Anti-objetivos (falha mesmo que "funcione")
- Efeito que esconde ou atrasa o conteúdo (LCP ruim, texto que demora a aparecer).
- Métricas forçadas/inventadas nos textos (decisão anterior do projeto).
- Quebrar no celular ou ignorar `prefers-reduced-motion`.
- Visual genérico de template.

## Restrições
- Next.js 16.4 (APIs diferem do conhecido — ler `node_modules/next/dist/docs/` antes de codar), React 19.3, Tailwind 4, framer-motion 14, pnpm, deploy Vercel.
- Conteúdo em PT-BR; dados continuam em `src/data/*.ts`.
- A maioria dos repositórios é privada; só Ideias.dev tem site no ar.

## Abordagens (crachá do Hero)
| | Abordagem | Trade-off |
|---|---|---|
| **A — escolhida** | 3D real: three.js + @react-three/fiber + @react-three/drei + @react-three/rapier. Corda física com juntas, cartão arrastável, botão de giro. | Efeito mais impactante; +~300 KB JS (carregado só no cliente, depois da página); texto do cartão vira textura. |
| B | 2.5D com framer-motion: cordão SVG, pêndulo com mola, flip CSS. | Leve e acessível, mas cordão não se comporta como corda real; menos "uau". |

O Lucas escolheu **A**.

## Estrutura da página
1. **Header** — fixo, compacto, com indicador da seção ativa.
2. **Hero** — à esquerda: nome grande com entrada animada, headline curta, CTAs (Ver projetos / Currículo) e ícones sociais. À direita: o crachá 3D. A bio longa e a lista de stack saem do Hero.
3. **Projetos** (logo após o Hero)
   - **Destaques** (`highlight: true`): cards grandes em layout editorial alternado (capa de um lado, texto do outro), parallax leve e reveal por máscara no scroll.
   - **Demais projetos**: lista compacta (nome · tagline · categoria · período) com preview da capa seguindo o cursor no hover (desktop); filtros por categoria mantidos.
   - **Estudos**: marcação compacta no fim (como hoje).
4. **Sobre** — a bio atual + "o que construo e utilizo" + formação/localização.
5. **Serviços** — mais compacto.
6. **Experiência** — timeline com linha que se preenche no scroll.
7. **Skills** — marquee de logos (reaproveitar o existente).
8. **Contato** + **Footer**.

## Crachá 3D (Hero)
- Cordão preso no topo da área do Hero, feito de segmentos com juntas físicas (rapier); renderizado como faixa/linha curva com textura.
- Cartão arrastável com o mouse/toque; ao soltar, balança e se acomoda. Leve reação ao movimento do mouse mesmo sem arrastar.
- **Botão de seta circular** (HTML, acessível, com `aria-label`) gira o cartão 180° com animação suave.
- **Frente**: foto (`/lucas-oliveira.jpg`), nome, cargo.
- **Verso**: stack principal, links (GitHub, LinkedIn, WhatsApp) e "Disponível para projetos". Os links também existem em HTML ao lado (os da textura não são clicáveis).
- Carregamento: `dynamic(..., { ssr: false })` + só monta depois que o Hero está visível; placeholder estático com a mesma forma enquanto carrega.
- **Fallback** (mobile fraco / `prefers-reduced-motion`): cartão estático em HTML com o mesmo visual e flip por CSS.

## Capas dos projetos
Decisão do Claude (pergunta sobre prints ficou sem resposta): **capas geradas em código** por projeto — composição de UI estilizada (janela/browser, blocos, gráficos, tipografia) com cor própria por projeto, definida em `projects.ts` (ex.: `cover: { accent, variant }`). Campo opcional `image` para trocar pela print real quando existir, sem mudar componentes.

## Páginas de projeto (`/projetos/[slug]`)
Formato case study: capa grande, tagline, contexto/problema, o que foi construído (descrição + sistemas), stack, links, preview do site quando houver (já existe). Navegação anterior/próximo projeto. Transição de entrada animada.

## Identidade visual
- Nova tipografia display (via `next/font`) para títulos, mantendo uma sans legível no corpo e mono para detalhes.
- Paleta escura revisada com cor de destaque menos "azul padrão" (definida na implementação com o skill frontend-design).
- Granulação sutil (já existe `noise.svg`), cursor customizado discreto no desktop, smooth scroll.
- Tudo respeitando `prefers-reduced-motion`.

## Deixado para quem implementa
- Escolha exata de fontes, cores e lib de smooth scroll (ex.: Lenis).
- Detalhes de física (rigidez, amortecimento, comprimento do cordão).
- Remover componentes que ficarem sem uso.

## Decisões do Claude a conferir
- Capas em código + campo `image` opcional.
- Conteúdo do verso do crachá.
- Ordem das seções (Sobre depois de Projetos).
- Cursor customizado e smooth scroll.
