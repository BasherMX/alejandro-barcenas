# Arquitectura

```mermaid
flowchart TD
  Layout[BaseLayout] --> Page[index.astro]
  Page --> Navbar
  Page --> Sections[Secciones principales]
  Page --> Footer
  Data[site.ts] --> Page
  Data --> Footer
```

Astro genera HTML estático. El JavaScript se limita a navegación móvil y GSAP.

## Rutas
- `/`: página principal.
- `/sitemap.xml`: sitemap generado.
- `/robots.txt`: archivo público.
