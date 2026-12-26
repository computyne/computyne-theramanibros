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

// Editorial limits for this site. Search engines also use the available display width.
function checkMetadata(document, url, seen) {
  function one(selector, field = 'content') {
    const nodes = document.querySelectorAll(selector);
    assert.equal(nodes.length, 1, url + ' needs one ' + selector);
    const value = nodes[0][field]?.replace(/\s+/g, ' ').trim();
    assert.ok(value, url + ' has empty ' + selector);
    return value;
  }
  for (const [field, text, limit] of [
    ['title', one('head title', 'textContent'), 60],
    ['description', one('meta[name="description"]'), 160],
  ]) {
    const key = text.toLowerCase();
    assert.ok([...text].length <= limit, url + ' has a long ' + field + ' — ' + text);
    assert.ok(!seen[field].has(key), url + ' shares a ' + field + ' with ' + seen[field].get(key));
    seen[field].set(key, url);
  }
  one('h1', 'textContent');
  assert.equal(one('link[rel="canonical"]', 'href'), url);
  assert.equal(new URL(one('meta[property="og:url"]')).href, url);
  for (const name of ['title', 'description', 'image']) one('meta[property="og:' + name + '"]');
  one('meta[name="twitter:card"]');
  one('meta[name="twitter:image"]');
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  assert.ok(scripts.length, 'Missing structured data on ' + url);
  for (const node of scripts) {
    assert.doesNotThrow(() => JSON.parse(node.textContent), 'Invalid JSON-LD on ' + url);
  }
}

async function checkRedirects(all, robots) {
  const rules = new Map();
  const genericRules = robots.split(/^User-agent:/im).find(group => group.trimStart().startsWith('*'));
  const blocked = [...genericRules.matchAll(/^Disallow:\s*(\/[^\s*]+)$/gmi)].map(match => match[1]);
  for (const {source, destination} of redirects) {
    const path = source.replace(/\/$/, '');
    assert.ok(!source.includes('//'), 'Repeated slash in ' + source);
    assert.ok(!blocked.some(prefix => path.startsWith(prefix)), 'Blocked redirect ' + path);
    assert.ok(all.includes(origin + destination.split('#')[0]), 'Redirect to a noncanonical page from ' + path);
    if (rules.has(path)) assert.equal(rules.get(path), destination, 'Conflicting redirects for ' + path);
    rules.set(path, destination);
  }
  for (const [path, destination] of rules) {
    const response = await fetch(local + path, {method: 'HEAD', redirect: 'manual'});
    assert.equal(response.status, 308, path);
    assert.equal(new URL(response.headers.get('location'), local).href, local + destination, path);
  }
  console.log('Verified', rules.size, 'permanent redirects to canonical pages');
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
    const { window } = new JSDOM((await response.text()).split('</head>', 1)[0]);
    assert.ok(window.document.querySelector('meta[name="robots"][content*="noindex"]'), path);
    window.close();
  }
  await checkMap('/sitemap.xml', all);
  await checkMap('/blog/sitemap.xml', [origin + '/blog', ...articles]);
  await checkMap('/blog-sitemap.xml', [origin + '/blog', ...articles]);
  await checkMap('/case-studies/sitemap.xml', [origin + '/case-studies', ...cases]);
  await checkGuide('/llms.txt', all);
  await checkGuide('/llms-full.txt', all);
  await checkGuide('/case-studies-llms.txt', cases);
  const rss = await get('/blog/rss.xml', /application\/rss\+xml/);
  const feed = new JSDOM(rss, {contentType: 'application/xml'});
  compare('/blog/rss.xml', [...feed.window.document.querySelectorAll('item > link')].map(node => node.textContent), articles);
  feed.window.close();
  if (process.argv.includes('--links')) {
    await checkRedirects(all, robots);
    const seen = {title: new Map(), description: new Map()};
    const downloads = new Set();
    for (const url of all) {
      assert.match(new URL(url).pathname, /^\/(?:[a-z0-9]+(?:[-/][a-z0-9]+)*)?$/, url);
      const html = await get(new URL(url).pathname, /text\/html/);
      // Strip framework payloads, keeping the server-rendered content and JSON-LD.
      const markup = html.replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi, '');
      const { window } = new JSDOM(markup, { url });
      const { document } = window;
      checkMetadata(document, url, seen);
      for (const link of document.querySelectorAll('a[href]')) {
        const target = new URL(link.href, url);
        if (target.origin !== origin) continue;
        if (/^\/(?:samples|templates)\//.test(target.pathname)) downloads.add(target.pathname);
        else assert.ok(all.includes(origin + target.pathname), url + ' links to ' + target.pathname);
      }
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
    for (const path of downloads) await get(path, /text\/|application\/(?:octet-stream|csv)/);
    console.log('Verified metadata, JSON-LD, crawlability and internal links on', all.length, 'pages');
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
