import { withBase } from '../lib/paths';

export interface NavItem {
  label: string;
  href: string;
}

/** Navegación principal (cabecera y menú móvil). */
export const mainNav: NavItem[] = [
  { label: 'Inicio', href: withBase('/#inicio') },
  { label: 'Categorías', href: withBase('/#categorias') },
  { label: 'La tienda', href: withBase('/#la-tienda') },
  { label: 'Ubicación', href: withBase('/#ubicacion') },
  { label: 'Contacto', href: withBase('/#contacto') },
];

/** Navegación secundaria del pie de página. */
export const footerNav: NavItem[] = [
  { label: 'Categorías', href: withBase('/#categorias') },
  { label: 'La tienda', href: withBase('/#la-tienda') },
  { label: 'Galería', href: withBase('/#galeria') },
  { label: 'Ubicación', href: withBase('/#ubicacion') },
  { label: 'Contacto', href: withBase('/#contacto') },
];

export const legalNav: NavItem[] = [
  { label: 'Aviso legal', href: withBase('/aviso-legal') },
  { label: 'Política de privacidad', href: withBase('/privacidad') },
];

/** Enlace a la portada. */
export const homeHref = withBase('/');
