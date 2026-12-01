// Todo el contenido del sitio vive acá, en español e inglés.
// Para editar textos, proyectos o experiencia, alcanza con tocar este archivo.

export type Lang = 'es' | 'en';
type L = Record<Lang, string>;

export const profile = {
  name: 'Guido Alvarez Varone',
  fullName: 'Guido Martín Alvarez Varone',
  email: 'alvarez.g.m.v@gmail.com',
  location: { es: 'Buenos Aires, Argentina', en: 'Buenos Aires, Argentina' } as L,
  github: 'https://github.com/gvarone',
  linkedin: 'https://www.linkedin.com/in/guido-martin-alvarez-varone-a0170a141/',
  role: { es: 'Desarrollador Back-End', en: 'Back-End Developer' } as L,
  stackLine: 'Python · Java · PostgreSQL · APIs REST',
  available: true,
  cv: {
    es: '/cv/CV-Guido-Alvarez-ES.pdf',
    en: '/cv/CV-Guido-Alvarez-EN.pdf',
  } as L,
  tagline: {
    es: 'Construyo APIs, servicios e integraciones entre sistemas. Más de 5 años trabajando con Python, FastAPI, Django y PostgreSQL, y sumando Java y Spring Boot.',
    en: 'I build APIs, services and system integrations. 5+ years working with Python, FastAPI, Django and PostgreSQL, now adding Java and Spring Boot.',
  } as L,
  about: {
    es: [
      'Soy desarrollador back-end semi-senior. Empecé en sistemas y soporte técnico, y desde 2021 trabajo como desarrollador: integraciones entre plataformas como Zoho y aplicaciones externas, middleware y microservicios en Python con FastAPI sobre AWS, y en mi último rol el servicio Centrality para la distribución de agua, gas y electricidad, con PostgreSQL y QGIS.',
      'Me interesa el software bien hecho: código tipado y testeado, decisiones de seguridad pensadas desde el principio y bases de datos que protegen la integridad de los datos por sí mismas. Estudio la Tecnicatura Superior en Informática Aplicada (INSPT-UTN), donde sumé Java y Spring Boot.',
      'Busco un puesto como desarrollador back-end en Python o Java, o en integración de sistemas, en Argentina o remoto.',
    ],
    en: [
      "I'm a semi-senior back-end developer. I started out in IT systems and technical support, and I've worked as a developer since 2021: integrations between platforms like Zoho and external applications, Python middleware and microservices with FastAPI on AWS, and, in my latest role, the Centrality service for water, gas and electricity distribution, built on PostgreSQL and QGIS.",
      'I care about well-built software: typed and tested code, security decisions made from day one, and databases that enforce data integrity on their own. I am studying for an Associate Degree in Applied Computer Science (INSPT-UTN), where I added Java and Spring Boot to my stack.',
      "I'm looking for a back-end role in Python or Java, or in systems integration, in Argentina or remote.",
    ],
  } as Record<Lang, string[]>,
};

export interface Project {
  name: string;
  featured?: boolean;
  context: L;
  summary: L;
  highlights: Record<Lang, string[]>;
  stack: string[];
  links: { label: L; href: string }[];
  status?: L;
}

export const projects: Project[] = [
  {
    name: 'Bibliotek',
    featured: true,
    context: { es: 'Proyecto personal', en: 'Personal project' },
    status: { es: 'En desarrollo', en: 'In progress' },
    summary: {
      es: 'API para llevar un diario de lecturas: registrar libros, calificarlos, escribir reseñas y seguir lo que leen otros usuarios. Inspirada en Letterboxd, pero para libros.',
      en: 'API for a reading diary: log books, rate them, write reviews and follow what other users read. Inspired by Letterboxd, but for books.',
    },
    highlights: {
      es: [
        'Autenticación con access token JWT y refresh token rotativo con detección de robo de sesión.',
        'Registro con verificación por email que no revela qué cuentas existen; contraseñas con Argon2id.',
        'Límite de intentos con ventana deslizante guardado en PostgreSQL, sin depender de Redis.',
        'Integración con Open Library: importación bajo demanda, validación con Pydantic e INSERT … ON CONFLICT ante requests simultáneos.',
        'mypy --strict, Ruff con reglas de seguridad, migraciones con Alembic y tests sin red (httpx.MockTransport).',
      ],
      en: [
        'JWT access tokens plus rotating refresh tokens with session-theft detection.',
        'Email-verified sign-up that never reveals which accounts exist; Argon2id password hashing.',
        'Sliding-window rate limiting stored in PostgreSQL, with no Redis dependency.',
        'Open Library integration: on-demand import, Pydantic validation and INSERT … ON CONFLICT for concurrent requests.',
        'mypy --strict, Ruff with security rules, Alembic migrations and network-free tests (httpx.MockTransport).',
      ],
    },
    stack: ['Python 3.14', 'FastAPI', 'SQLAlchemy 2', 'PostgreSQL', 'Alembic', 'pytest', 'Docker'],
    links: [{ label: { es: 'Código', en: 'Code' }, href: 'https://github.com/gvarone/Bibliotek' }],
  },
  {
    name: 'Columbia Viajes',
    context: { es: 'Trabajo grupal · INSPT-UTN', en: 'Team project · INSPT-UTN' },
    summary: {
      es: 'Sistema para una agencia de viajes: sucursales, vuelos, hoteles, paquetes y reservas. El backend es una API REST en Spring Boot; mi parte fue el frontend web, escrito completamente en Java con Vaadin.',
      en: 'Management system for a travel agency: branches, flights, hotels, packages and bookings. The back end is a Spring Boot REST API; I built the web front end, written entirely in Java with Vaadin.',
    },
    highlights: {
      es: [
        'Login contra la API con JWT guardado en la sesión de Spring Security y control de acceso por rol.',
        'Capa de clientes HTTP con RestClient, un servicio por recurso y cierre de sesión automático ante un 401.',
        'Arquitectura en capas: vistas, acceso a la API, DTOs como records, seguridad y configuración.',
      ],
      en: [
        'Login against the API with the JWT stored in the Spring Security session and role-based access control.',
        'HTTP client layer built on RestClient, one service per resource, with automatic logout on 401.',
        'Layered architecture: views, API access, DTOs as records, security and configuration.',
      ],
    },
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'Vaadin', 'JWT', 'MySQL'],
    links: [
      { label: { es: 'Frontend', en: 'Front end' }, href: 'https://github.com/gvarone/Columbia_Viajes_Frontend' },
      { label: { es: 'Backend', en: 'Back end' }, href: 'https://github.com/gvarone/Columbia_Viajes_Backend' },
    ],
  },
  {
    name: 'Vivero',
    context: { es: 'Trabajo grupal · INSPT-UTN', en: 'Team project · INSPT-UTN' },
    summary: {
      es: 'Base de datos transaccional para un vivero: ventas, compras a proveedores y control de stock, con el modelado completo desde el diagrama entidad-relación hasta los scripts.',
      en: 'Transactional database for a plant nursery: sales, supplier purchases and stock control, fully modeled from the entity-relationship diagram to the scripts.',
    },
    highlights: {
      es: [
        'Modelo con supertipo y subtipos (producto → planta / insumo), restricciones CHECK y claves foráneas con nombre.',
        'Triggers para mantener stock y totales y validar reglas de negocio.',
        'Índices para reportes y un set de pruebas positivas y negativas.',
      ],
      en: [
        'Supertype/subtype model (product → plant / supply), CHECK constraints and named foreign keys.',
        'Triggers that maintain stock and totals and enforce business rules.',
        'Indexes for reporting and a suite of positive and negative tests.',
      ],
    },
    stack: ['MySQL 8', 'SQL', 'Triggers', 'Modelado de datos'],
    links: [{ label: { es: 'Código', en: 'Code' }, href: 'https://github.com/gvarone/Vivero-TP' }],
  },
];

export interface Job {
  company: string;
  role: L;
  period: L;
  description: L;
  tags?: string[];
}

export const experience: Job[] = [
  {
    company: 'Anachronics',
    role: { es: 'Desarrollador Back-End', en: 'Back-End Developer' },
    period: { es: 'Dic 2025 – Sep 2026', en: 'Dec 2025 – Sep 2026' },
    description: {
      es: 'Desarrollo y mantenimiento del servicio Centrality para la distribución de agua, gas y electricidad.',
      en: 'Development and maintenance of the Centrality service for water, gas and electricity distribution.',
    },
    tags: ['PostgreSQL', 'QGIS'],
  },
  {
    company: 'Roancom',
    role: { es: 'Desarrollador / Zoho Admin', en: 'Developer / Zoho Admin' },
    period: { es: 'Dic 2023 – Dic 2025', en: 'Dec 2023 – Dec 2025' },
    description: {
      es: 'Integraciones con servicios de terceros y funciones a medida en Deluge y JavaScript. Tableros, informes y consultas SQL en Zoho Analytics.',
      en: 'Third-party integrations and custom functions in Deluge and JavaScript. Dashboards, reports and SQL queries in Zoho Analytics.',
    },
    tags: ['Deluge', 'JavaScript', 'SQL', 'Zoho'],
  },
  {
    company: 'ConectApps',
    role: { es: 'Desarrollador Python / Deluge', en: 'Python / Deluge Developer' },
    period: { es: 'Sep 2022 – Dic 2023', en: 'Sep 2022 – Dec 2023' },
    description: {
      es: 'Integraciones entre Zoho y aplicaciones externas. Mantenimiento de middleware y microservicios en Python con FastAPI sobre AWS.',
      en: 'Integrations between Zoho and external applications. Maintenance of Python middleware and microservices built with FastAPI on AWS.',
    },
    tags: ['Python', 'FastAPI', 'AWS', 'Deluge'],
  },
  {
    company: 'Cloud Solutions LATAM',
    role: { es: 'Analista Implementador Semi-Senior', en: 'Semi-Senior Implementation Analyst' },
    period: { es: 'Ago 2021 – Sep 2022', en: 'Aug 2021 – Sep 2022' },
    description: {
      es: 'Implementación de soluciones del ecosistema Zoho para comercios. Funciones en Deluge que consumen APIs REST y consultas SQL en Zoho Analytics.',
      en: 'Implementation of Zoho ecosystem solutions for retail businesses. Deluge functions consuming REST APIs, and SQL queries in Zoho Analytics.',
    },
    tags: ['Deluge', 'REST APIs', 'SQL'],
  },
  {
    company: 'Le Pain Quotidien',
    role: { es: 'Analista en Sistemas', en: 'Systems Analyst' },
    period: { es: 'May 2019 – Ago 2021', en: 'May 2019 – Aug 2021' },
    description: {
      es: 'Bases de datos MySQL y administración de Oracle Simphony durante la instalación y el mantenimiento de 13 locales.',
      en: 'MySQL databases and Oracle Simphony administration across the rollout and maintenance of 13 locations.',
    },
    tags: ['MySQL', 'Oracle Simphony'],
  },
];

// Trabajos anteriores, mostrados en forma compacta.
export const earlierExperience: { company: string; role: L; period: string }[] = [
  { company: 'Atento', role: { es: 'Soporte técnico', en: 'Technical support' }, period: '2018 – 2019' },
  { company: 'Pronectis', role: { es: 'Armado y reparación de PCs, backups y servidores', en: 'PC assembly and repair, backups and servers' }, period: '2016' },
];

export const skills: { group: L; items: string[] }[] = [
  { group: { es: 'Lenguajes', en: 'Languages' }, items: ['Python', 'Java', 'SQL', 'JavaScript'] },
  { group: { es: 'Back-end', en: 'Back end' }, items: ['FastAPI', 'Django', 'Spring Boot', 'Spring Security', 'SQLAlchemy', 'Pydantic', 'JPA / Hibernate'] },
  { group: { es: 'Bases de datos', en: 'Databases' }, items: ['PostgreSQL', 'MySQL', 'Alembic', 'QGIS'] },
  { group: { es: 'Integraciones', en: 'Integrations' }, items: ['APIs REST', 'Zoho (CRM, Analytics, Deluge)', 'Postman'] },
  { group: { es: 'Herramientas', en: 'Tooling' }, items: ['Git', 'Docker', 'Linux', 'AWS', 'pytest', 'mypy', 'Ruff', 'Scrum'] },
];

export const education = [
  {
    title: { es: 'Tecnicatura Superior en Informática Aplicada', en: 'Associate Degree in Applied Computer Science' } as L,
    place: 'INSPT – Universidad Tecnológica Nacional',
    period: { es: '2019 – 2028 (egreso estimado)', en: '2019 – 2028 (expected)' } as L,
  },
  {
    title: { es: 'Técnico en Computación', en: 'Computer Technician Diploma' } as L,
    place: { es: 'Escuela Técnica N.º 24 D.E. 17', en: 'Technical School No. 24 D.E. 17' } as L,
    period: { es: '2010 – 2016', en: '2010 – 2016' } as L,
  },
];

export const certifications = [
  {
    title: 'Python and Django Full Stack Web Developer Bootcamp',
    issuer: 'Udemy · Jose Portilla',
    date: { es: 'Nov 2021 · 32 h', en: 'Nov 2021 · 32 h' } as L,
    pdf: '/certificados/udemy-python-django.pdf',
    verify: 'https://ude.my/UC-bf07cf84-8960-4bc8-a4ae-fcc627467ed2',
  },
];

export const languages = [
  { name: { es: 'Español', en: 'Spanish' } as L, level: { es: 'Nativo', en: 'Native' } as L },
  { name: { es: 'Inglés', en: 'English' } as L, level: { es: 'Lectura y escritura avanzadas, oral intermedio', en: 'Advanced reading and writing, intermediate speaking' } as L },
];
