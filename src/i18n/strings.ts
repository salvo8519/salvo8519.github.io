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
      "AI developer. AI-native, spec-driven development: agentic pipelines, RAG systems, AI gateways, APIs and enterprise integrations, taken to production. Open source projects and how I work.",
    nav: { projects: "Projects", method: "How I work", contact: "Contact" },
    langSwitch: { label: "Italiano", href: "/it/" },
    eyebrow: "AI developer · Salerno, Italy",
    headline: "I combine process analysis and AI development, from the real problem to production.",
    lead:
      "Agentic pipelines, RAG systems, AI gateways and integrations with ERP, WMS and TMS. I start from the process: more than 20 process redesign projects, and ten years in finance and real estate before software.",
    ctaProjects: "See the projects",
    ctaContact: "Get in touch",
    projectsEyebrow: "Open source",
    projectsTitle: "Recent projects, ready to run",
    projectsLead:
      "Each one is documented, tested in its own pipeline and released under an open licence. This page reads them from GitHub at every build.",
    featured: "Featured",
    docs: "Documentation",
    code: "Code",
    privateEyebrow: "Private projects",
    privateTitle: "Work in progress, not public",
    privateLead: "What they do, without the code.",
    privateProjects: [
      { title: "AI workflow orchestration platform", status: "In progress", text: "Automation workflows served as enterprise-grade APIs: a workflow enters a registry and becomes an authenticated endpoint, with grants, multi-level quotas, durable executions and retries. Contracts on input, output and lifecycle; usage metered in units of work for billing; audit and GDPR pseudonymisation; white-label per company. The automation engine is a configuration choice, plugged in through adapters. Next: structured document parsing, and personal-data anonymisation, planned as a separate open-source service written in Rust." },
      { title: "Enterprise help desk with RAG", status: "Working MVP", text: "Multi-tenant knowledge platform for companies and departments, with role-based access, a knowledge base hub and an AI help desk agent. FastAPI, React. Next: moving the vector store to Qdrant." },
      { title: "Enterprise authentication service", status: "Designed", text: "Designed together with its security, architecture and GDPR analyses, including a record of processing activities. FastAPI." },
    ],
    methodEyebrow: "How I work",
    methodTitle: "Five phases, from the process to software in operation",
    methodLead:
      "The process and the business model come first. AI has removed the old bottlenecks of development; an engineering method is what turns a fast prototype into production software that scales. Development is AI-native: coding agents work from specifications and contracts (spec-driven, contract-first).",
    steps: [
      { title: "Processes and goals", text: "Study the as-is processes and flows with the people who do the work, gather their needs and design the to-be: a plan for digitalization and optimization, with AI where it adds value." },
      { title: "Requirements and architecture", text: "Write requirements and acceptance criteria before any code, and decide contracts, data and security up front, so the system grows without rewrites." },
      { title: "Integrations and APIs", text: "Integrate AI models from different providers and local on-premise models through gateways and middleware; connect ERP, business software and external services with documented APIs based on established patterns, assembling existing components or building custom ones." },
      { title: "Prototype and AI-native development", text: "Build a prototype on real data in a few days and validate it with the users; then develop in sprints with coding agents driven by specifications: roadmap and issues, versioned code, automated tests, evaluation of answer quality and CI/CD." },
      { title: "Scalability and operations", text: "Deploy in containers on company servers, in the cloud or on Kubernetes, with separate environments and configuration as code; ensure observability, audit, access and cost control, and GDPR compliance; support the users through adoption." },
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
      "AI developer. Sviluppo AI-native e spec-driven: pipeline agentiche, sistemi RAG, gateway AI, API e integrazioni enterprise, portati in produzione. Progetti open source e metodo di lavoro.",
    nav: { projects: "Progetti", method: "Come lavoro", contact: "Contatti" },
    langSwitch: { label: "English", href: "/" },
    eyebrow: "AI developer · Salerno",
    headline: "Unisco l'analisi dei processi e lo sviluppo AI, dal problema reale alla produzione.",
    lead:
      "Pipeline agentiche, sistemi RAG, gateway AI e integrazioni con ERP, WMS e TMS. Parto dal processo: oltre 20 progetti di ridisegno dei processi, e dieci anni in finanza e real estate prima del software.",
    ctaProjects: "Vedi i progetti",
    ctaContact: "Contattami",
    projectsEyebrow: "Open source",
    projectsTitle: "Progetti recenti, pronti da usare",
    projectsLead:
      "Ognuno è documentato, testato nella sua pipeline e rilasciato con licenza aperta. Questa pagina li legge da GitHub a ogni aggiornamento.",
    featured: "In evidenza",
    docs: "Documentazione",
    code: "Codice",
    privateEyebrow: "Progetti privati",
    privateTitle: "Lavori in corso, non pubblici",
    privateLead: "Cosa fanno, senza il codice.",
    privateProjects: [
      { title: "Piattaforma di orchestrazione di workflow AI", status: "In sviluppo", text: "Workflow di automazione serviti come API di livello enterprise: un workflow entra in un registro e diventa un endpoint autenticato, con permessi, quote su più livelli, esecuzioni durevoli e tentativi automatici. Contratti su input, output e ciclo di vita; consumi misurati in unità di lavoro per la fatturazione; audit e pseudonimizzazione GDPR; white-label per azienda. Il motore di automazione è una scelta di configurazione, collegato tramite adattatori. Prossimi passi: parsing strutturato dei documenti e anonimizzazione dei dati personali, prevista come servizio open source separato scritto in Rust." },
      { title: "Help desk aziendale con RAG", status: "MVP funzionante", text: "Piattaforma di conoscenza multi-tenant per aziende e reparti, con accesso basato sui ruoli, un hub della base di conoscenza e un agente AI di help desk. FastAPI, React. Prossimo passo: portare il database vettoriale su Qdrant." },
      { title: "Servizio di autenticazione enterprise", status: "Progettato", text: "Progettato insieme alle analisi di sicurezza, di architettura e GDPR, compreso il registro dei trattamenti. FastAPI." },
    ],
    methodEyebrow: "Come lavoro",
    methodTitle: "Cinque fasi, dal processo al software in esercizio",
    methodLead:
      "Il processo e il modello di business vengono prima di tutto. L'AI ha eliminato i vecchi colli di bottiglia dello sviluppo; il metodo ingegneristico è ciò che trasforma un prototipo veloce in software di produzione che scala. Lo sviluppo è AI-native: agenti di programmazione che lavorano da specifiche e contratti (spec-driven, contract-first).",
    steps: [
      { title: "Processi e obiettivi", text: "Studiare i processi as-is e i flussi con chi fa il lavoro, raccogliere le esigenze e disegnare il to-be: un piano di digitalizzazione e ottimizzazione, con l'AI dove porta valore." },
      { title: "Requisiti e architettura", text: "Scrivere requisiti e criteri di accettazione prima del codice e decidere in anticipo contratti, dati e sicurezza, così il sistema cresce senza riscritture." },
      { title: "Integrazioni e API", text: "Integrare modelli AI di fornitori diversi e modelli locali on-premise tramite gateway e middleware; collegare ERP, gestionali e servizi esterni con API documentate e basate su pattern consolidati, assemblando componenti esistenti o sviluppandone su misura." },
      { title: "Prototipo e sviluppo AI-native", text: "Costruire in pochi giorni un prototipo su dati reali e validarlo con gli utenti; poi sviluppare a sprint con agenti di programmazione guidati dalle specifiche: roadmap e issue, codice versionato, test automatici, valutazione della qualità delle risposte e CI/CD." },
      { title: "Scalabilità ed esercizio", text: "Distribuire in container su server aziendali, cloud o Kubernetes, con ambienti separati e configurazione come codice; garantire osservabilità, audit, controllo degli accessi e dei costi, conformità GDPR; accompagnare gli utenti nell'adozione." },
    ],
    contactTitle: "Devi portare l'AI in un processo reale?",
    contactText:
      "Volentieri parlo di progetti e collaborazioni sull'AI nei processi aziendali reali. Italiano e inglese.",
    footer: "Aggiornato automaticamente da GitHub",
  },
} as const;
