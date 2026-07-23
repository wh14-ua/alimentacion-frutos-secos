import type { APIRoute } from 'astro';
import { withBase } from '../lib/paths';
import { business } from '../data/business';

/**
 * Manifiesto generado en el build para que `start_url` y las rutas de los
 * iconos respeten BASE_PATH. Si fuese un archivo estático en public/, sus
 * rutas absolutas ("/favicon.svg") apuntarían fuera de la subcarpeta al
 * publicar en GitHub Pages.
 */
export const GET: APIRoute = () => {
  const manifest = {
    name: business.name,
    short_name: 'Frutos Secos',
    description:
      'Snacks, bebidas frías, golosinas, alimentación, helados y artículos de bazar en Alicante.',
    lang: 'es-ES',
    start_url: withBase('/'),
    scope: withBase('/'),
    display: 'browser',
    background_color: '#fdf8f0',
    theme_color: '#c0202a',
    icons: [
      { src: withBase('/favicon.svg'), sizes: 'any', type: 'image/svg+xml' },
      { src: withBase('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' },
      { src: withBase('/icon-512.png'), sizes: '512x512', type: 'image/png' },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
