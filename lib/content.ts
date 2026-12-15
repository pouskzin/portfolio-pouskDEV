import type { Language } from "@/hooks/useLanguage";

type Localized<T> = Record<Language, T>;

export const CONTACT = {
  email: "kaioaugustofreire@gmail.com",
  github: "https://github.com/pouskzin",
  linkedin: "https://www.linkedin.com/in/kaio-freire/",
  whatsapp: "https://wa.me/5543991268002",
  cvPt: "/assets/cv-pt.pdf",
  cvEn: "/assets/cv-en.pdf",
};

export type ProjectCategory = "systems" | "sites";

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  status: "live" | "wip";
  featured?: boolean;
  image?: string;
  url?: string;
  color: string;
  tags: string[];
  text: Localized<{ kind: string; summary: string; highlights: string[]; note?: string }>;
}

export const PROJECTS: Project[] = [
  {
    id: "sempresobra",
    name: "SempreSobra",
    category: "systems",
    status: "live",
    featured: true,
    image: "/projects/sempresobra.png",
    url: "https://sempresobra.com.br/",
    color: "#22c55e",
    tags: ["Next.js", "TypeScript", "Tailwind", "Firebase", "Upstash", "Sentry"],
    text: {
      pt: {
        kind: "SaaS · Produto próprio",
        summary: "SaaS de controle de fluxo de caixa e previsibilidade de renda, do zero à produção.",
        highlights: [
          "Contas recorrentes com término configurável (até 60 meses)",
          "Projeção financeira interativa de 6 meses",
          "Mobile-first, bundle otimizado e monitoramento com Sentry",
        ],
      },
      en: {
        kind: "SaaS · Own product",
        summary: "Cash-flow and income-predictability SaaS, built from scratch to production.",
        highlights: [
          "Recurring bills with configurable end (up to 60 months)",
          "Interactive 6-month financial projection",
          "Mobile-first, optimized bundle and Sentry monitoring",
        ],
      },
    },
  },
  {
    id: "crm-b5",
    name: "CRM Interno B5",
    category: "systems",
    status: "live",
    image: "/projects/crm.png",
    url: "https://crm.b5agencia.com.br/",
    color: "#eab308",
    tags: ["Node.js", "Next.js", "REST APIs", "Auth"],
    text: {
      pt: {
        kind: "Sistema interno · Agência B5",
        summary: "Plataforma interna da agência para CRM, funil de vendas, ordens de serviço e financeiro.",
        highlights: [
          "Back-end em Node.js com APIs REST",
          "Funil de vendas em Kanban, follow-ups e leads das landing pages",
          "Ordens de serviço com prazos, financeiro e inadimplência",
        ],
        note: "Acesso restrito: o link abre a tela de login.",
      },
      en: {
        kind: "Internal system · Agência B5",
        summary: "The agency's internal platform for CRM, sales pipeline, service orders and finance.",
        highlights: [
          "Node.js back-end with REST APIs",
          "Kanban sales pipeline, follow-ups and landing-page leads",
          "Service orders with deadlines, finance and overdue tracking",
        ],
        note: "Restricted access: the link opens the login screen.",
      },
    },
  },
  {
    id: "coitz",
    name: "Coitz Barbearia",
    category: "systems",
    status: "live",
    image: "/projects/coitz.png",
    url: "https://coitz-barbearia.vercel.app/",
    color: "#a855f7",
    tags: ["React", "Vite", "Supabase", "PostgreSQL"],
    text: {
      pt: {
        kind: "Plataforma de agendamento",
        summary: "Liderei o redesign da plataforma e do painel admin de agendamentos.",
        highlights: ["Gestão de agendamentos, serviços e clientes", "Foco em UX/UI para aumentar a conversão"],
      },
      en: {
        kind: "Booking platform",
        summary: "Led the redesign of the booking platform and admin panel.",
        highlights: ["Manages bookings, services and clients", "UX/UI focus to increase conversion"],
      },
    },
  },
  {
    id: "b5-site",
    name: "Site Institucional B5",
    category: "sites",
    status: "live",
    image: "/projects/b5.png",
    url: "https://www.b5agencia.com.br/",
    color: "#facc15",
    tags: ["Next.js", "React", "SEO", "Responsive"],
    text: {
      pt: {
        kind: "Site institucional · Agência",
        summary: "Site institucional da Agência B5 Marketing.",
        highlights: ["Next.js com foco em performance e SEO", "Layout responsivo e orientado a conversão"],
      },
      en: {
        kind: "Institutional website · Agency",
        summary: "Institutional website for B5 Marketing agency.",
        highlights: ["Next.js focused on performance and SEO", "Responsive, conversion-oriented layout"],
      },
    },
  },
  {
    id: "sao-miguel",
    name: "São Miguel Hospitalar",
    category: "sites",
    status: "live",
    image: "/projects/saomiguel.png",
    url: "https://sao-miguel-hospitalar.vercel.app/",
    color: "#0ea5e9",
    tags: ["HTML", "CSS", "JavaScript", "Tracking"],
    text: {
      pt: {
        kind: "Landing page · Saúde",
        summary: "Site institucional para empresa do setor hospitalar.",
        highlights: ["HTML, CSS e JavaScript puros: leve e rápido", "Rastreamento de conversões configurado"],
      },
      en: {
        kind: "Landing page · Healthcare",
        summary: "Institutional website for a hospital-supply company.",
        highlights: ["Plain HTML, CSS and JavaScript: light and fast", "Conversion tracking set up"],
      },
    },
  },
  {
    id: "amparo",
    name: "Amparo Assessoria",
    category: "sites",
    status: "live",
    image: "/projects/amparo.png",
    url: "https://amparo-lp.vercel.app/",
    color: "#d4a373",
    tags: ["HTML", "CSS", "JavaScript"],
    text: {
      pt: {
        kind: "Landing page · Serviços",
        summary: "Landing page institucional para empresa de assessoria.",
        highlights: ["Visual elegante e foco em geração de contatos", "Responsiva e otimizada para mobile"],
      },
      en: {
        kind: "Landing page · Services",
        summary: "Institutional landing page for an advisory firm.",
        highlights: ["Elegant design focused on lead generation", "Responsive and mobile-optimized"],
      },
    },
  },
  {
    id: "brilho",
    name: "Brilho na Hora",
    category: "systems",
    status: "wip",
    color: "#f97316",
    tags: ["Next.js", "Firestore", "Firebase Admin", "Cloudinary"],
    text: {
      pt: {
        kind: "SaaS multi-tenant",
        summary: "SaaS de agendamento para estética automotiva.",
        highlights: ["Agendamento online e gestão de clientes", "Confirmações via WhatsApp"],
      },
      en: {
        kind: "Multi-tenant SaaS",
        summary: "Booking SaaS for car detailing businesses.",
        highlights: ["Online booking and client management", "WhatsApp confirmations"],
      },
    },
  },
];

export interface TimelineItem {
  current?: boolean;
  text: Localized<{ date: string; title: string; org: string; desc: string }>;
}

export const WORK: TimelineItem[] = [
  {
    current: true,
    text: {
      pt: { date: "Nov/2026 — atual", title: "Estagiário de Desenvolvimento Web e Automação", org: "Agência B5", desc: "CRM interno com Node.js + Next.js via APIs REST, sites institucionais de clientes e automações de processos." },
      en: { date: "Nov/2026 — present", title: "Web Development & Automation Intern", org: "Agência B5", desc: "Internal CRM with Node.js + Next.js via REST APIs, client institutional websites and process automations." },
    },
  },
  {
    text: {
      pt: { date: "Jun/2025 — Dez/2025", title: "Estágio em TI", org: "NTI · UENP", desc: "Suporte técnico presencial e remoto, manutenção de computadores, redes e softwares." },
      en: { date: "Jun/2025 — Dec/2025", title: "IT Intern", org: "NTI · UENP", desc: "On-site and remote tech support, computer, network and software maintenance." },
    },
  },
  {
    text: {
      pt: { date: "Nov/2024 — Jan/2025", title: "Repositor", org: "Supermercado São Marcos", desc: "Controle de estoque, apoio logístico e atendimento ao cliente." },
      en: { date: "Nov/2024 — Jan/2025", title: "Stock Clerk", org: "São Marcos Supermarket", desc: "Inventory control, logistics support and customer service." },
    },
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    current: true,
    text: {
      pt: { date: "2026 — Jun/2029", title: "Engenharia de Software", org: "UniFio · 3º termo", desc: "Arquitetura de software, engenharia de requisitos e desenvolvimento de sistemas." },
      en: { date: "2026 — Jun/2029", title: "Software Engineering", org: "UniFio · 3rd term", desc: "Software architecture, requirements engineering and systems development." },
    },
  },
  {
    text: {
      pt: { date: "Fev/2021 — Dez/2025", title: "Técnico em Informática", org: "IFPR", desc: "Integrado ao ensino médio: fundamentos da computação, lógica de programação e redes." },
      en: { date: "Feb/2021 — Dec/2025", title: "IT Technician", org: "IFPR", desc: "Integrated with high school: computing fundamentals, programming logic and networks." },
    },
  },
  {
    text: {
      pt: { date: "Complementar", title: "Desenvolvimento Web Completo (120h)", org: "Udemy", desc: "Também: Excel Avançado, Segurança Digital e LGPD (Fundação Bradesco) e Comunicação (Escola Virtual Gov)." },
      en: { date: "Courses", title: "Complete Web Development (120h)", org: "Udemy", desc: "Also: Advanced Excel, Digital Security & LGPD (Fundação Bradesco) and Communication (Escola Virtual Gov)." },
    },
  },
];

/** `main: true` = uso diário / em produção. */
export const STACK: { group: "Back-end" | "Front-end" | "data" | "DevOps"; items: { name: string; main?: boolean }[] }[] = [
  { group: "Back-end", items: [{ name: "Node.js", main: true }, { name: "Java", main: true }, { name: "Spring Boot", main: true }, { name: "REST APIs", main: true }, { name: "PHP" }] },
  { group: "Front-end", items: [{ name: "Next.js", main: true }, { name: "React", main: true }, { name: "TypeScript", main: true }, { name: "Tailwind", main: true }, { name: "JavaScript" }, { name: "HTML/CSS" }] },
  { group: "data", items: [{ name: "PostgreSQL", main: true }, { name: "Firebase", main: true }, { name: "Supabase" }, { name: "MySQL" }, { name: "Redis" }] },
  { group: "DevOps", items: [{ name: "Git/GitHub", main: true }, { name: "Vercel", main: true }, { name: "Docker" }, { name: "Netlify" }] },
];
