// Punto de entrada para el prerender (scripts/prerender.js).
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { CONTENT_UPDATED, findRoute, routes } from './routes'
import { SITE_URL } from './seo/structuredData'
import { renderHead } from './seo/head'

export const paths = routes.map((route) => route.path)
export { CONTENT_UPDATED, SITE_URL }

export function render(path) {
  return {
    html: renderToString(
      <StrictMode>
        <App path={path} />
      </StrictMode>,
    ),
    head: renderHead(findRoute(path)),
  }
}
