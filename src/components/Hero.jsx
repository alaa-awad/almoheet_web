import { Icon } from './Icon';
import { Reveal, SmartImage } from './SmartImage';
import { useSite } from './SiteContext';

export default function Hero() {
  const { settings, content, scrollToSection } = useSite();
  const { hero } = content;

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <Reveal className="hero-content">
          {hero.eyebrow && (
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {hero.eyebrow}
            </span>
          )}

          <h1 className="hero-title">{hero.headline}</h1>
          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => scrollToSection('services')}
            >
              <span>{hero.primaryCta}</span>
              <Icon name="arrow-right" size={18} className="dir-arrow" />
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={() => scrollToSection('contact')}
            >
              <span>{hero.secondaryCta}</span>
            </button>
          </div>

          {Array.isArray(hero.highlights) && hero.highlights.length > 0 && (
            <div className="hero-highlights">
              {hero.highlights.map((item) => (
                <div key={item.id} className="hero-highlight-item">
                  <span className="hero-highlight-icon">
                    <Icon name={item.icon} size={17} />
                  </span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal className="hero-visual" delay={1}>
          {hero.floatingBadgeTop && (
            <div className="hero-float-card hero-float-top">
              <span className="hero-float-icon">
                <Icon name="smartphone" size={19} />
              </span>
              <div>
                <div className="hero-float-title">{hero.floatingBadgeTop}</div>
                <div className="hero-float-sub">{hero.floatingBadgeTopSub}</div>
              </div>
            </div>
          )}

          <SmartImage
            src={hero.image || settings.images?.hero}
            alt={hero.imageAlt}
            className="hero-image-frame"
            eager
          />

          {hero.floatingBadgeBottom && (
            <div className="hero-float-card hero-float-bottom">
              <span className="hero-float-icon">
                <Icon name="sparkles" size={19} />
              </span>
              <div>
                <div className="hero-float-title">{hero.floatingBadgeBottom}</div>
                <div className="hero-float-sub">{hero.floatingBadgeBottomSub}</div>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
