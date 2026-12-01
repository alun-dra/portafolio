// src/components/Faq/Faq.jsx
import { faqs } from '../../data/faq'

export default function Faq({
  items = faqs,
  title = 'Lo que suelen preguntar antes de empezar un proyecto.',
  lead = 'Respuestas directas sobre arquitectura de software, desarrollo web a medida, tecnologías y forma de trabajo.',
  className = 'bg-[#f7f5f0]',
}) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className={`${className} text-slate-950`}
    >
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9b7a38]">
              Preguntas frecuentes
            </p>

            <h2
              id="faq-title"
              className="text-4xl font-bold leading-tight tracking-tight md:text-5xl"
            >
              {title}
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">{lead}</p>
          </div>

          <div className="divide-y divide-slate-300 border-y border-slate-300">
            {items.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-xl font-bold tracking-tight md:text-2xl [&::-webkit-details-marker]:hidden">
                  <h3>{faq.question}</h3>
                  <span
                    className="mt-1 text-2xl leading-none text-[#9b7a38] transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>

                <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
