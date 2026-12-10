// Next 16's static export writes route payloads as nested folders
// (__next.docs/components/$d$slug/__PAGE__.txt) but the client prefetches them by a flat,
// dotted name (__next.docs.components.$d$slug.__PAGE__.txt). Static hosts can't map one to the
// other, so write the flat copies next to the nested ones.
import { copyFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const out = new URL('../out', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith('__next.')) flatten(dir, path);
    else walk(path);
  }
}

function flatten(base, top) {
  const visit = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) visit(path);
      else {
        copyFileSync(path, join(base, relative(base, path).split(sep).join('.')));
        copied++;
      }
    }
  };
  visit(top);
}

walk(out);
console.log(`  ✓ flattened ${copied} route payloads for static hosting`);
