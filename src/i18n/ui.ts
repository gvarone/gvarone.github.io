import type { Lang } from '../data/content';

export const ui = {
  es: {
    metaTitle: 'Guido Alvarez Varone · Desarrollador Back-End',
    metaDescription:
      'Desarrollador back-end semi-senior en Python y Java. APIs, integraciones y bases de datos. Buenos Aires, Argentina.',
    nav: { about: 'Sobre mí', projects: 'Proyectos', experience: 'Experiencia', skills: 'Stack', contact: 'Contacto' },
    available: 'Disponible para nuevas oportunidades',
    downloadCv: 'Descargar CV',
    contactMe: 'Contactame',
    sections: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      experience: 'Experiencia',
      skills: 'Stack técnico',
      education: 'Formación',
      contact: 'Contacto',
    },
    featured: 'Destacado',
    earlier: 'Antes',
    certifications: 'Certificaciones',
    languages: 'Idiomas',
    viewCertificate: 'Ver certificado',
    verify: 'Verificar',
    contactText:
      '¿Tenés una posición abierta o un proyecto en mente? Escribime y te respondo a la brevedad.',
    copy: 'Copiar',
    copied: 'Copiado',
    switchLang: 'English',
    switchLangShort: 'EN',
    toggleTheme: 'Cambiar tema',
    skip: 'Saltar al contenido',
    footer: 'Hecho con Astro y Tailwind CSS.',
  },
  en: {
    metaTitle: 'Guido Alvarez Varone · Back-End Developer',
    metaDescription:
      'Semi-senior back-end developer working with Python and Java. APIs, integrations and databases. Buenos Aires, Argentina.',
    nav: { about: 'About', projects: 'Projects', experience: 'Experience', skills: 'Stack', contact: 'Contact' },
    available: 'Open to new opportunities',
    downloadCv: 'Download CV',
    contactMe: 'Get in touch',
    sections: {
      about: 'About me',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Tech stack',
      education: 'Education',
      contact: 'Contact',
    },
    featured: 'Featured',
    earlier: 'Earlier',
    certifications: 'Certifications',
    languages: 'Languages',
    viewCertificate: 'View certificate',
    verify: 'Verify',
    contactText: "Have an open position or a project in mind? Send me a message and I'll get back to you soon.",
    copy: 'Copy',
    copied: 'Copied',
    switchLang: 'Español',
    switchLangShort: 'ES',
    toggleTheme: 'Toggle theme',
    skip: 'Skip to content',
    footer: 'Built with Astro and Tailwind CSS.',
  },
} satisfies Record<Lang, unknown>;

export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
