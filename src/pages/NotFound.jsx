// src/pages/NotFound.jsx — solo se usa en desarrollo; en producción nginx sirve 404.html.
import PageHero from '../components/PageHero/PageHero'

export default function NotFound() {
  return (
    <PageHero
      title="Página no encontrada"
      lead="La dirección que buscas no existe o fue movida."
      primaryCta={{ label: 'Volver al inicio', href: '/' }}
    />
  )
}
