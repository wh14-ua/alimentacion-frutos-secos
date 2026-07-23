// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * URL pública del sitio.
 * En Cloudflare Pages puedes sobrescribirla sin tocar el código creando la
 * variable de entorno SITE_URL en el panel del proyecto
 * (Settings → Environment variables), p. ej. https://tudominio.es
 */
const SITE_URL = process.env.SITE_URL || 'https://frutossecosalicante.es';

/**
 * Subcarpeta desde la que se sirve la web.
 * Cloudflare Pages sirve desde la raíz del dominio, así que se queda en "/".
 */
const BASE_PATH = process.env.BASE_PATH || '/';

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
