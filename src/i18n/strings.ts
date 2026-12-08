// Every visible string of the site, in both editions. English is the source.

export type Lang = "en" | "it";

export const site = {
  name: "Salvatore Miseo",
  url: "https://salvo8519.github.io",
  github: "https://github.com/salvo8519",
  linkedin: "https://www.linkedin.com/in/salvatore-miseo-72881a134",
};

export const strings = {
  en: {
    htmlLang: "en",
    title: "Salvatore Miseo — AI developer",
    metaDescription:
      "AI developer. Agentic pipelines, RAG systems, AI gateways and enterprise integrations, taken to production. Open source projects and how I work.",
    nav: { projects: "Projects", method: "How I work", contact: "Contact" },
    langSwitch: { label: "Italiano", href: "/it/" },
    eyebrow: "AI developer · Salerno, Italy",
    headline: "I bring AI into how companies actually work, and take it to production.",
    lead:
      "Agentic pipelines, RAG systems, AI gateways and integrations with ERP, WMS and TMS. I start from the process: more than 20 process redesign projects, and ten years in finance and real estate before software.",
    ctaProjects: "See the projects",
    ctaContact: "Get in touch",
    projectsEyebrow: "Open source",
    projectsTitle: "Projects you can run today",
    projectsLead:
      "Each one is documented, tested in its own pipeline and released under an open licence. This page reads them from GitHub at every build.",
    featured: "Featured",
    docs: "Documentation",
    code: "Code",
    methodEyebrow: "How I work",
    methodTitle: "From the real problem to production, with an engineering method",
    methodLead:
      "The process and the business model come first. AI has removed the old bottlenecks of development; an engineering method is what turns a fast prototype into production software that scales. I develop with coding agents, spec-driven and contract-first.",
    steps: [
      { title: "The real problem", text: "Find where time, money or quality is lost, with the people who do the work, and measure it." },
      { title: "Processes and flows", text: "Map the process as it is and as it should be: steps, data flows, systems involved, exceptions." },
      { title: "Requirements", text: "Turn the needs into written requirements and acceptance criteria, before any code." },
      { title: "Architecture", text: "Decide contracts, boundaries, data and security first, so the system can grow without rewrites." },
      { title: "Rapid prototype", text: "Build a working prototype on real data in days, with agents, and validate it with the users." },
      { title: "Scale and production", text: "Take it to production with observability, access control and audit: on-premise, in the cloud or on Kubernetes." },
    ],
    contactTitle: "Bringing AI into a real process?",
    contactText:
      "Happy to talk about projects and collaborations on AI in real business processes. Italian and English.",
    footer: "Updated automatically from GitHub",
  },
  it: {
    htmlLang: "it",
    title: "Salvatore Miseo — AI developer",
    metaDescription:
      "AI developer. Pipeline agentiche, sistemi RAG, gateway AI e integrazioni enterprise, portati in produzione. Progetti open source e metodo di lavoro.",
    nav: { projects: "Progetti", method: "Come lavoro", contact: "Contatti" },
    langSwitch: { label: "English", href: "/" },
    eyebrow: "AI developer · Salerno",
    headline: "Porto l'AI dentro il modo in cui le aziende lavorano davvero, e la porto in produzione.",
    lead:
      "Pipeline agentiche, sistemi RAG, gateway AI e integrazioni con ERP, WMS e TMS. Parto dal processo: oltre 20 progetti di ridisegno dei processi, e dieci anni in finanza e real estate prima del software.",
    ctaProjects: "Vedi i progetti",
    ctaContact: "Contattami",
    projectsEyebrow: "Open source",
    projectsTitle: "Progetti che puoi usare oggi",
    projectsLead:
      "Ognuno è documentato, testato nella sua pipeline e rilasciato con licenza aperta. Questa pagina li legge da GitHub a ogni aggiornamento.",
    featured: "In evidenza",
    docs: "Documentazione",
    code: "Codice",
    methodEyebrow: "Come lavoro",
    methodTitle: "Dal problema reale alla produzione, con un metodo da ingegnere",
    methodLead:
      "Il processo e il modello di business vengono prima di tutto. L'AI ha eliminato i vecchi colli di bottiglia dello sviluppo; il metodo ingegneristico è ciò che trasforma un prototipo veloce in software di produzione che scala. Sviluppo con agenti di programmazione, partendo da specifiche e contratti.",
    steps: [
      { title: "Il problema reale", text: "Individuo dove si perdono tempo, denaro o qualità, insieme a chi fa il lavoro, e lo misuro." },
      { title: "Processi e flussi", text: "Mappo il processo com'è e come dovrebbe essere: passaggi, flussi di dati, sistemi coinvolti, eccezioni." },
      { title: "Requisiti", text: "Trasformo le esigenze in requisiti scritti e criteri di accettazione, prima di qualsiasi codice." },
      { title: "Architettura", text: "Decido prima contratti, confini, dati e sicurezza, così il sistema cresce senza riscritture." },
      { title: "Prototipo rapido", text: "Costruisco in pochi giorni un prototipo funzionante su dati reali, con gli agenti, e lo valido con gli utenti." },
      { title: "Scalabilità e produzione", text: "Lo porto in produzione con osservabilità, controllo degli accessi e audit: on-premise, in cloud o su Kubernetes." },
    ],
    contactTitle: "Devi portare l'AI in un processo reale?",
    contactText:
      "Volentieri parlo di progetti e collaborazioni sull'AI nei processi aziendali reali. Italiano e inglese.",
    footer: "Aggiornato automaticamente da GitHub",
  },
} as const;
