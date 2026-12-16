import type { MetadataRoute } from 'next';
import { websiteEntries } from '@/libs/contentSitemaps';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  return websiteEntries();
}
