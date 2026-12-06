import { agentRoutes } from './apps/docs/agent-routes.generated.js';

function entries(header) {
  return String(header || '').split(',').map((part, position) => {
    const [rawType, ...rawParams] = part.trim().toLowerCase().split(';');
    const type = (rawType || '').trim();
    let q = 1;
    for (const parameter of rawParams) {
      const match = /^\s*q\s*=\s*(0(?:\.\d{0,3})?|1(?:\.0{0,3})?)\s*$/.exec(parameter);
      if (/^\s*q\s*=/.test(parameter) && !match) q = 0;
      else if (match) q = Number(match[1]);
    }
    return { type, q, position, specificity: type === '*/*' ? 0 : type.endsWith('/*') ? 1 : 2 };
  }).filter((entry) => entry.type);
}

function quality(accept, mediaType) {
  const type = mediaType.split('/');
  const matching = entries(accept).filter((entry) => entry.type === mediaType || entry.type === `${type[0]}/*` || entry.type === '*/*');
  matching.sort((a, b) => b.specificity - a.specificity || a.position - b.position);
  return matching[0]?.q ?? 0;
}

export function negotiate(accept) {
  if (!accept || !accept.trim()) return 'text/html';
  const markdown = quality(accept, 'text/markdown');
  const html = quality(accept, 'text/html');
  if (markdown === 0 && html === 0) return null;
  return markdown > html ? 'text/markdown' : 'text/html';
}

export async function middleware(request) {
  const url = new URL(request.url);
  if (url.pathname === '/agent-routes.json' || url.pathname.startsWith('/assets/') || /\.[a-z0-9]{2,5}$/i.test(url.pathname)) return;
  const preferred = negotiate(request.headers.get('accept'));
  if (preferred === 'text/html') return;
  if (!preferred) return new Response('Not Acceptable\n', { status: 406, headers: { 'Content-Type': 'text/plain; charset=utf-8', Vary: 'Accept' } });

  const pathname = url.pathname.replace(/\/$/, '') || '/';
  const markdown = agentRoutes[pathname];
  if (typeof markdown !== 'string') {
    return new Response('# Page not found\n\nThis path is not a published Omai page. Continue at the [agent guide](/agent), [documentation index](/docs), [llms.txt](/llms.txt), or [sitemap](/sitemap.xml).\n', { status: 404, headers: { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept' } });
  }
  return new Response(markdown, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept' } });
}

// Vercel Routing Middleware discovers the handler through the default export.
// Keep the named export above for local tests and expose the same function to
// the production runtime.
export default middleware;

export const config = { matcher: ['/((?!_next/static|assets|.*\\.[^/]+$).*)'] };
