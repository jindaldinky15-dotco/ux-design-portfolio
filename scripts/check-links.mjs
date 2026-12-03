// Checks every internal link and image in the built site (dist/) points to a real file.
// Run after `npm run build`:  npm run check-links
import { readdir, readFile, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';

const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const root = 'dist';

async function* files(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (p.endsWith('.html')) yield p;
  }
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

let broken = 0;
let checked = 0;
for await (const file of files(root)) {
  const html = await readFile(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, attr] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(attr)) continue;
    checked++;
    if (attr.startsWith('#')) {
      if (attr !== '#' && !ids.has(attr.slice(1))) {
        console.log(`✗ ${file}: missing anchor ${attr}`);
        broken++;
      }
      continue;
    }
    let path = attr.split('#')[0].split('?')[0];
    if (!path.startsWith('/')) path = '/' + join(dirname(file).slice(root.length), path).replace(/\\/g, '/');
    if (base && path.startsWith(base)) path = path.slice(base.length) || '/';
    const target = join(root, decodeURIComponent(path));
    const ok = (await exists(target)) || (await exists(join(target, 'index.html')));
    if (!ok) {
      console.log(`✗ ${file}: ${attr}`);
      broken++;
    }
  }
}
console.log(`\nChecked ${checked} internal links/images — ${broken} broken.`);
process.exit(broken ? 1 : 0);
