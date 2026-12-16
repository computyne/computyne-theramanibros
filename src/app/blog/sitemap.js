import { BLOG } from '@/libs/blogSeo';
import { blogEntries } from '@/libs/contentSitemaps';

export const dynamic = 'force-dynamic';

export default function sitemap() {
  return [{ url: BLOG }, ...blogEntries()];
}
