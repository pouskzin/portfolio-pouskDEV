"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "pt" | "en";

const dictionary = {
  pt: {
    // Navbar
    navAbout: "Sobre",
    navProjects: "Projetos",
    navExperience: "Experiência",
    navLab: "Laboratório",
    navContact: "Contato",

    // Hero
    heroBadge: "Aberto a Oportunidades",
    heroTitleBase: "Construindo arquiteturas sólidas e ",
    heroTitleHighlight: "código inteligente.",
    heroDescription: "Desenvolvedor Full-Stack & Back-End e estudante de Engenharia de Software. Construo APIs REST com Java/Spring Boot e Node.js, interfaces com Next.js, React e TypeScript, e produtos SaaS em produção.",
    btnProjects: "Ver Projetos",
    btnResumeEN: "Currículo · EN",
    btnResumePT: "Currículo · PT",

    // About
    aboutTitle: "Soft Skills & Perfil",
    aboutP1Start: "Destaco-me pela ",
    aboutP1Comm: "boa comunicação interpessoal",
    aboutP1And: " e grande facilidade no ",
    aboutP1Team: "trabalho em equipe",
    aboutP1Mid: ". Mantenho uma ",
    aboutP1Pro: "atitude proativa",
    aboutP1Mid2: " diante de desafios e possuo um perfil fortemente voltado à ",
    aboutP1Learn: "aprendizagem contínua",
    aboutP1End: ".",
    aboutQuote: "\"A perfeição é alcançada não quando não há mais nada a acrescentar, mas quando não há mais nada a retirar.\"",
    aboutInfraTitle: "Infraestrutura",
    aboutInfraMaint: "Manutenção de PCs",
    aboutHighlightsTitle: "Em números",
    aboutHighlight1: "produtos web em produção",
    aboutHighlight2: "SaaS, APIs REST & automação",
    aboutHighlight3: "Inglês técnico",

    // Tech
    techTitle: "Hard Skills",
    techSubtitle: "Tecnologias que utilizo para construir soluções robustas e escaláveis.",
    techCatBackend: "Back-end Core",
    techCatFrontend: "Front-end",
    techCatDb: "Banco de Dados",
    techCatCloud: "Cloud & DevOps",

    // Experience
    expTitle: "Trajetória",
    expSubtitle: "Minha evolução profissional e acadêmica ao longo do tempo.",
    expCourseTitle: "Formação Complementar",
    expItem0Title: "Estagiário de Desenvolvimento Web e Automação",
    expItem0Date: "Nov/2026 - Atual",
    expItem0Desc: "Desenvolvimento de landing pages de alta conversão e sistemas web responsivos. Criação de um CRM interno com Java (Spring Boot) no back-end e React/Next.js no front-end via APIs REST, além de fluxos de automação para processos internos.",
    expItem1Title: "Graduação em Engenharia de Software",
    expItem1Date: "3º Termo · Previsão Jun/2029",
    expItem1Desc: "Formação superior com foco em arquitetura de software, engenharia de requisitos e desenvolvimento de sistemas.",
    expItem2Title: "Estágio em TI (NTI)",
    expItem2Date: "Jun/2025 - Dez/2025",
    expItem2Desc: "Suporte técnico presencial e remoto a docentes, discentes e setores administrativos, com manutenção preventiva e corretiva de computadores, redes locais, equipamentos audiovisuais e softwares.",
    expItem3Title: "Repositor",
    expItem3Date: "Nov/2024 - Jan/2025",
    expItem3Desc: "Controle de estoque, reposição de mercadorias, apoio logístico no recebimento e atendimento ao cliente.",
    expItem4Title: "Técnico em Informática (Integrado ao Ensino Médio)",
    expItem4Date: "Fev/2021 - Dez/2025",
    expItem4Desc: "Formação técnica abrangendo fundamentos da computação, lógica de programação e redes.",
    comp1Title: "Desenvolvimento Web Completo",
    comp2Title: "Excel Avançado: Dashboards e Automação",
    comp3Title: "Segurança Digital e LGPD",
    comp4Title: "Comunicação",

    // Projects
    projectsTitle: "Estudos de Caso",
    projectsRepoBtn: "Repositório",
    projectsDeployBtn: "Deploy",
    projectsMockupImg: "Mockup Image",
    projectsInProduction: "Em Produção",
    projectsInDevelopment: "Em Desenvolvimento",
    proj1Title: "Pkz-Sneakers",
    proj1Desc: "E-commerce Web construído com PHP, MySQL e estruturado rigorosamente no padrão MVC. Inclui sistema completo de login, catálogo interativo, carrinho de compras e integração direta com Discord via webhooks para notificação de vendas.",
    proj2Title: "APIs RESTful em Camadas — Java & Spring Boot",
    proj2Desc: "APIs REST (Gerenciamento de Tarefas e Sistema de Barbearia) com arquitetura em camadas, validação de dados, operações CRUD, PostgreSQL e Docker, com foco em desempenho, segurança e código limpo.",
    proj3Title: "Coitz Barbearia",
    proj3Desc: "Liderei o redesign da plataforma web em produção e do painel administrativo para gestão de agendamentos, serviços e clientes, com foco em UX/UI para aumentar a conversão e simplificar a operação da barbearia.",
    proj4Title: "SempreSobra",
    proj4Desc: "Produto próprio em produção para controle do fluxo de caixa mensal e previsibilidade de renda. Motor de lançamentos rápidos, contas recorrentes com término configurável (até 60 meses) e projeção financeira interativa de 6 meses, em arquitetura mobile-first com bundle otimizado, dark mode persistente e Onboarding Express.",
    proj5Title: "Brilho na Hora",
    proj5Desc: "SaaS multi-tenant de agendamento para estética automotiva, com agendamento online, gestão de clientes e confirmações via WhatsApp.",

    // Contact
    contactTitle: "Vamos construir algo ",
    contactTitleHighlight: "juntos?",
    contactDesc: "Estou aberto a novas oportunidades e desafios. Sinta-se à vontade para me mandar uma mensagem sobre projetos, vagas ou apenas para dar um alô!",
    contactNameLabel: "Nome Completo",
    contactNamePlaceholder: "Seu nome",
    contactEmailLabel: "E-mail Profissional",
    contactEmailPlaceholder: "seu@email.com",
    contactMessageLabel: "Mensagem",
    contactMessagePlaceholder: "Como posso te ajudar?",
    contactSendBtn: "Enviar Mensagem",
    contactSecurityNote: "Seus dados estão seguros. Protegido por criptografia padrão.",

    // Footer
    footerQuoteAuthor: "— Antoine de Saint-Exupéry"
  },
  en: {
    // Navbar
    navAbout: "About",
    navProjects: "Projects",
    navExperience: "Experience",
    navLab: "Laboratory",
    navContact: "Contact",

    // Hero
    heroBadge: "Open to Opportunities",
    heroTitleBase: "Building solid architectures and ",
    heroTitleHighlight: "smart code.",
    heroDescription: "Full-Stack & Back-End Developer and Software Engineering student. I build REST APIs with Java/Spring Boot and Node.js, interfaces with Next.js, React, and TypeScript, and SaaS products running in production.",
    btnProjects: "View Projects",
    btnResumeEN: "Resume · EN",
    btnResumePT: "Resume · PT",

    // About
    aboutTitle: "Soft Skills & Profile",
    aboutP1Start: "I stand out for my ",
    aboutP1Comm: "good interpersonal communication",
    aboutP1And: " and great ease in ",
    aboutP1Team: "teamwork",
    aboutP1Mid: ". I maintain a ",
    aboutP1Pro: "proactive attitude",
    aboutP1Mid2: " towards challenges and have a profile strongly oriented to ",
    aboutP1Learn: "continuous learning",
    aboutP1End: ".",
    aboutQuote: "\"Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.\"",
    aboutInfraTitle: "Infrastructure",
    aboutInfraMaint: "PC Maintenance",
    aboutHighlightsTitle: "At a glance",
    aboutHighlight1: "web products in production",
    aboutHighlight2: "SaaS, REST APIs & automation",
    aboutHighlight3: "Technical English",

    // Tech
    techTitle: "Hard Skills",
    techSubtitle: "Technologies I use to build robust and scalable solutions.",
    techCatBackend: "Back-end Core",
    techCatFrontend: "Front-end",
    techCatDb: "Database",
    techCatCloud: "Cloud & DevOps",

    // Experience
    expTitle: "Journey",
    expSubtitle: "My professional and academic evolution over time.",
    expCourseTitle: "Complementary Education",
    expItem0Title: "Web Development & Automation Intern",
    expItem0Date: "Nov/2026 - Present",
    expItem0Desc: "Building high-converting landing pages and responsive web systems. Developing an internal CRM with Java (Spring Boot) on the back-end and React/Next.js on the front-end via REST APIs, plus automation workflows for internal processes.",
    expItem1Title: "Bachelor's in Software Engineering",
    expItem1Date: "3rd Semester · Expected Jun/2029",
    expItem1Desc: "Higher education focused on software architecture, requirements engineering, and systems development.",
    expItem2Title: "IT Intern (NTI)",
    expItem2Date: "Jun/2025 - Dec/2025",
    expItem2Desc: "On-site and remote technical support for faculty, students, and administrative staff, with preventive and corrective maintenance of computers, local networks, audiovisual equipment, and software.",
    expItem3Title: "Stock Clerk",
    expItem3Date: "Nov/2024 - Jan/2025",
    expItem3Desc: "Inventory control, merchandise restocking, logistics support for incoming deliveries, and customer service.",
    expItem4Title: "IT Technician (Integrated with High School)",
    expItem4Date: "Feb/2021 - Dec/2025",
    expItem4Desc: "Technical education covering computing fundamentals, programming logic, and networking.",
    comp1Title: "Complete Web Development",
    comp2Title: "Advanced Excel: Dashboards & Automation",
    comp3Title: "Digital Security and LGPD",
    comp4Title: "Communication",

    // Projects
    projectsTitle: "Case Studies",
    projectsRepoBtn: "Repository",
    projectsDeployBtn: "Deploy",
    projectsMockupImg: "Mockup Image",
    projectsInProduction: "In Production",
    projectsInDevelopment: "In Development",
    proj1Title: "Pkz-Sneakers",
    proj1Desc: "Web E-commerce built with PHP, MySQL, and strictly structured in the MVC pattern. Includes a complete login system, interactive catalog, shopping cart, and direct integration with Discord via webhooks for sales notifications.",
    proj2Title: "Layered RESTful APIs — Java & Spring Boot",
    proj2Desc: "REST APIs (Task Management and Barbershop System) with layered architecture, data validation, CRUD operations, PostgreSQL, and Docker, focused on performance, security, and clean code.",
    proj3Title: "Coitz Barbershop",
    proj3Desc: "Led the redesign of the production web platform and admin dashboard for managing appointments, services, and clients, with a UX/UI focus to boost conversion and simplify barbershop operations.",
    proj4Title: "SempreSobra",
    proj4Desc: "Proprietary product in production for monthly cash-flow tracking and income predictability. Fast income/expense entry engine, recurring bills with configurable end dates (up to 60 months), and an interactive 6-month financial forecast, built mobile-first with an optimized bundle, persistent dark mode, and Express Onboarding.",
    proj5Title: "Brilho na Hora",
    proj5Desc: "Multi-tenant SaaS for automotive detailing scheduling, featuring online booking, customer management, and WhatsApp confirmations.",

    // Contact
    contactTitle: "Let's build something ",
    contactTitleHighlight: "together?",
    contactDesc: "I am open to new opportunities and challenges. Feel free to send me a message about projects, job openings, or just to say hi!",
    contactNameLabel: "Full Name",
    contactNamePlaceholder: "Your name",
    contactEmailLabel: "Professional E-mail",
    contactEmailPlaceholder: "your@email.com",
    contactMessageLabel: "Message",
    contactMessagePlaceholder: "How can I help you?",
    contactSendBtn: "Send Message",
    contactSecurityNote: "Your data is safe. Protected by standard encryption.",

    // Footer
    footerQuoteAuthor: "— Antoine de Saint-Exupéry"
  }
};

type DictionaryKeys = keyof typeof dictionary.pt;

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: DictionaryKeys) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("pt");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "pt" ? "en" : "pt"));
  };

  const t = (key: DictionaryKeys) => {
    return dictionary[language][key];
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage deve ser usado dentro de um LanguageProvider");
  }
  return context;
};