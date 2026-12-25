import { useEffect, useState } from 'react';
import { Icon, WhatsAppIcon } from './Icon';
import { useSite } from './SiteContext';

export default function Footer() {
  const { settings, lang, content, buildWhatsAppUrl, hasStatistics, scrollToSection, inquireAboutService } =
    useSite();
  const { footer, nav, services, common } = content;
  const [logoError, setLogoError] = useState(false);

  const logoSrc = settings.brand.logoLightUrl || settings.brand.logoUrl;

  useEffect(() => {
    setLogoError(false);
  }, [logoSrc]);

  const quickLinks = [
    { id: 'home', label: nav.home },
    { id: 'about', label: nav.about },
    { id: 'services', label: nav.services },
    { id: 'projects', label: nav.projects },
    ...(hasStatistics ? [{ id: 'statistics', label: nav.statistics }] : []),
    { id: 'contact', label: nav.contact }
  ];

  const phone = (settings.contact?.phone || '').trim();
  const phoneHref = settings.contact?.phoneHref || (phone ? `tel:${phone}` : '');
  const email = (settings.contact?.email || '').trim();
  const locationText =
    typeof settings.contact?.location === 'object'
      ? (settings.contact.location?.[lang] || '').trim()
      : String(settings.contact?.location || '').trim();
  const whatsappUrl = buildWhatsAppUrl();

  const activeSocialLinks = (settings.social || []).filter(
    (item) => item.url && item.url.trim().length > 0
  );

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <a
              href="/#home"
              className="brand-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              aria-label={settings.brand.name}
            >
              {logoSrc && !logoError ? (
                <img
                  src={logoSrc}
                  alt={settings.brand.name}
                  className="brand-logo-img"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="brand-wordmark">
                  <span className="brand-wordmark-main" style={{ color: 'var(--color-white)' }}>
                    {common.brandName}
                  </span>
                  <span className="brand-wordmark-sub" style={{ color: 'var(--color-mint)' }}>
                    {common.brandSub}
                  </span>
                </span>
              )}
            </a>
            <p className="footer-brand-desc">{footer.description}</p>
          </div>

          <div className="footer-col">
            <h4>{footer.quickLinksTitle}</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{footer.servicesTitle}</h4>
            <ul className="footer-links">
              {(services.items || []).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => inquireAboutService(service.id)}
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{footer.contactTitle}</h4>
            <ul className="footer-links">
              {phone && (
                <li>
                  <a href={phoneHref} className="footer-contact-item">
                    <Icon name="phone" size={16} />
                    <span className="ltr-value">{phone}</span>
                  </a>
                </li>
              )}

              {whatsappUrl && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-contact-item"
                  >
                    <WhatsAppIcon size={16} />
                    <span>{common.whatsappChat}</span>
                  </a>
                </li>
              )}

              {email && (
                <li>
                  <a href={`mailto:${email}`} className="footer-contact-item">
                    <Icon name="mail" size={16} />
                    <span className="ltr-value">{email}</span>
                  </a>
                </li>
              )}

              {locationText && (
                <li className="footer-contact-item">
                  <Icon name="map-pin" size={16} />
                  <span>{locationText}</span>
                </li>
              )}
            </ul>

            {activeSocialLinks.length > 0 && (
              <>
                <h4 style={{ marginTop: '1.35rem', marginBottom: '0.65rem' }}>
                  {footer.socialTitle}
                </h4>
                <div className="footer-social">
                  {activeSocialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label={social.label}
                    >
                      <Icon name={social.icon} size={18} />
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © <span className="ltr-value">{currentYear}</span> {footer.copyright}{' '}
            <strong>{settings.brand.name}</strong>
          </p>
          <p className="ltr-value" style={{ opacity: 0.8 }}>
            {settings.brand.nameEn}
          </p>
        </div>
      </div>
    </footer>
  );
}
