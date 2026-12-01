// Enlaces de WhatsApp con el número normalizado y un mensaje prellenado bien
// codificado (tildes, saltos de línea, signos), para que el mensaje llegue con contexto.
//
// Acepta VITE_WHATSAPP_NUMBER (recomendado, ej: 56912345678) o VITE_WHATSAPP_URL
// en cualquiera de estos formatos: https://wa.me/569..., https://api.whatsapp.com/send?phone=569...,
// +56 9 1234 5678 o 912345678.

const SITE = 'alvarovillalobos.cl'
const rawValue = (
  import.meta.env.VITE_WHATSAPP_NUMBER ||
  import.meta.env.VITE_WHATSAPP_URL ||
  ''
).trim()

function extractNumber(value) {
  if (!value) return null

  let candidate = value
  try {
    const url = new URL(value)
    candidate =
      url.searchParams.get('phone') ||
      url.pathname.split('/').filter(Boolean).pop() ||
      ''
  } catch {
    // No es una URL: se asume que es el número.
  }

  let digits = candidate.replace(/\D/g, '')
  if (digits.startsWith('00')) digits = digits.slice(2)
  // Celular chileno sin código de país (9 dígitos que empiezan con 9).
  if (digits.length === 9 && digits.startsWith('9')) digits = `56${digits}`

  return digits.length >= 10 && digits.length <= 15 ? digits : null
}

const number = extractNumber(rawValue)

export const isWhatsappEnabled = Boolean(number || rawValue.startsWith('http'))

if (import.meta.env.DEV && !isWhatsappEnabled) {
  console.warn(
    '[WhatsApp] Botones ocultos: define VITE_WHATSAPP_NUMBER=569XXXXXXXX en .env.local',
  )
}

export function whatsappLink(message) {
  if (number) {
    const text = message ? `?text=${encodeURIComponent(message)}` : ''
    return `https://wa.me/${number}${text}`
  }
  // Enlace que no permite extraer número (ej: wa.me/message/...): se usa tal cual.
  return rawValue.startsWith('http') ? rawValue : null
}

export function topicMessage(topic) {
  return topic
    ? `Hola Álvaro, vengo desde ${SITE}. Me interesa conversar sobre ${topic}.`
    : `Hola Álvaro, vengo desde ${SITE} y me gustaría conversar sobre un proyecto.`
}

export function formMessage({ name, company, types, budget, message }) {
  const lines = [`Hola Álvaro, te escribo desde ${SITE}.`, '', `*Nombre:* ${name}`]

  if (company) lines.push(`*Empresa:* ${company}`)
  if (types.length > 0) lines.push(`*Necesidad:* ${types.join(', ')}`)
  if (budget) lines.push(`*Presupuesto:* ${budget}`)
  lines.push('', '*Mensaje:*', message)

  return lines.join('\n')
}
