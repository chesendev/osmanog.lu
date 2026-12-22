// Opens every page of the review build in a real browser and saves pictures. Run: npm run look
// Uses the installed Edge or Chrome; set LOOK_BROWSER=chrome to choose. Optional: npm run look -- /tr/ /hawar/
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
const root = path.join(import.meta.dirname, '../dist-review'), out = path.join(import.meta.dirname, '../look');
const types = { '.html': 'text/html', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'text/xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.css': 'text/css' };
const file = (url) => { const p = path.join(root, decodeURI(new URL(url, 'http://x').pathname)); return url.split(/[?#]/)[0].endsWith('/') ? path.join(p, 'index.html') : p; };
const server = http.createServer((q, r) => { const f = file(q.url); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] ?? 'text/plain'); r.end(fs.readFileSync(f)); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const asked = process.argv.slice(2);
const pages = asked.length ? asked : fs.readdirSync(root, { recursive: true }).map((f) => '/' + f.replaceAll('\\', '/')).filter((f) => f.endsWith('/index.html')).map((f) => f.slice(0, -10)).sort();
const widths = [320, 360, 390, 430, 599, 600, 768, 899, 900, 1024, 1440, 1920];
const axe = fs.readFileSync(path.join(import.meta.dirname, '../node_modules/axe-core/axe.min.js'), 'utf8');
const problems = [], links = new Set(), queue = [...pages];
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const browser = await chromium.launch({ channel: process.env.LOOK_BROWSER ?? 'msedge' });
const left = (page) => page.evaluate(() => {
  const letter = (sel, i) => { const n = document.querySelector(sel)?.firstChild; if (!n) return null; const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); return r.getBoundingClientRect().left; };
  const box = (sel) => document.querySelector(sel)?.getBoundingClientRect().left ?? null;
  return { wide: innerWidth >= 900, over: document.documentElement.scrollWidth - innerWidth, name: letter('h1.name .breve', 0), text: box('.intro p') ?? box('.prose'), address: letter('footer .name', 6) };
});
async function worker() {
  const context = await browser.newContext({ reducedMotion: 'reduce' }), page = await context.newPage();
  let url = '';
  page.on('request', (r) => { if (!r.url().startsWith(base) && !r.url().startsWith('data:')) problems.push(`${url} outside request: ${r.url()}`); });
  page.on('response', (r) => { if (r.status() >= 400) problems.push(`${url} ${r.status()}: ${r.url().replace(base, '')}`); });
  while ((url = queue.shift())) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(base + url);
    await page.evaluate(() => document.fonts.ready);
    if (await page.evaluate(() => [...document.scripts].some((s) => s.type !== 'application/ld+json'))) problems.push(`${url} has a script`);
    for (const h of await page.$$eval('a[href^="/"]', (a) => a.map((x) => x.getAttribute('href')))) links.add(h);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const m = await left(page);
      if (m.over > 0) problems.push(`${url} ${width}px: ${m.over}px too wide`);
      const axis = (m.wide ? [m.name, m.text, m.address] : [m.name, m.address]).filter((x) => x !== null);
      if (axis.length > 1 && Math.max(...axis) - Math.min(...axis) > 2) problems.push(`${url} ${width}px: axis broken (${axis.map(Math.round).join(', ')})`);
      if (width === 390 || width === 1440) await page.screenshot({ path: path.join(out, `${url === '/' ? 'home' : url.slice(1, -1).replaceAll('/', '-')}-${width}.png`), fullPage: true });
    }
    await page.addScriptTag({ content: axe });
    for (const v of await page.evaluate(() => window.axe.run().then((r) => r.violations.map((x) => `${x.id} (${x.nodes[0].target})`)))) problems.push(`${url} accessibility: ${v}`);
  }
  await context.close();
}
await Promise.all(Array.from({ length: Math.min(8, pages.length) }, worker));
for (const h of links) if (!fs.existsSync(file(h))) problems.push(`broken link: ${h}`);
await browser.close(); server.close();
console.log(`${pages.length} pages at ${widths.length} widths. Pictures: look/`);
if (problems.length) { console.error('- ' + [...new Set(problems)].join('\n- ')); process.exitCode = 1; } else console.log('No problems found. Now look at the pictures.');
