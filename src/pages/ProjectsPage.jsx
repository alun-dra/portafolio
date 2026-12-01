// src/pages/ProjectsPage.jsx — /proyectos/
import PageHero from '../components/PageHero/PageHero'
import Contact from '../components/Contact/Contact'
import { ProjectList } from '../components/Projects/Projects'

export default function ProjectsPage({ route }) {
  return (
    <>
      <PageHero
        breadcrumbs={route.breadcrumbs}
        eyebrow="Proyectos y experiencia"
        title="Proyectos de desarrollo web, APIs y sistemas institucionales"
        lead="Experiencia en proyectos públicos e institucionales para la Pontificia Universidad Católica de Chile y en sistemas internos para organismos del sector público chileno."
        primaryCta={{ label: 'Conversar un proyecto', href: '#contact' }}
      />

      <section aria-label="Listado de proyectos" className="bg-white text-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-6 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                Experiencia real en sistemas que están en producción.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Por confidencialidad, varios sistemas no pueden mostrarse públicamente,
                pero reflejan experiencia real en desarrollo web, backend, arquitectura,
                datos, DevOps e infraestructura.
              </p>
              <div className="mt-8 border-l-4 border-[#c6a15b] bg-[#f7f5f0] p-6">
                <p className="text-lg font-semibold leading-relaxed">
                  Mi experiencia combina frontend, backend, bases de datos, integración
                  continua y despliegue en producción.
                </p>
              </div>
            </div>

            <ProjectList headingLevel="h2" />
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
