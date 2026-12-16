import JsonLd from '@/components/seo/JsonLd';
import Header from '@/components/layout/header/Header';
import Footer from '@/components/layout/footer/Footer';
import { questions } from './questions';
import { SITE } from '@/libs/blogSeo';

const title = 'AI Workflow Automation Tools & Integrations | Computyne';
const description = 'Explore the orchestration platforms, model interfaces and integration tools Computyne uses to build AI agents and automate business workflows.';
const url = SITE + '/automation-stack';

const image = SITE + '/service-images/ai-agents-workflow-automation-og.png';

export const metadata = {
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', siteName: 'Computyne', title, description, url, images: [image] },
};

export default function AutomationStackLayout({ children }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['WebPage', 'FAQPage'],
    image,
    mainEntity: questions.map(([name, text]) => ({
      '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
    })),
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Automation stack', item: url },
    ] },
    '@id': url,
    url,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', url: SITE, name: 'Computyne' },
  };
  return (
    <>
      <JsonLd schema={schema} />
      <Header />
      {children}
      <Footer />
    </>
  );
}
