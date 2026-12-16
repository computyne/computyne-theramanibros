import { indiaOffice } from '@/data/offices';
import profile from './companyProfile.json';

const base = 'https://www.computyne.com';
const url = base + '/about-us';
const title = 'About Computyne | BPO and Data Outsourcing Company';
const description = 'Meet Computyne, a BPO and data outsourcing company established in 2009. Explore our people, expertise, security approach and delivery framework.';
export const aboutArtwork = '/images/about/campus';
const image = base + aboutArtwork + '.webp';
const organization = { '@id': base + '/#organization' };
const webpage = { '@id': url + '#webpage' };
const breadcrumb = { '@id': url + '#breadcrumb' };
const faq = { '@id': url + '#faq' };

export const aboutMetadata = {
  metadataBase: new URL(base), title, description, alternates: {canonical: url},
  robots: {index: true, follow: true, googleBot: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1}},
  openGraph: {type: 'website', url, title, description, locale: 'en_GB', siteName: 'Computyne', images: [image]},
  twitter: {card: 'summary_large_image', title, description, images: [image]},
};

export const aboutSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {'@type': 'Organization', ...organization, name: 'Computyne', url: base + '/', foundingDate: '2009',
      description: profile.hero.summary, telephone: '+1 402-513-7304', email: 'info@computyne.com',
      address: {'@type': 'PostalAddress', streetAddress: indiaOffice.street, addressLocality: 'Gandhinagar', postalCode: '382010', addressCountry: 'IN'}},
    {'@type': 'AboutPage', ...webpage, url, name: title, description, inLanguage: 'en-GB', about: organization, mainEntity: organization, breadcrumb, hasPart: faq},
    {'@type': 'BreadcrumbList', ...breadcrumb, itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: base + '/'},
      {'@type': 'ListItem', position: 2, name: 'About Us', item: url},
    ]},
    {'@type': 'FAQPage', ...faq, inLanguage: 'en-GB', isPartOf: webpage,
      mainEntity: profile.faq.map(([name, text]) => ({'@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text}}))},
  ],
};
