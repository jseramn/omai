import assert from 'node:assert/strict';
import test from 'node:test';
import { insertRenderedHome } from './prerender-home-utils.mjs';

test('inserts server-rendered UI into the homepage root', () => {
  assert.equal(
    insertRenderedHome('<html><div id="root"></div><script></script></html>', '<main>Omai</main>'),
    '<html><div id="root"><main>Omai</main></div><script></script></html>',
  );
});

test('fails clearly if the homepage marker or app content is missing', () => {
  assert.throws(() => insertRenderedHome('<html></html>', '<main>Omai</main>'), /missing the empty #root/);
  assert.throws(() => insertRenderedHome('<div id="root"></div>', '  '), /cannot be empty/);
});
