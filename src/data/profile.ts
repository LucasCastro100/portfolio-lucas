export const profile = {
  name: "Lucas Henrique de Castro Oliveira",
  shortName: "Lucas Oliveira",
  role: "Dev Full Stack",
  headline: "Dev Full Stack, Automação, Análise de Dados, IA e Orientador Pedagógico",
  /** Áreas de atuação, na ordem em que aparecem no Hero. */
  areas: ["Dev Full Stack", "Automação", "Análise de Dados", "IA", "Orientador Pedagógico"],
  tagline:
    "Desenvolvo sites, sistemas e automações. Também trabalho com análise de dados, IA e robótica educacional.",
  location: "Uberaba, MG · Brasil",
  email: "lucascastro121295@gmail.com",
  phone: "+55 (34) 99153-5839",
  whatsapp: "https://wa.me/5534991535839",
  whatsappLabel: "WhatsApp",
  github: "https://github.com/LucasCastro100",
  githubUser: "LucasCastro100",
  linkedin: "https://www.linkedin.com/in/lucas-oliveira-38993a202/",
  resume: "/curriculo-lucas-oliveira.pdf",
  githubBio: {
    paragraphs: [
      "Sou desenvolvedor full stack. Crio sites, sistemas de gestão e plataformas online, da tela ao banco de dados.",
      "Faço automações que cadastram dados, geram relatórios, enviam mensagens no WhatsApp e conectam um sistema ao outro. Com dados e IA, monto painéis de resultados e assistentes que leem e escrevem documentos.",
      "Também sou orientador pedagógico. Ensino professores a programar com Lego, Arduino e Tinkercad e ajudo na organização do Torneio Brasil de Robótica.",
    ],
    stackLabel: "O que uso no dia a dia",
    stack: [
      { label: "Frontend", value: "React, Next.js, TypeScript, Tailwind CSS" },
      { label: "Backend e APIs", value: "Node.js, NestJS, Laravel, Python, REST APIs" },
      { label: "Servidores e automação", value: "Docker, Nginx, CI/CD, n8n, automação de fluxos" },
      { label: "Robótica e prototipagem", value: "Prototipagem, Arduino, Corte a Laser, Impressão 3D" },
    ],
    closing:
      "Disponível para vagas, projetos e parcerias.",
  },
} as const;

export type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  description: string;
  highlights?: string[];
};

export const experiences: Experience[] = [
  {
    company: "Frella",
    role: "Desenvolvedor Full-Stack",
    period: "mar/2020 – atual",
    current: true,
    description:
      "Sites, sistemas e landing pages para clientes, do começo à publicação.",
    highlights: [
      "IdeiasDev: plataforma com 5 sistemas. O principal organiza torneios de robótica, do cronograma ao telão de notas.",
      "DataFi: mostra para agências o resultado dos anúncios no Meta e no Google e gera relatórios por cliente.",
      "Clubset: videomakers trocam e vendem serviços e equipamentos entre si.",
      "Neuro Comunicação: cursos online de PNL, com pagamento pelo site e certificado em PDF.",
      "Control School: organiza escolas, turmas e alunos e faz sozinho o cadastro que antes era digitado.",
      "Automações com n8n: passam os dados de um sistema para o outro sem ninguém digitar.",
    ],
  },
  {
    company: "Zoom Education For Life",
    role: "Orientador Pedagógico",
    period: "fev/2021 – atual",
    current: true,
    description:
      "Visito escolas e ensino professores a programar com Lego, Matata, Arduino e Tinkercad.",
    highlights: [
      "No Torneio Brasil de Robótica, ajudo na organização, convido juízes e dou suporte às equipes.",
      "Ajudo as escolas parceiras a montar e programar os robôs.",
    ],
  },
  {
    company: "Candido Sistemas",
    role: "Desenvolvedor Full-Stack (Adonis | Angular)",
    period: "out/2019 – mar/2020",
    description:
      "Sistema de gestão para empresas, feito com Adonis e Angular.",
  },
  {
    company: "Companhia da Mídia",
    role: "Desenvolvedor Full-Stack PHP",
    period: "out/2018 – out/2019",
    description:
      "Sites em PHP e JavaScript, conteúdo e campanhas no Google Ads.",
  },
];

export const education = {
  school: "UNIUBE (Universidade de Uberaba)",
  course: "Sistema de Informação",
} as const;
