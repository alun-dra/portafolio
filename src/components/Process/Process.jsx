// src/components/Process/Process.jsx
import { processSteps } from '../../data/process'

export default function Process({ title = 'Cómo trabajo' }) {
  return (
    <section aria-labelledby="process-title" className="bg-[#111827] text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-6 lg:py-24">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#c6a15b]">
          Proceso
        </p>

        <h2
          id="process-title"
          className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl"
        >
          {title}
        </h2>

        <ol className="mt-12 grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map(([step, text], index) => (
            <li key={step} className="bg-[#111827] p-7">
              <span className="text-3xl font-bold text-[#c6a15b]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-xl font-bold">{step}</h3>
              <p className="mt-3 leading-relaxed text-slate-300">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
