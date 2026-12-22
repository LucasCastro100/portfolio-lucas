# Redesign do portfólio — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reconstruir o visual do portfólio com identidade própria, crachá 3D com cordão físico no Hero e projetos como protagonistas.

**Architecture:** Next 16 App Router; seções em `src/components/*`; dados em `src/data/*`. O crachá é um Client Component carregado com `next/dynamic({ ssr:false })` dentro de um wrapper client, com fallback HTML estático. Capas de projeto são componentes React gerados a partir de `project.cover`.

**Tech Stack:** Next 16.4, React 19.3, Tailwind 4, framer-motion 14, three + @react-three/fiber + @react-three/drei + @react-three/rapier + meshline, lenis.

**Spec:** `docs/superpowers/specs/2026-12-21-redesign-portfolio-design.md`

## Global Constraints
- Ler `node_modules/next/dist/docs/` antes de usar APIs do Next; `ssr:false` só dentro de Client Component.
- Textos PT-BR; nada de métricas inventadas.
- Toda animação respeita `prefers-reduced-motion`.
- Sem framework de testes no projeto: a verificação de cada tarefa é `pnpm typecheck`, `pnpm lint` e conferência visual em `http://localhost:3000` (desktop 1440px e mobile 390px). `pnpm build` no final.

## Review Focus
1. Celular/toque: crachá arrastável não pode travar o scroll da página — no mobile (< 768px ou `pointer: coarse`) usar o fallback estático.
2. WebGL indisponível ou erro de carregamento → fallback estático (error boundary).
3. `prefers-reduced-motion` → fallback estático, sem parallax/smooth scroll/cursor.
4. Projeto sem `cover` ou sem `period`/`links` → capa padrão e layout sem buracos.
5. Navegação por teclado: botão de girar, filtros e links com foco visível; cursor custom não esconde o cursor nativo em campos.

---

### Task 1: Identidade visual (fontes, paleta, base)
**Files:** Modify `src/app/layout.tsx`, `src/app/globals.css`, `src/components/ui/grid-background.tsx`
- [ ] Trocar fontes: display (`Bricolage_Grotesque` → `--font-display`), corpo `Geist`, mono `Geist_Mono` via `next/font/google`.
- [ ] Nova paleta em `:root` (fundo quase preto quente, destaque lima/ácido) + utilitário `font-display`; atualizar `themeColor`.
- [ ] Grão global com `noise.svg` e background mais sutil.
- [ ] Verificar: typecheck + visual. Commit `feat(ui): nova identidade visual`.

### Task 2: Capas de projeto
**Files:** Modify `src/data/projects.ts`; Create `src/components/project-cover.tsx`
**Produces:** `type ProjectCover = { hue: number; variant: "dashboard" | "grid" | "terminal" | "browser" }`, campo opcional `cover?: ProjectCover` e `image?: string` em `Project`; `<ProjectCover project={project} className? />` (usa `image` se existir).
- [ ] Definir `cover` para os destaques e demais projetos; sem `cover` → variante `browser` com hue padrão.
- [ ] Verificar: typecheck. Commit `feat(projetos): capas geradas em código`.

### Task 3: Crachá 3D com cordão
**Files:** Create `src/components/lanyard/badge-scene.tsx`, `src/components/lanyard/lanyard.tsx`, `src/components/lanyard/badge-fallback.tsx`; `pnpm add three @react-three/fiber @react-three/drei @react-three/rapier meshline` + `@types/three`
**Produces:** `<Lanyard />` (client): decide entre cena 3D e fallback; mantém estado `flipped` e o botão de girar (HTML, `aria-label="Girar crachá"`).
- [ ] `badge-scene.tsx`: corda de 3 juntas rapier (`useRopeJoint`/`useSphericalJoint`) + MeshLine; cartão `RoundedBox` arrastável; texturas frente/verso desenhadas em `<canvas>` (foto, nome, cargo / stack, links, "Disponível para projetos"); prop `flipped` anima rotação Y 180° no frame loop.
- [ ] `badge-fallback.tsx`: mesmo visual em HTML, flip por CSS.
- [ ] `lanyard.tsx`: `dynamic(() => import("./badge-scene"), { ssr:false })`, fallback para mobile/reduced-motion/erro.
- [ ] Verificar: visual (arrastar, balançar, girar), mobile mostra fallback. Commit `feat(hero): crachá 3D com cordão físico`.

### Task 4: Hero novo
**Files:** Modify `src/components/hero.tsx`
- [ ] Nome em `font-display` com entrada por palavra (framer-motion), headline, CTAs, sociais; `<Lanyard />` à direita (no topo, ocupando a altura do Hero). Bio sai do Hero.
- [ ] Verificar visual. Commit `feat(hero): hero enxuto`.

### Task 5: Projetos editoriais
**Files:** Modify `src/components/projects.tsx`
- [ ] Destaques: cards grandes alternados (capa ↔ texto), parallax da capa com `useScroll`, reveal com `clipPath`.
- [ ] Demais: lista compacta com filtros; no hover (desktop) a capa segue o cursor (spring).
- [ ] Estudos: mantém marcação.
- [ ] Verificar visual. Commit `feat(projetos): layout editorial`.

### Task 6: Sobre, ordem das seções e seções secundárias
**Files:** Create `src/components/about.tsx`; Modify `src/app/page.tsx`, `src/components/experience.tsx`, `src/components/services.tsx`, `src/components/section.tsx`
- [ ] Ordem: Hero → Projetos → Sobre → Serviços → Experiência → Skills → Contato.
- [ ] Experiência com linha da timeline preenchida pelo scroll. Títulos de seção em `font-display`.
- [ ] Commit `feat(secoes): sobre e timeline`.

### Task 7: Página de projeto (case study)
**Files:** Modify `src/app/projetos/[slug]/page.tsx`
- [ ] Capa grande (`ProjectCover`), contexto, sistemas, stack, links, preview existente, navegação anterior/próximo.
- [ ] Commit `feat(projetos): página case study`.

### Task 8: Smooth scroll e cursor
**Files:** Create `src/components/ui/smooth-scroll.tsx`, `src/components/ui/cursor.tsx`; Modify `src/app/layout.tsx`; `pnpm add lenis`
- [ ] Lenis desligado em reduced-motion; cursor só em `pointer: fine`, sem esconder o nativo.
- [ ] Remover componentes sem uso (`profile-card-3d` etc.). `pnpm lint && pnpm typecheck && pnpm build`.
- [ ] Commit `feat(ui): smooth scroll e cursor`.
