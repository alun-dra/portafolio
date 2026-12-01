import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { MdOutlineMail } from 'react-icons/md'
import { topicMessage, whatsappLink } from './whatsapp'

export function getSocialLinks(whatsappMessage = topicMessage()) {
  const email = import.meta.env.VITE_CONTACT_EMAIL

  return [
    {
      label: 'Correo profesional',
      href: email ? `mailto:${email}` : null,
      icon: <MdOutlineMail size={24} />,
    },
    {
      label: 'LinkedIn',
      href: import.meta.env.VITE_LINKEDIN_URL || null,
      icon: <FaLinkedinIn size={20} />,
    },
    {
      label: 'GitHub',
      href: import.meta.env.VITE_GITHUB_URL || null,
      icon: <FaGithub size={21} />,
    },
    {
      label: 'WhatsApp',
      href: whatsappLink(whatsappMessage),
      icon: <FaWhatsapp size={22} />,
    },
  ].filter((item) => item.href)
}
