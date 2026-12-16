import { siteGuide } from '@/libs/siteGuide';

export const dynamic = 'force-dynamic';

export function GET() {
  return siteGuide({ studiesOnly: true });
}
