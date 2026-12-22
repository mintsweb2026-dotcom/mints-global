import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import {
  Menu, X, Leaf, Code2, ShieldAlert, ChevronDown, Globe, ExternalLink, ArrowUpRight, Phone, MessageCircle,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { buildLocalizedPath, stripLanguagePrefix, SupportedLang } from '../../lib/url-normalizer';
import { Logo } from '../Logo';

function MobileAccordion({
  id, title, links, closeMenu, isOpen, onToggle,
}: {
  id: string;
  title: string;
  links: { path: string; label: string }[];
  closeMenu: () => void;
  isOpen: boolean;
  onToggle: (id: string | null) => void;
}) {
  const location = useLocation();
  return (
    <div className="border-b border-[#DDE3DC] py-3">
      <button
        type="button"
        onClick={() => onToggle(isOpen ? null : id)}
        aria-expanded={isOpen}
        className="w-full text-left text-[#191D19] hover:text-[#42633A] cursor-pointer flex items-center justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#42633A] rounded py-1 transition-colors font-semibold text-base"
      >
        <span>{title}</span>
        <ChevronDown size={16} className={cn('transition-transform duration-200 text-[#42633A]', isOpen ? 'rotate-180' : '')} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-2.5 pt-2.5 pl-4 border-l-2 border-[#E4EBDD] mt-2 text-sm">
              {links.map((link, i) => (
                link.path.startsWith('http') ? (
                  <a
                    key={i}
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="flex items-center justify-between py-1 text-[#191D19] hover:text-[#42633A] transition-colors font-medium"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} className="text-[#42633A]" />
                  </a>
                ) : (
                  <Link
                    key={i}
                    to={link.path}
                    onClick={closeMenu}
                    aria-current={location.pathname === link.path ? 'page' : undefined}
                    className={cn(
                      'py-1 transition-colors rounded font-medium',
                      location.pathname === link.path ? 'text-[#42633A] font-semibold' : 'text-[#616860] hover:text-[#191D19]'
                    )}
                  >
                    {link.label}
                  </Link>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar({
  mobileMenuOpen,
  setMobileMenuOpen,
}: {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = stripLanguagePrefix(location.pathname) === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'products' | 'company' | 'lang' | null>(null);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);
  const { scrollY } = useScroll();

  const isTransparent = isHome && !isScrolled;

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 24);
  });

  // Close menus on Escape and lock body scroll when mobile drawer is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setMobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname]);

  const changeLanguage = (lng: string) => {
    const targetLang = (['en', 'ar', 'de'].includes(lng) ? lng : 'en') as SupportedLang;
    i18n.changeLanguage(targetLang);
    try {
      localStorage.setItem('i18nextLng', targetLang);
    } catch {
      // ignore storage errors
    }
    const params = new URLSearchParams(location.search);
    params.delete('lang');
    const qs = params.toString();
    const targetPath = buildLocalizedPath(location.pathname, targetLang);
    navigate(`${targetPath}${qs ? `?${qs}` : ''}`, { replace: true });
    setOpenMenu(null);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'transition-colors py-2 relative text-[15px] font-medium whitespace-nowrap',
      isActive
        ? isTransparent
          ? 'text-white font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#A5BD79]'
          : 'text-[#10251B] font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#42633A]'
        : isTransparent
          ? 'text-white/90 hover:text-white'
          : 'text-[#191D19] hover:text-[#42633A]'
    );

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-[55] transition-all duration-200',
          isTransparent && !mobileMenuOpen
            ? 'bg-gradient-to-b from-[#0B100D]/75 to-transparent py-3.5 md:py-4 border-b border-transparent'
            : 'bg-white/95 backdrop-blur-md py-3 md:py-3.5 border-b border-[#DDE3DC]'
        )}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw] flex items-center justify-between gap-4 relative">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="z-50 hover:opacity-85 transition-opacity shrink-0" aria-label="Mints Global — Home">
            <Logo variant={isTransparent && !mobileMenuOpen ? 'light' : 'dark'} className="text-[2.1rem] sm:text-[2.4rem] md:text-[2.75rem]" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7 font-sans">
            {/* Services Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('services')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <NavLink
                to="/services"
                onFocus={() => setOpenMenu('services')}
                aria-expanded={openMenu === 'services'}
                className={({ isActive }) => cn(navLinkClass({ isActive }), 'inline-flex items-center gap-1')}
              >
                <span>{t('nav.services', 'Services')}</span>
                <ChevronDown size={14} className={cn('transition-transform duration-200', openMenu === 'services' && 'rotate-180')} />
              </NavLink>

              <div
                className={cn(
                  'fixed left-1/2 -translate-x-1/2 top-[68px] pt-3 w-[1040px] max-w-[calc(100vw-3rem)] transition-all duration-200 z-50',
                  openMenu === 'services' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                )}
              >
                <div className="bg-white border border-[#DDE3DC] rounded-xl p-8 shadow-xl">
                  <div className="grid grid-cols-3 gap-10">
                    {/* Digital Marketing */}
                    <div>
                      <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#DDE3DC]">
                        <div className="w-8 h-8 rounded-lg border border-[#DDE3DC] flex items-center justify-center bg-[#E4EBDD]">
                          <Leaf className="text-[#42633A]" size={16} />
                        </div>
                        <h4 className="text-[#191D19] text-xs font-semibold uppercase tracking-wider">Digital Marketing</h4>
                      </div>
                      <ul className="space-y-3.5">
                        {[
                          { to: '/digital-marketing/performance-marketing', label: 'Performance Marketing', desc: 'Paid search and social campaigns engineered around measurable revenue.' },
                          { to: '/digital-marketing/seo', label: 'Search Engine Optimisation', desc: 'Technical audits, regional search visibility and organic growth.' },
                          { to: '/digital-marketing/smm', label: 'Social Media Marketing', desc: 'Consistent editorial content and community management.' },
                          { to: '/digital-marketing/branding', label: 'Branding & Strategy', desc: 'Positioning, visual identity and brand architecture.' },
                          { to: '/digital-marketing/video-production', label: 'Video Production', desc: 'Commercial shoots, reels and campaign films.' },
                          { to: '/digital-marketing/photography-graphics', label: 'Photography & Graphics', desc: 'Editorial product photography, lookbooks and campaign visuals.' },
                        ].map((item) => (
                          <li key={item.to}>
                            <Link to={item.to} onClick={() => setOpenMenu(null)} className="group block">
                              <div className="font-semibold text-sm text-[#191D19] group-hover:text-[#42633A] transition-colors">{item.label}</div>
                              <div className="text-xs text-[#616860] mt-0.5 leading-snug">{item.desc}</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Software Engineering */}
                    <div>
                      <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#DDE3DC]">
                        <div className="w-8 h-8 rounded-lg border border-[#DDE3DC] flex items-center justify-center bg-[#E4EBDD]">
                          <Code2 className="text-[#42633A]" size={16} />
                        </div>
                        <h4 className="text-[#191D19] text-xs font-semibold uppercase tracking-wider">Software Engineering</h4>
                      </div>
                      <ul className="space-y-3.5">
                        {[
                          { to: '/software-development/website-development', label: 'Website Development', desc: 'Fast, accessible corporate and marketing websites.' },
                          { to: '/software-development/web-apps', label: 'Web Applications', desc: 'Custom portals and full-stack platforms in React, Node and Python.' },
                          { to: '/software-development/mobile-apps', label: 'Mobile Applications', desc: 'Reliable iOS and Android applications for enterprise and consumer.' },
                          { to: '/software-development/erp-solutions', label: 'ERP Solutions', desc: 'Integrated inventory, HR, finance and operations systems.' },
                          { to: '/software-development/crm-development', label: 'CRM Development', desc: 'Tailored customer pipelines and workflow automation.' },
                          { to: '/software-development/ecommerce', label: 'E-commerce', desc: 'High-conversion storefronts with regional payment gateways.' },
                        ].map((item) => (
                          <li key={item.to}>
                            <Link to={item.to} onClick={() => setOpenMenu(null)} className="group block">
                              <div className="font-semibold text-sm text-[#191D19] group-hover:text-[#42633A] transition-colors">{item.label}</div>
                              <div className="text-xs text-[#616860] mt-0.5 leading-snug">{item.desc}</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Cybersecurity */}
                    <div>
                      <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#DDE3DC]">
                        <div className="w-8 h-8 rounded-lg border border-[#DDE3DC] flex items-center justify-center bg-[#E4EBDD]">
                          <ShieldAlert className="text-[#42633A]" size={16} />
                        </div>
                        <h4 className="text-[#191D19] text-xs font-semibold uppercase tracking-wider">Cybersecurity</h4>
                      </div>
                      <ul className="space-y-3.5">
                        {[
                          { to: '/cyber-security/offensive-security', label: 'Offensive Security', desc: 'Penetration testing and vulnerability assessments.' },
                          { to: '/cyber-security/cloud-security', label: 'Cloud Security', desc: 'Configuration hardening for AWS, Azure and Google Cloud.' },
                          { to: '/cyber-security/incident-response', label: 'Incident Response', desc: 'Containment, investigation and recovery support.' },
                          { to: '/cyber-security/managed-advisory', label: 'Managed Security', desc: 'Virtual CISO advisory and ongoing security governance.' },
                          { to: '/cyber-security/compliance-grc', label: 'Compliance & GRC', desc: 'Readiness for ISO 27001, UAE PDPL and NESA controls.' },
                          { to: '/cyber-security/ot-iot-security', label: 'OT / IoT Security', desc: 'Assessments for industrial and connected environments.' },
                        ].map((item) => (
                          <li key={item.to}>
                            <Link to={item.to} onClick={() => setOpenMenu(null)} className="group block">
                              <div className="font-semibold text-sm text-[#191D19] group-hover:text-[#42633A] transition-colors">{item.label}</div>
                              <div className="text-xs text-[#616860] mt-0.5 leading-snug">{item.desc}</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('products')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <NavLink
                to="/products"
                onFocus={() => setOpenMenu('products')}
                aria-expanded={openMenu === 'products'}
                className={({ isActive }) => cn(navLinkClass({ isActive }), 'inline-flex items-center gap-1')}
              >
                <span>{t('nav.products', 'Products')}</span>
                <ChevronDown size={14} className={cn('transition-transform duration-200', openMenu === 'products' && 'rotate-180')} />
              </NavLink>
              <div
                className={cn(
                  'absolute top-full left-0 pt-3 w-72 transition-all duration-200 z-50',
                  openMenu === 'products' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                )}
              >
                <div className="bg-white border border-[#DDE3DC] rounded-xl p-3 shadow-lg space-y-1">
                  <Link to="/products/mints-erp" onClick={() => setOpenMenu(null)} className="block p-2.5 rounded-lg hover:bg-[#F8F8F4] transition-colors">
                    <div className="font-semibold text-sm text-[#191D19]">Mints ERP</div>
                    <div className="text-xs text-[#616860]">HR, CRM, finance and operations platform</div>
                  </Link>
                  <Link to="/products/shielddesk" onClick={() => setOpenMenu(null)} className="block p-2.5 rounded-lg hover:bg-[#F8F8F4] transition-colors">
                    <div className="font-semibold text-sm text-[#191D19]">ShieldDesk</div>
                    <div className="text-xs text-[#616860]">Autonomous SOC &amp; remediation platform</div>
                  </Link>
                  <a href="https://portfolio.mintsglobal.tech/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#F8F8F4] transition-colors">
                    <div>
                      <div className="font-semibold text-sm text-[#191D19]">Interactive Demonstrations</div>
                      <div className="text-xs text-[#616860]">Live product demos</div>
                    </div>
                    <ExternalLink size={14} className="text-[#42633A]" />
                  </a>
                  <div className="pt-1 border-t border-[#DDE3DC]">
                    <Link to="/products" onClick={() => setOpenMenu(null)} className="block p-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#42633A] hover:bg-[#E4EBDD]/50 transition-colors">
                      View all products →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <NavLink to="/work" className={navLinkClass}>
              {t('nav.work', 'Work')}
            </NavLink>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('company')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <NavLink
                to="/about"
                onFocus={() => setOpenMenu('company')}
                aria-expanded={openMenu === 'company'}
                className={({ isActive }) => cn(navLinkClass({ isActive }), 'inline-flex items-center gap-1')}
              >
                <span>{t('nav.company', 'Company')}</span>
                <ChevronDown size={14} className={cn('transition-transform duration-200', openMenu === 'company' && 'rotate-180')} />
              </NavLink>
              <div
                className={cn(
                  'absolute top-full left-0 pt-3 w-64 transition-all duration-200 z-50',
                  openMenu === 'company' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                )}
              >
                <div className="bg-white border border-[#DDE3DC] rounded-xl p-2 shadow-lg space-y-0.5">
                  {[
                    { to: '/about', label: 'About & Leadership' },
                    { to: '/trust', label: 'Security & Trust Centre' },
                    { to: '/cyber-security/emergency-response', label: 'Emergency Incident Response' },
                    { to: '/contact', label: 'Contact Us' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#191D19] hover:bg-[#F8F8F4] hover:text-[#42633A] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <NavLink to="/blog" className={navLinkClass}>
              {t('nav.blog', 'Insights')}
            </NavLink>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 z-50">
            {/* Language Switcher */}
            <div
              className="hidden md:block relative"
              onMouseEnter={() => setOpenMenu('lang')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'lang' ? null : 'lang')}
                aria-expanded={openMenu === 'lang'}
                aria-label="Select language"
                className={cn(
                  'flex items-center gap-1.5 transition-colors rounded-lg px-3 py-2 text-xs font-medium cursor-pointer',
                  isTransparent
                    ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                    : 'bg-[#F8F8F4] hover:bg-[#E4EBDD] text-[#191D19] border border-[#DDE3DC]'
                )}
              >
                <Globe size={14} />
                <span>{i18n.language === 'ar' ? 'العربية' : i18n.language === 'de' ? 'Deutsch' : 'EN'}</span>
                <ChevronDown size={12} className="opacity-70" />
              </button>
              <div
                className={cn(
                  'absolute top-full right-0 pt-2 transition-all duration-200 z-50',
                  openMenu === 'lang' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                )}
              >
                <div className="bg-white border border-[#DDE3DC] rounded-lg p-1.5 shadow-lg flex flex-col gap-0.5 min-w-[130px]">
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'ar', label: 'العربية' },
                    { code: 'de', label: 'Deutsch' },
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => changeLanguage(lang.code)}
                      aria-pressed={i18n.language === lang.code}
                      className={cn(
                        'px-3 py-1.5 text-left rounded-md transition-colors text-xs font-semibold cursor-pointer',
                        i18n.language === lang.code ? 'bg-[#10251B] text-white' : 'hover:bg-[#F8F8F4] text-[#191D19]'
                      )}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className={cn(
                'hidden sm:inline-flex items-center justify-center gap-2 px-5 h-11 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap',
                isTransparent
                  ? 'bg-white text-[#10251B] hover:bg-[#E4EBDD]'
                  : 'bg-[#10251B] text-white hover:bg-[#42633A]'
              )}
            >
              <span>{t('nav.letsTalk', "Let's Talk")}</span>
            </Link>

            {/* Mobile menu button */}
            <button
              type="button"
              className={cn(
                'lg:hidden z-50 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#42633A] cursor-pointer',
                mobileMenuOpen
                  ? 'text-[#191D19]'
                  : isTransparent
                    ? 'text-white hover:text-[#E4EBDD]'
                    : 'text-[#191D19] hover:text-[#42633A]'
              )}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[50] bg-white flex flex-col pt-20 pb-8 px-5 overflow-y-auto"
            style={{ paddingBottom: 'max(2rem, env(safe-area-inset-bottom))' }}
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col w-full max-w-md mx-auto">
              <MobileAccordion
                id="services"
                title="Services"
                isOpen={openMobileSection === 'services'}
                onToggle={setOpenMobileSection}
                links={[
                  { path: '/services', label: 'All Services Overview' },
                  { path: '/digital-marketing', label: 'Digital Marketing & Creative' },
                  { path: '/software-development', label: 'Software Engineering' },
                  { path: '/cyber-security', label: 'Cybersecurity' },
                ]}
                closeMenu={() => setMobileMenuOpen(false)}
              />
              <MobileAccordion
                id="products"
                title="Products"
                isOpen={openMobileSection === 'products'}
                onToggle={setOpenMobileSection}
                links={[
                  { path: '/products', label: 'All Products' },
                  { path: '/products/mints-erp', label: 'Mints ERP' },
                  { path: '/products/shielddesk', label: 'ShieldDesk' },
                  { path: 'https://portfolio.mintsglobal.tech/', label: 'Interactive Demonstrations' },
                ]}
                closeMenu={() => setMobileMenuOpen(false)}
              />
              <Link to="/work" onClick={() => setMobileMenuOpen(false)} className="border-b border-[#DDE3DC] py-4 text-base font-semibold text-[#191D19]">
                Work
              </Link>
              <MobileAccordion
                id="company"
                title="Company"
                isOpen={openMobileSection === 'company'}
                onToggle={setOpenMobileSection}
                links={[
                  { path: '/about', label: 'About & Leadership' },
                  { path: '/trust', label: 'Security & Trust Centre' },
                  { path: '/cyber-security/emergency-response', label: 'Emergency Incident Response' },
                  { path: '/contact', label: 'Contact Us' },
                ]}
                closeMenu={() => setMobileMenuOpen(false)}
              />
              <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="border-b border-[#DDE3DC] py-4 text-base font-semibold text-[#191D19]">
                Insights
              </Link>

              <div className="mt-6 space-y-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm flex items-center justify-center"
                >
                  Let&apos;s Talk
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="tel:+971502943916"
                    className="h-11 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <Phone size={15} className="text-[#42633A]" /> Call UAE
                  </a>
                  <a
                    href="https://wa.me/971502943916"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={15} className="text-[#42633A]" /> WhatsApp
                  </a>
                </div>
              </div>

              <div className="mt-6 flex justify-center gap-2" dir="ltr">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'ar', label: 'العربية' },
                  { code: 'de', label: 'Deutsch' },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => changeLanguage(lang.code)}
                    className={cn(
                      'px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer',
                      i18n.language === lang.code
                        ? 'bg-[#10251B] text-white border-[#10251B]'
                        : 'bg-[#F8F8F4] text-[#616860] border-[#DDE3DC]'
                    )}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
