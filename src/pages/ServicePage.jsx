// src/pages/ServicePage.jsx — plantilla de /servicios/<slug>/
import PageHero from '../components/PageHero/PageHero'
import ServiceArticle from '../components/ServiceArticle/ServiceArticle'
import Faq from '../components/Faq/Faq'
import Contact from '../components/Contact/Contact'
import { ProjectList } from '../components/Projects/Projects'
import { getProjects } from '../data/projects'
import { serviceArticles } from '../data/serviceArticles'
import { servicePath, services } from '../data/services'

export default function ServicePage({ route }) {
  const { service } = route
  const relatedProjects = getProjects(service.relatedProjects)
  const otherServices = services.filter((item) => item.slug !== service.slug)

  return (
    <>
      <PageHero
        breadcrumbs={route.breadcrumbs}
        eyebrow={`Servicio · ${service.title}`}
        title={service.heading}
        lead={service.lead}
        whatsappTopic={service.topic}
      />

      <ServiceArticle service={service} article={serviceArticles[service.slug]} />

      <section aria-labelledby="includes-title" className="bg-[#f7f5f0] text-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-6 lg:py-24">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9b7a38]">
            Qué incluye
          </p>

          <h2
            id="includes-title"
            className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            Qué incluye el servicio de {service.title.toLowerCase()}
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.includes.map(([title, text]) => (
              <article
                key={title}
                className="border border-slate-200 bg-white p-7 shadow-sm"
              >
                <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 border-y border-slate-300 py-10">
            <h2 className="text-2xl font-bold tracking-tight">Tecnologías</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {service.technologies.map((technology) => (
                <li
                  key={technology}
                  className="border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section aria-labelledby="related-title" className="bg-white text-slate-950">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-6 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9b7a38]">
                  Experiencia relacionada
                </p>
                <h2
                  id="related-title"
                  className="text-4xl font-bold leading-tight tracking-tight md:text-5xl"
                >
                  Proyectos donde apliqué este servicio
                </h2>
                <a
                  href="/proyectos/"
                  className="mt-8 inline-block border border-slate-950 px-6 py-3 font-semibold text-slate-950 transition hover:bg-slate-950 hover:text-white"
                >
                  Ver todos los proyectos
                </a>
              </div>

              <ProjectList items={relatedProjects} />
            </div>
          </div>
        </section>
      )}

      <Faq
        items={service.faqs}
        title={`Preguntas sobre ${service.title.toLowerCase()}`}
        lead="Respuestas rápidas a las dudas más comunes sobre este servicio."
      />

      <section aria-labelledby="other-services-title" className="bg-white text-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-6">
          <h2 id="other-services-title" className="text-2xl font-bold tracking-tight">
            Otros servicios
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((item) => (
              <li key={item.slug}>
                <a
                  href={servicePath(item)}
                  className="block border border-slate-200 bg-[#f7f5f0] px-5 py-4 font-semibold text-slate-800 transition hover:border-slate-950 hover:text-slate-950"
                >
                  {item.title} →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact defaultTypes={[service.contactType]} whatsappTopic={service.topic} />
    </>
  )
}
