// src/components/Services/Services.jsx
import { servicePath, services } from '../../data/services'

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-white text-slate-950"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9b7a38]">
              Servicios
            </p>

            <h2
              id="services-title"
              className="text-4xl font-bold leading-tight tracking-tight md:text-5xl"
            >
              Soluciones tecnológicas para empresas que necesitan avanzar con claridad.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Como arquitecto de software y desarrollador full stack, ayudo a transformar
              necesidades de negocio en sistemas digitales bien diseñados, escalables y
              listos para producción.
            </p>

            <div className="mt-8 border-l-4 border-[#c6a15b] bg-[#f7f5f0] p-6">
              <p className="text-lg font-semibold leading-relaxed">
                No parto desde el código. Parto entendiendo el problema, diseñando la
                solución y construyendo una base técnica sólida.
              </p>
            </div>

            <a
              href="/servicios/"
              className="mt-8 inline-block border border-slate-950 px-6 py-3 font-semibold text-slate-950 transition hover:bg-slate-950 hover:text-white"
            >
              Ver todos los servicios
            </a>
          </div>

          <ServiceList />
        </div>
      </div>
    </section>
  )
}

export function ServiceList({ items = services }) {
  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((service, index) => (
        <article
          key={service.slug}
          className="grid gap-6 py-9 md:grid-cols-[90px_1fr] md:py-10"
        >
          <div>
            <span className="text-3xl font-bold text-[#c6a15b]">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
              <a href={servicePath(service)} className="transition hover:text-[#9b7a38]">
                {service.title}
              </a>
            </h3>

            <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
              {service.summary}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="border border-slate-200 bg-[#f7f5f0] px-4 py-3 text-sm font-medium text-slate-700"
                >
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={servicePath(service)}
              className="mt-6 inline-block text-sm font-semibold text-slate-950 underline decoration-[#c6a15b] decoration-2 underline-offset-4 transition hover:text-[#9b7a38]"
            >
              Conocer el servicio de {service.title.toLowerCase()} →
            </a>
          </div>
        </article>
      ))}
    </div>
  )
}
