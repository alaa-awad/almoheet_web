import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { Reveal } from './SmartImage';
import { useSite } from './SiteContext';

function AnimatedCounter({ value, suffix = '', start }) {
  const target = Number(value);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start || Number.isNaN(target)) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || target === 0) {
      setDisplay(target);
      return;
    }

    let rafId;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  return (
    <span className="ltr-value">
      {display}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const { content, visibleStatistics, hasStatistics } = useSite();
  const { statistics } = content;
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !hasStatistics) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasStatistics]);

  if (!hasStatistics) {
    return null;
  }

  return (
    <section
      id="statistics"
      ref={sectionRef}
      className="section section-dark statistics-section"
    >
      <div className="container">
        <Reveal className="section-header center">
          {statistics.eyebrow && (
            <span className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" aria-hidden="true" />
              {statistics.eyebrow}
            </span>
          )}
          <h2 className="section-title">{statistics.title}</h2>
          <p className="section-subtitle">{statistics.subtitle}</p>
        </Reveal>

        <div className="stats-grid">
          {visibleStatistics.map((stat, index) => (
            <Reveal key={stat.id} className="stat-card" delay={index}>
              <div className="stat-icon">
                <Icon name={stat.icon || 'sparkles'} size={22} />
              </div>
              <div className="stat-number">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix || ''}
                  start={inView}
                />
              </div>
              <div className="stat-label">
                {statistics.labels?.[stat.id] || stat.id}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
