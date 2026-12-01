// src/components/Projects/Projects.jsx
import { projects } from '../../data/projects'

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="bg-white text-slate-950"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9b7a38]">
              Proyectos y experiencia
            </p>

            <h2
              id="projects-title"
              className="text-4xl font-bold leading-tight tracking-tight md:text-5xl"
            >
              Plataformas web, APIs y sistemas internos para instituciones.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              He participado en proyectos públicos e institucionales para la Pontificia
              Universidad Católica de Chile, además de sistemas internos para organismos
              del sector público.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-slate-600">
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

            <a
              href="/proyectos/"
              className="mt-8 inline-block border border-slate-950 px-6 py-3 font-semibold text-slate-950 transition hover:bg-slate-950 hover:text-white"
            >
              Ver todos los proyectos
            </a>
          </div>

          <ProjectList items={projects.slice(0, 3)} headingLevel="h3" />
        </div>
      </div>
    </section>
  )
}

export function ProjectList({ items = projects, headingLevel = 'h3' }) {
  const Heading = headingLevel

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((project, index) => (
        <article
          key={project.slug}
          id={project.slug}
          className="grid scroll-mt-24 gap-6 py-9 md:grid-cols-[90px_1fr] md:py-10"
        >
          <div>
            <span className="text-3xl font-bold text-[#c6a15b]">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9b7a38]">
                  {project.type}
                </p>

                <Heading className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
                  {project.title}
                </Heading>
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit border border-slate-950 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-950 hover:text-white"
                  aria-label={`Ver sitio ${project.title}`}
                >
                  Ver sitio
                </a>
              )}
            </div>

            <p className="mt-5 leading-relaxed text-slate-600">
              {project.description}
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="font-semibold text-slate-950">Resultado / aporte</p>
              <p className="mt-2 leading-relaxed text-slate-600">
                {project.impact}
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="border border-slate-200 bg-[#f7f5f0] px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  )
}
