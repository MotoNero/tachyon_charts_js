// Gives the relative imports of the built packages their file names, so that Node.js loads them as bundlers do:
// `./render` becomes `./render/index.js`, `./engine` becomes `./engine.js`, in the JavaScript and in the declarations.
// The sources keep the short form the bundler resolution of TypeScript allows. Usage: node tools/fix-dist-imports.mjs
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
// from '…', import('…'), import '…' and export … from '…' with a path that starts with a dot.
const specifier = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])(\.{1,2}\/[^'"]*)\2/gu;

/** The specifier with its file name, or as it is when it has one or names nothing in the folder. */
export function withFileName(folder, path) {
  if (/\.(m?js|json|css|wasm)$/u.test(path)) {
    return path;
  }
  if (existsSync(join(folder, `${path}.js`))) {
    return `${path}.js`;
  }
  if (existsSync(join(folder, path, 'index.js'))) {
    return `${path}/index.js`;
  }
  return path;
}

/** The text of a built file with the file names in its relative imports. */
export function fixImports(text, folder) {
  return text.replace(specifier, (match, before, quote, path) => {
    const fixed = withFileName(folder, path);
    return fixed === path ? match : `${before}${quote}${fixed}${quote}`;
  });
}

function* builtFiles(folder) {
  for (const name of readdirSync(folder)) {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) {
      yield* builtFiles(path);
    } else if (/\.(js|d\.ts)$/u.test(name)) {
      yield path;
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
  let changed = 0;
  for (const name of readdirSync(join(root, 'packages'))) {
    const dist = join(root, 'packages', name, 'dist');
    if (!existsSync(dist)) {
      continue;
    }
    for (const file of builtFiles(dist)) {
      const text = readFileSync(file, 'utf8');
      const fixed = fixImports(text, dirname(file));
      if (fixed !== text) {
        writeFileSync(file, fixed);
        changed++;
      }
    }
  }
  console.log(`DIST IMPORTS OK: ${String(changed)} files`);
}
