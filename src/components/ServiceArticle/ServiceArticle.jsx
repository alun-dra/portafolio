// src/components/ServiceArticle/ServiceArticle.jsx
// Contenido editorial de cada servicio, con índice lateral y autor visible.
import { formatDate, readingMinutes } from '../../data/serviceArticles'

export default function ServiceArticle({ service, article }) {
  const minutes = readingMinutes(article, service)

  return (
    <section className="bg-white text-slate-950">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-6 lg:grid-cols-[260px_1fr] lg:gap-20 lg:py-24">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav
            aria-label="En este artículo"
            className="border-l-4 border-[#c6a15b] bg-[#f7f5f0] p-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9b7a38]">
              En este artículo
            </p>
            <ol className="mt-4 grid gap-3 text-sm">
              {article.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="leading-snug text-slate-600 transition hover:text-slate-950"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="max-w-3xl">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-slate-200 pb-6 text-sm text-slate-500">
            <span>
              Por{' '}
              <a
                href="/sobre-mi/"
                rel="author"
                className="font-semibold text-slate-800 transition hover:text-slate-950"
              >
                Álvaro Villalobos
              </a>
              , arquitecto de software
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Actualizado el <time dateTime={article.updated}>{formatDate(article.updated)}</time>
            </span>
            <span aria-hidden="true">·</span>
            <span>{minutes} min de lectura</span>
          </p>

          {article.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="mt-12 first-of-type:mt-10"
            >
              <h2
                id={`${section.id}-title`}
                className="text-3xl font-bold leading-tight tracking-tight md:text-4xl"
              >
                {section.heading}
              </h2>

              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-lg leading-relaxed text-slate-700">
                  {paragraph}
                </p>
              ))}

              {(section.list || section.signals) && (
                <ul className="mt-6 grid gap-3">
                  {(section.list ?? service.signals).map((item) => (
                    <li key={item} className="flex gap-3 text-lg leading-relaxed text-slate-700">
                      <span className="font-bold text-[#9b7a38]" aria-hidden="true">
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {section.steps && (
                <ol className="mt-8 grid gap-4">
                  {section.steps.map(([title, text], index) => (
                    <li
                      key={title}
                      className="grid gap-4 border border-slate-200 bg-[#f7f5f0] p-6 sm:grid-cols-[56px_1fr]"
                    >
                      <span className="text-3xl font-bold text-[#c6a15b]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                        <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </article>
      </div>
    </section>
  )
}
