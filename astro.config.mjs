// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Dominio y subcarpeta desde los que se sirve la web.
 *
 * Los valores por defecto coinciden a propósito con los del despliegue
 * (.github/workflows/deploy.yml): así un `npm run build` local genera
 * EXACTAMENTE lo mismo que publica GitHub Actions, y cualquier fallo de rutas
 * se ve antes de subir nada.
 *
 * Para publicar en otro sitio, pasa las variables al compilar:
 *   SITE_URL=https://tudominio.es BASE_PATH=/ npm run build
 */
const SITE_URL = process.env.SITE_URL || 'https://wh14-ua.github.io';

/** "/" si la web cuelga de la raíz del dominio; "/mi-repo" en GitHub Pages. */
const BASE_PATH = process.env.BASE_PATH || '/alimentacion-frutos-secos';

// https://astro.build/config
export default defineConfig({
  // Sitio 100 % estático: sin adaptador, sin SSR y sin servidor Node en producción.
  output: 'static',
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Las páginas legales son plantillas pendientes de revisión y van con
      // `noindex`: no deben anunciarse en el sitemap.
      filter: (page) => !/\/(aviso-legal|privacidad)\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Solo se procesan las fotos locales de src/assets: los originales
    // permanecen intactos y las variantes se generan en el build.
    responsiveStyles: false,
  },
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
