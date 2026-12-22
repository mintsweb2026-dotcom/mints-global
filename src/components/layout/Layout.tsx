/**
 * Layout — root shell for all pages.
 * 
 * This file has been refactored (Tier 4) from a 603-line monolith into:
 *   - Navbar.tsx      — navigation header + mobile menu
 *   - Footer.tsx      — footer columns, newsletter, legal
 *   - FloatingButtons.tsx — WhatsApp CTA + scroll-to-top
 *
 * Tier 1 fixes applied here:
 *   - Single scroll listener source (moved into Navbar via useMotionValueEvent)
 *   - ScrollRestoration for correct scroll position on back-navigation
 *   - RTL/LTR language direction handling preserved
 */
import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { extractLangFromPath, stripLanguagePrefix } from '../../lib/url-normalizer';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingButtons } from './FloatingButtons';
import { Breadcrumbs } from '../Breadcrumbs';
import { CookieBanner } from '../CookieBanner';
import { JsonLd } from '../JsonLd';
import CrispChat from '../CrispChat';

const sitewideSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.mintsglobal.ae/#organization',
      name: 'Mints Global',
      legalName: 'MINTS IT & ADVERTISEMENT FZC LLC',
      alternateName: 'Mints Global Digital Agency',
      url: 'https://www.mintsglobal.ae/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.mintsglobal.ae/logo-07.webp',
        width: 1000,
        height: 1000,
      },
      image: 'https://www.mintsglobal.ae/images/og-mintsglobal-1200x630.jpg',
      description: 'Technology, custom software engineering, cybersecurity and digital marketing company serving Dubai, UAE, GCC, UK and Europe.',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+971-50-294-3916',
          contactType: 'customer service',
          areaServed: ['AE', 'GB', 'DE'],
          availableLanguage: ['en', 'ar', 'de'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+44-7899-727950',
          contactType: 'customer service',
          areaServed: 'GB',
          availableLanguage: ['en'],
        },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Office #315, 3rd Floor, Bank Street Building, Bur Dubai',
        addressLocality: 'Dubai',
        addressRegion: 'Dubai',
        addressCountry: 'AE',
      },
      sameAs: [
        'https://www.linkedin.com/company/mints-dubai',
        'https://www.instagram.com/mints.global/',
        'https://www.instagram.com/mints.creative/',
        'https://www.facebook.com/mintsglobal',
      ],
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': 'https://www.mintsglobal.ae/#localbusiness',
      name: 'Mints Global',
      url: 'https://www.mintsglobal.ae/',
      logo: 'https://www.mintsglobal.ae/logo-07.webp',
      image: 'https://www.mintsglobal.ae/images/og-mintsglobal-1200x630.jpg',
      description: 'Custom software development, cybersecurity services and digital marketing company in Dubai, UAE.',
      parentOrganization: {
        '@id': 'https://www.mintsglobal.ae/#organization',
      },
      telephone: '+971-50-294-3916',
      email: 'info@mintsglobal.ae',
      priceRange: '$$$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Office #315, 3rd Floor, Bank Street Building, Bur Dubai',
        addressLocality: 'Dubai',
        addressRegion: 'Dubai',
        addressCountry: 'AE',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 25.2532,
        longitude: 55.3005,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
      ],
      sameAs: [
        'https://www.linkedin.com/company/mints-dubai',
        'https://www.instagram.com/mints.global/',
        'https://www.instagram.com/mints.creative/',
        'https://www.facebook.com/mintsglobal',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.mintsglobal.ae/#website',
      url: 'https://www.mintsglobal.ae/',
      name: 'Mints Global',
      publisher: {
        '@id': 'https://www.mintsglobal.ae/#organization',
      },
      inLanguage: ['en', 'ar', 'de'],
    },
  ],
};

export function Layout() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Resolve language preference deterministically post-hydration (path prefix > ?lang= > localStorage)
  useEffect(() => {
    const pathLang = extractLangFromPath(location.pathname);
    if (pathLang !== 'en') {
      if (i18n.language !== pathLang) {
        i18n.changeLanguage(pathLang);
      }
      return;
    }
    const params = new URLSearchParams(location.search);
    const urlLang = params.get('lang');
    let storedLang: string | null = null;
    try {
      storedLang = localStorage.getItem('i18nextLng');
    } catch {
      storedLang = null;
    }
    const target =
      urlLang && ['en', 'ar', 'de'].includes(urlLang)
        ? urlLang
        : storedLang && ['en', 'ar', 'de'].includes(storedLang)
          ? storedLang
          : null;
    if (target && target !== i18n.language) {
      i18n.changeLanguage(target);
    }
  }, [location.pathname, location.search, i18n]);

  // RTL / LTR direction based on language
  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.body.dir = dir;
    document.documentElement.lang = i18n.language;
    if (i18n.language === 'ar') {
      document.body.classList.add('font-arabic');
    } else {
      document.body.classList.remove('font-arabic');
    }
  }, [i18n.language]);

  // Close mobile menu and handle fragment scrolling or scroll-to-top on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (!el) return;
        const prefersReduced =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        if (typeof el.focus === 'function') {
          el.focus({ preventScroll: true });
        }
      };
      requestAnimationFrame(scrollToTarget);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen relative flex flex-col selection:bg-olive-500 selection:text-white pb-[var(--cookie-banner-height,0px)] md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#10251B] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        {t('common.skipToContent', 'Skip to main content')}
      </a>
      <JsonLd data={sitewideSchema} />

      <Navbar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* Main content — blurred when mobile menu is open */}
      <div
        className={cn(
          'flex-1 flex flex-col w-full relative transition-opacity duration-300',
          mobileMenuOpen ? 'opacity-30 blur-sm pointer-events-none select-none' : 'opacity-100',
        )}
      >
        <main
          id="main-content"
          tabIndex={-1}
          className={cn('flex-1 flex flex-col w-full relative z-10 focus:outline-none', stripLanguagePrefix(location.pathname) !== '/' && 'pt-[88px] md:pt-[104px]')}
        >
          <Breadcrumbs />
          <Outlet />
        </main>

        <Footer />
      </div>

      <FloatingButtons hidden={mobileMenuOpen} />
      <CrispChat />
      <CookieBanner />
    </div>
  );
}
