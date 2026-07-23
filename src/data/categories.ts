import { photos, type Photo } from './images';
import type { IconName } from '../components/icons';

export interface Category {
  id: string;
  name: string;
  description: string;
  /**
   * Foto real de esa zona de la tienda.
   * `null` = todavía no hay foto: la tarjeta muestra un panel con icono en su
   * lugar (nunca una imagen de archivo ni un hueco roto).
   */
  photo: Photo | null;
  icon: IconName;
  /** Se muestra en la portada; el resto aparece al pulsar "Ver todas". */
  featured: boolean;
}

export const categories: Category[] = [
  {
    id: 'snacks',
    name: 'Snacks y aperitivos',
    description: 'Patatas, nachos, ganchitos, aperitivos y sabores para todos los gustos.',
    photo: photos.snacks,
    icon: 'snack',
    featured: true,
  },
  {
    id: 'bebidas-frias',
    name: 'Bebidas frías',
    description: 'Refrescos, agua, zumos, tés y bebidas listas para llevar.',
    photo: photos.bebidasFrias,
    icon: 'drink',
    featured: true,
  },
  {
    id: 'bebidas-energeticas',
    name: 'Bebidas energéticas',
    description: 'Una amplia selección de marcas, sabores y formatos.',
    photo: photos.bebidasEnergeticas,
    icon: 'energy',
    featured: true,
  },
  {
    id: 'golosinas',
    name: 'Golosinas',
    description: 'Chuches a granel, piruletas, caramelos y clásicos de siempre.',
    photo: photos.golosinas,
    icon: 'candy',
    featured: true,
  },
  {
    id: 'helados',
    name: 'Helados y congelados',
    description: 'Helados y productos fríos para cualquier momento del día.',
    photo: photos.helados,
    icon: 'icecream',
    featured: true,
  },
  {
    id: 'bazar',
    name: 'Bazar y accesorios',
    description: 'Cables, cargadores, auriculares, pilas y artículos útiles.',
    photo: photos.bazar,
    icon: 'plug',
    featured: true,
  },
  {
    id: 'hogar',
    name: 'Hogar y menaje',
    description: 'Recipientes, utensilios y productos prácticos para el hogar.',
    // TODO: falta la fotografía de esta zona (IMG_20260723_200503.jpg no está
    // en el proyecto). Añádela a src/assets/images/, impórtala en
    // src/data/images.ts y sustituye este `null` por la foto.
    photo: null,
    icon: 'home',
    featured: false,
  },
  {
    id: 'alimentacion',
    name: 'Alimentación diaria',
    description: 'Bebidas, conservas, snacks y productos básicos para el día a día.',
    photo: photos.pasilloAlimentacion,
    icon: 'basket',
    featured: false,
  },
];

export const featuredCategories = categories.filter((c) => c.featured);
export const secondaryCategories = categories.filter((c) => !c.featured);

/** Nombres de categoría reutilizados en el JSON-LD y en la meta description. */
export const categoryNames = categories.map((c) => c.name);
