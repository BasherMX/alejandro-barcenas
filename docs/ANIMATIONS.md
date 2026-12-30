# Animaciones

GSAP y ScrollTrigger se registran en `src/pages/index.astro` usando `gsap.matchMedia()` para diferenciar escritorio, móvil y accesibilidad.

## Entrada inicial (Hero)
- Trazos azules (`.hero-strokes span`): `scaleY: 0 -> 1` con stagger `0.08 s`.
- Titular `h1` y acento manuscrito `.hero-script`: desplazamiento vertical `34 px` / `18 px`, `power3.out`.
- Intro, botones y flecha móvil: `20 px` con stagger `0.1 s`.

## Deslizamientos direccionales por sección (ScrollTrigger `once: true`)
- Columnas de texto (`.about-copy`, `.causes-copy`, `.community-copy`, `.work-copy`, `.news-copy`): `stagger: 0.08 s` en sus hijos (`x: -32 px` en escritorio; `y: 22 px` en móvil para evitar desbordamiento horizontal).
- Bloques visuales derechos (`.about-visual`, `.causes-visual`, `.work-visual`, `.news-feature`): `x: 34 px` en escritorio; `y: 24 px` en móvil.
- Íconos de causas (`.cause-item`): cascada `stagger: 0.1 s`, `y: 18 px`, `scale: 0.96 -> 1`.
- Collage comunitario (`.collage-card`): cascada `stagger: 0.12 s`, `y: 28 px` preservando su rotación final.
- Rayos azules (`.burst-rays span`): `scaleY: 0 -> 1` con `back.out(1.6)`.

## Scroll continuo (`scrub: 0.8`)
- Parallax del hero (`.hero-photo`): `yPercent` `9%` en escritorio y `5%` en móvil.
- Profundidad en marcos fotográficos (`.tilted-frame`, `.work-frame`) en escritorio: `y: -14 px -> 14 px`.
- Vuelo del avión de papel en Banner CTA (`.cta-plane-trail`): desplazamiento diagonal con `autoAlpha` y rotación suave al cruzar el viewport.
- Silueta de la catedral (`.cta-cathedral-wrap`): `y: 24 px -> 0`.
- Barra superior de progreso (`#scroll-progress`): `scaleX` vinculado al scroll total.

## Accesibilidad
Cuando `prefers-reduced-motion: reduce` está activo, `gsap.matchMedia()` no registra ninguna animación de entrada ni parallax.

## Componentes interactivos
- El menú móvil acepta Escape y devuelve el foco al botón.
- El lightbox acepta Escape, cierre por botón o backdrop y devuelve el foco al elemento que lo abrió.
- Los dots de noticias usan `aria-pressed` y actualizan el título enlazado.
