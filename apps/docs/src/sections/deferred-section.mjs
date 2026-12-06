/**
 * Load interactive documentation demos shortly before they enter the viewport.
 * Resolves once, then disconnects so the section is never unloaded while a
 * visitor is using it.
 */
export function observeNearViewport(target, onVisible, options = {}) {
  const Observer = options.IntersectionObserver ?? globalThis.IntersectionObserver;

  if (!Observer) {
    onVisible();
    return () => {};
  }

  let revealed = false;
  const observer = new Observer(
    (entries) => {
      if (!revealed && entries.some((entry) => entry.isIntersecting)) {
        revealed = true;
        observer.disconnect();
        onVisible();
      }
    },
    { rootMargin: options.rootMargin ?? '600px 0px' },
  );

  observer.observe(target);
  return () => observer.disconnect();
}
