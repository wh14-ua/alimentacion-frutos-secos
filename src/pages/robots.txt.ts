import type { APIRoute } from 'astro';
import { withBase } from '../lib/paths';

/**
 * robots.txt generado en el build para que la URL del sitemap siempre apunte
 * al dominio real (el de `site` en astro.config.mjs o el de la variable
 * SITE_URL). Así no hay que acordarse de editarlo al cambiar de dominio.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = site?.href.replace(/\/$/, '') ?? '';
  const sitemapUrl = `${origin}${withBase('/sitemap-index.xml')}`;

  const body = `User-agent: *
Allow: /

# Las páginas legales llevan la etiqueta "noindex" en su propio HTML.
# No se bloquean aquí a propósito: si se impidiera el rastreo, el buscador
# nunca llegaría a leer esa etiqueta.

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
