# Joyas Neny - Web Oficial (v2.0.0) 💍✨

Plataforma oficial de **Joyas Neny**, joyería y relojería con más de 14 años de trayectoria en la ciudad de Talca y la Región del Maule. Este sitio web sirve como escaparate digital premium, galería interactiva de orfebrería fina, catálogo oficial de relojes Festina y plataforma directa de cotizaciones vía WhatsApp.

## 🚀 Changelog

### Versión 2.0.0 - Portada Cinema Festina, Galería de Orfebrería & Pop-up de Campaña
- **Reforma de Orfebrería & Joyas Únicas (`#joyeria`):**
  - Vitrina triple dinámica aleatoria con las fotografías de la colección `Modelo` (sin zoom).
  - Galería interactiva con **346 fotografías** optimizadas en `.webp` distribuidas en 7 categorías (`Cadenas`, `Argollas`, `Anillos Varios`, `Oro Italiano`, `Oro Blanco`, `Pulsera Dama`, `Estudio Clásico`).
  - Lightbox minimalista con efecto cristal esmerilado y botón directo de consulta por WhatsApp.
- **Rediseño Asimétrico de Portada Festina (`#relojeria`):**
  - Distribución editorial en dos niveles: narrativa relojera y acceso directo al catálogo junto a un reproductor secuencial automático con doble buffer para los **5 videos de la campaña Festina “My Time” (Gerard Butler & Martina Klein)** optimizados en `assets/videos/festina/` (`1280×720`, audio normalizado).
  - Control de sonido sincronizado entre clips, barra de progreso de 5 segmentos y muestrario aleatorio responsivo de 3 modelos Festina.
- **Pop-up de Campaña en Catálogo (`catalogo.html`):**
  - Apertura automática de banner modal con el afiche oficial convertido desde CMYK (perfil ICC) a `sRGB` WebP (`img/festina-mercurio-popup.webp`).
- **QA y Optimización:**
  - Suite automatizada de Playwright ampliada a **90 pruebas** en 6 dispositivos/navegadores (Desktop Chrome/Firefox/Safari, Mobile Chrome/Safari y Tablet).
  - Cache busting (`?v=5.5.0`) y encabezados de caché inmutable en `vercel.json` para `/img/`, `/css/`, `/js/` y `/assets/`.

### Versión 1.0.1 - Optimización SEO y Google Shopping
- **Estructura SEO Técnica:** Implementación de `sitemap.xml` con variantes de dominio y `robots.txt` para rastreo.
- **Microformatos:** Inyección dinámica de `Schema.org` (JSON-LD) para e-commerce. Los más de 160 relojes Festina ahora declaran metadatos estructurados de "Producto" (precio, marca, stock), haciéndolos elegibles para Google Shopping. 
- **Social Metadata:** Etiquetas *Open Graph* y *Twitter Cards* optimizadas para que al compartir por WhatsApp o redes sociales, el enlace se visualice con formato de tarjeta enriquecida.
- **Métricas:** Configuración inicial del bloque de Google Analytics (GA4).
- **Página de Error:** Nueva vista personalizada de `404.html` para enlaces rotos.

### Versión 1.0.0 - Lanzamiento a Producción

El sitio ha salido de su fase beta y está completamente certificado y auditado. Las últimas novedades de la **versión 1.0.0** incluyen:

- **Catálogo Dinámico e Interactivo**: Integración de filtrado de productos por precio y popularidad.
- **Integración fluida con WhatsApp Business**:
  - Los formularios detectan automáticamente si la consulta es de Relojes o Argollas.
  - Generación inteligente de mensajes contextualizados con el modelo y cotización directa.
  - Todos los botones apuntan al número oficial en producción (`+56 9 9623 4090`).
- **Accesibilidad y SEO mejorados**: Landmarks (`<main>`, `<h1>`), `aria-labels` en todos los enlaces no textuales y mejora del contraste.
- **Auditoría Superada**: Sistema automatizado con `@playwright/test` validando *Performance*, *Accesibilidad (Axe Core)*, integridad de *imágenes y enlaces*, y validación visual multi-dispositivo sin errores.

## 🛠️ Stack Tecnológico

- **Estructura**: HTML5 Semántico (`index.html`, `catalogo.html`, `404.html`)
- **Estilos**: Tailwind CSS (CDN) + CSS custom (`css/style.css`)
- **Interactividad y Animación**: Vanilla JavaScript (`js/main.js`, `js/catalogo.js`, `js/joyas-data.js`, `js/relojes-data.js`) + Anime.js
- **Multimedia**: Activos optimizados en WebP y MP4 (H.264 + AAC)
- **Testing (QA)**: Playwright (90 tests multi-dispositivo en Desktop, Mobile y Tablet) + Axe Core Accessibility

## 📁 Estructura del Proyecto

- `index.html`: Landing principal (Hero, Nosotros, Joyería, Portada Cinema Festina, Servicios, Testimonios y Contacto).
- `catalogo.html`: Catálogo completo de 89 relojes Festina con filtros, búsqueda, ordenamiento, ficha modal y pop-up de campaña.
- `css/style.css`: Sistema visual, estilos de vitrinas, lightbox, reproductor cinema y pop-up.
- `js/`: Datos (`joyas-data.js`, `relojes-data.js`) y lógica interactiva (`main.js`, `catalogo.js`).
- `img/` & `assets/videos/festina/`: Fotografías optimizadas en WebP y videos normalizados de campaña.
- `tests/auditoria.spec.ts`: Auditoría automatizada de consola, tiempos de carga, enlaces, accesibilidad, responsive y capturas visuales.

## 📦 Uso en Desarrollo

Para ejecutar este proyecto en tu entorno local:

1. Clona el repositorio:
   ```bash
   git clone git@github.com:sxmenotes/NENYJOYAS.git
   ```
2. Instala las dependencias (Playwright y testing tools):
   ```bash
   npm install
   ```
3. Ejecuta el servidor local:
   ```bash
   npx serve .
   ```

### 🧪 Tests
Para ejecutar la suite completa de auditoría (90 pruebas en 6 navegadores/dispositivos):
```bash
npx playwright test
```
Para actualizar los snapshots visuales tras cambios de diseño intencionales:
```bash
npx playwright test --update-snapshots
```

## 🔐 Licencia y Derechos
© 2026 Joyas Neny. Todos los derechos reservados.
Desarrollado para potenciar el comercio de joyería en la ciudad de Talca.
