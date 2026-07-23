# Frutos Secos · Alimentación · Bazar — Alicante

Web informativa (no es una tienda online) para un comercio local de Alicante.
Su único objetivo es que quien la encuentre **venga a la tienda, llame o escriba
por WhatsApp**.

Construida con **Astro + TypeScript + Tailwind CSS**. Sitio estático, sin
formularios, sin cookies propias y sin fuentes externas.

---

## 1. Instalar y ejecutar

Requisitos: **Node.js 18.20 o superior** (probado con Node 22) y npm.

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo → http://localhost:4321
npm run build      # comprobación de tipos + build de producción → dist/
npm run preview    # servir el build de dist/ para revisarlo en local
npm run check      # solo comprobación de tipos (astro check)
```

`npm run build` ejecuta `astro check` antes de compilar: si hay un error de
tipos, el build se detiene. Para compilar sin esa comprobación: `npm run build:fast`.

El resultado queda en `dist/`, listo para cualquier hosting estático.

---

## 2. Dónde se edita cada cosa

**Todos los datos del negocio están en un único archivo:**

### `src/data/business.ts`

| Dato | Campo | Estado |
|---|---|---|
| Nombre comercial | `business.name` | ✅ |
| Nombre para SEO | `business.seoName` | ✅ |
| Dirección | `business.address` | ✅ |
| Teléfono | `business.phone.display` y `.link` | ✅ |
| WhatsApp | `business.whatsapp.number` | ✅ (mismo número, editable aparte) |
| Mensaje previo de WhatsApp | `business.whatsapp.prefilledMessage` | ✅ |
| Horario | `business.openingHours` | ⚠️ **pendiente** |
| Correo electrónico | `business.email` | ⚠️ **pendiente** |
| Enlace de Google Business | `business.googleBusinessUrl` | ⚠️ **pendiente** |
| Enlace para dejar reseña | `business.googleReviewUrl` | ⚠️ **pendiente** |
| Redes sociales | `business.socialProfiles` | ⚠️ opcional |
| URL del dominio | `SITE_URL` | ⚠️ **cámbiala al publicar** |

Los enlaces de teléfono (`tel:`), WhatsApp (`wa.me`) y Google Maps se **generan
solos** a partir de esos campos. No hay ningún teléfono ni dirección escritos a
mano en los componentes.

### Cambiar el teléfono

```ts
phone: {
  display: '631 80 67 83',   // como se ve en pantalla
  link: '+34631806783',      // formato internacional para los enlaces tel:
},
```

### Cambiar el WhatsApp

Está separado del teléfono por si algún día se usa otro número:

```ts
whatsapp: {
  number: '34631806783',     // solo dígitos con prefijo, SIN el "+"
  prefilledMessage: 'Hola, quería consultar la disponibilidad de un producto.',
},
```

### Añadir el horario real

Mientras `openingHours` esté vacío, la web muestra
*«Consulta nuestro horario actualizado»*. En cuanto lo rellenes, aparece la
tabla de horarios en «La tienda», en «Ubicación» y en el pie:

```ts
openingHours: [
  { label: 'Lunes a viernes', value: '09:00 – 14:00 y 17:00 – 21:00' },
  { label: 'Sábado',          value: '09:30 – 14:00' },
  { label: 'Domingo',         value: 'Cerrado' },
],
```

### Añadir el enlace de Google Business

1. Entra en tu Perfil de Empresa de Google.
2. Copia el enlace del perfil y pégalo en `googleBusinessUrl`.
3. En «Pide reseñas» → «Copiar enlace», pega ese otro en `googleReviewUrl`.

Al rellenar `googleReviewUrl` aparece **automáticamente** el bloque que invita a
consultar las reseñas en Google. Mientras esté a `null` ese bloque no se muestra:
**no hay ni un solo testimonio inventado en la web**.

### Añadir el correo electrónico

Pon la dirección en `business.email`. Aparecerá sola en la sección de contacto,
en el pie y en el JSON-LD. Mientras sea `null` se oculta en los tres sitios.

---

## 3. Imágenes

Las fotografías originales están en **`src/assets/images/`**, con sus nombres
originales y **sin modificar**. Astro genera durante el build copias optimizadas
(AVIF/WebP en varios tamaños) y deja los archivos fuente intactos.

### Cambiar una foto

1. Copia la nueva imagen en `src/assets/images/`.
2. Actualiza el `import` correspondiente en **`src/data/images.ts`**.
3. Revisa su **texto alternativo** en ese mismo archivo (es lo que leen los
   buscadores y los lectores de pantalla).

Las categorías se configuran en **`src/data/categories.ts`**: nombre, texto,
icono y qué foto usa cada una.

### ⚠️ Foto pendiente

La categoría **«Hogar y menaje»** no tiene fotografía: el archivo
`IMG_20260723_200503.jpg` no estaba en el material entregado. Mientras falte, la
tarjeta muestra un panel limpio con un icono en lugar de una imagen rota.

Para añadirla:

1. Copia la foto en `src/assets/images/`.
2. Impórtala en `src/data/images.ts` y añádela al objeto `photos`.
3. En `src/data/categories.ts`, cambia `photo: null` por `photo: photos.hogar`
   en la categoría `hogar`.

`IMG_20260723_200239.jpg` tampoco estaba en el material, pero no se usa en
ningún sitio (era muy parecida a otras), así que no falta nada por su ausencia.

### Imagen social y favicon

- `public/og-image.jpg` — imagen para WhatsApp, Facebook y X. Es un recorte
  1200×630 de la foto real de la fachada.
- `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-512.png` —
  icono tipográfico simple (las iniciales «FS» sobre rojo). No imita ninguna marca.

---

## 4. Publicar

Es un sitio **100 % estático**: se compila a HTML, CSS e imágenes. No usa SSR,
no lleva adaptador y **no necesita ningún servidor Node en producción**. Se
sirve desde la raíz del dominio.

### Cloudflare Pages desde GitHub (recomendado)

**1. Sube el proyecto a GitHub**

```bash
git init
git add .
git commit -m "Primera versión de la web"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
git push -u origin main
```

**2. Conecta el repositorio en Cloudflare**

En el panel de Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**,
autoriza GitHub y elige el repositorio.

**3. Configura la compilación**

| Ajuste | Valor |
|---|---|
| Framework preset | `Astro` (o *None*, da igual) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(vacío)* |

**4. Variables de entorno** (Settings → Environment variables)

| Variable | Valor | Para qué |
|---|---|---|
| `SITE_URL` | `https://tudominio.es` | Canonical, Open Graph, sitemap y JSON-LD |
| `NODE_VERSION` | `22` | Solo si el build falla por versión de Node |

`SITE_URL` es lo único importante: sin ella se usa el valor por defecto de
`astro.config.mjs`. Ponla en cuanto sepas el dominio definitivo (puede ser el
`.pages.dev` que te asigna Cloudflare) y vuelve a desplegar.

**5. Save and Deploy**

A partir de ahí, **cada `git push` a `main` publica sola la web**. Los cambios
tardan un par de minutos.

**6. Dominio propio** (opcional pero recomendable)

En el proyecto de Pages: **Custom domains → Set up a domain**. Cloudflare
gestiona el certificado HTTPS. Para una tienda local, un dominio propio
(unos 10 €/año) posiciona mucho mejor que un `.pages.dev`. Recuerda actualizar
`SITE_URL` después.

> El archivo `public/_headers` ya configura la caché: las imágenes con hash en
> el nombre se cachean un año y el HTML se revalida siempre, para que un cambio
> se vea al instante.

### Otras opciones

- **Netlify / Vercel**: importar el repositorio; build `npm run build`, salida `dist`.
- **Hosting clásico (FTP, cPanel…)**: `npm run build` y sube **el contenido** de
  `dist/` a `public_html`. Nada más.

---

## 5. Qué falta por completar

| # | Pendiente | Dónde |
|---|---|---|
| 1 | **Horario real** de apertura | `src/data/business.ts` → `openingHours` |
| 2 | **Dominio definitivo** | Variable `SITE_URL` en Cloudflare Pages (o `astro.config.mjs`) |
| 3 | **Enlace de Google Business** y enlace de reseñas | `business.ts` |
| 4 | **Correo electrónico** (opcional) | `business.ts` → `email` |
| 5 | **Foto de «Hogar y menaje»** | ver apartado 3 |
| 6 | **Titular legal, NIF y proveedor de hosting** | `src/pages/aviso-legal.astro` y `src/pages/privacidad.astro` |

Los textos legales son **plantillas marcadas como pendientes de revisión**: los
huecos aparecen resaltados en la propia página entre corchetes. No se ha
inventado ningún NIF, razón social ni titular. **Conviene que los revise un
profesional antes de publicar.**

---

## 6. Estructura

```
src/
├── data/
│   ├── business.ts      ← TODOS los datos del negocio (editar aquí)
│   ├── categories.ts    ← categorías: nombre, texto, icono, foto
│   ├── images.ts        ← fotos + textos alternativos
│   └── navigation.ts    ← menús
├── components/
│   ├── Header.astro          ← cabecera fija + menú móvil
│   ├── Wordmark.astro        ← logotipo tipográfico
│   ├── Hero.astro            ← portada (foto distinta en móvil y escritorio)
│   ├── Benefits.astro        ← franja de ventajas
│   ├── CategoryGrid.astro    ← rejilla + "ver todas" (sin JavaScript)
│   ├── CategoryCard.astro
│   ├── VarietySection.astro  ← "Mucho más que una tienda de snacks"
│   ├── AboutSection.astro    ← "Tu tienda de confianza en Alicante"
│   ├── Gallery.astro         ← galería + ampliación de imagen
│   ├── LocationSection.astro ← fachada, datos y mapa diferido
│   ├── ContactActions.astro  ← llamar / WhatsApp / cómo llegar
│   ├── FinalCta.astro
│   ├── MobileActionBar.astro ← barra fija inferior en móvil
│   ├── Footer.astro
│   ├── Icon.astro            ← iconos SVG en línea (sin librerías)
│   └── SeoHead.astro         ← metadatos, Open Graph y JSON-LD
├── layouts/
│   ├── BaseLayout.astro
│   └── LegalLayout.astro
├── pages/
│   ├── index.astro
│   ├── aviso-legal.astro
│   ├── privacidad.astro
│   ├── robots.txt.ts    ← robots.txt generado con el dominio real
│   └── 404.astro
├── lib/paths.ts         ← rutas internas centralizadas
└── styles/global.css    ← colores, tipografía y botones

public/
├── _headers             ← caché para Cloudflare Pages
├── og-image.jpg         ← imagen al compartir en redes
└── favicon.*            ← iconos
```

---

## 7. Decisiones técnicas

- **Sin formulario de contacto.** No hay servidor que reciba los datos, así que
  un formulario solo daría la falsa impresión de que el mensaje llega. Se
  prioriza llamar, WhatsApp y Google Maps.
- **Sin carrito, registro ni pagos.** No es una tienda online.
- **Sin datos inventados.** Ni horarios, ni reseñas, ni contadores de clientes,
  ni coordenadas, ni años de experiencia.
- **Sin fuentes externas.** Se usa la tipografía del sistema: cero peticiones de
  red y cero desplazamiento del texto al cargar.
- **Sin librerías de iconos, animaciones ni carruseles.** Los iconos son SVG
  escritos a mano y las animaciones son una aparición suave con
  `IntersectionObserver`, desactivada si el sistema pide reducir el movimiento.
- **El mapa se carga solo al acercarse** a la sección de ubicación, para no
  penalizar la velocidad ni cargar cookies de Google en quien no llega ahí.
- **La ampliación de imágenes usa `<dialog>` nativo**, que ya trae cierre con
  Escape y bloqueo del foco sin añadir JavaScript de terceros.
- **Colores propios.** El rojo viene del rótulo real de la tienda; no se usan
  los colores de ninguna marca de las que se venden.
