export type ProjectCategory =
  | "Full-Stack"
  | "Frontend"
  | "Automação"
  | "DevOps"
  | "Conteúdo";

export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  links?: ProjectLink[];
  /** URL do site em produção — habilita o preview na página de detalhes. */
  site?: string;
  /** O site bloqueia iframe (X-Frame-Options): mostra a capa no lugar da prévia. */
  noEmbed?: boolean;
  /** Estudos/referências: ficam na marcação compacta, fora da lista principal. */
  study?: boolean;
  private?: boolean;
  highlight?: boolean;
  period?: string;
  /** Módulos/sistemas internos de uma plataforma multi-sistema. */
  systems?: { icon: string; name: string }[];
  /** Print real do projeto (em /public). Quando existe, substitui a capa gerada. */
  image?: string;
};

export type CoverVariant = "modules" | "dashboard" | "browser" | "calendar" | "marketplace" | "roster" | "analytics" | "members" | "blog" | "courses";

export type ProjectCover = {
  /** Matiz (0–360) da cor de destaque da capa, em OKLCH. */
  hue: number;
  variant: CoverVariant;
};

const covers: Record<string, ProjectCover> = {
  "ideias-dev": { hue: 75, variant: "modules" },
  clubset: { hue: 20, variant: "marketplace" },
  "control-school": { hue: 160, variant: "roster" },
  odontopro: { hue: 210, variant: "calendar" },
  neurocomunicacao: { hue: 300, variant: "courses" },
  "calendario-unificado": { hue: 250, variant: "calendar" },
  "register-students": { hue: 110, variant: "browser" },
  datafi: { hue: 340, variant: "analytics" },
  "style-hub": { hue: 50, variant: "browser" },
  "app-financas": { hue: 130, variant: "dashboard" },
  icm: { hue: 285, variant: "members" },
  "hospital-blog": { hue: 195, variant: "blog" },
};

const defaultCover: ProjectCover = { hue: 75, variant: "browser" };

export function getCover(project: Project): ProjectCover {
  return covers[project.slug] ?? defaultCover;
}

export const projects: Project[] = [
  {
    slug: "ideias-dev",
    name: "IdeiasDev",
    tagline: "Sistemas para torneios de robótica, clínicas e pequenos negócios",
    description:
      "Cinco sistemas em um só lugar. O principal cuida de um torneio de robótica inteiro: monta o cronograma, o juiz dá a nota pelo celular e o resultado aparece no telão. O de fisioterapia guarda pacientes, evolução e pagamentos. Os outros são Financeiro, Advocacia, com assistente de IA, e Restaurante, com cardápio e pedido por QR Code. Dá para instalar no celular como aplicativo.",
    category: "Full-Stack",
    stack: [
      "Laravel 13",
      "Livewire 3",
      "Jetstream",
      "Tailwind CSS",
      "Chart.js",
      "DomPDF",
      "SQLite",
    ],
    private: true,
    site: "https://ideias.dev.br",
    highlight: true,
    period: "jul/2025 – atual",
    systems: [
      { icon: "🏆", name: "Torneios TBR" },
      { icon: "🩺", name: "Gestão Fisioterapia" },
      { icon: "💰", name: "Financeiro" },
      { icon: "⚖️", name: "Advocacia" },
      { icon: "🍽️", name: "Restaurante e Delivery" },
    ],
  },
  {
    slug: "clubset",
    name: "Clubset",
    tagline: "Onde videomakers trocam serviços e equipamentos",
    description:
      "O videomaker anuncia o equipamento ou o serviço, encontra quem precisa e fecha por troca, venda ou créditos. O site cuida das assinaturas, do saldo de créditos e das disputas. O login aceita biometria e verificação em duas etapas.",
    category: "Full-Stack",
    stack: [
      "Laravel 13",
      "React 19",
      "Inertia.js",
      "TypeScript",
      "Tailwind CSS 4",
      "shadcn/ui",
      "Stripe",
      "Fortify (2FA + Passkeys)",
    ],
    private: true,
    highlight: true,
    period: "em andamento",
    site: "https://clubset.com.br/",
    noEmbed: true,
  },
  {
    slug: "control-school",
    name: "Control School",
    tagline: "Escolas, turmas e alunos organizados, com cadastro automático",
    description:
      "Reúne escolas, turmas, horários, materiais e times de robótica. A lista de alunos entra por planilha, o sistema faz o cadastro deles na plataforma MundoZ sozinho e gera os cartões de acesso em PDF. Começou como um protótipo e virou um painel completo.",
    category: "Full-Stack",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Laravel 13",
      "Sanctum",
      "Playwright",
      "GSAP",
      "React Three Fiber",
    ],
    links: [
      {
        label: "Primeira versão no GitHub",
        url: "https://github.com/LucasCastro100/control-school",
      },
    ],
    private: true,
    highlight: true,
    period: "2026 – atual",
    site: "https://control-school.ideiasdev.tech/",
    noEmbed: true,
  },
  {
    slug: "odontopro",
    name: "OdontoPro",
    tagline: "Agenda e serviços para clínicas odontológicas",
    description:
      "A clínica cadastra os profissionais e os serviços e controla a agenda em um painel.",
    category: "Full-Stack",
    stack: [
      "Next.js 16",
      "React 19",
      "Prisma 7",
      "PostgreSQL",
      "Auth.js (next-auth 5)",
      "TypeScript",
      "pnpm",
    ],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/odontopro" }],
    period: "em desenvolvimento",
  },
  {
    slug: "neurocomunicacao",
    name: "Neuro Comunicação Brasil",
    tagline: "Cursos online de PNL, com certificado",
    description:
      "O aluno compra o curso, assiste às aulas, tira dúvidas, faz a prova e recebe o certificado em PDF. Professor e administrador têm o próprio painel. O site também tem um teste gratuito, com resultado para compartilhar.",
    category: "Full-Stack",
    stack: [
      "Laravel 11",
      "Blade",
      "Alpine.js",
      "Tailwind CSS 3",
      "DomPDF",
      "Intervention Image",
      "Stripe",
      "Vite",
    ],
    private: true,
    period: "em andamento",
    site: "https://neurocomunicacaobrasil.com.br",
    highlight: true,
  },
  {
    slug: "calendario-unificado",
    name: "Calendário Unificado",
    tagline: "Todas as suas agendas em uma tela",
    description:
      "Conecta agendas de serviços diferentes e mostra tudo junto, por dia, semana, mês ou lista.",
    category: "Full-Stack",
    stack: [
      "Laravel 12",
      "Sanctum",
      "Socialite (OAuth)",
      "Next.js 16",
      "FullCalendar",
      "TanStack Query",
      "Tailwind CSS",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/LucasCastro100/calendario-unificado",
      },
    ],
    period: "em andamento",
  },
  {
    slug: "register-students",
    name: "register-students",
    tagline: "Robô que cadastra alunos a partir de uma planilha",
    description:
      "Lê a planilha, abre vários navegadores ao mesmo tempo, preenche o cadastro e gera um cartão de login em PDF para cada aluno.",
    category: "Automação",
    stack: [
      "Python 3",
      "Selenium",
      "pandas",
      "python-dotenv",
      "ThreadPoolExecutor",
      "Chrome",
      "PDF",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/LucasCastro100/register-students",
      },
    ],
    period: "em andamento",
  },
  {
    slug: "datafi",
    name: "DataFi",
    tagline: "Resultado dos anúncios de cada cliente em um só lugar",
    description:
      "Feito para agências. Junta os números do Meta Ads e do Google Ads, monta o relatório de cada cliente e avisa quando algo sai do esperado, com integração ao WhatsApp. Faço parte do time que desenvolve o produto.",
    category: "Frontend",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Auth.js",
      "Recharts",
      "WhatsApp API",
      "Meta Ads API",
      "Google Ads API",
    ],
    private: true,
    highlight: true,
    site: "https://datafi.com.br/",
  },
  {
    slug: "style-hub",
    name: "Style Hub",
    tagline: "Bibliotecas de interface para testar antes de usar",
    description:
      "Reúne bibliotecas de interface com exemplos que funcionam na hora, para escolher mais rápido o que usar em um projeto novo.",
    category: "Frontend",
    stack: ["Next.js 16", "React", "Framer Motion", "Tailwind CSS", "shadcn/ui"],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/style-hub" }],
    period: "set/2026",
  },
  {
    slug: "app-financas",
    name: "App Finanças",
    tagline: "Controle de gastos com gráficos",
    description:
      "Anota o que entra e o que sai, separa por categoria e mostra a evolução em gráficos.",
    category: "Frontend",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "shadcn/ui",
      "Radix UI",
      "Recharts",
      "React Hook Form",
      "Zod",
    ],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/app-financas" }],
    period: "ago/2026",
  },
  {
    slug: "base-nextjs",
    name: "Base Next.js",
    tagline: "Template base para novos projetos Next.js",
    description:
      "Ponto de partida padrão dos meus projetos frontend: Next.js (App Router) com shadcn/ui, Tailwind, validação com Zod, gráficos Recharts e tema claro/escuro já configurados.",
    category: "Frontend",
    stack: [
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "Tailwind CSS",
      "Zod",
      "Recharts",
    ],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/base-nextjs" }],
    study: true,
    period: "ago/2026",
  },
  {
    slug: "cola-componente",
    name: "Cola Componente",
    tagline: "Referência de componentes para copiar e colar",
    description:
      "Coleção de guias em Markdown cobrindo botões, cards, modais/CRUD, formulários, listas, avatares, dropdowns e providers. Implementações prontas usadas como referência no dia a dia.",
    category: "Frontend",
    stack: ["Next.js", "Tailwind CSS", "shadcn/ui", "Markdown"],
    links: [
      { label: "GitHub", url: "https://github.com/LucasCastro100/cola-componente" },
    ],
    study: true,
    period: "set/2026",
  },
  {
    slug: "pyton",
    name: "pyton",
    tagline: "Fundamentos de Python organizados por tópico",
    description:
      "Repositório didático de Python: introdução, POO, coleções, manipulação de arquivos (CSV), banco de dados (MySQL e MongoDB), decorators, módulos e PIP, automações e análise de dados.",
    category: "Automação",
    stack: [
      "Python 3",
      "Tkinter",
      "MySQL",
      "MongoDB (PyMongo)",
      "Matplotlib",
      "Requests",
    ],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/pyton" }],
    study: true,
    period: "jan/2025 – atual",
  },
  {
    slug: "rcstudio",
    name: "RC Studio",
    tagline: "Site institucional de estúdio de produção musical",
    description:
      "Site da RC Studio, feito em WordPress, com imagens otimizadas para abrir rápido.",
    category: "Frontend",
    stack: ["WordPress", "Elementor", "PHP", "MySQL", "LiteSpeed Cache"],
    site: "https://rcstudio.com.br",
    private: true,
  },
  {
    slug: "linkedin-toolkit",
    name: "LinkedIn Toolkit",
    tagline: "Guias e checklists de otimização de perfil",
    description:
      "Guias e textos prontos para montar um bom perfil no LinkedIn, do título às experiências.",
    category: "Conteúdo",
    stack: ["Markdown"],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/linkedin" }],
    period: "out/2026",
  },
  {
    slug: "prospectar",
    name: "Prospectar",
    tagline: "Encontra empresas sem site no Google Maps",
    description:
      "Procura empresas por ramo e cidade e separa quem não tem site ou está com ele fora do ar. Organiza os contatos em um quadro e abre o WhatsApp com a mensagem pronta.",
    category: "Full-Stack",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Prisma 7",
      "SQLite",
      "Docker",
      "Playwright",
    ],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/prospectar" }],
    period: "nov/2026",
  },
  {
    slug: "icm",
    name: "ICM: Painel e Automações",
    tagline: "Membros, presença e mensagens no WhatsApp",
    description:
      "Mostra quem são os membros, quem esteve presente e quem faz aniversário. Todo dia, no horário marcado, envia as mensagens pelo WhatsApp sozinho.",
    category: "Automação",
    stack: [
      "FastAPI",
      "SQLModel",
      "PostgreSQL",
      "Next.js 15",
      "Tailwind CSS",
      "Evolution API",
    ],
    private: true,
    period: "nov/2026",
    highlight: true,
    site: "https://icm.ideiasdev.tech/dashboard",
  },
  {
    slug: "hospital-blog",
    name: "Hospital Blog",
    tagline: "Portal de notícias para hospital, fácil de editar",
    description:
      "A equipe do hospital monta a página arrastando blocos, sem precisar de programador. Cada pessoa entra com o nível de acesso que precisa.",
    category: "Full-Stack",
    stack: [
      "NestJS 11",
      "Prisma 6",
      "PostgreSQL",
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "dnd-kit",
    ],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/hospital-blog" }],
    period: "nov/2026",
    highlight: true,
    site: "https://projeto-hospital.ideiasdev.tech/",
  },
  {
    slug: "b7cicd-example",
    name: "CI/CD Example",
    tagline: "API REST usada como base do curso de CI/CD",
    description:
      "Projeto de estudo com Express + TypeScript usado para praticar pipeline de CI/CD: build, testes, versionamento por tags e publicação automatizada.",
    category: "DevOps",
    stack: ["Express", "TypeScript", "pnpm", "GitHub Actions", "CI/CD"],
    links: [
      { label: "GitHub", url: "https://github.com/LucasCastro100/b7cicd-example" },
    ],
    study: true,
    period: "out/2026",
  },
  {
    slug: "portfolio-lucas",
    name: "Portfólio",
    tagline: "Este site",
    description:
      "Meus projetos e minha experiência, com uma página para cada trabalho.",
    category: "Frontend",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Framer Motion",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/LucasCastro100/portfolio-lucas" },
    ],
    period: "2026",
  },
  {
    slug: "perfil-github",
    name: "Perfil GitHub",
    tagline: "README do perfil com biografia e links",
    description:
      "A página de apresentação do meu GitHub, com os projetos e os contatos.",
    category: "Conteúdo",
    stack: ["Markdown", "GitHub"],
    links: [
      { label: "GitHub", url: "https://github.com/LucasCastro100/LucasCastro100" },
    ],
  },
  {
    slug: "all-agend",
    name: "All Agend",
    tagline: "Projeto de agendamento",
    description:
      "Projeto de estudo para reservar horários pela internet.",
    category: "Frontend",
    stack: ["TypeScript", "React", "Next.js"],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/all-agend" }],
    period: "2026",
  },
  {
    slug: "estudos-javascript",
    name: "Estudos JavaScript",
    tagline: "Anotações e exemplos de bibliotecas frontend",
    description:
      "Repositório de estudos com Swiper para sliders, Zod para validação de formulários, ECharts para gráficos e Jest + Testing Library para testes automatizados.",
    category: "Frontend",
    stack: ["JavaScript", "Swiper", "Zod", "ECharts", "Jest", "Testing Library"],
    links: [{ label: "GitHub", url: "https://github.com/LucasCastro100/java_script" }],
    study: true,
    period: "2026",
  },
];

export const projectCategories: ProjectCategory[] = [
  "Full-Stack",
  "Frontend",
  "Automação",
  "Conteúdo",
];
