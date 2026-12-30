# AGENTS.md

## Propósito
Sitio personal de Alejandro Bárcenas. No publicar contenido político o biográfico sin información pública, verificada y actualizada.

## Stack
- Astro
- TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger

## Reglas obligatorias
1. Leer este archivo antes de cualquier cambio.
2. Consultar la documentación específica antes de modificar el área.
3. No introducir colores arbitrarios si existe un token equivalente.
4. No duplicar componentes existentes.
5. Antes de crear un componente, revisar `docs/COMPONENTS.md`.
6. Antes de modificar animaciones, revisar `docs/ANIMATIONS.md`.
7. Antes de modificar estilos globales, revisar `docs/DESIGN.md`.
8. Documentar decisiones arquitectónicas en `docs/DECISIONS.md`.
9. Actualizar componentes, diseño, contenido, SEO y arquitectura cuando corresponda.
10. No agregar dependencias sin justificación.
11. No romper convenciones existentes por preferencias personales.
12. Ejecutar `npm run typecheck` y `npm run build` después de modificar el proyecto.
13. No declarar funcionalidades terminadas si no están implementadas.
14. No modificar información verificada sin justificación.

## Arquitectura
- `src/pages`: rutas.
- `src/layouts`: envoltorios compartidos.
- `src/components`: componentes reutilizables.
- `src/data`: contenido centralizado.
- `src/styles`: estilos globales.
- `public`: archivos públicos.
- `docs`: documentación permanente.

## Convenciones
- Componentes en PascalCase.
- TypeScript estricto.
- Diseño mobile-first.
- Reutilizar componentes y tokens.
- Toda imagen real debe tener alt significativo.
- Todo contenido público debe ser verificable.

## Comandos
- `npm run dev`
- `npm run typecheck`
- `npm run build`
- `npm run preview`
