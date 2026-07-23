/**
 * ---------------------------------------------------------------------------
 * RUTAS INTERNAS
 * ---------------------------------------------------------------------------
 * En GitHub Pages la web puede colgar de una subcarpeta
 * (https://usuario.github.io/mi-repo/) en vez de la raíz del dominio.
 *
 * `withBase()` antepone ese prefijo a cualquier ruta interna, para que los
 * enlaces funcionen igual en la raíz de un dominio propio que en una subcarpeta.
 * Nunca escribas un enlace interno "a pelo": pásalo siempre por aquí.
 * ---------------------------------------------------------------------------
 */

// Astro rellena BASE_URL a partir de `base` en astro.config.mjs ("/" o "/mi-repo").
const RAW_BASE = import.meta.env.BASE_URL || '/';

/** Prefijo sin barra final: "" en la raíz, "/mi-repo" en una subcarpeta. */
export const BASE_PREFIX = RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE;

/** withBase('/aviso-legal') → '/aviso-legal' o '/mi-repo/aviso-legal' */
export function withBase(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PREFIX}${clean}`;
}
