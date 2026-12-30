# Catálogo de componentes

## Navbar
- Responsabilidad: navegación fija y menú móvil.
- Ubicación: `src/components/Navbar.astro`.
- Props: ninguna.
- Comportamiento: transparente sobre hero; blanco con blur al hacer scroll.

## Footer
- Responsabilidad: identidad, navegación secundaria y contacto.
- Ubicación: `src/components/Footer.astro`.
- Props: ninguna.
- Fuente de datos: `src/data/site.ts`.

## BaseLayout
- Responsabilidad: metadatos, fuentes, canonical y estructura HTML.
- Ubicación: `src/layouts/BaseLayout.astro`.
- Props: `title`, `description`.

Antes de crear otro componente, buscar en este catálogo y reutilizar una responsabilidad existente.
