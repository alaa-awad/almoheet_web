import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GooglePlayIcon, Icon } from './Icon';
import { Reveal, SmartImage } from './SmartImage';
import { useSite } from './SiteContext';

export default function ProjectDetails() {
  const { id } = useParams();
  const { settings, content, scrollToSection } = useSite();
  const { projects, common } = content;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  const project = useMemo(() => {
    const localized = (projects.items || []).find((item) => item.id === id);
    if (!localized) return null;
    const cfg = settings.projectsConfig?.[id] || {};
    return {
      ...localized,
      cover: localized.cover || cfg.cover || settings.images?.fallback,
      googlePlayUrl: localized.googlePlayUrl || cfg.googlePlayUrl || '',
      packageId: localized.packageId || cfg.packageId || '',
      technologies: Array.isArray(localized.technologies)
        ? localized.technologies
        : Array.isArray(cfg.technologies)
          ? cfg.technologies
          : [],
      screenshots: Array.isArray(localized.screenshots)
        ? localized.screenshots
        : Array.isArray(cfg.screenshots)
          ? cfg.screenshots
          : []
    };
  }, [id, projects.items, settings.projectsConfig, settings.images]);

  if (!project) {
    return (
      <section className="project-details-page">
        <div className="container">
          <div className="not-found-card">
            <h1>{projects.projectNotFoundTitle}</h1>
            <p>{projects.projectNotFoundDescription}</p>
            <Link to="/" className="btn btn-primary">
              <span>{common.backToHome}</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="project-details-page">
      <div className="container">
        <button
          type="button"
          className="back-link"
          style={{ border: 'none', background: 'transparent', padding: 0 }}
          onClick={() => scrollToSection('projects')}
        >
          <Icon name="arrow-left" size={18} className="dir-arrow" />
          <span>{common.backToProjects}</span>
        </button>

        <div className="project-detail-hero">
          <Reveal className="project-detail-info">
            <span className="badge badge-category">{project.category}</span>
            <h1>{project.name}</h1>
            <p>{project.fullDescription || project.shortDescription}</p>

            <div className="project-detail-meta-row">
              <div className="meta-pill">
                <strong>{projects.categoryLabel}:</strong>
                <span>{project.category}</span>
              </div>
              {project.packageId && (
                <div className="meta-pill">
                  <strong>{projects.packageLabel}:</strong>
                  <span className="ltr-value" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    {project.packageId}
                  </span>
                </div>
              )}
            </div>

            {project.googlePlayUrl && (
              <a
                href={project.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                <GooglePlayIcon size={18} />
                <span>{common.googlePlay}</span>
                <Icon name="external-link" size={16} />
              </a>
            )}
          </Reveal>

          <Reveal className="project-detail-cover" delay={1}>
            <SmartImage src={project.cover} alt={project.coverAlt || project.name} eager />
          </Reveal>
        </div>

        <div className="project-detail-grid">
          {Array.isArray(project.features) && project.features.length > 0 && (
            <Reveal className="detail-panel">
              <h2>{projects.featuresTitle}</h2>
              <ul className="feature-list">
                {project.features.map((feature, idx) => (
                  <li key={idx}>
                    <Icon name="check-circle" size={19} className="feature-check" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {project.technologies.length > 0 && (
            <Reveal className="detail-panel" delay={1}>
              <h2>{projects.techTitle}</h2>
              <div className="project-tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag" style={{ fontSize: '0.84rem', padding: '0.4rem 0.85rem' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        <Reveal className="detail-panel">
          <h2>{projects.screenshotsTitle}</h2>
          {project.screenshots.length > 0 ? (
            <div className="screenshots-grid">
              {project.screenshots.map((shot, idx) => (
                <SmartImage
                  key={idx}
                  src={typeof shot === 'string' ? shot : shot.url}
                  alt={typeof shot === 'string' ? `${project.name} ${idx + 1}` : shot.alt || project.name}
                  className="screenshot-item"
                />
              ))}
            </div>
          ) : (
            <div className="screenshots-empty">
              <Icon name="image" size={32} />
              <p>{projects.screenshotsPlaceholder}</p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
