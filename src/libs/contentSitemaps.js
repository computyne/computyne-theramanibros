import blogs from '@/data/blogIndex';
import { BLOG, absolute, isoDate } from './blogSeo';
import { isoDate as articleDate } from './articleSeo';
import { getAllCaseStudies } from './caseStudies';
import { abs, caseUrl } from './caseStudySeo';
import redirects from '../../redirects';

const aliases = new Set(redirects.map(rule => rule.source.replace(/\/$/, '')));

function canonicalEntries(entries) {
  const seen = new Set();
  return entries.filter(({ url }) => {
    const path = new URL(url).pathname.replace(/\/$/, '') || '/';
    if (aliases.has(path) || seen.has(path)) return false;
    seen.add(path);
    return true;
  });
}

export function blogEntries() {
  return canonicalEntries(blogs.map(post => ({
    url: `${BLOG}/${encodeURIComponent(post.slug)}`,
    lastModified: articleDate(post.dateModified || post.date),
    images: [absolute(post.img || post.smallImg)].filter(Boolean),
  })));
}

export function caseStudyEntries() {
  return canonicalEntries(getAllCaseStudies().map(study => ({
    url: caseUrl(study.slug),
    lastModified: isoDate(study.dateModified || study.datePublished),
    images: study.banner ? [abs(study.banner)] : [],
  })));
}

export function websiteEntries() {
  // Next bundles the route names in production. Discover new local pages immediately in dev.
  const paths = process.env.NODE_ENV === 'development'
    ? require('./publicPagePaths.cjs')()
    : JSON.parse(process.env.COMPUTYNE_PAGE_PATHS);
  return canonicalEntries([
    ...paths.sort().map(path => ({ url: absolute(path) })),
    ...blogEntries(),
    ...caseStudyEntries(),
  ]);
}
