import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { insertRenderedHome } from './prerender-home-utils.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(distDir, '.ssr');
const indexPath = path.join(distDir, 'index.html');

try {
  const { renderHomePage } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')));
  const html = readFileSync(indexPath, 'utf8');
  writeFileSync(indexPath, insertRenderedHome(html, renderHomePage()));
} finally {
  rmSync(ssrDir, { recursive: true, force: true });
}
