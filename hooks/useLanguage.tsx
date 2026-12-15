"use client";

import React, { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";

export type Language = "pt" | "en";

const dictionary = {
  pt: {
    navProjects: "Projetos",
    navExperience: "Experiência",
    navStack: "Stack",
    navAbout: "Sobre",
    navContact: "Contato",
    navSearch: "Busca rápida",
    navLanguage: "Alternar idioma",
    navThemeLight: "Ativar modo claro",
    navThemeDark: "Ativar modo escuro",

    heroStatus: "Disponível para vagas Júnior e Pleno",
    heroTitle1: "Desenvolvedor Full-Stack",
    heroTitle2: "com foco em ",
    heroTitleHighlight: "Back-End.",
    heroLeadA: "Sou o ",
    heroLeadB: ". Construo APIs REST com ",
    heroLeadC: ", interfaces com ",
    heroLeadD: ", e já tenho ",
    heroLeadE: "3 sistemas e 4 sites em produção",
    heroLeadF: ". Estudo Engenharia de Software e trabalho com desenvolvimento web e automação.",
    heroCtaProjects: "Ver projetos",
    heroCvPt: "Currículo PT",
    heroCvEn: "Resume EN",
    heroLocation: "Paraná, Brasil · remoto ou híbrido",
    heroEducation: "Eng. de Software · UniFio",
    heroEnglish: "Inglês técnico",

    stat1: "projetos em produção",
    stat2: "sistemas web (SaaS/CRM)",
    stat3: "linguagens principais",
    stat4: "programando desde",

    projectsKicker: "// projetos",
    projectsTitle: "Projetos selecionados",
    projectsSubtitle: "O que construí, com qual stack e qual foi o resultado. Clique em um projeto para ver os detalhes.",
    filterAll: "Todos",
    filterSystems: "Sistemas & SaaS",
    filterSites: "Sites institucionais",
    projectLive: "Em produção",
    projectWip: "Em desenvolvimento",
    projectFeatured: "Destaque",
    projectViewSite: "Ver site",
    projectOpenSite: "Abrir site",
    projectDetails: "Detalhes",
    projectViewDetails: "Ver detalhes",
    projectComingSoon: "Em breve",
    projectHighlights: "Destaques",
    projectClose: "Fechar",
    githubMoreTitle: "Mais projetos e APIs no GitHub",
    githubMoreDesc: "APIs REST com Java/Spring Boot, e-commerce em PHP MVC e outros",

    expKicker: "// experiência",
    expTitle: "Experiência e formação",
    expWork: "Profissional",
    expEducation: "Formação",

    stackKicker: "// stack",
    stackTitle: "Tecnologias",
    stackSubtitle: "Em destaque, as que uso no dia a dia e em produção.",
    stackLegend: "Uso diário / em produção",
    stackData: "Dados",

    aboutKicker: "// sobre",
    aboutTitle: "Sobre mim",
    aboutP1a: "Comecei no ",
    aboutP1b: "Técnico em Informática do IFPR",
    aboutP1c: " e passei por suporte de TI antes de ir para o desenvolvimento. Hoje sou estagiário de desenvolvimento web e automação na Agência B5, onde construí o ",
    aboutP1d: "CRM interno da agência com Node.js e Next.js",
    aboutP1e: ", além dos sites institucionais dos clientes.",
    aboutP2a: "Gosto de back-end bem estruturado: ",
    aboutP2b: "arquitetura em camadas, validação e código limpo",
    aboutP2c: ", em coisas que chegam a produção. Em paralelo, mantenho o ",
    aboutP2d: ", meu SaaS de finanças pessoais.",
    aboutP3: "Comunicativo, proativo e acostumado a aprender rápido o que o projeto pedir.",
    factLooking: "Busco",
    factLookingValue: "Júnior / Pleno",
    factArea: "Área",
    factModel: "Modelo",
    factModelValue: "Remoto · Híbrido",
    factLanguages: "Idiomas",
    factLanguagesValue: "PT nativo · EN técnico",
    factGraduation: "Formatura",
    factGraduationValue: "Jun/2029",

    contactTitle: "Vamos conversar?",
    contactDesc: "Estou aberto a vagas Júnior e Pleno em Back-End ou Full-Stack. Respondo em até 24h.",
    contactCopy: "copiar",
    contactCopied: "E-mail copiado ✓",
    contactCvPt: "Currículo em português",
    contactCvEn: "Currículo em inglês",
    contactFormTitle: "Ou mande uma mensagem",
    contactName: "Nome",
    contactNamePh: "Seu nome",
    contactEmail: "E-mail",
    contactEmailPh: "seu@email.com",
    contactMessage: "Mensagem",
    contactMessagePh: "Vaga, projeto ou proposta",
    contactSend: "Enviar mensagem",
    contactSending: "Enviando…",
    contactSent: "Mensagem enviada! Respondo em até 24h.",
    contactError: "Não foi possível enviar. Tente pelo e-mail.",

    footerBuilt: "Feito com Next.js, TypeScript e Tailwind.",

    cmdPlaceholder: "Buscar ou ir para…",
    cmdEmpty: "Nada encontrado.",
    cmdProjects: "Ver projetos",
    cmdExperience: "Experiência",
    cmdCvPt: "Baixar currículo (PT)",
    cmdCvEn: "Baixar currículo (EN)",
    cmdCopyEmail: "Copiar e-mail",
    cmdTheme: "Alternar tema",
    cmdLanguage: "Switch to English",
  },
  en: {
    navProjects: "Projects",
    navExperience: "Experience",
    navStack: "Stack",
    navAbout: "About",
    navContact: "Contact",
    navSearch: "Quick search",
    navLanguage: "Switch language",
    navThemeLight: "Switch to light mode",
    navThemeDark: "Switch to dark mode",

    heroStatus: "Open to Junior and Mid-level roles",
    heroTitle1: "Full-Stack Developer",
    heroTitle2: "focused on ",
    heroTitleHighlight: "Back-End.",
    heroLeadA: "I'm ",
    heroLeadB: ". I build REST APIs with ",
    heroLeadC: ", interfaces with ",
    heroLeadD: ", and I have ",
    heroLeadE: "3 systems and 4 websites in production",
    heroLeadF: ". I study Software Engineering and work in web development and automation.",
    heroCtaProjects: "See projects",
    heroCvPt: "Resume PT",
    heroCvEn: "Resume EN",
    heroLocation: "Paraná, Brazil · remote or hybrid",
    heroEducation: "Software Engineering · UniFio",
    heroEnglish: "Technical English",

    stat1: "projects in production",
    stat2: "web systems (SaaS/CRM)",
    stat3: "main languages",
    stat4: "coding since",

    projectsKicker: "// projects",
    projectsTitle: "Selected projects",
    projectsSubtitle: "What I built, with which stack, and the outcome. Click a project to see the details.",
    filterAll: "All",
    filterSystems: "Systems & SaaS",
    filterSites: "Institutional websites",
    projectLive: "Live",
    projectWip: "In progress",
    projectFeatured: "Featured",
    projectViewSite: "Live site",
    projectOpenSite: "Open site",
    projectDetails: "Details",
    projectViewDetails: "View details",
    projectComingSoon: "Coming soon",
    projectHighlights: "Highlights",
    projectClose: "Close",
    githubMoreTitle: "More projects & APIs on GitHub",
    githubMoreDesc: "Java/Spring Boot REST APIs, PHP MVC e-commerce and more",

    expKicker: "// experience",
    expTitle: "Experience & education",
    expWork: "Professional",
    expEducation: "Education",

    stackKicker: "// stack",
    stackTitle: "Technologies",
    stackSubtitle: "Highlighted: the ones I use daily and in production.",
    stackLegend: "Daily use / in production",
    stackData: "Data",

    aboutKicker: "// about",
    aboutTitle: "About me",
    aboutP1a: "I started at the ",
    aboutP1b: "IFPR IT Technician program",
    aboutP1c: " and worked in IT support before moving into development. Today I'm a web development & automation intern at Agência B5, where I built the ",
    aboutP1d: "agency's internal CRM with Node.js and Next.js",
    aboutP1e: ", plus client institutional websites.",
    aboutP2a: "I enjoy well-structured back-ends: ",
    aboutP2b: "layered architecture, validation and clean code",
    aboutP2c: ", in things that actually ship. On the side, I run ",
    aboutP2d: ", my personal-finance SaaS.",
    aboutP3: "Communicative, proactive, and used to quickly learning whatever the project needs.",
    factLooking: "Looking for",
    factLookingValue: "Junior / Mid-level",
    factArea: "Area",
    factModel: "Work model",
    factModelValue: "Remote · Hybrid",
    factLanguages: "Languages",
    factLanguagesValue: "PT native · EN technical",
    factGraduation: "Graduation",
    factGraduationValue: "Jun/2029",

    contactTitle: "Let's talk?",
    contactDesc: "I'm open to Junior and Mid-level Back-End or Full-Stack roles. I reply within 24h.",
    contactCopy: "copy",
    contactCopied: "Email copied ✓",
    contactCvPt: "Resume in Portuguese",
    contactCvEn: "Resume in English",
    contactFormTitle: "Or send a message",
    contactName: "Name",
    contactNamePh: "Your name",
    contactEmail: "Email",
    contactEmailPh: "you@email.com",
    contactMessage: "Message",
    contactMessagePh: "Job, project or proposal",
    contactSend: "Send message",
    contactSending: "Sending…",
    contactSent: "Message sent! I'll reply within 24h.",
    contactError: "Couldn't send it. Please use email instead.",

    footerBuilt: "Built with Next.js, TypeScript and Tailwind.",

    cmdPlaceholder: "Search or jump to…",
    cmdEmpty: "Nothing found.",
    cmdProjects: "See projects",
    cmdExperience: "Experience",
    cmdCvPt: "Download resume (PT)",
    cmdCvEn: "Download resume (EN)",
    cmdCopyEmail: "Copy email",
    cmdTheme: "Toggle theme",
    cmdLanguage: "Mudar para português",
  },
};

export type DictionaryKey = keyof typeof dictionary.pt;

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: DictionaryKey) => string;
}

const STORAGE_KEY = "kf-lang";
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("pt");

  // Restaura a escolha salva ou usa o idioma do navegador na primeira visita.
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") setLanguage(saved);
    else if (!navigator.language.toLowerCase().startsWith("pt")) setLanguage("en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => {
      const next = prev === "pt" ? "en" : "pt";
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const t = useCallback((key: DictionaryKey) => dictionary[language][key], [language]);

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
