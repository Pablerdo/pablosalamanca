// Runs after `npm run build` (the "postbuild" script).
//
// The site is a single-page app: every address loads the same index.html and
// the app draws the page. That works for people, but link previews (iMessage,
// Slack, X, LinkedIn) and search engines read the HTML without running the
// app, so every link would look like the home page.
//
// This writes a copy of index.html for each published post, at
// build/blog/<slug>.html, with that post's title and summary in the <head>.
// Cloudflare Pages serves it at /blog/<slug>, and the app takes over from
// there as usual. Addresses without their own file fall back to index.html.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteUrl = 'https://pablosalaman.ca';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const buildDir = path.resolve(root, process.env.BUILD_PATH || 'build');
const postsDir = path.join(root, 'src', 'posts');

const escapeHtml = (text) =>
  String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

function headFor({ title, description, url, type }) {
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const u = escapeHtml(url);
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}"/>`,
    `<link rel="canonical" href="${u}"/>`,
    `<meta property="og:type" content="${type}"/>`,
    `<meta property="og:site_name" content="Pablo Salamanca"/>`,
    `<meta property="og:title" content="${t}"/>`,
    `<meta property="og:description" content="${d}"/>`,
    `<meta property="og:url" content="${u}"/>`,
    `<meta name="twitter:card" content="summary"/>`,
    `<meta name="twitter:site" content="@pablosalamancal"/>`,
    `<meta name="twitter:title" content="${t}"/>`,
    `<meta name="twitter:description" content="${d}"/>`,
  ].join('');
}

// Swap the template's <title> and description for page-specific ones.
function withHead(template, head) {
  const stripped = template
      .replace(/<title>[\s\S]*?<\/title>/, '')
      .replace(/<meta name="description"[^>]*>/, '')
      .replace(/<link rel="canonical"[^>]*>/, '')
      .replace(/<meta (?:property="og:|name="twitter:)[^>]*>/g, '');
  return stripped.replace('</head>', `${head}</head>`);
}

// Post files are plain `const post = {...}; export default post;` modules.
async function loadPost(file) {
  const source = fs.readFileSync(file, 'utf8');
  if (!/^\s*slug:/m.test(source) || !/^\s*body:/m.test(source)) return null;
  const mod = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
  return mod.default;
}

const templatePath = path.join(buildDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error(`prerender-meta: no ${templatePath}; run the build first.`);
  process.exit(1);
}
const template = fs.readFileSync(templatePath, 'utf8');

const pages = [
  {
    out: 'blog.html',
    title: 'Blog | Pablo Salamanca',
    description: 'Writing by Pablo Salamanca on AI, video models, and how knowledge moves through companies.',
    url: `${siteUrl}/blog`,
    type: 'website',
  },
  {
    out: 'photos.html',
    title: 'Photos | Pablo Salamanca',
    description: 'Photos from Pablo Salamanca.',
    url: `${siteUrl}/photos`,
    type: 'website',
  },
];

for (const name of fs.readdirSync(postsDir).sort()) {
  if (!name.endsWith('.js')) continue;
  let post;
  try {
    post = await loadPost(path.join(postsDir, name));
  } catch (err) {
    continue; // not a post file (index.js, figures.js, ...)
  }
  if (!post || post.draft) continue;
  pages.push({
    out: path.join('blog', `${post.slug}.html`),
    title: `${post.title} | Pablo Salamanca`,
    description: post.summary,
    url: `${siteUrl}/blog/${post.slug}`,
    type: 'article',
  });
}

for (const page of pages) {
  const outPath = path.join(buildDir, page.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, withHead(template, headFor(page)));
  console.log(`prerender-meta: ${page.out}`);
}
