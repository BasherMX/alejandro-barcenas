export const site = {
  name: 'Alejandro Bárcenas',
  title: 'Alejandro Bárcenas | Sigamos construyendo juntos',
  description: 'Sitio personal de Alejandro Bárcenas. Cercanía, trabajo comunitario, causas y noticias.',
  url: 'https://bashermx.github.io/alejandro-barcenas',
  email: 'contacto@alejandrobarcenas.mx',
  ogImage: '/images/share-card.jpg',
};

export const media = {
  hero: {
    src: '/images/hero-photo.jpg',
    alt: 'Alejandro Bárcenas sonriendo en evento comunitario con chaleco azul',
  },
  portrait: {
    src: '/images/portrait-photo.jpg',
    alt: 'Retrato editorial de Alejandro Bárcenas en traje azul marino',
  },
  causes: {
    src: '/images/causes-photo.jpg',
    alt: 'Encuentro comunitario por más oportunidades',
  },
  work: {
    src: '/images/work-photo.jpg',
    alt: 'Alejandro Bárcenas dialogando con vecinos en evento comunitario',
  },
  cathedral: {
    src: '/images/cathedral-bg.jpg',
    alt: 'Catedral de Aguascalientes en tono azul',
  },
};

export const causes = [
  { icon: 'graduation', label: 'Educación de calidad' },
  { icon: 'trending', label: 'Más y mejores oportunidades' },
  { icon: 'shield', label: 'Seguridad y bienestar' },
  { icon: 'users', label: 'Desarrollo para todos' },
];

export const gallery = [
  {
    src: '/images/community-photo.jpg',
    alt: 'Encuentro y diálogo comunitario al aire libre',
    caption: 'Diálogo cercano en territorio',
  },
  {
    src: '/images/causes-photo.jpg',
    alt: 'Jornada comunitaria con vecinas y vecinos',
    caption: 'Sumando voluntades por la comunidad',
  },
  {
    src: '/images/work-photo.jpg',
    alt: 'Participación y escucha ciudadana',
    caption: 'Escuchando propuestas de primera mano',
  },
];

export const news = [
  {
    slug: 'actualizacion-comunitaria',
    title: 'Actualización comunitaria',
    date: 'Fecha por confirmar',
    category: 'Noticias',
    excerpt: 'Espacio preparado para compartir una actividad reciente de forma verificable.',
    image: '/images/causes-photo.jpg',
    alt: 'Fotografía editorial temporal de una jornada comunitaria',
  },
  {
    slug: 'encuentro-ciudadano',
    title: 'Encuentro ciudadano',
    date: 'Fecha por confirmar',
    category: 'Actividades',
    excerpt: 'Resumen disponible al contar con información oficial y comprobada.',
    image: '/images/community-photo.jpg',
    alt: 'Fotografía editorial temporal de un encuentro ciudadano',
  },
  {
    slug: 'dialogo-con-la-comunidad',
    title: 'Diálogo con la comunidad',
    date: 'Fecha por confirmar',
    category: 'Comunidad',
    excerpt: 'Espacio para comunicar conversaciones y actividades verificadas.',
    image: '/images/work-photo.jpg',
    alt: 'Fotografía editorial temporal de un diálogo comunitario',
  },
];

export const socialLinks: Array<{ name: 'Facebook' | 'Instagram' | 'YouTube' | 'TikTok'; href: string }> = [];
