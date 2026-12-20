// Generates crawler-friendly static HTML for tool pages, blog pages, About and Contact.
// Runs after `vite build` (see package.json "build"). The React app still takes over in the browser.
// If anything fails, the build still succeeds and the site simply falls back to index.html.
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const outDir = path.join(dist, 'prerendered');
const ORIGIN = 'https://pixiforge.in';

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function main() {
  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

  // Bundle the TS content files into one temporary ESM file we can import
  const tmp = path.join(root, 'scripts', '.prerender-data.mjs');
  const entry = path.join(root, 'scripts', '.prerender-entry.ts');
  fs.writeFileSync(
    entry,
    `export { TOOLS } from '../src/config/tools';
export { TOOL_CONTENT } from '../src/config/toolContent';
export { BLOG_POSTS } from '../src/config/blog';`
  );
  await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile: tmp, logLevel: 'silent' });
  const { TOOLS, TOOL_CONTENT, BLOG_POSTS } = await import(pathToFileURL(tmp).href);
  fs.rmSync(tmp, { force: true });
  fs.rmSync(entry, { force: true });

  const nav = `<nav aria-label="Main"><a href="/">All tools</a> · <a href="/blog">Blog</a> · <a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/pricing">Pricing</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms</a></nav>`;
  const wrap = (inner) =>
    `<div id="root"><main style="max-width:860px;margin:0 auto;padding:24px;font-family:sans-serif;line-height:1.6">${nav}${inner}</main></div>`;

  const write = (route, title, description, inner) => {
    let html = template;
    const canonical = `${ORIGIN}${route}`;
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
    html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`);
    html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);
    html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
    html = html.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`);
    html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`);
    html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*<script defer src="\/api\/config\.js">/, `${wrap(inner)}\n    <script defer src="/api/config.js">`);
    const file = path.join(outDir, `${route.replace(/^\//, '')}.html`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  };

  const ul = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

  // Tool pages
  for (const t of TOOLS) {
    const x = TOOL_CONTENT[t.slug];
    const inner =
      `<h1>${esc(t.name)}</h1><p>${esc(t.description)}</p>` +
      (t.howToSteps?.length ? `<h2>How to use ${esc(t.name)}</h2><ol>${t.howToSteps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : '') +
      (x ? `<h2>About the ${esc(t.name)}</h2><p>${esc(x.overview)}</p><h2>Common uses</h2>${ul(x.useCases)}<h2>Tips for best results</h2>${ul(x.tips)}` : '') +
      (t.faqs?.length ? `<h2>Frequently Asked Questions</h2>${t.faqs.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}` : '');
    write(`/${t.slug}`, `${t.metaTitle} | PixiForge`, t.metaDescription, inner);
  }

  // Blog index + articles
  write(
    '/blog',
    'PixiForge Blog - Image Editing Guides & Tips',
    'Step-by-step guides on compressing, resizing, converting and protecting images, written by the PixiForge team.',
    `<h1>PixiForge Blog</h1>${BLOG_POSTS.map((p) => `<h2><a href="/blog/${p.slug}">${esc(p.title)}</a></h2><p>${esc(p.description)}</p>`).join('')}`
  );
  for (const p of BLOG_POSTS) {
    const body = p.sections
      .map((s) => `<h2>${esc(s.heading)}</h2>${s.paragraphs.map((q) => `<p>${esc(q)}</p>`).join('')}${s.list ? ul(s.list) : ''}`)
      .join('');
    write(`/blog/${p.slug}`, `${p.title} | PixiForge Blog`, p.description, `<article><h1>${esc(p.title)}</h1><p>${esc(p.intro)}</p>${body}</article>`);
  }

  // About + Contact
  write(
    '/about',
    'About PixiForge - Free Online Image Tools',
    'Learn about PixiForge, a free collection of online image tools to resize, compress, crop, convert and protect your pictures with privacy in mind.',
    `<h1>About PixiForge</h1><p>PixiForge is a free collection of ${TOOLS.length} online image tools built to make everyday picture tasks fast and private. You can resize, compress, crop, convert, rotate, filter, merge and clean images directly in your web browser, without installing anything.</p><p>Read our <a href="/privacy-policy">Privacy Policy</a>, browse the <a href="/blog">blog</a> or <a href="/contact">contact us</a>.</p>`
  );
  write(
    '/contact',
    'Contact PixiForge - Support & Feedback',
    'Get in touch with the PixiForge team for help with tools, plans, billing or feedback.',
    `<h1>Contact Us</h1><p>Have a question about a tool, a problem with your plan, or an idea for a new feature? Use the contact details on this page or visit the <a href="/help">Help page</a>.</p>`
  );

  console.log(`[prerender] wrote ${TOOLS.length + BLOG_POSTS.length + 3} pages to dist/prerendered`);
}

main().catch((err) => {
  console.warn('[prerender] skipped:', err?.message || err);
  process.exit(0);
});
