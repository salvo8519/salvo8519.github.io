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
    methodTitle: "From a notebook to production, one contract at a time",
    steps: [
      { title: "Notebook", text: "Explore the problem on real data and measure the result before writing any service." },
      { title: "Library", text: "Turn what works into a tested package with a written contract on input and output." },
      { title: "Agent tools", text: "Expose it through MCP and APIs, so agents and existing systems can use it safely." },
      { title: "Production", text: "Deploy with observability, access control and audit: on-premise, in the cloud or on Kubernetes." },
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
    methodTitle: "Dal notebook alla produzione, un contratto alla volta",
    steps: [
      { title: "Notebook", text: "Esploro il problema su dati reali e misuro il risultato prima di scrivere un servizio." },
      { title: "Libreria", text: "Trasformo ciò che funziona in un pacchetto testato, con un contratto scritto su input e output." },
      { title: "Strumenti per agenti", text: "Lo espongo tramite MCP e API, perché agenti e sistemi esistenti lo usino in sicurezza." },
      { title: "Produzione", text: "Lo porto in produzione con osservabilità, controllo degli accessi e audit: on-premise, in cloud o su Kubernetes." },
    ],
    contactTitle: "Devi portare l'AI in un processo reale?",
    contactText:
      "Volentieri parlo di progetti e collaborazioni sull'AI nei processi aziendali reali. Italiano e inglese.",
    footer: "Aggiornato automaticamente da GitHub",
  },
} as const;
