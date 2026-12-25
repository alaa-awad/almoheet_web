import { Icon } from './Icon';
import { Reveal } from './SmartImage';
import { useSite } from './SiteContext';

export default function WhyChooseUs() {
  const { content } = useSite();
  const { whyChooseUs } = content;

  if (!whyChooseUs || !Array.isArray(whyChooseUs.items) || whyChooseUs.items.length === 0) {
    return null;
  }

  return (
    <section id="why-us" className="section">
      <div className="container">
        <Reveal className="section-header center">
          {whyChooseUs.eyebrow && (
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {whyChooseUs.eyebrow}
            </span>
          )}
          <h2 className="section-title">{whyChooseUs.title}</h2>
          <p className="section-subtitle">{whyChooseUs.subtitle}</p>
        </Reveal>

        <div className="why-grid">
          {whyChooseUs.items.map((item, index) => (
            <Reveal key={item.id} as="article" className="why-card" delay={index % 3}>
              <div className="why-card-top">
                <span className="icon-box">
                  <Icon name={item.icon} size={22} />
                </span>
                <span className="index-label">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
