const rootMarker = '<div id="root"></div>';

export function insertRenderedHome(html, renderedApp) {
  if (!html.includes(rootMarker)) {
    throw new Error('Built homepage is missing the empty #root prerender marker.');
  }
  if (!renderedApp.trim()) {
    throw new Error('The server-rendered homepage cannot be empty.');
  }
  return html.replace(rootMarker, `<div id="root">${renderedApp}</div>`);
}
