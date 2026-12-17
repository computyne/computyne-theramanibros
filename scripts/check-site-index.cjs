// Run against the development server or a local production build.
// SERVICE_TEST_PORT=3000 node scripts/check-site-index.cjs [--links]
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const pagePaths = require('../src/libs/publicPagePaths.cjs');
const redirects = require('../redirects');
const posts = [...require('../src/data/operationsGuides.json'), ...require('../public/data/blogs.json')];
const studies = require('../public/data/casestudies.json');
const origin = 'https://www.computyne.com';
const local = 'http://127.0.0.1:' + Number(process.env.SERVICE_TEST_PORT || 3000);
const aliases = new Set(redirects.map(rule => rule.source.replace(/\/$/, '')));

async function get(path, type) {
  const response = await fetch(local + path, { redirect: 'manual' });
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get('content-type'), type, path);
  return response.text();
}

function compare(path, urls, expected) {
  const unique = new Set(urls);
  assert.equal(unique.size, urls.length, 'Duplicate links in ' + path);
  assert.deepEqual(unique, new Set(expected), 'URL mismatch in ' + path);
  console.log(path, unique.size, 'canonical pages');
}

async function checkMap(path, expected) {
  const xml = await get(path, /application\/xml/);
  const { document } = new JSDOM(xml, { contentType: 'application/xml' }).window;
  assert.equal(document.documentElement.namespaceURI, 'http://www.sitemaps.org/schemas/sitemap/0.9');
  const urls = [...document.querySelectorAll('url > loc')].map(element => element.textContent);
  compare(path, urls, expected);
  for (const date of document.querySelectorAll('lastmod')) {
    assert.ok(Number.isFinite(Date.parse(date.textContent)), 'Invalid modification date in ' + path);
  }
}

async function checkGuide(path, expected) {
  const text = await get(path, /text\/plain/);
  assert.match(text, /^# Computyne.*\n\n> /);
  assert.doesNotMatch(text, /localhost|127\.0\.0\.1|undefined|\uFFFD/);
  const pages = text.split('\n## Optional\n')[0];
  const links = [...pages.matchAll(/^- \[.+?\]\((https?:\/\/[^)]+)\)/gm)].map(match => match[1]);
  compare(path, links, expected);
  for (const [, url] of pages.matchAll(/^Source — (.+)$/gm)) assert.ok(expected.includes(url), url);
}

async function main() {
  const routes = pagePaths().filter(path => !aliases.has(path)).map(path => origin + path);
  const articles = posts.map(post => origin + '/blog/' + encodeURIComponent(post.slug));
  const cases = studies.map(study => origin + '/case-studies/' + encodeURIComponent(study.slug));
  const all = [...routes, ...articles, ...cases];
  const robots = await get('/robots.txt', /text\/plain/);
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
  for (const path of ['/error', '/audio-annotation-services', '/missing-page-for-index-test']) {
    assert.ok(!all.includes(origin + path), path);
    const response = await fetch(local + path, { redirect: 'manual' });
    assert.equal(response.status, 404, path);
    await response.body?.cancel();
  }
  await checkMap('/sitemap.xml', all);
  await checkMap('/blog/sitemap.xml', [origin + '/blog', ...articles]);
  await checkMap('/blog-sitemap.xml', [origin + '/blog', ...articles]);
  await checkMap('/case-studies/sitemap.xml', [origin + '/case-studies', ...cases]);
  await checkGuide('/llms.txt', all);
  await checkGuide('/llms-full.txt', all);
  await checkGuide('/case-studies-llms.txt', cases);
  if (process.argv.includes('--links')) {
    for (const url of all) {
      const html = await get(new URL(url).pathname, /text\/html/);
      const { window } = new JSDOM(html.split('</head>', 1)[0], { url });
      const { document } = window;
      assert.equal(document.querySelector('link[rel="canonical"]')?.href, url);
      assert.ok(document.querySelector('link[rel="describedby"][href="/llms.txt"]'), url);
      for (const node of document.querySelectorAll('meta[name="robots"]')) {
        assert.doesNotMatch(node.content, /noindex/i, url);
      }
      const footer = html.match(/<footer\b[^>]*aria-label="Computyne site footer"[\s\S]*?<\/footer>/)?.[0];
      assert.ok(footer && footer.includes('href="/privacy-policy"'), url);
      assert.doesNotMatch(footer, /<img\b[^>]*src="(?!\/(?!\/))/, url);
      for (const [form] of html.matchAll(/<form\b[^>]*aria-busy=[\s\S]*?<\/form>/g)) {
        assert.ok(form.includes('href="/privacy-policy"'), url);
      }
      window.close();
    }
    console.log('Verified canonical links, AI guide references and indexing on', all.length, 'pages');
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
