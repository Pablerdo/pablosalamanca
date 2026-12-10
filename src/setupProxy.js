// Runs inside `npm start` only (Create React App loads this file into the
// dev server). It is never part of the production build.
//
// It adds one endpoint the blog editor uses to save a post back to its file:
//   POST /__dev/posts/:slug   { title, date, summary, body }
//
// Guard rails: only requests from this machine, only same-origin JSON with a
// custom header (so another website open in the browser can't call it), and
// only existing files in src/posts named after the slug.

const fs = require('fs');
const path = require('path');

const postsDir = path.join(__dirname, 'posts');

function isLoopback(address = '') {
  return address === '127.0.0.1' || address === '::1' || address === '::ffff:127.0.0.1';
}

function singleQuoted(text) {
  return `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' ')}'`;
}

function templateLiteralBody(text) {
  const escaped = text
      .replace(/\r\n/g, '\n')
      .replace(/\\/g, '\\\\')
      .replace(/`/g, '\\`')
      .replace(/\$\{/g, '\\${')
      .trim();
  return `\n${escaped}\n`;
}

function replaceOnce(source, pattern, replacement, field) {
  if (!pattern.test(source)) throw new Error(`Couldn't find the ${field} in the post file.`);
  return source.replace(pattern, () => replacement);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2_000_000) reject(new Error('Too large.'));
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(new Error('Bad JSON.'));
      }
    });
    req.on('error', reject);
  });
}

module.exports = function setupDevEditor(app) {
  app.post('/__dev/posts/:slug', async (req, res) => {
    try {
      if (!isLoopback(req.socket.remoteAddress)) return res.status(403).json({ error: 'Local only.' });
      if (req.get('X-Dev-Editor') !== '1' || !req.is('application/json')) {
        return res.status(403).json({ error: 'Forbidden.' });
      }
      const origin = req.get('Origin');
      if (origin && new URL(origin).host !== req.get('Host')) return res.status(403).json({ error: 'Forbidden.' });

      const { slug } = req.params;
      if (!/^[a-z0-9-]+$/.test(slug)) return res.status(400).json({ error: 'Bad slug.' });
      const file = path.join(postsDir, `${slug}.js`);
      if (!fs.existsSync(file)) return res.status(404).json({ error: `No file src/posts/${slug}.js` });

      const { title, date, summary, body } = await readJson(req);
      if ([title, date, summary, body].some((v) => typeof v !== 'string')) {
        return res.status(400).json({ error: 'Missing fields.' });
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({ error: 'Date must be YYYY-MM-DD.' });

      let source = fs.readFileSync(file, 'utf8');
      source = replaceOnce(source, /^ {2}title: '(?:[^'\\]|\\.)*',$/m, `  title: ${singleQuoted(title)},`, 'title');
      source = replaceOnce(source, /^ {2}date: '[^']*',$/m, `  date: '${date}',`, 'date');
      source = replaceOnce(
          source,
          /^ {2}summary:\s*'(?:[^'\\]|\\.)*',$/m,
          `  summary:\n      ${singleQuoted(summary)},`,
          'summary',
      );
      source = replaceOnce(source, /^ {2}body: `[\s\S]*?^`,$/m, `  body: \`${templateLiteralBody(body)}\`,`, 'body');

      fs.writeFileSync(file, source);
      res.json({ ok: true, file: `src/posts/${slug}.js` });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
};
