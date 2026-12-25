import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { GooglePlayIcon, Icon } from './Icon';
import { Reveal, SmartImage } from './SmartImage';
import { useSite } from './SiteContext';

export default function Projects() {
  const { settings, content } = useSite();
  const { projects, common } = content;

  const mergedProjects = useMemo(() => {
    const configMap = settings.projectsConfig || {};
    return (projects.items || []).map((item) => {
      const cfg = configMap[item.id] || {};
      return {
        ...item,
        cover: item.cover || cfg.cover || settings.images?.fallback,
        googlePlayUrl: item.googlePlayUrl || cfg.googlePlayUrl || '',
        technologies: Array.isArray(item.technologies)
          ? item.technologies
          : Array.isArray(cfg.technologies)
            ? cfg.technologies
            : []
      };
    });
  }, [projects.items, settings.projectsConfig, settings.images]);

  return (
    <section id="projects" className="section section-surface">
      <div className="container">
        <Reveal className="section-header">
          {projects.eyebrow && (
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {projects.eyebrow}
            </span>
          )}
          <h2 className="section-title">{projects.title}</h2>
          <p className="section-subtitle">{projects.subtitle}</p>
        </Reveal>

        <div className="projects-grid">
          {mergedProjects.map((project, index) => (
            <Reveal key={project.id} as="article" className="project-card" delay={index}>
              <Link
                to={`/projects/${project.id}`}
                className="project-cover-wrap"
                aria-label={project.name}
              >
                <SmartImage
                  src={project.cover}
                  alt={project.coverAlt || project.name}
                />
              </Link>

              <div className="project-body">
                <div className="project-meta">
                  <span className="badge badge-category">{project.category}</span>
                  <span className="index-label">{String(index + 1).padStart(2, '0')}</span>
                </div>

                <h3>
                  <Link to={`/projects/${project.id}`}>{project.name}</Link>
                </h3>
                <p className="project-desc">{project.shortDescription}</p>

                {project.technologies.length > 0 && (
                  <div className="project-tech-list">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-actions">
                  {project.googlePlayUrl && (
                    <a
                      href={project.googlePlayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <GooglePlayIcon size={15} />
                      <span>{common.googlePlay}</span>
                    </a>
                  )}

                  <Link to={`/projects/${project.id}`} className="btn btn-secondary btn-sm">
                    <span>{projects.viewDetails}</span>
                    <Icon name="arrow-right" size={15} className="dir-arrow" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
