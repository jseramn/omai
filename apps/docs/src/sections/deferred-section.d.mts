export interface NearViewportOptions {
  IntersectionObserver?: typeof globalThis.IntersectionObserver;
  rootMargin?: string;
}

export function observeNearViewport(
  target: Element,
  onVisible: () => void,
  options?: NearViewportOptions,
): () => void;
