export const translations = {
  en: {
    nav: { home: 'Home', experience: 'Experience', projects: 'Projects', education: 'Education', skills: 'Skills', contact: 'Contact' },
    hero: {
      subtitle: 'Backend Java Software Engineer',
      tagline: 'Computer Engineering graduate. I design and build scalable backend systems and cloud infrastructure for fintech, telecom, and e-commerce.',
      primaryBtn: 'Experience',
      secondaryBtn: 'Contact Me',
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
        tech: ['Java', 'Spring WebFlux', 'React', 'PostgreSQL', 'AWS', 'Izipay', 'Bitbucket Pipelines'],
      },
      pucp: {
        company: 'Pontificia Universidad Católica del Perú',
        role: 'Software Developer (Apprenticeship)',
        location: 'Lima, Peru',
        period: '08/2021 – 12/2021',
        bullets: ['Built a full-stack student support platform with Java, Spring Boot, React, and AWS to improve academic assistance workflows.'],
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
      title: 'Side Projects',
      intro: 'Things I build outside work, all open source on GitHub.',
      code: 'Code',
      live: 'Live site',
    },
    skills: { title: 'Skills & Technologies' },
    contact: { title: 'Get In Touch' },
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
    footer: 'Built with React + TypeScript + Tailwind.',
  },
  es: {
    nav: { home: 'Inicio', experience: 'Experiencia', projects: 'Proyectos', education: 'Educación', skills: 'Habilidades', contact: 'Contacto' },
    hero: {
      subtitle: 'Backend Java Software Engineer',
      tagline: 'Bachiller en Ingeniería Informática. Diseño y construyo sistemas backend escalables e infraestructura cloud para fintech, telecomunicaciones y e-commerce.',
      primaryBtn: 'Experiencia',
      secondaryBtn: 'Contáctame',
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
        tech: ['Java', 'Spring WebFlux', 'React', 'PostgreSQL', 'AWS', 'Izipay', 'Bitbucket Pipelines'],
      },
      pucp: {
        company: 'Pontificia Universidad Católica del Perú',
        role: 'Desarrollador de Software (Practicante)',
        location: 'Lima, Perú',
        period: '08/2021 – 12/2021',
        bullets: ['Construí una plataforma full-stack de soporte estudiantil con Java, Spring Boot, React y AWS para mejorar los flujos de asistencia académica.'],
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
      intro: 'Lo que construyo fuera del trabajo, todo de código abierto en GitHub.',
      code: 'Código',
      live: 'Sitio en vivo',
    },
    skills: { title: 'Habilidades y Tecnologías' },
    contact: { title: 'Contacto' },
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
    footer: 'Construido con React + TypeScript + Tailwind.',
  },
} as const

export type Lang = keyof typeof translations
export type Section = 'home' | 'experience' | 'projects' | 'education' | 'skills' | 'contact'

export const skills: { category: { en: string; es: string }; items: string[] }[] = [
  { category: { en: 'Languages', es: 'Lenguajes' }, items: ['Java', 'Python', 'Go', 'TypeScript'] },
  { category: { en: 'Backend', es: 'Backend' }, items: ['Quarkus', 'Spring Boot', 'Spring WebFlux', 'Flask', 'Fastify', 'Echo'] },
  { category: { en: 'Cloud & Infra', es: 'Cloud e Infra' }, items: ['Azure', 'Azure AI Foundry', 'AWS', 'Docker', 'Kubernetes', 'DAPR'] },
  { category: { en: 'Databases', es: 'Bases de Datos' }, items: ['PostgreSQL', 'Oracle', 'SQL Server', 'Redis'] },
  { category: { en: 'DevOps', es: 'DevOps' }, items: ['CI/CD', 'Jenkins', 'Bitbucket Pipelines', 'Nexus'] },
  { category: { en: 'Frontend', es: 'Frontend' }, items: ['React', 'Tailwind CSS'] },
]

export const certificates: { en: string; es: string }[] = [
  { en: 'AWS Certified Cloud Practitioner', es: 'AWS Certified Cloud Practitioner' },
  { en: 'Microsoft Certified: Azure Fundamentals (2025)', es: 'Microsoft Certified: Azure Fundamentals (2025)' },
  {
    en: 'Data Science and Machine Learning: Making Data-Driven Decisions — MIT IDSS',
    es: 'Data Science and Machine Learning: Making Data-Driven Decisions — MIT IDSS',
  },
  { en: '2nd place — ScientOne Hackathon', es: '2do puesto — Hackathon ScientOne' },
]

export type Project = {
  name: string
  desc: { en: string; es: string }
  tech: string[]
  /** Display form, without the scheme, like `profile.github`. */
  repo: string
  /** Public URL of a running deployment, when there is one anyone can open. */
  live?: string
}

/** Newest and most representative first. Each entry is described from its own repository's README. */
export const projects: Project[] = [
  {
    name: 'comecuenta',
    desc: {
      en: 'Restaurant discounts for BCP and Scotiabank payroll accounts in Peru, showing the promos valid today with filters by bank, city, tier and minimum discount. A scraper collects the banks’ public promo feeds, and an MCP server makes the data available to AI assistants.',
      es: 'Descuentos en restaurantes para cuentas sueldo BCP y Scotiabank en Perú, mostrando las promos vigentes hoy con filtros por banco, ciudad, nivel y descuento mínimo. Un scraper recoge los feeds públicos de promociones de los bancos y un servidor MCP expone los datos a asistentes de IA.',
    },
    tech: ['TypeScript', 'Next.js', 'Node.js', 'MCP', 'Vitest'],
    repo: 'github.com/KKogaa/comecuenta',
    live: 'https://comecuenta.vercel.app',
  },
  {
    name: 'extracto',
    desc: {
      en: 'Distributed web scraping platform: a scheduler, a fetch API, Playwright spider workers and a storage service coordinated through a Redis job queue, normalizing products with price history and real-estate listings into MongoDB.',
      es: 'Plataforma distribuida de web scraping: un scheduler, una API de fetch, workers con Playwright y un servicio de almacenamiento coordinados por una cola en Redis, que normaliza productos con historial de precios y avisos inmobiliarios en MongoDB.',
    },
    tech: ['TypeScript', 'Playwright', 'BullMQ', 'Redis', 'MongoDB', 'Docker', 'Kubernetes'],
    repo: 'github.com/KKogaa/extracto',
  },
  {
    name: 'inquilink',
    desc: {
      en: 'Rent and tenant payment tracking for apartment buildings in Peru, handling several buildings at once, each with its own tenant roster.',
      es: 'Control de alquileres y pagos de inquilinos para departamentos en Perú, con varios edificios a la vez y un padrón de inquilinos por edificio.',
    },
    tech: ['Next.js', 'TypeScript', 'Prisma', 'Turso', 'Clerk', 'Zod', 'Vitest'],
    repo: 'github.com/KKogaa/inquilink',
  },
  {
    name: 'toktop',
    desc: {
      en: 'Like top, but for coding-agent tokens: a terminal dashboard and CLI for Claude Code, Antigravity and OpenCode usage, with tokens per model and time window, estimated cost, cache efficiency and quota headroom.',
      es: 'Como top, pero para los tokens de agentes de código: dashboard de terminal y CLI para el uso de Claude Code, Antigravity y OpenCode, con tokens por modelo y ventana de tiempo, costo estimado, eficiencia de caché y cuota disponible.',
    },
    tech: ['Rust', 'TUI', 'CLI'],
    repo: 'github.com/KKogaa/toktop',
  },
  {
    name: 'rio',
    desc: {
      en: 'Local HTTP client for debugging and testing APIs straight from OpenAPI documents, with an interactive terminal UI and scriptable commands with JSON output.',
      es: 'Cliente HTTP local para depurar y probar APIs directamente desde documentos OpenAPI, con una interfaz de terminal interactiva y comandos automatizables con salida JSON.',
    },
    tech: ['Go', 'OpenAPI', 'TUI', 'CLI'],
    repo: 'github.com/KKogaa/rio',
  },
  {
    name: 'wits',
    desc: {
      en: 'Image search engine that finds images from a text or an image query: a Go search service, a Python service that turns images and text into vectors, and Elasticsearch, with MinIO for storage.',
      es: 'Motor de búsqueda de imágenes a partir de un texto o de otra imagen: un servicio de búsqueda en Go, un servicio en Python que convierte imágenes y texto en vectores, y Elasticsearch, con MinIO como almacenamiento.',
    },
    tech: ['Go', 'Python', 'FastAPI', 'Hugging Face', 'Elasticsearch', 'MinIO'],
    repo: 'github.com/KKogaa/wits',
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
