import { abs } from '@/libs/caseStudySeo';
import { caseStudyEntries } from '@/libs/contentSitemaps';

export const dynamic = 'force-dynamic';

export default function sitemap() {
  return [{ url: abs('/case-studies') }, ...caseStudyEntries()];
}
