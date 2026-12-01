// src/components/Contact/Contact.jsx
import { useEffect, useRef, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { getSocialLinks } from '../../lib/socialLinks'
import {
  formMessage,
  isWhatsappEnabled,
  topicMessage,
  whatsappLink,
} from '../../lib/whatsapp'

const projectTypes = [
  'Plataforma web',
  'Sistema interno',
  'API / Integración',
  'Automatización',
  'IA / Chatbot',
  'Infraestructura',
  'App móvil',
  'Arquitectura',
  'Consultoría',
  'Soporte',
]

export default function Contact({ defaultTypes = [], whatsappTopic }) {
  const formRef = useRef(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTypes, setSelectedTypes] = useState(defaultTypes)
  const [isSending, setIsSending] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const email = import.meta.env.VITE_CONTACT_EMAIL
  const formAction = email ? `https://formsubmit.co/ajax/${email}` : '#'
  const socialLinks = getSocialLinks(topicMessage(whatsappTopic))

  // Envía lo escrito en el formulario como un mensaje de WhatsApp ordenado.
  const sendByWhatsapp = () => {
    const form = formRef.current
    const nameInput = form.elements.namedItem('Nombre')
    const messageInput = form.elements.namedItem('Mensaje')

    for (const input of [nameInput, messageInput]) {
      if (!input.value.trim()) {
        input.reportValidity()
        return
      }
    }

    const link = whatsappLink(
      formMessage({
        name: nameInput.value.trim(),
        company: form.elements.namedItem('Empresa u organización').value.trim(),
        types: selectedTypes,
        budget: form.elements.namedItem('Presupuesto estimado').value,
        message: messageInput.value.trim(),
      }),
    )

    window.open(link, '_blank', 'noopener,noreferrer')
  }

  const toggleProjectType = (type) => {
    setSelectedTypes((current) =>
      current.includes(type)
        ? current.filter((item) => item !== type)
        : [...current, type]
    )
  }

  useEffect(() => {
    if (!isModalOpen && !feedback) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false)
        setFeedback(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isModalOpen, feedback])

  const handleSubmit = async (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    if (!email) {
      setFeedback({
        type: 'error',
        title: 'Formulario no configurado',
        message: 'Falta configurar el correo profesional de destino.',
      })
      return
    }

    if (formData.get('_honey')) {
      return
    }

    selectedTypes.forEach((type) => {
      formData.append('Tipo de necesidad[]', type)
    })

    try {
      setIsSending(true)

      const response = await fetch(formAction, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      const data = await response.json()

      const wasSent =
        response.ok &&
        (data.success === true || data.success === 'true')

      if (!wasSent) {
        throw new Error(data.message || 'No se pudo enviar el formulario')
      }

      form.reset()
      setSelectedTypes([])

      setFeedback({
        type: 'success',
        title: 'Mensaje enviado correctamente',
        message:
          'Gracias por contactarme. Revisaré tu solicitud y responderé personalmente a la brevedad.',
      })
    } catch {
      setFeedback({
        type: 'error',
        title: 'No se pudo enviar el mensaje',
        message:
          'Inténtalo nuevamente o contáctame directamente por LinkedIn o WhatsApp.',
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-[#111827] text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:py-8">
        <div className="lg:max-w-xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#c6a15b]">
            Contacto
          </p>

          <h2
            id="contact-title"
            className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-[42px] xl:text-5xl"
          >
            Conversemos sobre la solución que tu organización necesita.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Cuéntame si necesitas desarrollar una plataforma web, automatizar
            procesos, construir una API, mejorar un sistema interno o definir
            una arquitectura técnica.
          </p>

          <div className="mt-5 bg-white/5 p-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#c6a15b]">
              Qué puedes esperar
            </p>

            <div className="mt-4 grid gap-2">
              {[
                ['01', 'Revisión inicial de tu necesidad'],
                ['02', 'Orientación técnica según el alcance'],
                ['03', 'Propuesta clara y aterrizada'],
                ['04', 'Comunicación directa conmigo'],
              ].map(([number, text]) => (
                <div
                  key={number}
                  className="flex gap-4 border-t border-white/10 pt-3 text-sm"
                >
                  <span className="font-bold text-[#c6a15b]">{number}</span>
                  <p className="text-slate-200">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-[#c6a15b]">
              Canales de contacto
            </p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((item) => {
                const isEmail = item.href.startsWith('mailto:')

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isEmail ? undefined : '_blank'}
                    rel={isEmail ? undefined : 'noreferrer'}
                    aria-label={item.label}
                    title={item.label}
                    className="group flex h-11 w-11 items-center justify-center border border-white/20 bg-white/5 text-white transition-all duration-200 hover:border-[#c6a15b] hover:bg-[#c6a15b] hover:text-slate-950"
                  >
                    <span className="transition-transform duration-200 group-hover:scale-110">
                      {item.icon}
                    </span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="bg-[#f7f5f0] p-5 text-slate-950 shadow-2xl"
        >
          <input
            type="hidden"
            name="_subject"
            value="Nuevo contacto desde alvarovillalobos.cl"
          />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />

          <input
            type="text"
            name="_honey"
            className="hidden"
            tabIndex="-1"
            autoComplete="off"
          />

          <div className="grid gap-3.5">
            <div className="grid gap-3.5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-bold">
                  Nombre
                </label>
                <input
                  id="name"
                  name="Nombre"
                  autoComplete="name"
                  type="text"
                  required
                  className="w-full border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-slate-950"
                />
              </div>

              <div>
                <label htmlFor="company" className="mb-1 block text-sm font-bold">
                  Empresa u organización
                </label>
                <input
                  id="company"
                  name="Empresa u organización"
                  autoComplete="organization"
                  type="text"
                  className="w-full border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-slate-950"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-bold">
                Correo electrónico
              </label>
              <input
                id="email"
                name="Correo electrónico"
                autoComplete="email"
                type="email"
                required
                className="w-full border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-slate-950"
              />
            </div>

            <div className="grid gap-3.5 md:grid-cols-2">
              <div>
                <p className="mb-1 block text-sm font-bold">
                  Tipo de necesidad
                </p>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="w-full border border-slate-300 bg-white px-4 py-2.5 text-left font-semibold text-slate-950 transition hover:border-slate-950"
                >
                  {selectedTypes.length > 0
                    ? `${selectedTypes.length} opción(es) seleccionada(s)`
                    : 'Seleccionar opciones'}
                </button>

                {selectedTypes.length > 0 && (
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {selectedTypes.join(', ')}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="budget" className="mb-1 block text-sm font-bold">
                  Presupuesto estimado
                </label>

                <select
                  id="budget"
                  name="Presupuesto estimado"
                  className="w-full border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-slate-950"
                >
                  <option value="">Prefiero conversarlo</option>
                  <option value="Menos de $500.000 CLP">Menos de $500.000 CLP</option>
                  <option value="$500.000 - $1.500.000 CLP">$500.000 - $1.500.000 CLP</option>
                  <option value="$1.500.000 - $3.000.000 CLP">$1.500.000 - $3.000.000 CLP</option>
                  <option value="Más de $3.000.000 CLP">Más de $3.000.000 CLP</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-bold">
                Describe brevemente el problema o la idea
              </label>
              <textarea
                id="message"
                name="Mensaje"
                required
                rows="3"
                placeholder="Ejemplo: Necesito automatizar un proceso interno, crear una plataforma web o integrar sistemas..."
                className="w-full resize-none border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-950"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <button
                type="submit"
                disabled={!email || isSending}
                className="bg-slate-950 px-7 py-3.5 font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {isSending ? 'Enviando mensaje...' : 'Enviar solicitud de diagnóstico'}
              </button>

              {isWhatsappEnabled && (
                <button
                  type="button"
                  onClick={sendByWhatsapp}
                  className="flex items-center justify-center gap-2 border border-[#1ebe5b] bg-white px-5 py-3.5 font-bold text-slate-950 transition hover:bg-[#25D366] hover:text-white"
                >
                  <FaWhatsapp size={20} aria-hidden="true" />
                  Enviar por WhatsApp
                </button>
              )}
            </div>

            <p className="text-sm leading-relaxed text-slate-500">
              Responderé personalmente para evaluar alcance y próximos pasos.
              {isWhatsappEnabled &&
                ' Por WhatsApp solo necesitas tu nombre y el mensaje.'}
            </p>
          </div>
        </form>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 px-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-types-title"
        >
          <div className="w-full max-w-xl bg-[#f7f5f0] p-6 text-slate-950 shadow-2xl">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9b7a38]">
                  Tipo de necesidad
                </p>
                <h3 id="project-types-title" className="mt-2 text-2xl font-bold">
                  Selecciona una o más opciones
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="border border-slate-950 px-3 py-1 font-bold"
                aria-label="Cerrar modal"
              >
                ×
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {projectTypes.map((type) => (
                <label
                  key={type}
                  className="flex cursor-pointer items-center gap-3 border border-slate-300 bg-white px-4 py-3 font-semibold"
                >
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() => toggleProjectType(type)}
                    className="h-4 w-4 accent-slate-950"
                  />
                  {type}
                </label>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedTypes([])}
                className="border border-slate-300 px-5 py-3 font-semibold"
              >
                Limpiar
              </button>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="bg-slate-950 px-5 py-3 font-semibold text-white"
              >
                Confirmar selección
              </button>
            </div>
          </div>
        </div>
      )}

      {feedback && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/70 px-5"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="feedback-title"
        >
          <div className="w-full max-w-md bg-[#f7f5f0] p-7 text-slate-950 shadow-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9b7a38]">
              {feedback.type === 'success' ? 'Solicitud enviada' : 'Aviso'}
            </p>

            <h3 id="feedback-title" className="mt-3 text-2xl font-bold">
              {feedback.title}
            </h3>

            <p className="mt-4 leading-relaxed text-slate-600">
              {feedback.message}
            </p>

            <button
              type="button"
              onClick={() => setFeedback(null)}
              autoFocus
              className="mt-6 w-full bg-slate-950 px-5 py-3 font-semibold text-white"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </section>
  )
}