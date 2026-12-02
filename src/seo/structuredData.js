// Datos estructurados (JSON-LD) de cada página. Se inyectan en <head> durante el prerender
// y ayudan a Google y a los motores de IA a entender quién eres y qué ofreces.
import { faqs } from '../data/faq'
import { serviceArticles } from '../data/serviceArticles'
import { servicePath, services } from '../data/services'

export const SITE_URL = 'https://alvarovillalobos.cl'

const absolute = (path) => `${SITE_URL}${path}`
const PERSON_ID = absolute('/#person')
const BUSINESS_ID = absolute('/#service')
const WEBSITE_ID = absolute('/#website')
const IMAGE = absolute('/og-image.jpg')

function getSameAs() {
  return [import.meta.env.VITE_LINKEDIN_URL, import.meta.env.VITE_GITHUB_URL].filter(Boolean)
}

function siteNodes() {
  const sameAs = getSameAs()

  return [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Álvaro Villalobos',
      url: absolute('/sobre-mi/'),
      image: IMAGE,
      jobTitle: 'Arquitecto de Software y Desarrollador Full Stack',
      description:
        'Arquitecto de software y desarrollador full stack en Chile. Diseña y desarrolla plataformas web, APIs, sistemas empresariales, chatbots y agentes de IA, automatización de procesos e infraestructura cloud.',
      address: { '@type': 'PostalAddress', addressCountry: 'CL' },
      knowsLanguage: ['es'],
      knowsAbout: [
        'Arquitectura de software',
        'Desarrollo web',
        'Desarrollo full stack',
        'APIs REST',
        'Automatización de procesos',
        'Inteligencia artificial',
        'Chatbots',
        'Agentes de IA',
        'n8n',
        'DevOps',
        'React',
        'Angular',
        'Vue',
        'TypeScript',
        'Python',
        'Django',
        'FastAPI',
        'Go',
        'Node.js',
        'PostgreSQL',
        'Docker',
        'Flutter',
      ],
      ...(sameAs.length > 0 && { sameAs }),
    },
    {
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: 'Álvaro Villalobos — Arquitectura de Software y Desarrollo Web',
      url: absolute('/'),
      image: IMAGE,
      description:
        'Arquitectura de software, desarrollo web a medida, APIs e integraciones, automatización de procesos, chatbots y agentes de IA, infraestructura y consultoría tecnológica para empresas e instituciones en Chile.',
      founder: { '@id': PERSON_ID },
      areaServed: { '@type': 'Country', name: 'Chile' },
      address: { '@type': 'PostalAddress', addressCountry: 'CL' },
      knowsLanguage: 'es',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios de desarrollo de software',
        itemListElement: services.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@id': absolute(`${servicePath(service)}#service`) },
        })),
      },
      ...(sameAs.length > 0 && { sameAs }),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: absolute('/'),
      name: 'Álvaro Villalobos',
      inLanguage: 'es-CL',
      publisher: { '@id': PERSON_ID },
    },
  ]
}

function faqNode(id, items) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function getStructuredData(route) {
  const url = absolute(route.path)
  const nodes = siteNodes()

  const page = {
    '@type': route.pageType,
    '@id': `${url}#webpage`,
    url,
    name: route.title,
    description: route.description,
    inLanguage: 'es-CL',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': route.service ? `${url}#service` : BUSINESS_ID },
    primaryImageOfPage: IMAGE,
    ...(route.pageType === 'ProfilePage' && { mainEntity: { '@id': PERSON_ID } }),
  }
  nodes.push(page)

  if (route.breadcrumbs.length > 0) {
    page.breadcrumb = { '@id': `${url}#breadcrumb` }
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [{ name: 'Inicio', path: '/' }, ...route.breadcrumbs].map(
        (crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: absolute(crumb.path),
        }),
      ),
    })
  }

  if (route.service) {
    const { service } = route
    nodes.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.title,
      serviceType: service.title,
      description: service.metaDescription,
      url,
      provider: { '@id': PERSON_ID },
      areaServed: { '@type': 'Country', name: 'Chile' },
    })
    const article = serviceArticles[service.slug]
    nodes.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: service.heading,
      description: service.metaDescription,
      image: IMAGE,
      inLanguage: 'es-CL',
      datePublished: article.published,
      dateModified: article.updated,
      author: { '@id': PERSON_ID },
      publisher: { '@id': PERSON_ID },
      mainEntityOfPage: { '@id': `${url}#webpage` },
      about: { '@id': `${url}#service` },
      articleSection: article.sections.map((section) => section.heading),
    })
    nodes.push(faqNode(`${url}#faq`, service.faqs))
  }

  if (route.path === '/') {
    nodes.push(faqNode(`${url}#faq`, faqs))
  }

  return { '@context': 'https://schema.org', '@graph': nodes }
}
