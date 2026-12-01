// src/pages/ContactPage.jsx — /contacto/
import PageHero from '../components/PageHero/PageHero'
import Contact from '../components/Contact/Contact'

export default function ContactPage({ route }) {
  return (
    <>
      <PageHero
        breadcrumbs={route.breadcrumbs}
        eyebrow="Contacto"
        title="Cotiza tu proyecto de software"
        lead="Cuéntame qué necesitas por el formulario o escríbeme directamente por WhatsApp. Respondo personalmente para revisar tu necesidad y orientarte sobre los próximos pasos."
        primaryCta={{ label: 'Ir al formulario', href: '#contact' }}
      />

      <Contact />
    </>
  )
}
