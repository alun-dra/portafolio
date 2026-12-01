export const projects = [
  {
    slug: 'ciencia-abierta-uc',
    type: 'Proyecto público',
    title: 'Ciencia Abierta UC',
    description:
      'Plataforma pública de la Pontificia Universidad Católica de Chile orientada a visibilizar iniciativas, información y contenidos vinculados a ciencia abierta.',
    impact:
      'Participación en soluciones web institucionales con foco en arquitectura, desarrollo frontend/backend, mantenibilidad y experiencia de usuario.',
    technologies: ['React', 'Angular', 'Django REST Framework', 'PostgreSQL', 'Arquitectura web'],
    link: 'https://cienciaabierta.uc.cl/',
  },
  {
    slug: 'beta-bibliotecas-uc',
    type: 'Proyecto público',
    title: 'Beta Bibliotecas UC',
    description:
      'Proyecto web del ecosistema digital de Bibliotecas UC, enfocado en modernizar la experiencia de acceso a servicios, contenidos y recursos digitales.',
    impact:
      'Desarrollo de interfaces web responsivas, integración con servicios y trabajo sobre plataformas institucionales de alto uso.',
    technologies: ['Angular', 'Frontend', 'APIs', 'UX/UI', 'Servicios institucionales'],
    link: 'https://beta.bibliotecas.uc.cl/',
  },
  {
    slug: 'sistemas-internos-bibliotecas-uc',
    type: 'Sistemas institucionales',
    title: 'Sistemas internos Bibliotecas UC',
    description:
      'Desarrollo de soluciones internas para la Unidad de Bibliotecas de la Pontificia Universidad Católica de Chile, orientadas a procesos administrativos, académicos y operacionales.',
    impact:
      'Construcción de plataformas web, APIs, gestión de datos, despliegues, integración continua e infraestructura para entornos productivos.',
    technologies: ['Angular', 'Vue3', 'React', 'Next.js', 'Django REST Framework', 'Go', 'Laravel', 'Docker', 'GitLab CI/CD', 'Azure'],
    link: null,
  },
  {
    slug: 'superintendencia-medio-ambiente',
    type: 'Sector público',
    title: 'Superintendencia del Medio Ambiente',
    description:
      'Desarrollo full stack de soluciones web para sistemas institucionales, trabajando en frontend, backend e integración de datos.',
    impact:
      'Implementación de interfaces responsivas y servicios backend con foco en usabilidad, gestión de información y continuidad operacional.',
    technologies: ['Vue3', 'Nuxt', 'Python', 'Django REST Framework', 'Node.js', 'Express', 'Java', 'SQL Server'],
    link: null,
  },
  {
    slug: 'superintendencia-de-salud',
    type: 'Sector público',
    title: 'Superintendencia de Salud',
    description:
      'Desarrollo backend para sistemas internos, creación de APIs, gestión de bases de datos y automatización de flujos empresariales.',
    impact:
      'Implementación de servicios backend robustos y automatización de procesos mediante herramientas de workflow empresarial.',
    technologies: ['Python', 'Django REST Framework', 'PostgreSQL', 'Camunda'],
    link: null,
  },
  {
    slug: 'escuela-militar',
    type: 'Institución pública',
    title: 'Escuela Militar de Chile',
    description:
      'Desarrollo full stack de sistemas internos con frontend web, backend y manejo de datos institucionales.',
    impact:
      'Construcción de funcionalidades web, optimización de experiencia de usuario y desarrollo backend para gestión eficiente de información.',
    technologies: ['Vue3', 'PL/SQL', 'Oracle', 'PHP', 'CodeIgniter'],
    link: null,
  },
]

export function getProjects(slugs) {
  return slugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter(Boolean)
}
