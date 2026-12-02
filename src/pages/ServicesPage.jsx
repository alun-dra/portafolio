// src/pages/ServicesPage.jsx — /servicios/
import PageHero from '../components/PageHero/PageHero'
import Process from '../components/Process/Process'
import Contact from '../components/Contact/Contact'
import { ServiceList } from '../components/Services/Services'

export default function ServicesPage({ route }) {
  return (
    <>
      <PageHero
        breadcrumbs={route.breadcrumbs}
        eyebrow="Servicios"
        title="Servicios de desarrollo de software en Chile"
        lead="Arquitectura de software, desarrollo web a medida, APIs, automatización de procesos, inteligencia artificial, infraestructura, apps móviles y consultoría tecnológica para empresas e instituciones."
      />

      <section aria-labelledby="services-list-title" className="bg-white text-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-6 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2
                id="services-list-title"
                className="text-4xl font-bold leading-tight tracking-tight md:text-5xl"
              >
                Del diagnóstico a la producción, con una sola persona responsable.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Puedes contratar un servicio puntual —por ejemplo, solo la arquitectura
                o solo la infraestructura— o el desarrollo completo de tu sistema. En
                todos los casos trabajas directamente conmigo.
              </p>
            </div>

            <ServiceList />
          </div>
        </div>
      </section>

      <Process />

      <Contact />
    </>
  )
}
