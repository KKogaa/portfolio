import photo240 from './assets/andres-240.webp'
import photo480 from './assets/andres-480.webp'
import comecuenta800 from './assets/projects/comecuenta-800.webp'
import comecuenta1560 from './assets/projects/comecuenta-1560.webp'
import dotagentsDiagram from './assets/projects/dotagents.svg'
import specflowDiagram from './assets/projects/specflow.svg'
import extractoDiagram from './assets/projects/extracto.svg'
import inquilinkDiagram from './assets/projects/inquilink.svg'
import toktopDiagram from './assets/projects/toktop.svg'
import rioDiagram from './assets/projects/rio.svg'
import witsDiagram from './assets/projects/wits.svg'

export const translations = {
  en: {
    nav: { home: 'Home', experience: 'Experience', projects: 'Projects', education: 'Education', skills: 'Skills', contact: 'Contact' },
    hero: {
      eyebrow: 'Backend engineer · Lima, Peru',
      role: 'I build backend and AI systems for fintech.',
      intro: 'Java, Quarkus and Azure. At BCP’s innovation center I work on the backend for remittances, a WhatsApp AI assistant and bank reconciliation.',
      cv: 'Download CV',
      contact: 'Get in touch',
      facts: [
        { value: '4+', label: 'years in backend' },
        { value: '3', label: 'industries: fintech, telecom, e-commerce' },
        { value: 'C1', label: 'English · TOEFL iBT 103' },
      ],
    },
    experience: {
      title: 'Experience',
      bcp: {
        company: 'Banco de Crédito BCP — CIX Centro de Innovacxión',
        role: 'Backend Java Software Engineer',
        location: 'Lima, Peru',
        period: '01/2025 – Present',
        bullets: [
          'Lab BCP Altoque — engineered the backend for a conversational AI assistant on WhatsApp built on Azure AI Foundry, letting customers send money and access a credit card entirely through chat.',
          'Lab Tesora — built an automated reconciliation platform matching bank movements pulled via Open Banking APIs against electronic receipts from SUNAT SIRE, replacing a manual back-office process.',
          'Lab SendSei — developed backend services for a cross-border money transfer platform operating in multiple countries.',
          'Architected scalable microservices in Quarkus (Java) and Python.',
          'Deployed and operated cloud infrastructure on Azure: Container Apps, Functions, Redis, Service Bus, Key Vault, and B2C.',
          'Drove technical decisions in cross-functional Agile teams through architecture reviews and sprint planning.',
        ],
        highlights: [
          'BCP Altoque: backend for a WhatsApp AI assistant on Azure AI Foundry that lets customers send money and access a credit card by chat.',
          'Tesora: automated reconciliation of Open Banking movements against SUNAT SIRE e-receipts, replacing a manual back-office process.',
          'SendSei: backend services for cross-border money transfers.',
          'Quarkus and Python microservices on Azure Container Apps, Functions, Service Bus and Redis.',
        ],
        tech: ['Java', 'Quarkus', 'Python', 'Azure', 'Azure AI Foundry', 'GitHub Copilot', 'Redis', 'Azure Service Bus', 'Open Banking', 'SUNAT SIRE', 'DAPR'],
      },
      ntt: {
        company: 'NTT DATA Europe & Latam',
        role: 'Software Engineer',
        location: 'Lima, Peru',
        period: '06/2024 – 01/2025',
        bullets: [
          'Embedded at BCP — CIX Centro de Innovacxión, building fintech products from inception.',
          'Engineered Lab SendSei, enabling cross-border remittances from Peru to the US, Spain, Colombia, and Chile.',
          'Designed microservices with hexagonal architecture, keeping business logic decoupled from infrastructure.',
          'Integrated the Kushki payment gateway and Remitee APIs to process international transfers end to end.',
          'Built a serverless backend on Azure Functions (TypeScript), using Redis Cache for low-latency data access.',
        ],
        highlights: [
          'Embedded at BCP’s innovation center to build SendSei: remittances from Peru to the US, Spain, Colombia and Chile.',
          'Hexagonal microservices integrating Kushki payments and Remitee transfers.',
          'Serverless backend on Azure Functions (TypeScript) with Redis caching.',
        ],
        tech: ['TypeScript', 'Azure Functions', 'Azure B2C', 'Redis', 'Kushki', 'Remitee', 'Airtable'],
      },
      bitel: {
        company: 'Bitel Perú',
        role: 'Software Developer',
        location: 'Lima, Peru',
        period: '09/2023 – 06/2024',
        bullets: [
          'Designed and built non-blocking, reactive receipt generation and delivery services for Bitel Fiber customers with Spring WebFlux.',
          'Developed tax compliance services to report invoices and receipts to SUNAT, Peru’s national tax authority.',
          'Created an automated promotion subscription service for mobile lines, streamlining recurring billing collection.',
          'Built billing verification tooling with multi-cycle validation to reduce invoicing errors.',
          'Developed REST APIs for transaction reporting and set up CI/CD pipelines with Jenkins.',
        ],
        highlights: [
          'Reactive receipt generation and delivery for Bitel Fiber with Spring WebFlux.',
          'Invoice and receipt reporting to SUNAT, Peru’s tax authority.',
          'Promotion subscriptions for mobile lines and multi-cycle billing checks.',
        ],
        tech: ['Java', 'Spring WebFlux', 'Struts', 'Oracle', 'Jenkins', 'CI/CD'],
      },
      tiendada: {
        company: 'Tiendada',
        role: 'Back-end Developer',
        location: 'Lima, Peru',
        period: '04/2022 – 12/2022',
        bullets: [
          'Built a promotion engine covering configuration, calculation, and application of dynamic pricing rules.',
          'Integrated the Izipay payment gateway to enable online transactions for e-commerce stores.',
          'Built analytics dashboards and KPI metrics services to surface business insights.',
        ],
        highlights: [
          'Promotion engine for dynamic pricing rules.',
          'Izipay payment gateway for online stores.',
          'Analytics dashboards and KPI services.',
        ],
        tech: ['Java', 'Spring WebFlux', 'React', 'PostgreSQL', 'AWS', 'Izipay', 'Bitbucket Pipelines'],
      },
      pucp: {
        company: 'Pontificia Universidad Católica del Perú',
        role: 'Software Developer (Apprenticeship)',
        location: 'Lima, Peru',
        period: '08/2021 – 12/2021',
        bullets: ['Built a full-stack student support platform with Java, Spring Boot, React, and AWS to improve academic assistance workflows.'],
        highlights: [
          'Full-stack student support platform with Spring Boot, React and AWS.',
        ],
        tech: ['Java', 'Spring Boot', 'React', 'AWS'],
      },
    },
    education: {
      title: 'Education & Certifications',
      pucp: {
        name: 'Pontificia Universidad Católica del Perú',
        degree: 'Bachelor of Computer Engineering',
        period: '2016 – 2022',
        desc: 'Algorithms, Data Structures, Operating Systems, Databases, System Design, and Software Development.',
      },
      certsTitle: 'Certifications & Awards',
    },
    projects: {
      title: 'Side projects',
      intro: 'Open source, built outside work.',
      code: 'Code',
      live: 'Live site',
      screenshot: 'Live site',
      diagram: 'Architecture',
    },
    skills: { title: 'Skills' },
    contact: { title: 'Get in touch', email: 'Email me' },
    cv: {
      title: 'Download CV',
      note: 'Harvard format · PDF',
      en: 'English',
      es: 'Spanish',
    },
    resume: {
      summary: 'Summary',
      education: 'Education',
      experience: 'Experience',
      skills: 'Technical Skills',
      languages: 'Languages',
      certs: 'Certifications & Awards',
      tech: 'Technologies',
      relevant: 'Relevant coursework',
    },
    a11y: { skip: 'Skip to content', switchLang: 'Ver en español', menu: 'Menu', mainNav: 'Main' },
    footer: 'Built with React, TypeScript and Tailwind.',
  },
  es: {
    nav: { home: 'Inicio', experience: 'Experiencia', projects: 'Proyectos', education: 'Educación', skills: 'Habilidades', contact: 'Contacto' },
    hero: {
      eyebrow: 'Ingeniero backend · Lima, Perú',
      role: 'Construyo sistemas backend y de IA para fintech.',
      intro: 'Java, Quarkus y Azure. En el centro de innovación del BCP trabajo en el backend de remesas, un asistente de IA en WhatsApp y conciliación bancaria.',
      cv: 'Descargar CV',
      contact: 'Contáctame',
      facts: [
        { value: '4+', label: 'años en backend' },
        { value: '3', label: 'industrias: fintech, telecom, e-commerce' },
        { value: 'C1', label: 'Inglés · TOEFL iBT 103' },
      ],
    },
    experience: {
      title: 'Experiencia',
      bcp: {
        company: 'Banco de Crédito BCP — CIX Centro de Innovacxión',
        role: 'Backend Java Software Engineer',
        location: 'Lima, Perú',
        period: '01/2025 – Presente',
        bullets: [
          'Lab BCP Altoque — desarrollé el backend de un asistente de IA conversacional en WhatsApp sobre Azure AI Foundry, permitiendo a los clientes enviar dinero y acceder a una tarjeta de crédito íntegramente desde el chat.',
          'Lab Tesora — construí una plataforma de conciliación automatizada que cruza movimientos bancarios obtenidos vía APIs de Open Banking contra comprobantes electrónicos de SUNAT SIRE, reemplazando un proceso manual de back-office.',
          'Lab SendSei — desarrollé servicios backend para una plataforma de transferencias internacionales de dinero operando en múltiples países.',
          'Diseñé microservicios escalables con Quarkus (Java) y Python.',
          'Desplegué y operé infraestructura cloud en Azure: Container Apps, Functions, Redis, Service Bus, Key Vault y B2C.',
          'Impulsé decisiones técnicas en equipos Agile multifuncionales mediante revisiones de arquitectura y planificación de sprints.',
        ],
        highlights: [
          'BCP Altoque: backend de un asistente de IA en WhatsApp sobre Azure AI Foundry para enviar dinero y acceder a una tarjeta de crédito por chat.',
          'Tesora: conciliación automática de movimientos de Open Banking contra comprobantes de SUNAT SIRE, en lugar de un proceso manual de back-office.',
          'SendSei: servicios backend para transferencias internacionales de dinero.',
          'Microservicios en Quarkus y Python sobre Azure Container Apps, Functions, Service Bus y Redis.',
        ],
        tech: ['Java', 'Quarkus', 'Python', 'Azure', 'Azure AI Foundry', 'GitHub Copilot', 'Redis', 'Azure Service Bus', 'Open Banking', 'SUNAT SIRE', 'DAPR'],
      },
      ntt: {
        company: 'NTT DATA Europe & Latam',
        role: 'Ingeniero de Software',
        location: 'Lima, Perú',
        period: '06/2024 – 01/2025',
        bullets: [
          'Asignado a BCP — CIX Centro de Innovacxión, construyendo productos fintech desde su concepción.',
          'Desarrollé Lab SendSei, habilitando remesas internacionales desde Perú hacia EE.UU., España, Colombia y Chile.',
          'Diseñé microservicios con arquitectura hexagonal, manteniendo la lógica de negocio desacoplada de la infraestructura.',
          'Integré la pasarela de pagos Kushki y las APIs de Remitee para procesar transferencias internacionales de extremo a extremo.',
          'Construí un backend serverless con Azure Functions (TypeScript), usando Redis Cache para acceso a datos de baja latencia.',
        ],
        highlights: [
          'Asignado al centro de innovación del BCP para construir SendSei: remesas desde Perú a EE.UU., España, Colombia y Chile.',
          'Microservicios hexagonales integrados con pagos Kushki y transferencias Remitee.',
          'Backend serverless en Azure Functions (TypeScript) con caché en Redis.',
        ],
        tech: ['TypeScript', 'Azure Functions', 'Azure B2C', 'Redis', 'Kushki', 'Remitee', 'Airtable'],
      },
      bitel: {
        company: 'Bitel Perú',
        role: 'Desarrollador de Software',
        location: 'Lima, Perú',
        period: '09/2023 – 06/2024',
        bullets: [
          'Diseñé y construí servicios reactivos no bloqueantes de generación y envío de recibos para clientes de Bitel Fibra con Spring WebFlux.',
          'Desarrollé servicios de cumplimiento tributario para reportar facturas y boletas a SUNAT, la autoridad tributaria del Perú.',
          'Creé un servicio automatizado de suscripción a promociones para líneas móviles, agilizando la cobranza recurrente.',
          'Construí herramientas de verificación de facturación con validación multi-ciclo para reducir errores de facturación.',
          'Desarrollé APIs REST para reportes de transacciones y configuré pipelines de CI/CD con Jenkins.',
        ],
        highlights: [
          'Generación y envío reactivo de recibos para Bitel Fibra con Spring WebFlux.',
          'Reporte de facturas y boletas a SUNAT, la autoridad tributaria del Perú.',
          'Suscripción a promociones para líneas móviles y verificación de facturación multi-ciclo.',
        ],
        tech: ['Java', 'Spring WebFlux', 'Struts', 'Oracle', 'Jenkins', 'CI/CD'],
      },
      tiendada: {
        company: 'Tiendada',
        role: 'Desarrollador Back-end',
        location: 'Lima, Perú',
        period: '04/2022 – 12/2022',
        bullets: [
          'Construí un motor de promociones que cubre configuración, cálculo y aplicación de reglas de precios dinámicos.',
          'Integré la pasarela de pagos Izipay para habilitar transacciones en línea en tiendas de e-commerce.',
          'Construí dashboards analíticos y servicios de métricas por KPIs para generar insights de negocio.',
        ],
        highlights: [
          'Motor de promociones con reglas de precios dinámicos.',
          'Pasarela de pagos Izipay para tiendas online.',
          'Dashboards analíticos y servicios de KPIs.',
        ],
        tech: ['Java', 'Spring WebFlux', 'React', 'PostgreSQL', 'AWS', 'Izipay', 'Bitbucket Pipelines'],
      },
      pucp: {
        company: 'Pontificia Universidad Católica del Perú',
        role: 'Desarrollador de Software (Practicante)',
        location: 'Lima, Perú',
        period: '08/2021 – 12/2021',
        bullets: ['Construí una plataforma full-stack de soporte estudiantil con Java, Spring Boot, React y AWS para mejorar los flujos de asistencia académica.'],
        highlights: [
          'Plataforma full-stack de soporte estudiantil con Spring Boot, React y AWS.',
        ],
        tech: ['Java', 'Spring Boot', 'React', 'AWS'],
      },
    },
    education: {
      title: 'Educación y Certificaciones',
      pucp: {
        name: 'Pontificia Universidad Católica del Perú',
        degree: 'Bachiller en Ingeniería Informática',
        period: '2016 – 2022',
        desc: 'Algoritmos, Estructuras de Datos, Sistemas Operativos, Bases de Datos, Diseño de Sistemas y Desarrollo de Software.',
      },
      certsTitle: 'Certificados y Logros',
    },
    projects: {
      title: 'Proyectos personales',
      intro: 'Código abierto, hechos fuera del trabajo.',
      code: 'Código',
      live: 'Sitio en vivo',
      screenshot: 'Sitio en vivo',
      diagram: 'Arquitectura',
    },
    skills: { title: 'Habilidades' },
    contact: { title: 'Contacto', email: 'Escríbeme' },
    cv: {
      title: 'Descargar CV',
      note: 'Formato Harvard · PDF',
      en: 'Inglés',
      es: 'Español',
    },
    resume: {
      summary: 'Perfil',
      education: 'Educación',
      experience: 'Experiencia',
      skills: 'Habilidades técnicas',
      languages: 'Idiomas',
      certs: 'Certificados y logros',
      tech: 'Tecnologías',
      relevant: 'Cursos relevantes',
    },
    a11y: { skip: 'Saltar al contenido', switchLang: 'View in English', menu: 'Menú', mainNav: 'Principal' },
    footer: 'Hecho con React, TypeScript y Tailwind.',
  },
} as const

export type Lang = keyof typeof translations
export type Section = 'home' | 'experience' | 'projects' | 'education' | 'skills' | 'contact'

export const skills: { category: { en: string; es: string }; items: string[] }[] = [
  { category: { en: 'Languages', es: 'Lenguajes' }, items: ['Java', 'Python', 'Go', 'TypeScript'] },
  { category: { en: 'Backend', es: 'Backend' }, items: ['Quarkus', 'Spring Boot', 'Spring WebFlux', 'Flask', 'Fastify', 'Echo'] },
  { category: { en: 'AI', es: 'IA' }, items: ['Azure AI Foundry', 'MCP', 'Hugging Face', 'CLIP', 'Qdrant', 'Claude Code', 'GitHub Copilot'] },
  { category: { en: 'Cloud & DevOps', es: 'Cloud y DevOps' }, items: ['Azure', 'AWS', 'Docker', 'Kubernetes', 'DAPR', 'CI/CD', 'Jenkins', 'Bitbucket Pipelines', 'Nexus'] },
  { category: { en: 'Databases', es: 'Bases de Datos' }, items: ['PostgreSQL', 'Oracle', 'SQL Server', 'Redis'] },
  { category: { en: 'Frontend', es: 'Frontend' }, items: ['React', 'Tailwind CSS'] },
]

export const certificates: { en: string; es: string }[] = [
  { en: 'AWS Certified Cloud Practitioner', es: 'AWS Certified Cloud Practitioner' },
  { en: 'Microsoft Certified: Azure Fundamentals (2025)', es: 'Microsoft Certified: Azure Fundamentals (2025)' },
  { en: 'Microsoft Certified: Azure AI Fundamentals (AI-901)', es: 'Microsoft Certified: Azure AI Fundamentals (AI-901)' },
  {
    en: 'Data Science and Machine Learning: Making Data-Driven Decisions — MIT IDSS',
    es: 'Data Science and Machine Learning: Making Data-Driven Decisions — MIT IDSS',
  },
  { en: '2nd place — ScientOne Hackathon', es: '2do puesto — Hackathon ScientOne' },
]

export type ProjectImage = {
  src: string
  srcSet?: string
  width: number
  height: number
  /** A screenshot of the running product, or a diagram drawn from the repository's README and code. */
  kind: 'screenshot' | 'diagram'
  alt: { en: string; es: string }
}

export type Project = {
  name: string
  desc: { en: string; es: string }
  tech: string[]
  /** Display form, without the scheme, like `profile.github`. */
  repo: string
  /** Public URL of a running deployment, when there is one anyone can open. */
  live?: string
  image: ProjectImage
}

/** Newest and most representative first; the first one is shown wide. Each entry is described from its own repository. */
export const projects: Project[] = [
  {
    name: 'comecuenta',
    desc: {
      en: 'Today’s restaurant discounts for BCP and Scotiabank payroll accounts in Peru, filterable by bank, city and discount. A scraper reads the banks’ public promo feeds and an MCP server serves the data to AI assistants.',
      es: 'Los descuentos en restaurantes de hoy para cuentas sueldo BCP y Scotiabank en Perú, con filtros por banco, ciudad y descuento. Un scraper lee los feeds públicos de los bancos y un servidor MCP entrega los datos a asistentes de IA.',
    },
    tech: ['TypeScript', 'Next.js', 'Node.js', 'MCP', 'Vitest'],
    repo: 'github.com/KKogaa/comecuenta',
    live: 'https://comecuenta.vercel.app',
    image: {
      src: comecuenta800,
      srcSet: `${comecuenta800} 800w, ${comecuenta1560} 1560w`,
      width: 1560,
      height: 654,
      kind: 'screenshot',
      alt: {
        en: 'comecuenta home page: a search box and filters for day, bank, city, QORE level and minimum discount.',
        es: 'Página de inicio de comecuenta: un buscador y filtros por día, banco, ciudad, nivel QORE y descuento mínimo.',
      },
    },
  },
  {
    name: 'dotagents',
    desc: {
      en: 'My coding agents, skills and rules, written once and generated by rulesync into Claude Code, GitHub Copilot CLI and OpenCode.',
      es: 'Mis agentes de código, skills y reglas, escritos una vez y generados con rulesync para Claude Code, GitHub Copilot CLI y OpenCode.',
    },
    tech: ['Node.js', 'rulesync', 'Claude Code', 'Copilot CLI', 'OpenCode'],
    repo: 'github.com/KKogaa/dotagents',
    image: {
      src: dotagentsDiagram,
      width: 800,
      height: 450,
      kind: 'diagram',
      alt: {
        en: 'Diagram: agents, skills and rules in the .rulesync folder are generated by rulesync into Claude Code, Copilot CLI and OpenCode.',
        es: 'Diagrama: los agentes, skills y reglas de la carpeta .rulesync se generan con rulesync para Claude Code, Copilot CLI y OpenCode.',
      },
    },
  },
  {
    name: 'specflow',
    desc: {
      en: 'GitHub template for a spec-driven team workflow on Copilot: an orchestrator turns OpenSpec plans into issues and hands them to worker agents, which open, review and merge each other’s PRs.',
      es: 'Plantilla de GitHub para un flujo de equipo guiado por specs con Copilot: un orquestador convierte planes de OpenSpec en issues y los reparte a agentes worker, que abren, revisan y fusionan los PRs de los demás.',
    },
    tech: ['GitHub Copilot', 'OpenSpec', 'Node.js', 'GitHub Projects'],
    repo: 'github.com/KKogaa/specflow',
    image: {
      src: specflowDiagram,
      width: 800,
      height: 450,
      kind: 'diagram',
      alt: {
        en: 'Diagram: OpenSpec changes sync to an orchestrator that assigns GitHub issues to Copilot worker agents, whose reviewed PRs merge into main.',
        es: 'Diagrama: los cambios de OpenSpec se sincronizan con un orquestador que asigna issues de GitHub a agentes worker de Copilot, cuyos PRs revisados se fusionan en main.',
      },
    },
  },
  {
    name: 'extracto',
    desc: {
      en: 'Distributed web scraper: Playwright workers on a Redis job queue save products with price history and property listings to MongoDB.',
      es: 'Web scraper distribuido: workers con Playwright sobre una cola en Redis guardan productos con historial de precios y avisos inmobiliarios en MongoDB.',
    },
    tech: ['TypeScript', 'Playwright', 'BullMQ', 'Redis', 'MongoDB', 'Docker', 'Kubernetes'],
    repo: 'github.com/KKogaa/extracto',
    image: {
      src: extractoDiagram,
      width: 800,
      height: 450,
      kind: 'diagram',
      alt: {
        en: 'Diagram: a scheduler sends plans to the fetch API, which queues jobs in Redis (BullMQ); Playwright spider workers run them and a storage service saves products and listings to MongoDB.',
        es: 'Diagrama: un scheduler envía planes a la API de fetch, que encola trabajos en Redis (BullMQ); los workers con Playwright los ejecutan y un servicio de almacenamiento guarda productos y avisos en MongoDB.',
      },
    },
  },
  {
    name: 'inquilink',
    desc: {
      en: 'Rent and tenant payment tracking for apartment buildings in Peru, with a tenant roster per building.',
      es: 'Control de alquileres y pagos de inquilinos para edificios en Perú, con un padrón de inquilinos por edificio.',
    },
    tech: ['Next.js', 'TypeScript', 'Prisma', 'Turso', 'Clerk', 'Zod', 'Vitest'],
    repo: 'github.com/KKogaa/inquilink',
    image: {
      src: inquilinkDiagram,
      width: 800,
      height: 450,
      kind: 'diagram',
      alt: {
        en: 'Diagram: a Next.js app with Clerk sign-in stores buildings, tenants and payments through Prisma in a Turso (libSQL) database.',
        es: 'Diagrama: una app Next.js con inicio de sesión de Clerk guarda edificios, inquilinos y pagos con Prisma en una base Turso (libSQL).',
      },
    },
  },
  {
    name: 'toktop',
    desc: {
      en: 'Like top, for coding-agent tokens: a terminal dashboard and CLI with tokens, cost and quota for Claude Code, Antigravity and OpenCode.',
      es: 'Como top, para tokens de agentes de código: dashboard de terminal y CLI con tokens, costo y cuota de Claude Code, Antigravity y OpenCode.',
    },
    tech: ['Rust', 'TUI', 'CLI'],
    repo: 'github.com/KKogaa/toktop',
    image: {
      src: toktopDiagram,
      width: 800,
      height: 450,
      kind: 'diagram',
      alt: {
        en: 'Diagram: toktop (Rust) reads local usage data from Claude Code, Antigravity and OpenCode and shows tokens, cost and quota in a dashboard and a JSON CLI.',
        es: 'Diagrama: toktop (Rust) lee datos de uso locales de Claude Code, Antigravity y OpenCode y muestra tokens, costo y cuota en un dashboard y una CLI con JSON.',
      },
    },
  },
  {
    name: 'rio',
    desc: {
      en: 'Terminal HTTP client that sends requests straight from OpenAPI documents, interactively or as scriptable commands with JSON output.',
      es: 'Cliente HTTP de terminal que envía peticiones directo desde documentos OpenAPI, de forma interactiva o con comandos automatizables con salida JSON.',
    },
    tech: ['Go', 'OpenAPI', 'TUI', 'CLI'],
    repo: 'github.com/KKogaa/rio',
    image: {
      src: rioDiagram,
      width: 800,
      height: 450,
      kind: 'diagram',
      alt: {
        en: 'Diagram: rio (Go) lists operations from an OpenAPI document and sends them to an HTTP API, through an interactive TUI or a CLI with JSON output.',
        es: 'Diagrama: rio (Go) lista operaciones de un documento OpenAPI y las envía a una API HTTP, desde una TUI interactiva o una CLI con salida JSON.',
      },
    },
  },
  {
    name: 'wits',
    desc: {
      en: 'Image search by text or by image: a Go search service, a Python service that turns both into CLIP vectors, Qdrant and MinIO.',
      es: 'Búsqueda de imágenes por texto o por imagen: un servicio de búsqueda en Go, un servicio en Python que convierte ambos en vectores CLIP, Qdrant y MinIO.',
    },
    tech: ['Go', 'Python', 'FastAPI', 'Hugging Face', 'CLIP', 'Qdrant', 'MinIO'],
    repo: 'github.com/KKogaa/wits',
    image: {
      src: witsDiagram,
      width: 800,
      height: 450,
      kind: 'diagram',
      alt: {
        en: 'Diagram: the web app sends searches to image-hunter (Go), which gets CLIP vectors from vectorizeme (Python), queries Qdrant and stores images in MinIO.',
        es: 'Diagrama: la app web envía búsquedas a image-hunter (Go), que obtiene vectores CLIP de vectorizeme (Python), consulta Qdrant y guarda imágenes en MinIO.',
      },
    },
  },
]

/** Surfaced on its own line: a gating criterion for remote and cross-border roles. */
export const languages: { en: string; es: string } = {
  en: 'Spanish (native)  •  English (C1 — TOEFL iBT 103)',
  es: 'Español (nativo)  •  Inglés (C1 — TOEFL iBT 103)',
}

/** Sits under the name: gives a recruiter the title, stack, and seniority band at a glance. */
export const headline: { en: string; es: string } = {
  en: 'Backend Software Engineer  ·  Java · Quarkus · Azure  ·  4+ years',
  es: 'Ingeniero de Software Backend  ·  Java · Quarkus · Azure  ·  4+ años',
}

/** Carries only what the headline cannot: the concrete products behind the title. */
export const summary: { en: string; es: string } = {
  en: 'I build fintech products at the innovation center of BCP, Peru’s largest bank: cross-border remittances across four countries, a conversational AI assistant on WhatsApp, and an automated reconciliation platform.',
  es: 'Desarrollo productos fintech en el centro de innovación del BCP: remesas internacionales en cuatro países, un asistente de IA conversacional en WhatsApp y una plataforma de conciliación automatizada.',
}

/** Profile photo for the hero, cropped square and shown as a circle. */
export const photo = {
  src: photo480,
  srcSet: `${photo240} 240w, ${photo480} 480w`,
  alt: {
    en: 'Andrés Koga smiling with his arms crossed in an open-plan office.',
    es: 'Andrés Koga sonriendo con los brazos cruzados en una oficina abierta.',
  },
}

export const profile = {
  name: 'Andrés Kenichi Koga Nakay',
  location: { en: 'Lima, Peru', es: 'Lima, Perú' },
  email: 'andreskoga@gmail.com',
  /** Display form, without the scheme. Leave blank to omit from the resume header. */
  linkedin: 'linkedin.com/in/andres-kenichi-koga-nakay-14b11b219',
  github: 'github.com/KKogaa',
}

/** Order mirrors the page's scroll order. */
export const navItems: Section[] = ['home', 'experience', 'projects', 'skills', 'education', 'contact']
