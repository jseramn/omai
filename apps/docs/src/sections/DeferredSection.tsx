import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { observeNearViewport } from './deferred-section.mjs';

interface DeferredSectionProps {
  children: ReactNode;
  category: string;
  label: string;
}

interface CatalogLoadRequest {
  category: string;
  targetId: string;
}

function getCatalogLoadRequest(event: Event): CatalogLoadRequest | undefined {
  return (event as CustomEvent<CatalogLoadRequest>).detail;
}

function ContentReady({
  children,
  onReady,
}: {
  children: ReactNode;
  onReady: () => void;
}) {
  useEffect(() => onReady(), [onReady]);
  return children;
}

/** Keep the catalog navigation visible while loading each interactive demo on demand. */
export function DeferredSection({ children, category, label }: DeferredSectionProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [requestedTarget, setRequestedTarget] = useState<string>();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const stopObserving = observeNearViewport(host, () => setVisible(true));
    const handleLoadRequest = (event: Event) => {
      const request = getCatalogLoadRequest(event);
      if (request?.category !== category) return;
      setRequestedTarget(request.targetId);
      setVisible(true);
    };
    window.addEventListener('omai:load-catalog-category', handleLoadRequest);
    return () => {
      stopObserving();
      window.removeEventListener('omai:load-catalog-category', handleLoadRequest);
    };
  }, [category]);

  const handleReady = () => {
    setLoaded(true);
    if (!requestedTarget) return;
    document.getElementById(requestedTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setRequestedTarget(undefined);
  };

  return (
    <div id={`deferred-${category}`} ref={hostRef} aria-busy={!loaded}>
      {visible ? (
        <Suspense
          fallback={
            <p className="min-h-24 py-8 font-mono text-xs text-omai-text-muted" role="status">
              Loading {label} demos…
            </p>
          }
        >
          <ContentReady onReady={handleReady}>{children}</ContentReady>
        </Suspense>
      ) : (
        <p className="min-h-24 py-8 font-mono text-xs text-omai-text-muted">
          Interactive {label} demos load as you browse.
        </p>
      )}
    </div>
  );
}
