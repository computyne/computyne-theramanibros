import { sections, faq } from '@/data/siteGuide.json';
import blogs from '@/data/blogIndex';
import { articleDetails } from './articleDetails';
import { getAllCaseStudies } from './caseStudies';
import { SITE } from './blogSeo';
import { caseStudyEntries, websiteEntries } from './contentSitemaps';

const pages = new Map();
for (const [section, items] of Object.entries(sections)) {
  for (const [path, item] of Object.entries(items)) pages.set(path, { section, ...item });
}
for (const post of blogs) {
  const { title, description } = articleDetails(post);
  pages.set('/blog/' + post.slug, { section: 'Articles', title, description });
}
for (const study of getAllCaseStudies()) {
  pages.set('/case-studies/' + study.slug, {
    section: 'Case studies',
    title: study.meta.metaTitle || study.title,
    description: study.meta.metaDescription || study.brief || study.desc,
  });
}

const introduction = '> Computyne provides data collection, verification, validation and back-office services. Its team in Gandhinagar, India, reviews AI and OCR output through human-in-the-loop (HITL) workflows.';
const clean = value => String(value || '').replace(/\s+/g, ' ').trim();
const label = value => clean(value).replace(/\s*\|\s*Computyne$/i, '').replace(/([\\[\]])/g, '\\$1');

export function siteGuide({ full = false, studiesOnly = false } = {}) {
  const lines = studiesOnly
    ? ['# Computyne case studies', '', '> Published client projects and their reported outcomes.']
    : ['# Computyne', '', introduction, '', 'For project enquiries, contact info@computyne.com.'];
  const groups = new Map(Object.keys(sections).map(name => [name, []]));
  const entries = studiesOnly ? caseStudyEntries() : websiteEntries();
  const included = new Set();

  for (const { url } of entries) {
    const path = decodeURIComponent(new URL(url).pathname);
    included.add(path);
    // Newly added pages stay discoverable before an editor adds a custom summary.
    const item = pages.get(path) || {
      section: 'Additional pages',
      title: path.slice(1).replace(/[-/]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    };
    if (!groups.has(item.section)) groups.set(item.section, []);
    const summary = full || studiesOnly ? clean(item.description) : '';
    groups.get(item.section).push(`- [${label(item.title)}](${url})${summary ? ' ' + summary : ''}`);
  }

  for (const [heading, links] of groups) {
    if (links.length) lines.push('', '## ' + heading, '', ...links);
  }
  if (full) {
    lines.push('', '## Questions about human review and automation');
    for (const { question, answer, path } of faq) {
      if (included.has(path)) lines.push('', '### ' + question, '', answer, '', 'Source — ' + SITE + path);
    }
  }
  if (!studiesOnly) {
    const other = full ? '[Concise site guide](' + SITE + '/llms.txt)' : '[Page summaries and answers](' + SITE + '/llms-full.txt)';
    lines.push('', '## Optional', '', '- ' + other,
      `- [Case study summaries](${SITE}/case-studies-llms.txt)`,
      `- [XML sitemap](${SITE}/sitemap.xml)`);
  }
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' },
  });
}
