# Portafolio · Jorge Leonardo Domínguez Cisneros

Portafolio web profesional individual: carta de presentación técnica para reclutadores y clientes.
Estudiante de Ingeniería en Informática (ITESI, Irapuato) enfocado en Backend, Full Stack e infraestructura TI.

> **Sitio publicado:** `https://lilgeo439-gif.github.io/Portafolio/` 
> **Repositorio:** `https://github.com/lilgeo439-gif/Portafolio`

## Capturas de pantalla

| Escritorio | Visor de proyecto | Móvil |
|---|---|---|
| ![Portada](docs/screenshots/desktop-hero.webp) | ![Visor](docs/screenshots/viewer.webp) | ![Móvil](docs/screenshots/mobile.webp) |

_Capturas tomadas del sitio publicado. Las imágenes de los proyectos son provisionales hasta incluir las capturas reales de cada app._

## Secciones

1. **Hero:** nombre, especialización, propuesta de valor en dos líneas, botón de descarga del CV (PDF), GitHub y contacto.
2. **Proyectos:** 4 tarjetas con captura, problema resuelto, stack en etiquetas, repositorio y demo (si aplica).
   Cada una abre un **visor de pantalla completa** con arquitectura, retos técnicos y métricas.
3. **Stack y habilidades:** clasificado por área (lenguajes, web y móvil, bases de datos, infraestructura, electrónica y audio, herramientas), sin barras de porcentaje.
4. **Trayectoria y formación:** ITESI, proyectos institucionales, liderazgo y servicio social.
5. **Contacto:** formulario con validación en el cliente y enlaces a GitHub, LinkedIn y correo.

Extra: **bilingüe ES/EN** (botón en la navegación, se recuerda la preferencia).

## Dirección de arte

Inspirada en el portafolio de Boneface (galería a pantalla completa sobre amarillo, flechas y cierre en rojo)
y en la web de Queens Of The Stone Age (negro y rojo, serif en cursiva, bloques de botón rojos, riel lateral con texto vertical).
La ilustración de portada es original, hecha en el mismo lenguaje de línea fina con trama.

## Tecnologías

- **HTML5 semántico** (`header`, `main`, `section`, `article`, `footer`, `dialog`).
- **CSS3** con variables, `clamp()` para tipografía fluida, Grid/Flexbox y `:has()`. Mobile-first.
- **JavaScript vanilla** (sin frameworks ni dependencias en producción), scripts clásicos con `defer`.
- **Imágenes WebP** con `srcset`/`sizes`, `loading="lazy"` y dimensiones explícitas (sin saltos de layout).
- Iconos SVG en un sprite inline. Tipografía del sistema (cero fuentes externas).
- `sharp` (solo desarrollo, en `_tools/`) para generar las imágenes WebP.

## Estructura de carpetas

```
portafolio/
├── index.html
├── assets/
│   ├── icons/            favicon.svg
│   └── img/              hero-art-*.webp
│       └── projects/     <proyecto>-800.webp / -1200.webp
├── css/
│   ├── base.css          tokens, reset, accesibilidad
│   ├── layout.css        cabecera, riel lateral, hero, secciones
│   └── components.css    botones, tarjetas, visor, formulario
├── js/
│   ├── core.js           estado de idioma y utilidades
│   ├── projects.js       datos de los proyectos (ES/EN)
│   ├── projects-view.js  render de tarjetas
│   ├── modal.js          visor <dialog> de detalle
│   ├── main.js           menú móvil y enlace activo
│   ├── contact.js        validación del formulario
│   └── i18n.js           cambio ES/EN
├── docs/                 CV_Jorge_Dominguez.pdf
└── _tools/               scripts de generación de imágenes (desarrollo)
```

## Accesibilidad y rendimiento

- Enlace "Saltar al contenido", foco visible, `aria-current` en el menú, `aria-live` en el formulario.
- El visor usa `<dialog>` nativo (trampa de foco y `Esc`), flechas ← → y enlace directo `#proyecto-<id>`.
- Respeta `prefers-reduced-motion`.
- Todas las imágenes con `alt`; imagen principal precargada; el resto con carga diferida.

## Ejecutar en local

No requiere compilación. Abre `index.html` o sirve la carpeta:

```bash
npx http-server . -p 8080
```

## Cómo agregar un proyecto

1. Coloca la captura como `assets/img/projects/<id>-800.webp` y `<id>-1200.webp`
   (`node _tools/make-images.js` genera las provisionales).
2. Añade un objeto en `js/projects.js` (título, problema, stack, repo, demo y detalle).

## Despliegue (GitHub Pages)

1. Crea el repositorio público y súbelo: `git remote add origin https://github.com/lilgeo439-gif/Portafolio.git` → `git push -u origin main`.
2. En _Settings → Pages_ elige la rama `main` y la carpeta `/ (root)`.

## Licencia

Contenido y código © 2026 Jorge Leonardo Domínguez Cisneros. La ilustración de portada es original.
