import { Icon } from './Icon';
import { Reveal, SmartImage } from './SmartImage';
import { useSite } from './SiteContext';

export default function About() {
  const { settings, content } = useSite();
  const { about } = content;

  return (
    <section id="about" className="section section-surface">
      <div className="container">
        <div className="about-grid">
          <Reveal className="about-media">
            <SmartImage
              src={about.image || settings.images?.about}
              alt={about.imageAlt}
            />
          </Reveal>

          <Reveal className="about-content" delay={1}>
            {about.eyebrow && (
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                {about.eyebrow}
              </span>
            )}
            <h2 className="section-title">{about.title}</h2>
            <p className="about-lead">{about.description}</p>
          </Reveal>
        </div>

        {Array.isArray(about.pillars) && about.pillars.length > 0 && (
          <div className="pillars-grid">
            {about.pillars.map((pillar, index) => (
              <Reveal key={pillar.id} as="article" className="pillar-card" delay={index}>
                <div className="pillar-top">
                  <span className="icon-box">
                    <Icon name={pillar.icon} size={22} />
                  </span>
                  <span className="index-label">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
