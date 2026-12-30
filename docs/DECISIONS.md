# Registro de decisiones

## 2026-12-29 - Astro como framework
- Contexto: proyecto nuevo sin configuración existente.
- Problema: seleccionar una base rápida, mantenible y orientada a SEO.
- Alternativas: Next.js, Astro y sitio estático.
- Decisión: Astro con renderizado estático.
- Justificación: HTML por defecto, JavaScript mínimo y buena base para SEO.
- Consecuencia: React no se incluye hasta que exista una interacción que lo justifique.

## 2026-12-29 - Marcadores visuales temporales
- Contexto: no hay fotografías oficiales ni mockups en el repositorio.
- Problema: evitar inventar identidad visual o atribuir imágenes no verificadas.
- Decisión: usar formas abstractas y etiquetas explícitas de "pendiente".
- Justificación: permite validar composición sin afirmar que el contenido ficticio es real.
- Consecuencia: reemplazar marcadores antes de publicar.

## 2026-12-29 - Rediseño visual alineado a mockups de referencia
- Contexto: el usuario proporcionó capturas de referencia con estética cívica moderna, tipografía manuscrita de acento, divisores ondulados, marcos fotográficos inclinados, bloque de causas, collage comunitario, franja de métricas, carrusel de noticias y banner CTA azul.
- Decisión: adoptar `Caveat` vía Google Fonts para acentos manuscritos, agregar tokens `--blue-soft` y `--muted`, reestructurar `Navbar.astro`, `Footer.astro` e `index.astro` manteniendo el contenido y métricas de ejemplo centralizados en `src/data/site.ts`.
- Consecuencia: reemplazar las métricas de ejemplo (`+5.6K`, `+50`), redes sociales y fotografías mockup por datos oficiales antes de publicar.

## 2026-12-29 - Animaciones por scroll inspiradas en sithec.com.mx con GSAP puro
- Contexto: el usuario solicitó replicar el estilo de deslizamientos y animaciones vinculadas al scroll de `sithec.com.mx` (donde conviven AOS para reveals direccionales y GSAP `ScrollTrigger` con `scrub: 0.8`).
- Decisión: implementar tanto los reveals direccionales con `stagger` como las líneas de tiempo continuas (`scrub: 0.8`) usando exclusivamente `gsap` y `ScrollTrigger` con `gsap.matchMedia()` (sin instalar `aos`), diferenciando desktop y móvil y respetando `prefers-reduced-motion`.
- Consecuencia: cero dependencias nuevas en `package.json` y transiciones móviles seguras sin scroll horizontal.
- Contexto: para revisar la composición visual en local se requirieron fotografías temporales en hero, retrato, galería, noticias y Open Graph.
- Problema: las imágenes temporales no deben atribuir identidad falsa a Alejandro Bárcenas ni ocultar que son provisionales.
- Decisión: generar 7 imágenes mockup editoriales en `public/images/*.jpg` (arquitectura cívica, espacios comunitarios y silueta en contraluz), centralizar sus rutas y `alt` en `src/data/site.ts`, añadir etiquetas explícitas de "mockup temporal" y habilitar un `<dialog>` nativo como lightbox en la galería.
- Justificación: permite evaluar el sitio con acabado fotográfico real y galería interactiva sin dependencias externas ni afirmaciones biográficas.
- Consecuencia: sustituir los archivos en `public/images/` y sus descripciones en `src/data/site.ts` por material oficial aprobado antes de publicar.

## 2026-12-29 - Integridad editorial sobre contenido ficticio
- Contexto: la primera implementación contenía fechas y titulariales de ejemplo que podían interpretarse como noticias reales.
- Problema: publicar fechas, titulares o redes sin verificar transmitiría información falsa.
- Decisión: reemplazar fechas de 2024 por estados “Fecha por confirmar”, eliminar enlaces sociales ficticios y mantener las páginas de noticias como estructura verificable.
- Justificación: la web debe comunicar solo hechos aprobados y puede crecer sin perder la identidad visual.
- Consecuencia: las rutas de noticias existen, pero su contenido completo debe incorporarse antes de publicar.

## 2026-12-29 - Páginas reales de archivo y legal
- Contexto: el enlace “Ver todas las noticias” solo cambiaba visualmente una tarjeta.
- Problema: una acción de archivo debe llevar a contenido navegable y persistente.
- Decisión: crear `/noticias`, rutas dinámicas de publicaciones, `/privacidad`, `/terminos` y `/404`.
- Justificación: mejora navegación, indexación y preparación editorial.
- Consecuencia: privacidad y términos siguen marcados como pendientes hasta recibir textos legales oficiales.
