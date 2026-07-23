import type { ImageMetadata } from 'astro';

/**
 * ---------------------------------------------------------------------------
 * FOTOGRAFÍAS REALES DE LA TIENDA
 * ---------------------------------------------------------------------------
 * Los originales viven en `src/assets/images/` y no se modifican nunca:
 * Astro genera copias optimizadas (AVIF/WebP en varios tamaños) durante el
 * build y deja intactos los archivos fuente.
 *
 * Para cambiar una foto: sustituye el archivo en `src/assets/images/`,
 * actualiza el `import` de abajo y revisa su texto alternativo.
 * ---------------------------------------------------------------------------
 */

import bebidasFrias from '../assets/images/IMG_20260723_200232.jpg';
import bebidasEnergeticas from '../assets/images/IMG_20260723_200249.jpg';
import pasilloTienda from '../assets/images/IMG_20260723_200326.jpg';
import pasilloAlimentacion from '../assets/images/IMG_20260723_200337.jpg';
import snacks from '../assets/images/IMG_20260723_200349.jpg';
import helados from '../assets/images/IMG_20260723_200355.jpg';
import golosinas from '../assets/images/IMG_20260723_200408.jpg';
import bazar from '../assets/images/IMG_20260723_200418.jpg';
import fachada from '../assets/images/IMG_20260723_201053.jpg';
import fachadaLateral from '../assets/images/IMG_20260723_201113.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
  /** object-position cuando el recorte necesita un punto focal concreto. */
  position?: string;
}

export const photos = {
  bebidasFrias: {
    src: bebidasFrias,
    alt: 'Neveras expositoras de la tienda llenas de refrescos, aguas y zumos fríos.',
    position: '50% 45%',
  },
  bebidasEnergeticas: {
    src: bebidasEnergeticas,
    alt: 'Expositores refrigerados con una amplia selección de bebidas energéticas de distintas marcas y sabores.',
    position: '50% 50%',
  },
  pasilloTienda: {
    src: pasilloTienda,
    alt: 'Pasillo interior de la tienda con arcón congelador, estanterías de bazar y productos de alimentación.',
    position: '50% 45%',
  },
  pasilloAlimentacion: {
    src: pasilloAlimentacion,
    alt: 'Pasillo de la tienda con estanterías de aperitivos, conservas y packs de agua embotellada.',
    position: '50% 50%',
  },
  snacks: {
    src: snacks,
    alt: 'Estanterías de snacks y aperitivos con bolsas de patatas, nachos y ganchitos señalizadas con sus precios.',
    position: '50% 40%',
  },
  helados: {
    src: helados,
    alt: 'Arcón congelador abierto con helados, conos, bombones y sándwiches helados ordenados por cestas.',
    position: '50% 50%',
  },
  golosinas: {
    src: golosinas,
    alt: 'Mostrador de golosinas a granel con cubetas de chuches, piruletas y caramelos de colores.',
    position: '50% 55%',
  },
  bazar: {
    src: bazar,
    alt: 'Panel de bazar con cables, cargadores, auriculares, pilas y pequeños accesorios para el móvil.',
    position: '50% 40%',
  },
  fachada: {
    src: fachada,
    alt: 'Fachada de la tienda en Alicante con el rótulo rojo de Frutos Secos, Alimentación y Bazar sobre el toldo.',
    position: '50% 50%',
  },
  fachadaLateral: {
    src: fachadaLateral,
    alt: 'Vista lateral de la calle con el rótulo de Frutos Secos, Alimentación y Bazar y palmeras en la acera.',
    position: '60% 50%',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/**
 * Galería de la sección "Así es la tienda".
 * Selección equilibrada: interior, producto y fachada.
 */
export const galleryPhotos: Photo[] = [
  photos.golosinas,
  photos.snacks,
  photos.bebidasFrias,
  photos.helados,
  photos.pasilloAlimentacion,
  photos.bazar,
  photos.bebidasEnergeticas,
  photos.pasilloTienda,
];
