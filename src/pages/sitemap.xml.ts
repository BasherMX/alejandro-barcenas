import { news } from '../data/site';

export async function GET() {
  const pages = [
    'https://bashermx.github.io/alejandro-barcenas/',
    'https://bashermx.github.io/alejandro-barcenas/noticias/',
    'https://bashermx.github.io/alejandro-barcenas/privacidad/',
    'https://bashermx.github.io/alejandro-barcenas/terminos/',
    ...news.map((item) => `https://bashermx.github.io/alejandro-barcenas/noticias/${item.slug}/`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((page) => `
  <url>
    <loc>${page}</loc>
    <changefreq>monthly</changefreq>
  </url>`).join('')}
</urlset>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
