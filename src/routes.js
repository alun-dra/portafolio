// Mapa del sitio: cada ruta se prerenderiza como dist/<ruta>/index.html
// y se incluye en el sitemap. Para agregar una página, agrégala aquí.
import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import ServicePage from './pages/ServicePage'
import ProjectsPage from './pages/ProjectsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import { servicePath, services } from './data/services'

// Fecha de la última actualización relevante del contenido (sitemap <lastmod>).
export const CONTENT_UPDATED = '2026-12-01'

const servicesCrumb = { name: 'Servicios', path: '/servicios/' }

export const routes = [
  {
    path: '/',
    page: Home,
    pageType: 'WebPage',
    title: 'Álvaro Villalobos | Arquitecto de Software en Chile',
    description:
      'Arquitecto de software y desarrollador full stack en Chile. Desarrollo plataformas web, APIs, sistemas a medida, automatización de procesos e infraestructura cloud.',
    breadcrumbs: [],
  },
  {
    path: '/servicios/',
    page: ServicesPage,
    pageType: 'CollectionPage',
    title: 'Servicios de Desarrollo de Software en Chile | Álvaro Villalobos',
    description:
      'Arquitectura de software, desarrollo web a medida, APIs e integraciones, automatización de procesos, DevOps, apps móviles y consultoría tecnológica en Chile.',
    breadcrumbs: [servicesCrumb],
  },
  ...services.map((service) => ({
    path: servicePath(service),
    page: ServicePage,
    pageType: 'WebPage',
    title: service.metaTitle,
    description: service.metaDescription,
    breadcrumbs: [servicesCrumb, { name: service.title, path: servicePath(service) }],
    service,
    whatsappTopic: service.topic,
  })),
  {
    path: '/proyectos/',
    page: ProjectsPage,
    pageType: 'CollectionPage',
    title: 'Proyectos y Experiencia | Álvaro Villalobos',
    description:
      'Proyectos de desarrollo web, APIs y sistemas internos para la Pontificia Universidad Católica de Chile y organismos del sector público chileno.',
    breadcrumbs: [{ name: 'Proyectos', path: '/proyectos/' }],
  },
  {
    path: '/sobre-mi/',
    page: AboutPage,
    pageType: 'ProfilePage',
    title: 'Sobre mí | Álvaro Villalobos, Arquitecto de Software',
    description:
      'Conoce a Álvaro Villalobos, arquitecto de software y desarrollador full stack en Chile, con experiencia en proyectos UC y sistemas del sector público.',
    breadcrumbs: [{ name: 'Sobre mí', path: '/sobre-mi/' }],
  },
  {
    path: '/contacto/',
    page: ContactPage,
    pageType: 'ContactPage',
    title: 'Contacto y Cotización | Álvaro Villalobos',
    description:
      'Cotiza tu proyecto de software: plataformas web, APIs, automatización o infraestructura. Escríbeme por formulario o WhatsApp y respondo personalmente.',
    breadcrumbs: [{ name: 'Contacto', path: '/contacto/' }],
  },
]

export function normalizePath(pathname) {
  let path = pathname.replace(/index\.html$/, '')
  if (!path.startsWith('/')) path = `/${path}`
  if (!path.endsWith('/')) path = `${path}/`
  return path
}

export function findRoute(pathname) {
  const path = normalizePath(pathname)
  return routes.find((route) => route.path === path) ?? null
}
