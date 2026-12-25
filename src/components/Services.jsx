import { useMemo, useState } from 'react';
import { Icon } from './Icon';
import { Reveal, SmartImage } from './SmartImage';
import { useSite } from './SiteContext';

export default function Services() {
  const { settings, content, inquireAboutService } = useSite();
  const { services, common } = content;
  const [filter, setFilter] = useState('all');

  const mergedServices = useMemo(() => {
    const configMap = settings.servicesConfig || {};
    return (services.items || []).map((item) => {
      const cfg = configMap[item.id] || {};
      return {
        ...item,
        icon: item.icon || cfg.icon || 'sparkles',
        image: item.image || cfg.image || '',
        featured: typeof item.featured === 'boolean' ? item.featured : Boolean(cfg.featured),
        detailsUrl: item.detailsUrl || cfg.detailsUrl || ''
      };
    });
  }, [services.items, settings.servicesConfig]);

  const displayedServices = useMemo(() => {
    if (filter === 'featured') {
      return mergedServices.filter((s) => s.featured);
    }
    return mergedServices;
  }, [mergedServices, filter]);

  const hasFeatured = mergedServices.some((s) => s.featured);

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="services-toolbar">
          <Reveal className="section-header">
            {services.eyebrow && (
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                {services.eyebrow}
              </span>
            )}
            <h2 className="section-title">{services.title}</h2>
            <p className="section-subtitle">{services.subtitle}</p>
          </Reveal>

          {hasFeatured && (
            <div className="filter-tabs" role="tablist" aria-label={services.eyebrow}>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`filter-tab ${filter === 'all' ? 'is-active' : ''}`}
                onClick={() => setFilter('all')}
              >
                {services.filterAll}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'featured'}
                className={`filter-tab ${filter === 'featured' ? 'is-active' : ''}`}
                onClick={() => setFilter('featured')}
              >
                {services.filterFeatured}
              </button>
            </div>
          )}
        </div>

        <div className="services-grid">
          {displayedServices.map((service, index) => (
            <Reveal
              key={service.id}
              as="article"
              className={`service-card ${service.featured ? 'is-featured' : ''}`}
              delay={index % 3}
            >
              {service.image && (
                <SmartImage
                  src={service.image}
                  alt={service.title}
                  className="service-media"
                />
              )}

              <div className="service-card-head">
                <span className="icon-box">
                  <Icon name={service.icon} size={22} />
                </span>
                <div className="service-card-meta">
                  {service.featured && (
                    <span className="badge badge-featured">
                      <Icon name="sparkles" size={12} />
                      <span>{common.featuredBadge}</span>
                    </span>
                  )}
                  <span className="index-label">{String(index + 1).padStart(2, '0')}</span>
                </div>
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <div className="service-card-footer">
                {service.detailsUrl ? (
                  <a
                    href={service.detailsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-link-btn"
                  >
                    <span>{service.detailsLabel || common.learnMore}</span>
                    <Icon name="external-link" size={15} />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="service-link-btn"
                    onClick={() => inquireAboutService(service.id)}
                  >
                    <span>{service.detailsLabel || common.requestService}</span>
                    <Icon name="arrow-right" size={15} className="dir-arrow" />
                  </button>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
