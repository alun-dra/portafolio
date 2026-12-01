// src/pages/AboutPage.jsx — /sobre-mi/
import PageHero from '../components/PageHero/PageHero'
import Process from '../components/Process/Process'
import Contact from '../components/Contact/Contact'
import { projects } from '../data/projects'

const principles = [
  ['Primero el problema', 'No parto desde el código. Parto entendiendo el problema, diseñando la solución y construyendo una base técnica sólida.'],
  ['La arquitectura define el resultado', 'La tecnología es importante, pero elegir las herramientas correctas según el problema, el presupuesto y el equipo es lo que hace que un sistema sea estable y mantenible.'],
  ['Pensado para durar', 'Soluciones pensadas para crecer, operar y mantenerse en el tiempo, con documentación y acompañamiento después de la entrega.'],
]

export default function AboutPage({ route }) {
  return (
    <>
      <PageHero
        breadcrumbs={route.breadcrumbs}
        eyebrow="Sobre mí"
        title="Álvaro Villalobos, arquitecto de software y desarrollador full stack"
        lead="Diseño y desarrollo plataformas web, APIs, sistemas internos, automatizaciones e infraestructura para empresas e instituciones en Chile."
        primaryCta={{ label: 'Conversemos', href: '#contact' }}
      />

      <section aria-labelledby="bio-title" className="bg-white text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-24">
          <div>
            <h2 id="bio-title" className="text-3xl font-bold tracking-tight md:text-4xl">
              Mi trayectoria
            </h2>
            <div className="mt-6 grid gap-6 text-lg leading-relaxed text-slate-600">
              <p>
                Soy arquitecto de software y desarrollador full stack en Chile. Ayudo a
                empresas e instituciones que necesitan ordenar, escalar y
                profesionalizar su operación a través de sistemas bien diseñados.
              </p>
              <p>
                He trabajado en proyectos para la Pontificia Universidad Católica de
                Chile, como Ciencia Abierta UC y el ecosistema digital de Bibliotecas
                UC, y en sistemas internos para organismos públicos como la
                Superintendencia del Medio Ambiente, la Superintendencia de Salud y la
                Escuela Militar de Chile.
              </p>
              <p>
                Esa experiencia me ha permitido trabajar en todo el ciclo de vida de un
                sistema: entender el problema, diseñar la arquitectura, desarrollar el
                frontend y el backend, modelar los datos, automatizar los despliegues y
                mantener la solución en producción.
              </p>
            </div>
          </div>

          <div className="bg-[#f7f5f0] p-7">
            <h2 className="text-2xl font-bold tracking-tight">Instituciones y proyectos</h2>
            <ul className="mt-6 divide-y divide-slate-300 border-y border-slate-300">
              {projects.map((project) => (
                <li key={project.slug}>
                  <a
                    href={`/proyectos/#${project.slug}`}
                    className="flex items-center justify-between gap-4 py-4 font-semibold text-slate-800 transition hover:text-slate-950"
                  >
                    {project.title}
                    <span className="text-sm font-normal text-slate-500">{project.type}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="bg-[#f7f5f0] text-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-6 lg:py-24">
          <h2
            id="principles-title"
            className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            Cómo pienso el software
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map(([title, text]) => (
              <article key={title} className="border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Process />

      <Contact />
    </>
  )
}
