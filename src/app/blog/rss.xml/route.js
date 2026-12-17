import { getBlogs } from "@/libs/articleContent";

import { SITE, BLOG, isoDate } from "@/libs/articleSeo";
const canonicalFor = slug => `${BLOG}/${slug}`;
export const dynamic = "force-static";
const esc = (s = "") => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = getBlogs()
    .map(
      (b) => `    <item>
      <title>${esc(b.title)}</title>
      <link>${canonicalFor(b.slug)}</link>
      <guid isPermaLink="true">${canonicalFor(b.slug)}</guid>
      ${isoDate(b.date) ? `<pubDate>${new Date(isoDate(b.date)).toUTCString()}</pubDate>` : ""}
      <category>${esc(b.category)}</category>
      <description>${esc(b.meta.metaDescription)}</description>
    </item>`
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Computyne Insights</title>
    <link>${SITE}/blog</link>
    <description>Data operations, AI and business process insights from Computyne.</description>
    <language>en</language>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
