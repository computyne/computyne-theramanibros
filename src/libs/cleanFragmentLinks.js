export default function cleanFragmentLinks(html = '') {
  return String(html).replace(/href=["']#([^"']*)["']/gi, (_, target) => {
    if (!target) return 'href="/blog"';
    const href = target === 'quote-request' ? '/contact-us' : '.';
    return `href="${href}" data-scroll-target="${target}"`;
  });
}
