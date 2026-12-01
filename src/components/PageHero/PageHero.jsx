// src/components/PageHero/PageHero.jsx
// Cabecera de las páginas interiores: migas de pan, H1 y llamados a la acción.
import { FaWhatsapp } from 'react-icons/fa'
import { topicMessage, whatsappLink } from '../../lib/whatsapp'

export default function PageHero({
  breadcrumbs = [],
  eyebrow,
  title,
  lead,
  whatsappTopic,
  primaryCta = { label: 'Cotizar proyecto', href: '#contact' },
}) {
  const whatsappHref = whatsappLink(topicMessage(whatsappTopic))

  return (
    <section className="bg-[#f7f5f0] pt-[73px] text-slate-950">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-6 lg:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Migas de pan" className="mb-8 text-sm text-slate-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <a href="/" className="transition hover:text-slate-950">
                  Inicio
                </a>
              </li>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1

                return (
                  <li key={crumb.path} className="flex items-center gap-2">
                    <span aria-hidden="true">/</span>
                    {isLast ? (
                      <span aria-current="page" className="font-semibold text-slate-700">
                        {crumb.name}
                      </span>
                    ) : (
                      <a href={crumb.path} className="transition hover:text-slate-950">
                        {crumb.name}
                      </a>
                    )}
                  </li>
                )
              })}
            </ol>
          </nav>
        )}

        <div className="max-w-4xl">
          {eyebrow && (
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9b7a38]">
              {eyebrow}
            </p>
          )}

          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl xl:text-6xl">
            {title}
          </h1>

          {lead && (
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 xl:text-xl">
              {lead}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {primaryCta && (
              <a
                href={primaryCta.href}
                className="bg-slate-950 px-7 py-4 text-center font-semibold text-white transition hover:bg-slate-800"
              >
                {primaryCta.label}
              </a>
            )}

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 border border-slate-300 px-7 py-4 font-semibold text-slate-950 transition hover:border-[#1ebe5b] hover:bg-white"
              >
                <FaWhatsapp size={20} className="text-[#1ebe5b]" aria-hidden="true" />
                Escribir por WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
