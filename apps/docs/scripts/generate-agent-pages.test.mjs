import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
execFileSync(process.execPath, [join(fileURLToPath(new URL('..', import.meta.url)), 'scripts/generate-agent-pages.mjs')]);
const { middleware, negotiate } = await import('../../../middleware.js');

const docs = fileURLToPath(new URL('..', import.meta.url));
const publicDir = join(docs, 'public');

test('generated agent and documentation pages include the complete source catalog', () => {
  execFileSync(process.execPath, [join(docs, 'scripts/generate-agent-pages.mjs')]);
  const markdown = readFileSync(join(publicDir, 'llms.txt'), 'utf8');
  const sitemap = readFileSync(join(publicDir, 'sitemap.xml'), 'utf8');
  const agent = readFileSync(join(publicDir, 'agent.html'), 'utf8');
  const routeManifest = readFileSync(join(docs, 'agent-routes.generated.js'), 'utf8');
  const llms = readFileSync(join(publicDir, 'llms.txt'), 'utf8');
  assert.match(markdown, /## When to use this/);
  assert.match(agent, /Copy agent guide/);
  assert.match(agent, /Download Markdown/);
  assert.match(sitemap, /\/docs\/components\/button/);
  for (const route of ['about', 'contact', 'privacy']) {
    const page = readFileSync(join(publicDir, `${route}.html`), 'utf8');
    const body = page.match(/<main>([\s\S]*?)<\/main>/)?.[1] ?? '';
    assert.ok(body.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().length >= 500, `${route} page should contain at least 500 characters`);
    assert.ok(sitemap.includes(`https://omai.jseramn.tech/${route}`), `${route} should be present in sitemap`);
    assert.ok(llms.includes(`https://omai.jseramn.tech/${route}`), `${route} should be announced in llms.txt`);
  }
  assert.ok(routeManifest.includes('"/about": "# About Omai'));
  assert.ok(routeManifest.includes('"/contact": "# Contact Omai'));
  assert.ok(routeManifest.includes('"/privacy": "# Omai privacy notice'));
  assert.ok(routeManifest.includes('"/docs/components/button": "# Button'));
  assert.equal(existsSync(join(publicDir, 'docs/components/button.html')), true);
  assert.equal(existsSync(join(publicDir, 'docs/components/pixel-field.html')), true);
  assert.match(readFileSync(join(publicDir, 'docs/themes.html'), 'utf8'), /16 curated palettes/);
});

test('Accept negotiation respects quality, wildcards, exclusions and browser default', () => {
  assert.equal(negotiate('text/markdown'), 'text/markdown');
  assert.equal(negotiate('text/html,application/xhtml+xml,*/*'), 'text/html');
  assert.equal(negotiate('text/markdown;q=0.3,text/html;q=0.9'), 'text/html');
  assert.equal(negotiate('text/markdown;q=0,*/*;q=1'), 'text/html');
  assert.equal(negotiate('application/json'), null);
});

test('homepage declares a supported Is Agentic site type', () => {
  const homepage = readFileSync(join(docs, 'index.html'), 'utf8');
  assert.match(homepage, /<meta name="is-agentic-site-type" content="content"\s*\/>/);
});

test('Markdown middleware resolves routes locally without a manifest network request', async () => {
  const originalFetch = globalThis.fetch;
  const requested = [];
  globalThis.fetch = async (url) => {
    requested.push(String(url));
    return new Response('# Omai\n', { headers: { 'Content-Type': 'text/markdown' } });
  };
  try {
    const response = await middleware(new Request('https://omai.example/about', { headers: { Accept: 'text/markdown' } }));
    assert.equal(response.status, 200);
    assert.match(response.headers.get('Content-Type'), /text\/markdown/);
    assert.match(response.headers.get('Vary'), /Accept/i);
    const body = await response.text();
    assert.match(body, /# About Omai/);
    assert.ok(body.length >= 500);
    assert.deepEqual(requested, []);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('unknown Markdown routes return a recoverable Markdown 404', async () => {
  const response = await middleware(new Request('https://omai.example/unknown', { headers: { Accept: 'text/markdown' } }));
  assert.equal(response.status, 404);
  assert.match(response.headers.get('Content-Type'), /text\/markdown/);
  assert.match(await response.text(), /\[agent guide\]\(\/agent\)/);
});
