# alvarovillalobos.cl

Portafolio profesional de Álvaro Villalobos — React 19 + Vite + Tailwind CSS 4, servido con Nginx en Docker (Railway + Cloudflare).

## Desarrollo

```bash
npm install
npm run dev
```

## Build

`npm run build` hace tres pasos:

1. `vite build`: bundle del cliente en `dist/`.
2. `vite build --ssr src/entry-server.jsx`: bundle para el servidor en `dist-ssr/`.
3. `node scripts/prerender.js`: genera un HTML por cada ruta de `src/routes.js` (`dist/<ruta>/index.html`) con su title, description, canonical y JSON-LD, y crea `dist/sitemap.xml`. Así Google y los crawlers de IA, que no ejecutan JavaScript, leen todo el contenido.

## Variables de entorno (build)

| Variable | Uso |
| --- | --- |
| `VITE_CONTACT_EMAIL` | Destino del formulario (FormSubmit) y enlace de correo |
| `VITE_LINKEDIN_URL` | Enlace de LinkedIn y `sameAs` en JSON-LD |
| `VITE_GITHUB_URL` | Enlace de GitHub y `sameAs` en JSON-LD |
| `VITE_WHATSAPP_NUMBER` | Número de WhatsApp con código de país, ej: `56912345678` (recomendado). También se acepta `VITE_WHATSAPP_URL` con un enlace wa.me |

## SEO

- Contenido SEO: `index.html` (meta tags), `src/seo/structuredData.js` (JSON-LD) y `src/data/faq.js` (FAQ visible + FAQPage).
- Páginas: `src/routes.js` (rutas y metadatos) y `src/data/services.js` (contenido de cada servicio).
- Archivos públicos: `public/robots.txt`, `public/llms.txt`, `public/og-image.jpg`. El sitemap se genera solo.
- Al cambiar contenido importante, actualiza `CONTENT_UPDATED` en `src/routes.js`.
