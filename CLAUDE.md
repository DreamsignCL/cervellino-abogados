# Cervellino & Asociados Abogados — sitio web

Contexto del proyecto para Claude y para cualquier desarrollador. Última actualización: 08-12-2026.

## Qué es
- Sitio del estudio jurídico **Cervellino & Asociados Abogados** (Giorgio Cervellino del Fierro), Badajoz 130, of. 703, Las Condes, Santiago.
- Dominio: https://cervellinoabogados.com — Hosting: DreamHost (Apache + PHP).
- Objetivo: captar consultas (WhatsApp, formulario, teléfono) para servicios legales en Chile y el extranjero (Italia, España, EE.UU., Brasil/Portugal). Hay campañas activas de Google Ads y Meta.
- La información de la web es la fuente oficial (datos de contacto, servicios). La ficha de Google está desactualizada (tema del cliente).

## Reglas de trabajo
- El código tiene deuda técnica: **no refactorizar la arquitectura** salvo que se pida.
- Cambios de SEO y contenido: solo los que pida el encargado de SEO. Textos legales (requisitos, plazos, normativa) los valida el estudio antes de publicar.
- Los archivos del working tree usan finales de línea CRLF: preservarlos al editar.
- No hacer commit ni publicar sin que se pida.

## Stack
- React 19 + Vite 6, `react-router-dom` 6 (BrowserRouter), Bootstrap 5 + SCSS, FontAwesome.
- `react-helmet` para title, meta tags y JSON-LD.
- **Pre-renderizado en el build** (desde 08-12-2026): cada ruta se entrega como HTML completo; React toma el control al cargar. Así buscadores, redes sociales y motores de IA leen el contenido sin ejecutar JavaScript.
- Formulario de contacto → `public/send_email.php` (PHPMailer, SMTP DreamHost). Depende de `vendor/`, que existe solo en el servidor (no está en el repo).

## Comandos
- `npm install` — la primera vez descarga puppeteer + Chrome (~150 MB), necesario para el build.
- `npm run dev` — desarrollo (sin pre-render, funciona como SPA normal).
- `npm run build` — `vite build` + `scripts/prerender.mjs`. Debe terminar con "Pre-renderizadas N páginas" y sin "Avisos".
- `npm run build:spa` — solo `vite build`, sin pre-render.
- `npm run lint` — ESLint.

## Build y publicación
- `dist/` resultante: `index.html` (inicio pre-renderizado), `<ruta>.html` por página, `app.html` (app sin contenido para rutas desconocidas), `.htaccess`, `assets/`, imágenes de `public/`.
- `scripts/prerender.mjs`: lee las rutas de `src/RoutesMap.jsx` (ignora las comentadas y `/redirect`), abre cada una en Chrome automático bloqueando GTM/Ads/Pixel, e inserta en la plantilla el contenido de `#root` y los tags de Helmet. Se detiene si una página no tiene H1/title o tiene errores JS; avisa si una ruta no tiene entrada en `src/seo/pages.js`.
- `public/.htaccess`: `/ruta/` → 301 a `/ruta`; `/ruta` → `ruta.html`; resto → `app.html`.
- Publicar = subir el **contenido** de `dist/` por FTP a la raíz del sitio:
  1. Respaldar antes lo que hay en el servidor (al menos `.htaccess` e `index.html`).
  2. Si el `.htaccess` del servidor tiene reglas propias (HTTPS, www…), copiarlas al inicio de `dist/.htaccess`.
  3. Subir también `.htaccess` (archivo oculto: activar "mostrar ocultos" en el cliente FTP).
  4. **No borrar `vendor/`** del servidor.
  5. Verificar: páginas principales, Ctrl+U muestra el texto, formulario de contacto, botón WhatsApp, vista previa al compartir en WhatsApp, Search Console (inspección de URL) y prueba de resultados enriquecidos.

## Estructura
```
index.html              plantilla + tracking (GA4 G-YDZV4B23NJ, GTM-WTXHPJ4G, Google Ads AW-18408799987 y AW-18412416594, Meta Pixel)
scripts/prerender.mjs   pre-renderizado post-build
public/.htaccess        enrutamiento de páginas pre-renderizadas
public/logo-cervellino-asociados.png   logo oficial (520×160) declarado en el schema
public/og-cervellino-asociados.jpg     imagen de vistas previas en redes (1200×630)
public/send_email.php   envío del formulario de contacto
src/main.jsx            entrada
src/App.jsx             layout: Header/Footer; en /ciudadania-italiana usa HeaderAdvisoryInItaly/FooterAdvisoryInItaly. Botón flotante de WhatsApp global.
src/RoutesMap.jsx       rutas + <Seo> + hook de conversión de Google Ads
src/seo/pages.js        metadatos SEO por ruta: title, description, keywords, path, schemaType, faqs, breadcrumb, noindex, image
src/seo/Seo.jsx         title, description, canonical, robots, Open Graph, Twitter y JSON-LD (LegalService con logo, alternateName, founder + LinkedIn, sameAs Instagram; WebPage; WebSite; FAQPage; BreadcrumbList)
src/pages/*.jsx         una página por ruta; el contenido está escrito directo en el JSX
src/assets/components/  Header, Footer, AccordionItem (FAQ), ContactForm, ImageSlider, VideoModal, botones WhatsApp
src/assets/img/         imágenes (importadas en cada página)
src/assets/scss/        estilos: abstracts (colores, breakpoints) / components / layouts (header, footer, pages)
```

## Cómo hacer cambios
- **Title / description / schema de una página:** entrada en `src/seo/pages.js` (la clave = ruta exacta). Si el title no incluye "Cervellino & Asociados Abogados", `Seo.jsx` se lo agrega al final.
- **Contenido visible (H1, textos, imágenes, alt):** `src/pages/<Componente>.jsx`.
- **FAQs:** en dos lugares que deben coincidir: `<AccordionItem>` en el JSX (visible) y `faqs` en `pages.js` (schema FAQPage).
- **Página nueva:** componente en `src/pages/`, `<Route>` en `RoutesMap.jsx`, entrada en `pages.js`, enlace en `servicesList` de `PracticeAreasPage.jsx` o `LegalSolutionsPage.jsx`. El pre-render la incluye sola.
- **Cambiar una URL:** `<Route>`, clave y `path` en `pages.js`, enlaces, y un 301 en `public/.htaccess`.
- **Migas de pan:** campo `breadcrumb` en `pages.js` + `<nav aria-label="Ruta de navegación">` en la página (ejemplo en `AdvisoryInItalyPage.jsx`).
- **Estilos:** SCSS en `src/assets/scss/`. `.single-page section.header h1` lleva `text-transform: uppercase` (los H1 se ven en mayúsculas aunque el texto no lo esté).
- **Datos de contacto:** `Seo.jsx` (schema), `Header.jsx`, `HeaderAdvisoryInItaly.jsx`, `Footer.jsx`, `FooterAdvisoryInItaly.jsx`, `ContactPage.jsx`.

## Rutas
| Ruta | Componente | Enlazada desde |
|---|---|---|
| `/` | HomePage | menú |
| `/quienes-somos` | LegalCounselPage | menú ("CEO/ Legal Counsel") |
| `/areas-de-practica` | PracticeAreasPage | menú |
| `/soluciones-legales` | LegalSolutionsPage | menú |
| `/contacto` | ContactPage | menú |
| `/derecho-internacional-privado-y-litigio-internacional` | InternationalLawPage | Áreas de práctica |
| `/comercio-internacional-internacionalizacion-contratos-internacionales-y-busqueda-de-inversiones` | InternationalCommercePage | Áreas de práctica |
| `/asesoria-corporativa` | CorporateAdvisoryPage | Áreas de práctica |
| `/asesoria-legal-en-derecho-inmobiliario-y-urbanistico` | RealEstatePage | Áreas de práctica |
| `/asesoria-derecho-minero` | MineAdvisoryPage | Áreas de práctica |
| `/ciudadania-italiana` | AdvisoryInItalyPage (landing con header/footer propios) | Áreas de práctica |
| `/derecho-internacional-privado-negocios-y-litigio-internacional` | InternationalPrivateLawPage | Soluciones legales |
| `/asesoria-laboral` | LaborLawConsultancyPage | Soluciones legales |
| `/tramites-por-herencia-sucesiones-testamentos-y-particiones` | InheritanceProceduresPage | Soluciones legales |
| `/interdiccion-por-demencias` | DementiaInterdictionPage | Soluciones legales |
| `/asesoria-legal-a-personas-mayores-y-familias` | LegalAdviceElderyPage | Soluciones legales |
| `/asesoria-en-espana` | SpainConsultingPage | Soluciones legales |
| `/asesoria-en-estados-unidos` | UsaConsultingPage | Soluciones legales |
| `/reconocimiento-de-ciudadania-italiana` | ItalianCitizenshipPage | Soluciones legales |
| `/asesoria-legal-en-brasil-y-portugal` | AdvisoryInBrasilPortugalPage | Soluciones legales |
| `/compliance-ley-proteccion-de-datos-personales` | PersonalDataProtectionPage | Soluciones legales |
| `/asuntos-legales-entre-chile-italia` | ChileAndItalyBusiness | Soluciones legales |
| `/copropiedad-inmobiliaria` | RealEstateOwnershipPage | sin enlace interno |
| `/compliance-3` | CompliancePage | sin enlace interno |
| `/redirect` | RedirectWhatsappPage (noindex, redirige a WhatsApp, no se pre-renderiza) | botón flotante |

Inactivas: `/asesoria-en-dubai` y `/asesoria-en-italia` (rutas comentadas), `EstatePlanningPage.jsx` (sin ruta).

## Historial de cambios relevantes
- **26-11-2026 — Tanda SEO 01 (página /ciudadania-italiana, informe del encargado de SEO del 22-11):** viewport sin bloqueo de zoom; nuevo title, description y H1; emojis y frases de urgencia eliminados; texto alineado a la izquierda en móvil; espacio inferior en el footer para el botón de WhatsApp; aviso legal; migas de pan en lugar de "Volver"; 3 enlaces internos; texto de la imagen principal pasado a HTML y alt corregidos; schema FAQPage sincronizado con las 11 FAQs visibles.
- **08-12-2026 — Legibilidad para buscadores, redes e IA:** pre-renderizado en el build; logo oficial e imagen de vistas previas; `alternateName`, `founder` (LinkedIn personal) y `sameAs` (Instagram de la empresa) en el schema; title y description provisionales para `/asesoria-legal-en-brasil-y-portugal`.

## Pendientes (dependen del encargado de SEO o del estudio)
- Validar title y description provisionales de `/asesoria-legal-en-brasil-y-portugal`.
- Textos que debe aprobar el estudio: bloque de respuesta rápida y 5 FAQs nuevas para /ciudadania-italiana (mencionan cambios normativos de 2025); proceso en 5 pasos con plazos; sección "Novedades 2025" con fuentes oficiales; vigencia de los avisos del slider (tasa consular de 250 €, plazo 2029).
- Prueba social y autoridad: cifras reales, reseñas, perfiles y credenciales de los abogados.
- Decidir: página principal entre `/ciudadania-italiana` y `/reconocimiento-de-ciudadania-italiana` (compiten por la misma búsqueda); quitar las líneas visibles "Keywords: …" de las FAQs de /ciudadania-italiana; dejar o no el sufijo del title (hoy ~85 caracteres en /ciudadania-italiana).
- Diseño: la tarjeta de ciudadanía dice "Ius Sanguilis" (debe ser "Ius Sanguinis").
- Medición: verificar el evento de clic en WhatsApp en GTM.
- Cliente: página de empresa en LinkedIn y ficha de Google con nombre, logo y teléfono correctos.

## Limitaciones y deuda técnica conocidas
- `AccordionItem` solo pone la respuesta en el HTML al abrir la pregunta: el texto de las FAQs no queda en el HTML pre-renderizado (sí en el schema).
- Rutas desconocidas → `app.html` con estado 200 (soft 404).
- No hay `sitemap.xml` ni `robots.txt` en el repo.
- ~19 páginas con imágenes `alt=""`; Inicio y Quiénes somos comparten H1.
- `public/send_email.php` tiene credenciales SMTP en texto plano (también en el historial de git): conviene moverlas fuera del código y cambiar la contraseña.
- Footer: el enlace de WhatsApp apunta al número fijo con el texto del celular.
- Conversión de Google Ads (`useGtagConversion`, `WhatsAppFloatButton`): usa el ID `AW-17293798618`, que no se carga en `index.html`, y lista rutas inexistentes o desactivadas.
- `gtag` se define 3 veces en `index.html`. README es la plantilla de Vite.
