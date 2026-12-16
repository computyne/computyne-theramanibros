import sitemap from '../blog/sitemap';

export const dynamic = 'force-dynamic';

// Preserve the old URL for crawlers already using it.
export function GET() {
  const entries = sitemap().map(({ url, lastModified }) => {
    const modified = lastModified ? `<lastmod>${lastModified}</lastmod>` : '';
    return `<url><loc>${url.replaceAll('&', '&amp;')}</loc>${modified}</url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
