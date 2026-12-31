import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const root = '.next/server/app';
const serviceFiles = (await readdir(path.join(root, 'services'))).filter(file => file.endsWith('.html'));
assert.equal(serviceFiles.length, 12, 'All 12 services must be prerendered');
const pages = new Map(await Promise.all(['index.html', 'about.html', 'services.html', 'contact.html', ...serviceFiles.map(file => `services/${file}`)].map(async file => [file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`, await readFile(path.join(root, file), 'utf8')])));
const titles = new Set();
const descriptions = new Set();
const canonicals = new Set();
const origin = new URL((pages.get('/').match(/<link rel="canonical" href="([^"]+)"/) || [])[1]).origin;
for (const [route, html] of pages) {
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(title && description, `${route}: missing metadata`);
  assert.ok(!titles.has(title), `${route}: duplicate title`);
  assert.ok(!descriptions.has(description), `${route}: duplicate description`);
  titles.add(title); descriptions.add(description); canonicals.add(new URL(canonical).href);
  assert.equal(new URL(canonical).href, new URL(route, origin).href, `${route}: incorrect canonical`);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, `${route}: expected one H1`);
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, `${route}: production page must be indexable`);
  assert.ok(html.includes('property="og:title"') && html.includes('name="twitter:card"'), `${route}: missing social metadata`);
  for (const [, raw] of html.matchAll(/href="(\/[^"?]*)"/g)) {
    if (raw.startsWith('/_next/') || raw.startsWith('/images/')) continue;
    const [target, anchor] = raw.split('#');
    assert.ok(pages.has(target || route), `${route}: broken link ${raw}`);
    if (anchor) assert.ok(pages.get(target || route).includes(`id="${anchor}"`), `${route}: missing anchor ${raw}`);
  }
  const json = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].flatMap(([, body]) => JSON.parse(body)['@graph'] || []);
  if (route.startsWith('/services/')) {
    assert.ok(json.some(item => item['@type'] === 'Service' && item.url === canonical), `${route}: missing Service schema`);
    const breadcrumb = json.find(item => item['@type'] === 'BreadcrumbList');
    assert.equal(breadcrumb?.itemListElement.length, 3, `${route}: missing breadcrumbs`);
    assert.equal(breadcrumb.itemListElement[2].item, canonical);
    assert.ok(pages.get('/services').includes(`href="${route}"`), `${route}: missing overview link`);
    assert.ok(pages.get('/').includes(`href="${route}"`), `${route}: missing homepage link`);
  }
}
const sitemap = await readFile(path.join(root, 'sitemap.xml.body'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, value]) => value);
assert.equal(sitemapUrls.length, pages.size, 'Sitemap should contain all 16 public pages exactly once');
assert.deepEqual(new Set(sitemapUrls.map(value => new URL(value).href)), canonicals, 'Sitemap must match canonical URLs');
const robots = await readFile(path.join(root, 'robots.txt.body'), 'utf8');
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
const manifest = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'));
assert.equal(manifest.dynamicRoutes['/services/[slug]'].fallback, false, 'Unknown service slugs must not generate pages');
console.log(`SEO checks passed: ${pages.size} pages, ${serviceFiles.length} services, unique metadata, canonical URLs, internal links, structured data, sitemap, and unknown-slug fallback.`);
