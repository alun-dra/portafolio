// src/components/WhatsAppButton/WhatsAppButton.jsx
import { FaWhatsapp } from 'react-icons/fa'
import { topicMessage, whatsappLink } from '../../lib/whatsapp'

export default function WhatsAppButton({ topic }) {
  const href = whatsappLink(topicMessage(topic))

  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp"
      title="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 hover:bg-[#1ebe5b]"
    >
      <FaWhatsapp size={30} aria-hidden="true" />
    </a>
  )
}
