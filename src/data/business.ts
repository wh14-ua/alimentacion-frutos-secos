/**
 * ---------------------------------------------------------------------------
 * DATOS DEL NEGOCIO — ARCHIVO ÚNICO DE EDICIÓN
 * ---------------------------------------------------------------------------
 * Todo lo editable de la web está aquí: teléfono, dirección, horario, enlaces.
 * No dupliques estos datos en ningún componente: impórtalos siempre desde aquí.
 *
 * Los campos marcados con "TODO" están pendientes de confirmar. Mientras valgan
 * `null`, la web oculta automáticamente el bloque correspondiente en lugar de
 * mostrar información inventada.
 * ---------------------------------------------------------------------------
 */

/**
 * Reserva por si `site` no estuviera definido en astro.config.mjs.
 * El dominio real se controla desde allí (variable SITE_URL); no hace falta
 * tocar esta constante.
 */
export const SITE_URL = 'https://wh14-ua.github.io';

export interface Address {
  street: string;
  postalCode: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
}

export interface OpeningHours {
  /** Etiqueta visible, p. ej. "Lunes a sábado" */
  label: string;
  /** Horario visible, p. ej. "09:00 – 21:30" */
  value: string;
}

export interface Business {
  name: string;
  seoName: string;
  shortName: string;
  tagline: string;
  address: Address;
  phone: {
    /** Formato para mostrar en pantalla */
    display: string;
    /** Formato E.164 para los enlaces tel: */
    link: string;
  };
  /** Por defecto usa el mismo número que el teléfono. Edítalo si cambia. */
  whatsapp: {
    /** Solo dígitos con prefijo internacional, sin "+" (formato wa.me) */
    number: string;
    /** Mensaje que se autocompleta al abrir el chat */
    prefilledMessage: string;
  };
  /** TODO: pendiente de confirmar. Mientras sea null no se muestra en la web. */
  email: string | null;
  /**
   * TODO: pendiente de confirmar el horario real.
   * Deja el array vacío para mostrar el aviso "Consulta nuestro horario
   * actualizado". En cuanto lo rellenes, la web mostrará la tabla de horarios.
   */
  openingHours: OpeningHours[];
  /** Texto que se muestra mientras `openingHours` esté vacío. */
  openingHoursFallback: string;
  /**
   * TODO: pega aquí el enlace exacto del perfil de Google Business
   * (Perfil de Empresa → Compartir). Mientras sea null se usa la búsqueda
   * genérica de Google Maps y no se muestra el bloque de reseñas.
   */
  googleBusinessUrl: string | null;
  /**
   * TODO: pega aquí el enlace directo para escribir una reseña
   * (Perfil de Empresa → Pide reseñas → Copiar enlace).
   * Mientras sea null, el bloque de reseñas permanece oculto.
   */
  googleReviewUrl: string | null;
  /**
   * TODO (opcional): perfiles sociales reales. Vacío = no se muestran
   * y no se declaran en el JSON-LD.
   */
  socialProfiles: { label: string; url: string }[];
}

export const business: Business = {
  name: 'Frutos Secos · Alimentación · Bazar',
  seoName: 'Frutos Secos Alimentación y Bazar en Alicante',
  shortName: 'Frutos Secos Alicante',
  tagline: 'Comercio local en Alicante',

  address: {
    street: 'Calle Catedrático Góngora',
    postalCode: '03012',
    city: 'Alicante',
    region: 'Alicante',
    country: 'España',
    countryCode: 'ES',
  },

  phone: {
    display: '631 80 67 83',
    link: '+34631806783',
  },

  whatsapp: {
    number: '34631806783',
    prefilledMessage: 'Hola, quería consultar la disponibilidad de un producto.',
  },

  email: null,

  openingHours: [],
  openingHoursFallback: 'Consulta nuestro horario actualizado',

  googleBusinessUrl: null,
  googleReviewUrl: null,

  socialProfiles: [],
};

/* -------------------------------------------------------------------------- */
/* Valores derivados — no hace falta editarlos                                 */
/* -------------------------------------------------------------------------- */

/** "Calle Catedrático Góngora, 03012 Alicante" */
export const addressLine = `${business.address.street}, ${business.address.postalCode} ${business.address.city}`;

/** Enlace de búsqueda en Google Maps a partir del nombre y la dirección. */
export const googleMapsUrl =
  business.googleBusinessUrl ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.name} ${addressLine}`,
  )}`;

/** Enlace de indicaciones "cómo llegar" (abre la navegación directamente). */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${business.name} ${addressLine}`,
)}`;

/** Src del mapa incrustado. No necesita API key. */
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  addressLine,
)}&hl=es&z=17&output=embed`;

export const telUrl = `tel:${business.phone.link}`;

export const whatsappUrl = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(
  business.whatsapp.prefilledMessage,
)}`;

/** true cuando el horario real ya está configurado. */
export const hasOpeningHours = business.openingHours.length > 0;
