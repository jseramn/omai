import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const manifest = JSON.parse(await readFile(new URL('./package.json', import.meta.url), 'utf8'));

test('Walker has a public ESM, source, and types subpath', () => {
  assert.deepEqual(manifest.exports['./walker'], {
    types: './dist/omai/Walker.d.ts',
    source: './src/omai/Walker.tsx',
    default: './dist/omai/Walker.js',
  });
});
