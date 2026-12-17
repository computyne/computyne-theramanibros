// Run with Node while the site is running locally. --links also visits linked pages.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");
const studies = require("../public/data/casestudies.json");
const root = path.resolve(__dirname, "..");
const origin = "https://www.computyne.com";
const port = Number(process.env.SERVICE_TEST_PORT || 3000);
const read = file => fs.readFileSync(path.join(root, file));
const unique = { bullets: new Set(), links: new Set(), questions: new Set(), titles: new Set(), descriptions: new Set() };

async function get(route) {
  assert.match(route, /^\/[^/]|^\/$/);
  const response = await fetch("http://127.0.0.1:" + port + route, { redirect: "manual" });
  assert.equal(response.status, 200, route);
  return response;
}

// The download includes audit evidence beyond the compact on-page preview.
function checkSample(kind, csv, preview) {
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  const keys = header.split(",");
  const rows = lines.map(line => {
    const values = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(v => v.replace(/^"|"$/g, ""));
    assert.equal(values.length, keys.length, line);
    return Object.fromEntries(keys.map((key, i) => [key, values[i]]));
  });
  if (kind === "extraction") {
    assert.equal(rows.length, 1);
    const [row] = rows;
    assert.equal(row.invoice_id, preview[0][2]);
    assert.equal(row.invoice_date, preview[1][2]);
    assert.equal(row.item_sum, preview[2][2]);
    assert.equal(row.source_total, preview[3][1].slice(1));
    assert.equal(row.difference, "5.00");
    assert.equal(Number(row.source_total) - Number(row.item_sum), Number(row.difference));
    assert.equal(row.status, "Hold");
    assert.equal(row.approved_total, "");
    return;
  }
  for (const row of rows) {
    assert.ok(row.record_id && row.example_only);
    assert.match(row.source_url || row.approved_source_url, /^https:\/\/[^/]+\.example\//);
    assert.match(row.reviewed_on || row.captured_on, /^\d{4}-\d{2}-\d{2}$/);
  }
  if (kind === "collection") {
    assert.deepEqual(rows.map(row => [row.field, row.raw_value, row.standardised_value]), preview);
  } else {
    for (const [field, submitted] of preview) {
      assert.ok(rows.some(row => row.field === field && row.submitted_value === submitted));
    }
    const disputes = rows.filter(row => row.field === "Job title");
    assert.equal(new Set(disputes.map(row => row.published_value)).size, 2);
    assert.ok(disputes.every(row => row.decision === "Hold" && !row.proposed_value && row.reason));
  }
}

async function checkPage(kind, sitemap) {
  const route = "/data-" + kind + "-services";
  const c = JSON.parse(read("src/app" + route + "/content.json"));
  const dom = new JSDOM(await (await get(route)).text(), { url: origin + route });
  const d = dom.window.document;
  const all = selector => Array.from(d.querySelectorAll(selector));
  const one = selector => {
    const matches = all(selector);
    assert.equal(matches.length, 1, route + " " + selector);
    return matches[0];
  };
  const canonical = origin + route;
  assert.ok(sitemap.includes("<loc>" + canonical + "</loc>"));
  assert.equal(one("h1").textContent, c.hero.title);
  assert.equal(one("title").textContent, c.seo.title);
  assert.equal(one("meta[name=description]").content, c.seo.description);
  unique.titles.add(d.title);
  unique.descriptions.add(c.seo.description);
  assert.equal(one("link[rel=canonical]").href, canonical);
  assert.equal(one('meta[property="og:url"]').content, canonical);
  assert.match(one("meta[name=robots]").content, /^index, follow/);
  assert.equal(one('meta[property="og:description"]').content, c.seo.description);
  const image = "/service-images/" + kind + "-workflow.png";
  for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    assert.equal(one(selector).content, origin + image);
  }
  const ids = all("main [id]").map(el => el.id);
  assert.equal(new Set(ids).size, ids.length, "Duplicate ID");
  for (const el of all("main [aria-labelledby]")) {
    for (const id of el.getAttribute("aria-labelledby").split(/\s+/)) assert.ok(d.getElementById(id), id);
  }
  one("#service-enquiry");
  one("#overview figure");
  one("#delivery figure");
  assert.ok(one("#quality-title").textContent.trim());
  assert.ok(one("#pricing-title").textContent.trim());
  assert.equal(all('main a[href*="#"]').length, 0);
  const graph = JSON.parse(one("#data-" + kind + "-schema").textContent)["@graph"];
  const entity = type => graph.find(n => n["@type"] === type);
  const page = entity("WebPage");
  const service = entity("Service");
  assert.equal(page.url, canonical);
  assert.equal(service.url, canonical);
  assert.equal(service.name, c.hero.title);
  assert.equal(page.mainEntity["@id"], service["@id"]);
  assert.equal(service.provider["@id"], entity("Organization")["@id"]);
  assert.equal(entity("BreadcrumbList").itemListElement.at(-1).item, canonical);
  const catalog = service.hasOfferCatalog;
  assert.equal(catalog.name, one("#solutions-title").textContent);
  assert.equal(catalog.itemListElement.length, 6);
  assert.equal(all('[role="tab"]').length, 6);
  assert.equal(all('[role="tabpanel"]').length, 6);
  for (const [i, item] of c.services.entries()) {
    const tab = one("#" + kind + "-service-tab-" + i);
    const panel = one("#" + tab.getAttribute("aria-controls"));
    const offer = catalog.itemListElement[i].itemOffered;
    assert.equal(panel.querySelector("h3").textContent, offer.name);
    assert.equal(offer.name, item.title);
    assert.equal(panel.querySelector("p").textContent, offer.description);
    assert.equal(offer.description, item.description);
    const checks = [...panel.querySelectorAll("li")].map(el => el.textContent.trim());
    assert.equal(checks.length, 4, item.title);
    assert.deepEqual(checks, item.checks);
    for (const bullet of checks) {
      assert.ok(bullet);
      unique.bullets.add(bullet.toLowerCase());
    }
  }
  const faq = all("#faq details").map(el => [el.querySelector("summary").textContent, el.querySelector("p").textContent]);
  assert.equal(faq.length, 7);
  assert.deepEqual(faq, c.faqs);
  assert.deepEqual(faq, entity("FAQPage").mainEntity.map(q => [q.name, q.acceptedAnswer.text]));
  for (const [question] of faq) unique.questions.add(question);
  assert.equal(c.cases.length, 2);
  for (const study of c.cases) {
    const entry = studies.find(s => "/case-studies/" + s.slug === study.url);
    assert.ok(entry && JSON.stringify(entry).includes(study.metric), study.url);
    assert.ok(page.citation.includes(origin + study.url));
    one('#case-studies a[href="' + study.url + '"]');
  }
  for (const link of all('main a[href^="/"]:not([download])')) {
    const target = link.getAttribute("href");
    assert.ok(sitemap.includes("<loc>" + origin + target + "</loc>"), target);
    unique.links.add(target);
  }
  const csv = one("main a[download]").getAttribute("href");
  assert.equal(csv, "/samples/" + kind + "-example.csv");
  for (const file of [image, csv]) {
    const bytes = Buffer.from(await (await get(file)).arrayBuffer());
    assert.ok(bytes.equals(read("public" + file)), file);
    if (file === image) {
      assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [1200, 630]);
    } else {
      checkSample(kind, bytes.toString(), c.intro.table.slice(1));
    }
  }
  dom.window.close();
  console.log(route, "passed · 6 panels, 24 bullets, 7 FAQs, 2 case studies, metadata, schema and assets");
}

async function run() {
  const sitemap = await (await get("/sitemap.xml")).text();
  const robots = await (await get("/robots.txt")).text();
  assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
  for (const kind of ["collection", "extraction", "validation"]) await checkPage(kind, sitemap);
  assert.equal(unique.bullets.size, 72);
  assert.equal(unique.questions.size, 21);
  assert.equal(unique.titles.size, 3);
  assert.equal(unique.descriptions.size, 3);
  if (process.argv.includes("--links")) {
    for (const route of unique.links) {
      const html = await (await get(route)).text();
      assert.doesNotMatch(html, /<h1[^>]*>\s*Error 404\b/i, route);
    }
    console.log(unique.links.size, "unique main-content destinations returned HTTP 200");
  }
  console.log("Passed · 72 unique bullets, 21 unique FAQ questions and three unique titles and descriptions");
}

run().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
