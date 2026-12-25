import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Icon, WhatsAppIcon } from './Icon';
import { useSite } from './SiteContext';

export default function Navbar() {
  const { settings, lang, setLang, content, buildWhatsAppUrl, hasStatistics, scrollToSection } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();

  const navItems = useMemo(() => {
    const items = [
      { id: 'home', label: content.nav.home },
      { id: 'about', label: content.nav.about },
      { id: 'services', label: content.nav.services },
      { id: 'projects', label: content.nav.projects },
      ...(hasStatistics ? [{ id: 'statistics', label: content.nav.statistics }] : []),
      { id: 'contact', label: content.nav.contact }
    ];
    return items;
  }, [content.nav, hasStatistics]);

  // Reset logo error if URL changes
  useEffect(() => {
    setLogoError(false);
  }, [settings.brand.logoUrl]);

  // Track sticky scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section scroll spy on home route
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('projects');
      return;
    }

    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname, navItems]);

  // Close mobile menu on route change or Escape key
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveSection(id);
    scrollToSection(id);
  };

  const whatsappUrl = buildWhatsAppUrl();
  const logoSrc = settings.brand.logoUrl;

  const renderBrand = () => (
    <a
      href="/#home"
      className="brand-link"
      onClick={(e) => handleNavClick(e, 'home')}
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
          <span className="brand-wordmark-main">{content.common.brandName}</span>
          <span className="brand-wordmark-sub">{content.common.brandSub}</span>
        </span>
      )}
    </a>
  );

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          {renderBrand()}

          <nav className="nav-links" aria-label={content.nav.home}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="lang-switcher" role="group" aria-label={content.common.switchLanguage}>
              {(settings.supportedLanguages || []).map((option) => (
                <button
                  key={option.code}
                  type="button"
                  className={`lang-btn ${lang === option.code ? 'is-active' : ''}`}
                  onClick={() => setLang(option.code)}
                  aria-pressed={lang === option.code}
                >
                  {option.shortLabel}
                </button>
              ))}
            </div>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <WhatsAppIcon size={16} />
                <span>{content.common.whatsappButton}</span>
              </a>
            )}

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label={content.common.menuOpen}
              aria-expanded={menuOpen}
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`mobile-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <aside
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label={content.common.menuOpen}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-header">
          {renderBrand()}
          <button
            type="button"
            className="mobile-menu-btn"
            style={{ display: 'inline-flex' }}
            onClick={() => setMenuOpen(false)}
            aria-label={content.common.menuClose}
          >
            <Icon name="x" size={20} />
          </button>
        </div>

        <nav className="mobile-nav-list">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              <span>{item.label}</span>
              <Icon name="arrow-right" size={16} className="dir-arrow" />
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <div className="lang-switcher" role="group" aria-label={content.common.switchLanguage} style={{ alignSelf: 'flex-start' }}>
            {(settings.supportedLanguages || []).map((option) => (
              <button
                key={option.code}
                type="button"
                className={`lang-btn ${lang === option.code ? 'is-active' : ''}`}
                onClick={() => setLang(option.code)}
                aria-pressed={lang === option.code}
              >
                {option.label}
              </button>
            ))}
          </div>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-full"
            >
              <WhatsAppIcon size={18} />
              <span>{content.common.whatsappChat}</span>
            </a>
          )}
        </div>
      </aside>
    </>
  );
}
