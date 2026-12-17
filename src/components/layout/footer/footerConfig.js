import { navigation, social, CONTACT_PATH } from '../siteNavigation';

const find = (name) => navigation.find(item => item.name === name);
const uniqueLinks = (items) => [...new Map(items.filter(item => item?.path && item.path !== '#').map(item => [item.path, item])).values()];

// Edit this file (or siteNavigation.js for shared site navigation) once for all pages.
export const footerConfig = {
  brand: 'Computyne',
  logo: '/images/site-logo/white-logo.svg',
  description: 'Data solutions, verification and human-in-the-loop review for AI workflows.',
  groups: [
    { title: 'Services', links: uniqueLinks([...(find('Services')?.submenu || []), { name: 'Data Entry', path: '/data-entry-services' }, { name: 'AI Data Validation', path: '/data-validation-services' }]) },
    { title: 'Industries', links: uniqueLinks(find('Industries')?.submenu || []) },
    { title: 'Company', links: uniqueLinks([find('About Us'), find('Hire Resources'), ...(find('Insight')?.submenu || []), { name: 'Contact Us', path: CONTACT_PATH }]) },
  ],
  socialLinks: social,
  legalLinks: [{ name: 'Enquiry privacy notice', path: '/privacy-policy' }],
};
