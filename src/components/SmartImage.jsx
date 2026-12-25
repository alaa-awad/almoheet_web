import { useEffect, useRef, useState } from 'react';
import { useSite } from './SiteContext';

export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackSrc,
  contain = false,
  eager = false
}) {
  const { settings, content } = useSite();
  const resolvedFallback = fallbackSrc || settings?.images?.fallback || '/images/placeholder-cover.svg';
  const initialSrc = src && src.trim() ? src : resolvedFallback;

  const [currentSrc, setCurrentSrc] = useState(initialSrc);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setCurrentSrc(src && src.trim() ? src : resolvedFallback);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, resolvedFallback]);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [currentSrc]);

  const handleLoad = () => {
    setLoaded(true);
  };

  const handleError = () => {
    if (currentSrc !== resolvedFallback) {
      setCurrentSrc(resolvedFallback);
    } else {
      setLoaded(true);
    }
  };

  return (
    <div className={`smart-image-wrap ${contain ? 'contain' : ''} ${className}`.trim()}>
      {!loaded && <span className="smart-image-skeleton" aria-hidden="true" />}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt || content?.common?.imageAltFallback || ''}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={handleLoad}
        onError={handleError}
        className={`${loaded ? 'is-loaded' : ''} ${imgClassName}`.trim()}
      />
    </div>
  );
}

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const delayClass = delay > 0 ? `reveal-delay-${Math.min(delay, 3)}` : '';

  return (
    <Tag ref={ref} className={`reveal ${delayClass} ${visible ? 'is-visible' : ''} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
