// `astryx theme build` writes em dashes in the headers of its generated files.
// Replace them inside block comments only, so token values are never touched.
import { readFileSync, writeFileSync } from 'node:fs';

for (const path of new Bun.Glob('lib/speedtest*').scanSync()) {
  const src = readFileSync(path, 'utf8');
  const out = src.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/\u2014/g, '-'));
  if (out !== src) {
    writeFileSync(path, out);
  }
}
