import type { Lang } from "../i18n/ui.ts";

export const contact = {
  email: "yo@inakisobera.me",
  /** WhatsApp number in international format, digits only (for wa.me links). */
  whatsapp: "525510310275",
  github: "https://github.com/nanisadw3",
  githubUser: "nanisadw3",
  linkedin: "https://www.linkedin.com/in/inakisobera/",
  x: "https://x.com/InakiSobera",
  cv: "/cv/cv_inaki_sobera.pdf",
  siteSource: "https://github.com/nanisadw3/nanisadw3.github.io",
} as const;

const kernelCommit = (id: string) => `https://git.kernel.org/pub/scm/linux/kernel/git/gregkh/staging.git/commit/?id=${id}`;

/** Linux kernel patches authored by Iñaki and applied by Greg Kroah-Hartman, newest first. */
export const kernel = {
  maintainer: "Greg Kroah-Hartman",
  /** Every patch of Iñaki's in Greg's staging tree. */
  contribUrl: "https://git.kernel.org/pub/scm/linux/kernel/git/gregkh/staging.git/log/?h=staging-testing&qt=author&q=Sobera",
  patches: [
    { subject: "staging: rtl8723bs: remove unused PCI ASPM OSC definitions", commit: "e6b71a87395", date: "2026-10-06", deletions: 5, url: kernelCommit("e6b71a873954d6193e1f40b1f095138ef9c73d71") },
    { subject: "staging: rtl8723bs: remove unused EEPROM definitions", commit: "f1124ffde07", date: "2026-10-06", deletions: 12, url: kernelCommit("f1124ffde0749eaf910ad1e7ab4c7e9ed0449a9b") },
    { subject: "staging: rtl8723bs: remove unused NDIS association and auth defines", commit: "6f18b14bf35", date: "2026-09-23", deletions: 15, url: kernelCommit("6f18b14bf35abf4dbf010ba49cd3f930b15dca56") },
  ],
} as const;

/** Opening messages offered in the contact section, by reason. */
export const contactMessages: Record<Lang, { label: string; text: string }[]> = {
  es: [
    { label: "Una vacante", text: "Hola Iñaki, vi tu página y me gustaría platicar contigo sobre una vacante en IA." },
    { label: "Un proyecto", text: "Hola Iñaki, vi tu página y tengo un proyecto de IA en el que podrías ayudarme." },
    { label: "Solo saludar", text: "Hola Iñaki, vi tu página y quise pasar a saludar." },
  ],
  en: [
    { label: "A job", text: "Hi Iñaki, I saw your website and would like to talk with you about an AI role." },
    { label: "A project", text: "Hi Iñaki, I saw your website and have an AI project you could help me with." },
    { label: "Just saying hi", text: "Hi Iñaki, I saw your website and wanted to say hi." },
  ],
};

/** wa.me link that opens a chat with the message already typed. */
export const whatsappUrl = (text: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailUrl = (subject: string, body: string) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Which live number backs a specialty's evidence line (see src/data/live.json). */
export type Evidence = "xerebro" | "pypi" | "gordito";

export interface Specialty {
  path: string;
  title: string;
  text: string;
  project: { slug: string; name: string };
  evidence: Evidence;
}

export interface Profile {
  name: { first: string; last: string };
  role: string;
  /** Hero headline: `lead` in plain text, `accent` in the brand gradient. */
  headline: { lead: string; accent: string };
  summary: string;
  about: { paragraphs: string[]; motto: string };
  /** Milestones, oldest first. */
  timeline: { date: string; title: string; text: string }[];
  /** Projects shown with an image on the home page. `page` is a project slug or "itzamna". */
  work: { page: string; title: string; text: string; proof: string }[];
  recommendation: { quote: string; author: string; org: string; note?: string };
  /** Hero panel: questions about me; [n] in the answer points to sources[n - 1]. */
  ask: { q: string; a: string; sources: { label: string; href: string }[] }[];
  specialties: Specialty[];
  also: string;
  experience: {
    period: string;
    role: string;
    company: string;
    /** Successive roles in the same place, newest first. */
    stages: { label: string; period: string }[];
    text: string;
    highlights: { title: string; text: string }[];
    tags: string[];
  }[];
  education: { period: string; title: string; place: string; note?: string }[];
  certifications: { title: string; issuer?: string; date: string; doc?: "oracle" | "linux" | "python"; verifyUrl?: string }[];
  /** neofetch rows; values may contain {repos} which is replaced with the live repo count. */
  neofetch: [string, string][];
}

const oracleVerify =
  "https://catalog-education.oracle.com/ords/certview/sharebadge?id=6D1FB7CBF3FBA537BBEDA88165A459092AB4323ECAD0D17D0900742075E69B19";
const hack4uVerify = "https://hack4u.io/check-certificate/";

export const profile: Record<Lang, Profile> = {
  es: {
    name: { first: "Iñaki", last: "Sobera Sotomayor" },
    role: "Ingeniero de IA · agentes y RAG en producción",
    headline: { lead: "Construyo IA que", accent: "cita sus fuentes." },
    summary:
      "Puse en producción un agente de IA en PEMEX y publico servidores MCP de código abierto que conectan agentes con los datos oficiales de México.",
    about: {
      paragraphs: [
        "Mi GitHub no empieza con IA: empieza con un comparador de textos y una máquina de café. En 2025 hice un detector de objetos con YOLO, vi a la computadora reconocer una taza y ahí me picó el bicho.",
        "Meses después estaba en PEMEX construyendo un RAG con datos reales, donde aprendí lo que no sale en los tutoriales: zonas horarias, reportes que se comen a otros y gente que pregunta como habla.",
        "Hoy también contribuyo al kernel de Linux y construyo Itzamná, para que la IA responda sobre México con datos oficiales y no con números inventados.",
      ],
      motto: "Si no cita la fuente, no sirve.",
    },
    timeline: [
      { date: "mar 2024", title: "Primeros repos", text: "Un comparador de textos y mucho Java." },
      { date: "oct 2025", title: "YOLO Vision", text: "Mi primer proyecto que se sintió como IA." },
      { date: "jun 2026", title: "PEMEX", text: "Servicio social y primer commit de Xerebro." },
      { date: "sep 2026", title: "Kernel de Linux", text: "Mi primer parche aceptado." },
      { date: "oct 2026", title: "Itzamná", text: "Datos públicos de México para la IA." },
      { date: "ene 2027", title: "Profesionista en Formación", text: "Sigo en PEMEX a partir del 4 de enero." },
    ],
    work: [
      { page: "xerebro", title: "Xerebro", text: "Empezó como un RAG y ya es un agente: decide qué consultar en los reportes de las refinerías, comprueba sus cifras y contesta citando la fuente. Lo diseñé, lo construí y lo opero.", proof: "7 refinerías · un reporte nuevo cada día" },
      { page: "itzamna", title: "Itzamná", text: "Una familia de servidores MCP que conecta a la IA con Banxico, INEGI y las demás fuentes oficiales de México.", proof: "mcp-banxico y mcp-inegi, ya en PyPI" },
      { page: "gordito", title: "Gordito", text: "Un agente que vive en tu terminal, corre con modelos locales y usa herramientas de verdad: archivos, web y navegador.", proof: "Ollama + MCP · sin mandar tus archivos a una API" },
    ],
    recommendation: {
      quote: "Expreso mi reconocimiento por su desempeño, recomendándolo ampliamente por su responsabilidad, disposición y calidad profesional.",
      author: "Gerente de Ingeniería de Procesos y Mejora Operativa de Petrolíferos",
      org: "Petróleos Mexicanos · 1 de diciembre de 2026",
    },
    ask: [
      { q: "¿Qué hiciste en PEMEX?", a: "Diseñé y puse en producción Xerebro, un agente que responde sobre los reportes diarios de siete refinerías [1]. Lo empecé durante mi servicio social, y la gerencia me recomienda ampliamente [2].", sources: [{ label: "Caso de estudio", href: "/proyectos/xerebro/" }, { label: "Carta de recomendación", href: "#recomendacion" }] },
      { q: "¿De verdad estás en el kernel?", a: "Sí. Greg Kroah-Hartman aceptó tres parches míos para el driver WiFi rtl8723bs [1]. Son limpiezas chiquitas, 32 líneas menos en total, y cuento cómo fue en el blog [2].", sources: [{ label: "Commits en git.kernel.org", href: kernel.contribUrl }, { label: "Nota del blog", href: "/blog/dos-parches-mas-kernel/" }] },
      { q: "¿Qué es Itzamná?", a: "Servidores MCP que conectan a la IA con los datos oficiales de México. Ya publiqué el de Banxico [1] y el de INEGI [2]; faltan el SAT y los precios de la gasolina [3].", sources: [{ label: "mcp-banxico", href: "https://pypi.org/project/mcp-banxico/" }, { label: "mcp-inegi", href: "https://pypi.org/project/mcp-inegi/" }, { label: "Página del proyecto", href: "/itzamna/" }] },
    ],
    specialties: [
      {
        path: "rag/",
        title: "RAG en producción",
        text: "Respuestas en lenguaje natural que citan su fuente, enrutamiento por intención y failover automático entre proveedores de LLM.",
        project: { slug: "xerebro", name: "Xerebro" },
        evidence: "xerebro",
      },
      {
        path: "mcp/",
        title: "Servidores MCP",
        text: "Conectar agentes de IA con datos y herramientas reales mediante Model Context Protocol, publicados y usados por otros.",
        project: { slug: "mcp-banxico", name: "mcp-banxico" },
        evidence: "pypi",
      },
      {
        path: "agentes/",
        title: "Agentes de IA",
        text: "Agentes que razonan y actúan con herramientas reales: sistema de archivos, web, navegador y servidores MCP.",
        project: { slug: "gordito", name: "Gordito" },
        evidence: "gordito",
      },
    ],
    also: "automatización con n8n y Python · infra: Docker, Nginx, systemd, Linux, Ollama",
    experience: [
      {
        period: "desde jun 2026",
        role: "Desarrollo de IA y automatización",
        company: "PEMEX",
        stages: [
          { label: "Profesionista en Formación", period: "a partir del 4 ene 2027" },
          { label: "Servicio social", period: "jun — dic 2026" },
        ],
        text: "Durante mi servicio social diseñé y puse en producción Xerebro, el RAG que responde sobre los reportes diarios del Sistema Nacional de Refinación. Al terminar, me propusieron continuar, y en diciembre lo convertí en un agente.",
        highlights: [
          {
            title: "Xerebro, de RAG a agente",
            text: "Elige entre seis herramientas para consultar los reportes de las siete refinerías, comprueba las cifras de carga antes de contestar y deja ver cómo llegó a la respuesta.",
          },
          {
            title: "Cascada de LLMs con failover",
            text: "Enrutamiento por intención (conceptual, operativa o híbrida) y cambio automático de proveedor ante errores de cuota.",
          },
          {
            title: "Automatización con IA",
            text: "Flujos en n8n y Python orquestados en Docker que reducen captura manual, y dashboards de Power BI con métricas operativas.",
          },
        ],
        tags: ["Agentes", "RAG", "Qdrant", "Gemini/Groq", "n8n", "Python", "Docker", "Power BI"],
      },
    ],
    education: [
      { period: "2026 — 2027", title: "Maestría en Dirección de Proyectos", place: "UNITEC", note: "En curso · graduación esperada en 2027. Gestión ágil, alcance, presupuesto y equipos multidisciplinarios." },
      { period: "2023 — 2026", title: "Ingeniería en Sistemas Computacionales", place: "UNITEC Campus Atizapán", note: "Egresado, en proceso de titulación. Proyecto destacado: videojuego con agentes controlados por IA." },
    ],
    certifications: [
      { title: "Oracle AI Foundations", issuer: "Oracle", date: "oct 2025", doc: "oracle", verifyUrl: oracleVerify },
      { title: "Introducción a Linux", issuer: "Hack4u", date: "jul 2025", doc: "linux", verifyUrl: hack4uVerify },
      { title: "Python ofensivo", issuer: "Hack4u", date: "ene 2026", doc: "python", verifyUrl: hack4uVerify },
      { title: "GitHub Foundations", issuer: "GitHub", date: "2026" },
    ],
    neofetch: [
      ["OS", "Ingeniero de IA x86_64"],
      ["Host", "PEMEX · IA y automatización"],
      ["Kernel", "Linux · 3 parches aceptados"],
      ["Uptime", "3 años programando"],
      ["Packages", "{repos} (github), 2 (pypi)"],
      ["Shell", "zsh"],
      ["Editor", "Neovim"],
      ["Languages", "Python, Java, TS, SQL"],
      ["AI", "RAG, MCP, agentes, Ollama"],
      ["Infra", "Docker, Nginx, systemd"],
      ["Certs", "Oracle AI, Linux, GitHub"],
      ["Locale", "es_MX, en_US"],
    ],
  },
  en: {
    name: { first: "Iñaki", last: "Sobera Sotomayor" },
    role: "AI engineer · agents and RAG in production",
    headline: { lead: "I build AI that", accent: "cites its sources." },
    summary:
      "I put an AI agent into production at PEMEX, and I publish open-source MCP servers that connect agents to Mexico's official data.",
    about: {
      paragraphs: [
        "My GitHub doesn't start with AI: it starts with a text comparer and a coffee machine. In 2025 I built an object detector with YOLO, watched the computer recognize a cup, and got hooked.",
        "Months later I was at PEMEX building a RAG on real data, learning what tutorials leave out: time zones, reports that drown out other reports, and people who ask questions the way they talk.",
        "Today I also contribute to the Linux kernel and build Itzamná, so AI can answer questions about Mexico with official data instead of made-up numbers.",
      ],
      motto: "If it doesn't cite the source, it's no use.",
    },
    timeline: [
      { date: "Mar 2024", title: "First repos", text: "A text comparer and a lot of Java." },
      { date: "Oct 2025", title: "YOLO Vision", text: "My first project that felt like AI." },
      { date: "Jun 2026", title: "PEMEX", text: "Social service and Xerebro's first commit." },
      { date: "Sep 2026", title: "Linux kernel", text: "My first accepted patch." },
      { date: "Oct 2026", title: "Itzamná", text: "Mexico's public data, ready for AI." },
      { date: "Jan 2027", title: "Professional in Training", text: "Staying at PEMEX from January 4." },
    ],
    work: [
      { page: "xerebro", title: "Xerebro", text: "It started as a RAG and is now an agent: it decides what to look up in the refineries' reports, checks its figures and answers citing the source. I designed it, built it and run it.", proof: "7 refineries · a new report every day" },
      { page: "itzamna", title: "Itzamná", text: "A family of MCP servers connecting AI to Banxico, INEGI and Mexico's other official sources.", proof: "mcp-banxico and mcp-inegi, already on PyPI" },
      { page: "gordito", title: "Gordito", text: "An agent that lives in your terminal, runs on local models and uses real tools: files, web and browser.", proof: "Ollama + MCP · your files never go to an API" },
    ],
    recommendation: {
      quote: "I express my recognition of Iñaki's performance, and my strong recommendation for responsibility, willingness and professional quality.",
      author: "Manager of Process Engineering and Operational Improvement for Petroleum Products",
      org: "Petróleos Mexicanos · December 1, 2026",
      note: "Translated from Spanish",
    },
    ask: [
      { q: "What did you do at PEMEX?", a: "I designed Xerebro and put it into production: an agent that answers questions about the daily reports of seven refineries [1]. I started it during my social service, and my manager's office strongly recommends me [2].", sources: [{ label: "Case study", href: "/en/projects/xerebro/" }, { label: "Recommendation letter", href: "#recomendacion" }] },
      { q: "Are you really in the kernel?", a: "Yes. Greg Kroah-Hartman accepted three of my patches to the rtl8723bs WiFi driver [1]. They're small cleanups, 32 fewer lines in total, and I tell the story on the blog [2].", sources: [{ label: "Commits on git.kernel.org", href: kernel.contribUrl }, { label: "Blog post", href: "/en/blog/dos-parches-mas-kernel/" }] },
      { q: "What is Itzamná?", a: "MCP servers that connect AI to Mexico's official data. Banxico [1] and INEGI [2] are already published; the tax authority and fuel prices come next [3].", sources: [{ label: "mcp-banxico", href: "https://pypi.org/project/mcp-banxico/" }, { label: "mcp-inegi", href: "https://pypi.org/project/mcp-inegi/" }, { label: "Project page", href: "/en/itzamna/" }] },
    ],
    specialties: [
      {
        path: "rag/",
        title: "Production RAG",
        text: "Natural-language answers that cite their source, intent-based routing and automatic failover between LLM providers.",
        project: { slug: "xerebro", name: "Xerebro" },
        evidence: "xerebro",
      },
      {
        path: "mcp/",
        title: "MCP servers",
        text: "Connecting AI agents to real data and tools through the Model Context Protocol, published and used by others.",
        project: { slug: "mcp-banxico", name: "mcp-banxico" },
        evidence: "pypi",
      },
      {
        path: "agents/",
        title: "AI agents",
        text: "Agents that reason and act with real tools: file system, web, browser and MCP servers.",
        project: { slug: "gordito", name: "Gordito" },
        evidence: "gordito",
      },
    ],
    also: "automation with n8n and Python · infra: Docker, Nginx, systemd, Linux, Ollama",
    experience: [
      {
        period: "since Jun 2026",
        role: "AI and automation development",
        company: "PEMEX",
        stages: [
          { label: "Professional in Training program", period: "from Jan 4, 2027" },
          { label: "Social service (required for a Mexican degree)", period: "Jun — Dec 2026" },
        ],
        text: "During my social service I designed Xerebro and put it into production: the RAG that answers questions about the daily reports of Mexico's National Refining System. When it ended, they asked me to stay on, and in December I turned it into an agent.",
        highlights: [
          {
            title: "Xerebro, from RAG to agent",
            text: "Picks from six tools to query the reports of all seven refineries, checks throughput figures before answering and shows how it got there.",
          },
          {
            title: "LLM cascade with failover",
            text: "Intent-based routing (conceptual, operational or hybrid) and automatic provider switching on quota errors.",
          },
          {
            title: "AI automation",
            text: "n8n and Python workflows orchestrated with Docker that cut manual data entry, plus Power BI dashboards for operational metrics.",
          },
        ],
        tags: ["Agents", "RAG", "Qdrant", "Gemini/Groq", "n8n", "Python", "Docker", "Power BI"],
      },
    ],
    education: [
      { period: "2026 — 2027", title: "Master's in Project Management", place: "UNITEC", note: "In progress · expected 2027. Agile management, scope, budget and cross-functional teams." },
      { period: "2023 — 2026", title: "B.Eng. Computer Systems Engineering", place: "UNITEC Campus Atizapán", note: "Coursework completed, degree in process. Highlight project: a game with AI-controlled agents." },
    ],
    certifications: [
      { title: "Oracle AI Foundations", issuer: "Oracle", date: "Oct 2025", doc: "oracle", verifyUrl: oracleVerify },
      { title: "Introduction to Linux", issuer: "Hack4u", date: "Jul 2025", doc: "linux", verifyUrl: hack4uVerify },
      { title: "Offensive Python", issuer: "Hack4u", date: "Jan 2026", doc: "python", verifyUrl: hack4uVerify },
      { title: "GitHub Foundations", issuer: "GitHub", date: "2026" },
    ],
    neofetch: [
      ["OS", "AI Engineer x86_64"],
      ["Host", "PEMEX · AI & automation"],
      ["Kernel", "Linux · 3 patches accepted"],
      ["Uptime", "3 years coding"],
      ["Packages", "{repos} (github), 2 (pypi)"],
      ["Shell", "zsh"],
      ["Editor", "Neovim"],
      ["Languages", "Python, Java, TS, SQL"],
      ["AI", "RAG, MCP, agents, Ollama"],
      ["Infra", "Docker, Nginx, systemd"],
      ["Certs", "Oracle AI, Linux, GitHub"],
      ["Locale", "es_MX, en_US"],
    ],
  },
};
