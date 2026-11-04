import { cpSync, mkdirSync, rmSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const source = dirname(require.resolve('pdfjs-dist/package.json'));
const destination = fileURLToPath(new URL('../public/pdfjs/', import.meta.url));

// These are browser assets for PDFs with CJK fonts or scanned images, not a server.
rmSync(destination, { recursive: true, force: true });
mkdirSync(destination, { recursive: true });
for (const directory of ['cmaps', 'standard_fonts', 'wasm']) {
  cpSync(resolve(source, directory), resolve(destination, directory), { recursive: true });
}
cpSync(resolve(source, 'LICENSE'), resolve(destination, 'LICENSE'));

cpSync(resolve(source, 'build/pdf.worker.min.mjs'), resolve(destination, 'pdf.worker.min.mjs'));

const documents = fileURLToPath(new URL('../public/documents/', import.meta.url));
const files = readdirSync(documents, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && /\.pdf$/i.test(entry.name))
  .map(
    (entry) =>
      `/documents/${resolve(entry.parentPath, entry.name).slice(documents.length).replaceAll('\\', '/')}`,
  )
  .sort();
writeFileSync(
  new URL('../src/data/document-files.json', import.meta.url),
  `${JSON.stringify(files, null, 2)}\n`,
);
