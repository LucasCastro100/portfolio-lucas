# Portfólio — Lucas Henrique de Castro Oliveira

Portfólio pessoal em **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**, com
animações em **Framer Motion** e logos oficiais das tecnologias (**Simple Icons**).
Visual escuro e sóbrio (azul como acento, grade técnica no fundo), inspirado nos
efeitos das libs do [style-hub](https://github.com/LucasCastro100/style-hub) (Magic UI / Aceternity).
Em português (`/`), inglês (`/en`) e espanhol (`/es`), com as bandeiras no topo.
Lista projetos, stacks, experiência e canais de contato (GitHub, LinkedIn, WhatsApp e currículo em PDF).

## Rodando localmente

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Outros scripts:

```bash
pnpm build      # build de produção
pnpm start      # serve o build
pnpm lint       # ESLint
pnpm typecheck  # checagem de tipos (tsc --noEmit)
```

## Estrutura

```
src/
├─ app/
│  ├─ (pt)/, en/, es/ # endereços de cada idioma (só apontam para views/)
│  └─ globals.css     # tema escuro + utilitários (card, chip, text-gradient) + keyframes
├─ views/             # as páginas em si: site-layout, home e project
├─ i18n/              # idiomas: config, textos (pt, en, es) e projetos traduzidos
├─ components/
│  ├─ header, hero, skills, projects, experience, contact, footer
│  │  └─ hero.tsx        # hero + bloco "Sobre" (foto + bio) na mesma seção
│  ├─ about.tsx         # bloco "Sobre" (usado dentro do hero)
│  ├─ tech-marquee.tsx  # faixa infinita de tecnologias (única no site)
│  └─ ui/
│     ├─ grid-background.tsx   # grade técnica + grão (fundo)
│     ├─ blur-fade.tsx         # entrada com desfoque (Magic UI)
│     ├─ number-ticker.tsx     # contador animado (Magic UI)
│     ├─ infinite-marquee.tsx  # faixa infinita com loop suave
│     ├─ magnetic.tsx          # botões com efeito magnético
│     ├─ photo-frame.tsx       # foto com anel de luz azul girando
│     ├─ reveal.tsx            # animação de entrada ao rolar
│     ├─ scroll-progress.tsx   # barra de progresso no topo
│     ├─ spotlight-card.tsx    # card com brilho que segue o cursor + feixe
│     └─ tech-logo.tsx         # renderiza um logo (Simple Icons)
└─ data/
   ├─ profile.ts      # dados pessoais, bio do GitHub, skills, experiência e formação
   ├─ projects.ts     # projetos (stack, métricas, links e sistemas internos)
   └─ tech.ts         # tecnologias com logos, agrupadas por categoria
public/
├─ curriculo-lucas-oliveira.pdf        # português
├─ resume-lucas-oliveira-en.pdf        # inglês, gerado de docs/curriculo/en.html
├─ curriculum-lucas-oliveira-es.pdf    # espanhol, gerado de docs/curriculo/es.html
└─ lucas-oliveira.jpg
```

## Editando o conteúdo

Todo o conteúdo é orientado a dados — não precisa mexer nos componentes:

- **Perfil, contato, bio, experiência e formação:** `src/data/profile.ts`
  - `githubBio` alimenta a seção "Sobre" (texto no estilo do perfil do GitHub).
  - `whatsapp` é o link do WhatsApp (formato `https://wa.me/<DDI><número>`).
- **Projetos:** `src/data/projects.ts`
  - `private: true` → mostra o selo "Repositório privado" e omite o link;
  - `highlight: true` → destaca o card;
  - `metrics` → grade de números reais extraídos do código;
  - `systems` → lista expansível de módulos (usada no IdeiasDev, com 5 sistemas).
- **Traduções:** `src/i18n/`. Os textos da interface ficam em `pt.ts`, `en.ts` e `es.ts`; os projetos em
  inglês e espanhol, em `projects.ts`. Ao mudar um texto em português, mude também nos outros dois. Se um
  projeto novo ficar sem tradução, o build para e diz qual falta.
- **Tecnologias:** `src/data/tech.ts` — cada item é um ícone do pacote `simple-icons`,
  agrupado em Frontend, Backend, Banco de dados, Automação e dados, Servidores e publicação e Ferramentas.

## CI (GitHub Actions)

- **`.github/workflows/ci.yml`** — roda em **push/PR na `main`**:
  - **Lint** (`pnpm lint`)
  - **Type check** (`pnpm typecheck`)
  - **Build** (`pnpm build`) — com upload do artefato `.next`
- **`.github/workflows/release.yml`** — roda quando você **empurra uma tag `vX.Y.Z`**:
  verifica o projeto, publica a imagem Docker no **GHCR** e cria uma **GitHub Release**.
  O run aparece na aba **Actions** com o nome **`Release vX.Y.Z`**.

## Docker

A imagem de produção usa `output: "standalone"` (build multi-stage em `node:22-alpine`,
rodando como usuário sem privilégios):

```bash
# build + subir na porta 3000
docker compose up --build -d

# se a 3000 estiver ocupada, troque a porta do host
WEB_PORT=3001 docker compose up --build -d
```

Ou direto com o Docker:

```bash
docker build -t portfolio-lucas .
docker run --rm -p 3000:3000 portfolio-lucas
```

## Releases e versionamento

O projeto segue [SemVer](https://semver.org/lang/pt-BR/). As tags iniciais são:

| Tag | Significado |
| --- | --- |
| `v0.0.0` | esqueleto inicial (Create Next App) |
| `v0.0.1` | conteúdo e experiência revisados |
| `v0.1.0` | portfólio funcional (conteúdo, animações, CI) |
| `v1.0.0` | redesign visual final (tema azul + Docker + releases) |
| `v2.0.0` | redesign "editor neon": crachá 3D com física, trabalhos em destaque com capas e links, case studies (versão atual) |

Para publicar uma nova versão, crie e empurre a tag:

```bash
git tag v1.0.1        # correção (patch) — use v1.1.0 (minor) ou v2.0.0 (major) quando fizer sentido
git push origin v1.0.1
```

O workflow `release.yml` dispara sozinho e o run aparece como **`Release v1.0.1`** na aba **Actions**.

## Deploy

Pronto para deploy na [Vercel](https://vercel.com/new) (ou qualquer host Node.js).
Basta importar o repositório e fazer o build com `pnpm build`.

> O PDF do currículo fica em `public/curriculo-lucas-oliveira.pdf` e é servido em
> `/curriculo-lucas-oliveira.pdf`. Para atualizá-lo, substitua o arquivo.
> A foto fica em `public/lucas-oliveira.jpg`.
