import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import settings from '../data/settings.json';
import arData from '../data/ar.json';
import enData from '../data/en.json';

const TRANSLATIONS = {
  ar: arData,
  en: enData
};

const STORAGE_KEY = 'almoheet_lang';
const SiteContext = createContext(null);

function getInitialLanguage() {
  const supported = (settings.supportedLanguages || []).map((l) => l.code);
  const fallback = supported.includes(settings.defaultLanguage) ? settings.defaultLanguage : 'ar';

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && supported.includes(saved)) return saved;
  } catch {
    // Ignore storage access errors
  }

  return fallback;
}

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SiteProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLanguage);
  const [selectedService, setSelectedService] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const langConfig = useMemo(() => {
    return (
      settings.supportedLanguages.find((item) => item.code === lang) ||
      settings.supportedLanguages[0] || { code: 'ar', dir: 'rtl', locale: 'ar_SY' }
    );
  }, [lang]);

  const content = TRANSLATIONS[lang] || TRANSLATIONS.ar;

  const setLang = useCallback((nextLang) => {
    if (!TRANSLATIONS[nextLang]) return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Sync brand colors from settings.json onto CSS variables
  useEffect(() => {
    const root = document.documentElement;
    const colors = settings.colors || {};
    const map = {
      '--color-primary': colors.primary,
      '--color-secondary': colors.secondary,
      '--color-light': colors.light,
      '--color-mint': colors.mint,
      '--color-dark': colors.dark,
      '--color-bg': colors.background,
      '--color-white': colors.white,
      '--color-error': colors.error
    };
    Object.entries(map).forEach(([key, value]) => {
      if (value) root.style.setProperty(key, value);
    });
  }, []);

  // Sync language, direction, title & SEO meta tags
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', langConfig.code);
    root.setAttribute('dir', langConfig.dir);

    if (content?.seo?.title) {
      document.title = content.seo.title;
      setMetaTag('property', 'og:title', content.seo.title);
    }
    if (content?.seo?.description) {
      setMetaTag('name', 'description', content.seo.description);
      setMetaTag('property', 'og:description', content.seo.description);
    }
    if (langConfig.locale) {
      setMetaTag('property', 'og:locale', langConfig.locale);
    }
    if (settings.images?.ogImage) {
      setMetaTag('property', 'og:image', settings.images.ogImage);
    }
  }, [langConfig, content]);

  const buildWhatsAppUrl = useCallback(
    (customMessage) => {
      const number = String(settings.contact?.whatsappNumber || '').replace(/[^\d]/g, '');
      if (!number) return '';
      const message = customMessage || content?.common?.whatsappPrefill || '';
      return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
    },
    [content]
  );

  // Determine which statistics have valid numeric values
  const visibleStatistics = useMemo(() => {
    return (settings.statistics || []).filter((stat) => {
      if (stat.value === null || stat.value === undefined || stat.value === '') return false;
      return !Number.isNaN(Number(stat.value));
    });
  }, []);

  const hasStatistics = visibleStatistics.length > 0;

  // Smooth scroll to a section from any route
  const scrollToSection = useCallback(
    (sectionId) => {
      const performScroll = () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };

      if (location.pathname !== '/') {
        navigate('/');
        window.setTimeout(performScroll, 80);
      } else {
        performScroll();
      }
    },
    [location.pathname, navigate]
  );

  const inquireAboutService = useCallback(
    (serviceId) => {
      setSelectedService(serviceId);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const value = useMemo(
    () => ({
      settings,
      lang,
      langConfig,
      setLang,
      content,
      buildWhatsAppUrl,
      visibleStatistics,
      hasStatistics,
      scrollToSection,
      selectedService,
      setSelectedService,
      inquireAboutService
    }),
    [
      lang,
      langConfig,
      setLang,
      content,
      buildWhatsAppUrl,
      visibleStatistics,
      hasStatistics,
      scrollToSection,
      selectedService,
      inquireAboutService
    ]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
