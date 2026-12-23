import { projects, type Project } from "@/data/projects";
import type { Lang } from "./config";

type Translation = {
  name?: string;
  tagline: string;
  description: string;
  period?: string;
  /** Na mesma ordem de `systems` e `links` em data/projects.ts. */
  systems?: string[];
  links?: string[];
};

const en: Record<string, Translation> = {
  "ideias-dev": {
    tagline: "Systems for robotics tournaments, clinics and small businesses",
    description:
      "Five systems in one place. The main one runs an entire robotics tournament: it builds the schedule, judges score on their phones and the results appear on the big screen. The physiotherapy one keeps patients, progress notes and payments. The others are Finance, Law Office, with an AI assistant, and Restaurant, with a menu and QR Code ordering. It can be installed on a phone like an app.",
    period: "Jul 2025 – present",
    systems: ["Robotics tournaments", "Physiotherapy clinic", "Finance", "Law office", "Restaurant and delivery"],
  },
  clubset: {
    tagline: "Where videographers trade services and equipment",
    description:
      "Videographers list equipment or services, find who needs them and close the deal by trade, sale or credits. The site handles subscriptions, credit balances and disputes. Login supports biometrics and two-step verification.",
    period: "in progress",
  },
  "control-school": {
    tagline: "Schools, classes and students organized, with automatic sign-up",
    description:
      "Brings together schools, classes, timetables, materials and robotics teams. The student list comes in from a spreadsheet, the system signs them up on the MundoZ platform by itself and creates the access cards in PDF. It started as a prototype and became a full dashboard.",
    period: "2026 – present",
    links: ["First version on GitHub"],
  },
  odontopro: {
    tagline: "Schedule and services for dental clinics",
    description: "The clinic registers its professionals and services and manages the schedule in one dashboard.",
    period: "in development",
  },
  neurocomunicacao: {
    tagline: "Online courses on neuro-linguistic programming, with a certificate",
    description:
      "Students buy the course, watch the lessons, ask questions, take the test and get their certificate in PDF. Teachers and administrators have their own dashboards. The site also has a free quiz with a result to share.",
    period: "in progress",
  },
  "calendario-unificado": {
    name: "Unified Calendar",
    tagline: "All your calendars on one screen",
    description: "Connects calendars from different services and shows everything together, by day, week, month or list.",
    period: "in progress",
  },
  "register-students": {
    tagline: "A bot that signs up students from a spreadsheet",
    description:
      "It reads the spreadsheet, opens several browsers at the same time, fills in the sign-up form and creates a PDF login card for each student.",
    period: "in progress",
  },
  datafi: {
    tagline: "Every client's ad results in one place",
    description:
      "Made for agencies. It brings together the numbers from Meta Ads and Google Ads, builds each client's report and warns when something is off, with WhatsApp integration. I'm part of the team that develops the product.",
  },
  "style-hub": {
    tagline: "Interface libraries to try before you use them",
    description: "Brings together interface libraries with live examples, to choose faster what to use in a new project.",
    period: "Sep 2026",
  },
  "app-financas": {
    name: "Finance App",
    tagline: "Expense tracking with charts",
    description: "Records what comes in and what goes out, sorts it by category and shows the changes in charts.",
    period: "Aug 2026",
  },
  "base-nextjs": {
    name: "Next.js Base",
    tagline: "Starter template for new Next.js projects",
    description:
      "The starting point for my frontend projects: Next.js (App Router) with shadcn/ui, Tailwind, Zod validation, Recharts charts and a light/dark theme already set up.",
    period: "Aug 2026",
  },
  "cola-componente": {
    tagline: "Component reference to copy and paste",
    description:
      "A collection of Markdown guides covering buttons, cards, modals/CRUD, forms, lists, avatars, dropdowns and providers. Ready-made code I use as a reference every day.",
    period: "Sep 2026",
  },
  pyton: {
    tagline: "Python basics organized by topic",
    description:
      "A Python study repository: introduction, OOP, collections, file handling (CSV), databases (MySQL and MongoDB), decorators, modules and PIP, automation and data analysis.",
    period: "Jan 2025 – present",
  },
  rcstudio: {
    tagline: "Website of a music production studio",
    description: "RC Studio's website, built with WordPress, with images optimized to load fast.",
  },
  "linkedin-toolkit": {
    tagline: "Guides to building a good LinkedIn profile",
    description: "Step-by-step instructions and ready-made texts for each part of the profile, from the headline to the experience section.",
    period: "Oct 2026",
  },
  prospectar: {
    tagline: "Finds companies without a website on Google Maps",
    description:
      "Searches for companies by industry and city and picks out those with no website or with one that is down. It organizes the contacts on a board and opens WhatsApp with the message ready.",
    period: "Nov 2026",
  },
  icm: {
    name: "ICM: Dashboard and Automations",
    tagline: "Members, attendance and WhatsApp messages",
    description:
      "Shows who the members are, who attended and whose birthday it is. Every day, at the set time, it sends the WhatsApp messages by itself.",
    period: "Nov 2026",
  },
  "hospital-blog": {
    tagline: "A hospital news site that is easy to edit",
    description: "The hospital team builds the page by dragging blocks, with no need for a programmer. Each person gets the access level they need.",
    period: "Nov 2026",
  },
  "b7cicd-example": {
    tagline: "REST API used as the base for a CI/CD course",
    description:
      "A study project with Express + TypeScript used to practice a CI/CD pipeline: build, tests, versioning with tags and automatic publishing.",
    period: "Oct 2026",
  },
  "portfolio-lucas": {
    name: "Portfolio",
    tagline: "This website",
    description: "My projects and my experience, with a page for each one.",
  },
  "perfil-github": {
    name: "GitHub Profile",
    tagline: "The introduction page of my GitHub",
    description: "Brings together who I am, my projects and my contacts.",
  },
  "all-agend": {
    tagline: "Online booking",
    description: "A study project: people choose a time and book it.",
  },
  "estudos-javascript": {
    name: "JavaScript Studies",
    tagline: "Notes and examples of frontend libraries",
    description:
      "A study repository with Swiper for sliders, Zod for form validation, ECharts for charts and Jest + Testing Library for automated tests.",
  },
};

const es: Record<string, Translation> = {
  "ideias-dev": {
    tagline: "Sistemas para torneos de robótica, clínicas y pequeños negocios",
    description:
      "Cinco sistemas en un solo lugar. El principal se encarga de un torneo de robótica completo: arma el cronograma, el juez pone la nota desde el celular y el resultado aparece en la pantalla grande. El de fisioterapia guarda pacientes, evolución y pagos. Los otros son Finanzas, Abogacía, con asistente de IA, y Restaurante, con menú y pedidos por código QR. Se puede instalar en el celular como una aplicación.",
    period: "jul/2025 – actual",
    systems: ["Torneos de robótica", "Gestión de fisioterapia", "Finanzas", "Abogacía", "Restaurante y delivery"],
  },
  clubset: {
    tagline: "Donde los videógrafos intercambian servicios y equipos",
    description:
      "El videógrafo anuncia el equipo o el servicio, encuentra a quien lo necesita y cierra el trato por trueque, venta o créditos. El sitio se encarga de las suscripciones, del saldo de créditos y de las disputas. El inicio de sesión acepta biometría y verificación en dos pasos.",
    period: "en curso",
  },
  "control-school": {
    tagline: "Escuelas, grupos y alumnos organizados, con registro automático",
    description:
      "Reúne escuelas, grupos, horarios, materiales y equipos de robótica. La lista de alumnos entra desde una hoja de cálculo, el sistema los registra solo en la plataforma MundoZ y genera las tarjetas de acceso en PDF. Empezó como un prototipo y se convirtió en un panel completo.",
    period: "2026 – actual",
    links: ["Primera versión en GitHub"],
  },
  odontopro: {
    tagline: "Agenda y servicios para clínicas odontológicas",
    description: "La clínica registra a los profesionales y los servicios y controla la agenda en un panel.",
    period: "en desarrollo",
  },
  neurocomunicacao: {
    tagline: "Cursos en línea de PNL, con certificado",
    description:
      "El alumno compra el curso, ve las clases, resuelve sus dudas, hace el examen y recibe el certificado en PDF. El profesor y el administrador tienen su propio panel. El sitio también tiene un test gratuito, con un resultado para compartir.",
    period: "en curso",
  },
  "calendario-unificado": {
    name: "Calendario Unificado",
    tagline: "Todas tus agendas en una pantalla",
    description: "Conecta agendas de distintos servicios y muestra todo junto, por día, semana, mes o lista.",
    period: "en curso",
  },
  "register-students": {
    tagline: "Robot que registra alumnos a partir de una hoja de cálculo",
    description:
      "Lee la hoja de cálculo, abre varios navegadores al mismo tiempo, completa el registro y genera una tarjeta de acceso en PDF para cada alumno.",
    period: "en curso",
  },
  datafi: {
    tagline: "El resultado de los anuncios de cada cliente en un solo lugar",
    description:
      "Hecho para agencias. Reúne los números de Meta Ads y Google Ads, arma el informe de cada cliente y avisa cuando algo se sale de lo esperado, con integración con WhatsApp. Formo parte del equipo que desarrolla el producto.",
  },
  "style-hub": {
    tagline: "Bibliotecas de interfaz para probar antes de usar",
    description: "Reúne bibliotecas de interfaz con ejemplos que funcionan al instante, para elegir más rápido qué usar en un proyecto nuevo.",
    period: "sep/2026",
  },
  "app-financas": {
    name: "App de Finanzas",
    tagline: "Control de gastos con gráficos",
    description: "Anota lo que entra y lo que sale, lo separa por categoría y muestra la evolución en gráficos.",
    period: "ago/2026",
  },
  "base-nextjs": {
    tagline: "Plantilla base para nuevos proyectos Next.js",
    description:
      "Punto de partida de mis proyectos frontend: Next.js (App Router) con shadcn/ui, Tailwind, validación con Zod, gráficos con Recharts y tema claro/oscuro ya configurados.",
    period: "ago/2026",
  },
  "cola-componente": {
    tagline: "Referencia de componentes para copiar y pegar",
    description:
      "Colección de guías en Markdown sobre botones, tarjetas, modales/CRUD, formularios, listas, avatares, menús desplegables y providers. Código listo que uso como referencia en el día a día.",
    period: "sep/2026",
  },
  pyton: {
    tagline: "Fundamentos de Python organizados por tema",
    description:
      "Repositorio de estudio de Python: introducción, POO, colecciones, manejo de archivos (CSV), bases de datos (MySQL y MongoDB), decoradores, módulos y PIP, automatizaciones y análisis de datos.",
    period: "ene/2025 – actual",
  },
  rcstudio: {
    tagline: "Sitio de un estudio de producción musical",
    description: "Sitio de RC Studio, hecho en WordPress, con imágenes optimizadas para cargar rápido.",
  },
  "linkedin-toolkit": {
    tagline: "Guías para armar un buen perfil en LinkedIn",
    description: "Paso a paso y textos listos para cada parte del perfil, desde el titular hasta las experiencias.",
    period: "oct/2026",
  },
  prospectar: {
    tagline: "Encuentra empresas sin sitio web en Google Maps",
    description:
      "Busca empresas por sector y ciudad y separa las que no tienen sitio web o lo tienen caído. Organiza los contactos en un tablero y abre WhatsApp con el mensaje listo.",
    period: "nov/2026",
  },
  icm: {
    name: "ICM: Panel y Mensajes",
    tagline: "Miembros, asistencia y mensajes por WhatsApp",
    description:
      "Muestra quiénes son los miembros, quién asistió y quién cumple años. Todos los días, a la hora programada, envía solo los mensajes por WhatsApp.",
    period: "nov/2026",
  },
  "hospital-blog": {
    tagline: "Portal de noticias para un hospital, fácil de editar",
    description: "El equipo del hospital arma la página arrastrando bloques, sin necesitar un programador. Cada persona entra con el nivel de acceso que necesita.",
    period: "nov/2026",
  },
  "b7cicd-example": {
    tagline: "API REST usada como base del curso de CI/CD",
    description:
      "Proyecto de estudio con Express + TypeScript para practicar un pipeline de CI/CD: build, pruebas, versiones con tags y publicación automática.",
    period: "oct/2026",
  },
  "portfolio-lucas": {
    name: "Portafolio",
    tagline: "Este sitio",
    description: "Mis proyectos y mi experiencia, con una página para cada trabajo.",
  },
  "perfil-github": {
    name: "Perfil de GitHub",
    tagline: "Página de presentación de mi GitHub",
    description: "Reúne quién soy, los proyectos y los contactos.",
  },
  "all-agend": {
    tagline: "Reserva de horarios por internet",
    description: "Proyecto de estudio: la persona elige el horario y hace la reserva.",
  },
  "estudos-javascript": {
    name: "Estudios de JavaScript",
    tagline: "Notas y ejemplos de bibliotecas frontend",
    description:
      "Repositorio de estudio con Swiper para sliders, Zod para validar formularios, ECharts para gráficos y Jest + Testing Library para pruebas automatizadas.",
  },
};

const translations = { en, es };

function translate(project: Project, lang: "en" | "es"): Project {
  const t = translations[lang][project.slug];
  // Sem isto, um projeto novo iria ao ar em português dentro da versão em inglês.
  const missing = (what: string) => new Error(`Falta traduzir ${what} de "${project.slug}" (${lang}) em src/i18n/projects.ts`);
  if (!t) throw missing("os textos");
  if (project.period && !t.period && !/^\d{4}$/.test(project.period)) throw missing("o período");
  if (project.systems && project.systems.length !== t.systems?.length) throw missing("os sistemas");

  return {
    ...project,
    name: t.name ?? project.name,
    tagline: t.tagline,
    description: t.description,
    period: t.period ?? project.period,
    systems: project.systems?.map((s, i) => ({ ...s, name: t.systems?.[i] ?? s.name })),
    links: project.links?.map((l, i) => ({ ...l, label: t.links?.[i] ?? l.label })),
  };
}

const byLang: Record<Lang, Project[]> = {
  pt: projects,
  en: projects.map((p) => translate(p, "en")),
  es: projects.map((p) => translate(p, "es")),
};

export function getProjects(lang: Lang) {
  return byLang[lang];
}
