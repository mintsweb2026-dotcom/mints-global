import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Calendar, User, Phone, MessageCircle, ShieldAlert, Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SEO_DATA } from '../lib/seo-data';
import { SafeImage } from '../components/SafeImage';
import { useWorks } from '../hooks/useWorks';
import { getProjectSlug } from '../data/projects';
import { getPosts, BlogPost, STATIC_POSTS } from '../data/posts';
import { getOptimizedUrl } from './Portfolio';
import { trackEvent } from '../lib/analytics';

export function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as 'en' | 'ar' | 'de') || 'en';
  const meta = SEO_DATA.home[lang] || SEO_DATA.home.en;

  const testimonials = [
    { name: t('testimonials.i1.name'), role: t('testimonials.i1.role'), doc: t('testimonials.i1.doc') },
    { name: t('testimonials.i2.name'), role: t('testimonials.i2.role'), doc: t('testimonials.i2.doc') },
    { name: t('testimonials.i3.name'), role: t('testimonials.i3.role'), doc: t('testimonials.i3.doc') },
    { name: t('testimonials.i4.name'), role: t('testimonials.i4.role'), doc: t('testimonials.i4.doc') },
  ];

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const { works } = useWorks();
  // Balanced homepage showcase across Web Development, Branding, and Photography
  const BALANCED_SLUGS = [
    'garden-ville-real-estate',
    'nux-brand-identity',
    'indian-pravasi-movement-portal',
    'indie-summer-lookbook',
  ];
  const balanced = BALANCED_SLUGS
    .map((slug) => works.find((w) => getProjectSlug(w) === slug))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));
  const selectedWorks = (balanced.length >= 4 ? balanced : works).slice(0, 4);

  const [recentPosts, setRecentPosts] = useState<BlogPost[]>(() => STATIC_POSTS.slice(0, 3));
  useEffect(() => {
    getPosts().then((fetched) => setRecentPosts(fetched.slice(0, 3)));
  }, []);

  return (
    <div className="relative flex flex-col w-full bg-white text-[#191D19]">
      <SEO
        title={meta.title}
        description={meta.description}
        keywords={['digital agency Dubai', 'software development company UAE', 'cybersecurity consultancy Dubai', 'digital marketing agency', 'Mints Global']}
        canonical="/"
        ogImage={lang === 'en' ? 'https://www.mintsglobal.ae/images/og-mintsglobal-1200x630.jpg' : undefined}
        twitterImage={lang === 'en' ? 'https://www.mintsglobal.ae/images/twitter-mintsglobal-1200x628.jpg' : undefined}
      />
      <Helmet>
        <link rel="preload" as="image" href="/web-1.webp" fetchPriority="high" />
      </Helmet>

      {/* 01. ASTRONAUT HERO (Preserved Original Artwork & Green Atmosphere) */}
      <section className="hero-section-responsive relative w-full min-h-[540px] sm:min-h-[640px] h-[100dvh] max-h-[920px] overflow-hidden bg-[#0B100D] flex items-end">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src="/web-1.webp"
            fallbackSrc="/web 1.webp"
            alt="Mints Global astronaut hero in green space atmosphere"
            width="3840"
            height="2160"
            sizes="100vw"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="hero-img-responsive w-full h-full object-cover object-[58%_8%] sm:object-[54%_20%] md:object-center pointer-events-none"
          />
          <div className="absolute inset-x-0 top-0 h-20 md:h-28 bg-gradient-to-b from-[#0B100D]/75 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-[66%] md:h-[56%] bg-gradient-to-t from-[#0B100D] via-[#0B100D]/90 to-transparent pointer-events-none" />
        </div>

        <div className="hero-content-responsive relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw] pb-[calc(1.25rem+var(--cookie-banner-height,0px))] md:pb-16 pt-20 sm:pt-28">
          <div className="max-w-3xl">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-[#E4EBDD] mb-2 sm:mb-4">
              {t('hero.eyebrow', 'Dubai, UAE · Technology & Digital Services')}
            </p>
            <h1 className="hero-h1-responsive font-display font-bold text-white text-[clamp(1.5rem,5.2vw,5.25rem)] leading-[1.06] tracking-[-0.025em] mb-2.5 sm:mb-5">
              <span className="block sm:whitespace-nowrap">{t('hero.h1Line1', 'We build software.')}</span>
              <span className="block sm:whitespace-nowrap">{t('hero.h1Line2', 'Grow brands.')}</span>
              <span className="block sm:whitespace-nowrap">{t('hero.h1Line3', 'Secure businesses.')}</span>
            </h1>
            <p className="hero-subtitle-responsive text-[#E4EBDD]/90 text-[14px] sm:text-base md:text-lg leading-relaxed max-w-[600px] mb-4 sm:mb-8">
              {t('hero.subtitle', 'Mints Global brings software engineers, cybersecurity specialists and creative teams together to help businesses across the UAE and international markets.')}
            </p>
            <div data-primary-cta className="grid grid-cols-1 min-[400px]:flex min-[400px]:flex-wrap items-center gap-3 sm:gap-4">
              <Link
                to="/work"
                onClick={() => trackEvent('hero_primary_cta_clicked', { cta: 'explore_work', lang })}
                className="w-full min-[400px]:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 min-h-[48px] md:h-14 rounded-lg bg-[#42633A] text-white font-semibold text-sm md:text-base hover:bg-[#687A3B] transition-colors whitespace-nowrap"
              >
                <span>{t('hero.exploreWork', 'Explore our work')}</span>
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/contact"
                onClick={() => trackEvent('hero_secondary_cta_clicked', { cta: 'talk_to_team', lang })}
                className="w-full min-[400px]:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 min-h-[48px] md:h-14 rounded-lg bg-white/10 backdrop-blur-sm border border-white/25 text-white font-semibold text-sm md:text-base hover:bg-white hover:text-[#10251B] transition-colors whitespace-nowrap"
              >
                <span>{t('hero.talkToTeam', 'Talk to our team')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02. SELECTED CLIENT WORK */}
      <section className="py-8 md:py-22 bg-white border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-7 md:mb-14">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-2">{t('homeExtra.portfolioEyebrow', 'Portfolio')}</p>
              <h2 className="font-display font-bold text-[clamp(1.85rem,4vw,3.5rem)] leading-[1.08] text-[#191D19]">
                {t('home.selectedWork', 'Selected work')}
              </h2>
            </div>
            <p className="text-[#616860] text-sm md:text-lg max-w-md">
              {t('home.selectedWorkDesc', 'A selection of branding, software and digital projects delivered by our team.')}
            </p>
          </div>

          {selectedWorks.length > 0 && (
            <div className="space-y-5 md:space-y-10">
              {/* Featured Lead Project */}
              {selectedWorks[0] && (
                <Link
                  to={`/work/${getProjectSlug(selectedWorks[0])}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#DDE3DC] rounded-xl overflow-hidden bg-[#F8F8F4] hover:border-[#42633A] transition-colors"
                >
                  <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-[#E4EBDD]">
                    <img
                      src={getOptimizedUrl(selectedWorks[0].titleImage, 1200)}
                      alt={selectedWorks[0].titleImageAlt || selectedWorks[0].title}
                      loading="lazy"
                      style={selectedWorks[0].focalPoint ? { objectPosition: selectedWorks[0].focalPoint } : undefined}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="lg:col-span-5 p-6 md:p-10">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#42633A] block mb-3">
                      {selectedWorks[0].category.name}
                    </span>
                    <h3 className="font-display font-bold text-2xl md:text-4xl text-[#191D19] mb-4 group-hover:text-[#42633A] transition-colors">
                      {selectedWorks[0].title}
                    </h3>
                    <p className="text-[#616860] text-sm md:text-base leading-relaxed mb-6">
                      {selectedWorks[0].description}
                    </p>
                    {selectedWorks[0].kpi && (
                      <div className="text-sm font-semibold text-[#10251B] mb-6">
                        Outcome: {selectedWorks[0].kpi}
                      </div>
                    )}
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#10251B] group-hover:text-[#42633A] transition-colors">
                      View case study <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              )}

              {/* Two Supporting Projects */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {selectedWorks.slice(1, 3).map((proj) => (
                  <Link
                    key={proj._id}
                    to={`/work/${getProjectSlug(proj)}`}
                    className="group flex flex-col border border-[#DDE3DC] rounded-xl overflow-hidden bg-white hover:border-[#42633A] transition-colors"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#F8F8F4]">
                      <img
                        src={getOptimizedUrl(proj.titleImage, 900)}
                        alt={proj.titleImageAlt || proj.title}
                        loading="lazy"
                        style={proj.focalPoint ? { objectPosition: proj.focalPoint } : undefined}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-[#42633A] block mb-2">
                          {proj.category.name}
                        </span>
                        <h3 className="font-display font-bold text-xl md:text-2xl text-[#191D19] mb-3 group-hover:text-[#42633A] transition-colors">
                          {proj.title}
                        </h3>
                        <p className="text-[#616860] text-sm leading-relaxed mb-5 line-clamp-2">
                          {proj.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#10251B] group-hover:text-[#42633A] transition-colors">
                        View case study <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Full-Width Project Feature (desktop & tablet only to keep mobile compact) */}
              {selectedWorks[3] && (
                <Link
                  to={`/work/${getProjectSlug(selectedWorks[3])}`}
                  className="hidden md:grid group grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#DDE3DC] rounded-xl overflow-hidden bg-[#F8F8F4] hover:border-[#42633A] transition-colors"
                >
                  <div className="lg:col-span-5 p-6 md:p-10 order-2 lg:order-1">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#42633A] block mb-3">
                      {selectedWorks[3].category.name}
                    </span>
                    <h3 className="font-display font-bold text-2xl md:text-3xl text-[#191D19] mb-4 group-hover:text-[#42633A] transition-colors">
                      {selectedWorks[3].title}
                    </h3>
                    <p className="text-[#616860] text-sm md:text-base leading-relaxed mb-6">
                      {selectedWorks[3].description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#10251B] group-hover:text-[#42633A] transition-colors">
                      View case study <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                  <div className="lg:col-span-7 aspect-[16/9] overflow-hidden bg-[#E4EBDD] order-1 lg:order-2">
                    <img
                      src={getOptimizedUrl(selectedWorks[3].titleImage, 1200)}
                      alt={selectedWorks[3].titleImageAlt || selectedWorks[3].title}
                      loading="lazy"
                      style={selectedWorks[3].focalPoint ? { objectPosition: selectedWorks[3].focalPoint } : undefined}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                </Link>
              )}
            </div>
          )}

          <div className="mt-10 flex justify-end">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-6 h-12 rounded-lg border border-[#10251B] text-[#10251B] font-semibold text-sm hover:bg-[#10251B] hover:text-white transition-colors"
            >
              <span>{t('home.viewAllWork', 'View all work')}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 03. CORE EXPERTISE (Three Alternating Editorial Sections) */}
      <section className="py-8 md:py-22 bg-[#F8F8F4] border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="max-w-2xl mb-8 md:mb-16">
            <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-2">{t('homeExtra.expertiseEyebrow', 'Our expertise')}</p>
            <h2 className="font-display font-bold text-[clamp(1.85rem,4vw,3.5rem)] leading-[1.08] text-[#191D19]">
              {t('home.whatWeDo', 'What we do')}
            </h2>
          </div>

          <div className="space-y-8 md:space-y-16">
            {/* Digital Marketing & Creative */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-center">
              <div className="lg:col-span-6 aspect-[16/9] md:aspect-[16/11] rounded-xl overflow-hidden border border-[#DDE3DC] bg-white">
                <img
                  src="/images/indie-summer-1.jpg"
                  alt="Editorial fashion lookbook photography produced by Mints Global"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="lg:col-span-6">
                <span className="text-xs font-mono uppercase tracking-wider text-[#42633A] block mb-3">01 · Creative &amp; Growth</span>
                <h3 className="font-display font-bold text-3xl md:text-4xl text-[#191D19] mb-4">
                  Digital marketing &amp; creative
                </h3>
                <p className="text-[#616860] text-base md:text-lg leading-relaxed mb-6">
                  We help businesses reach customers through branding, advertising, search, social media and original content.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#191D19] mb-8">
                  <Link to="/digital-marketing/performance-marketing" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Performance marketing</Link>
                  <Link to="/digital-marketing/seo" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Search engine optimisation</Link>
                  <Link to="/digital-marketing/branding" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Brand strategy</Link>
                  <Link to="/digital-marketing/photography-graphics" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Photography &amp; video</Link>
                </div>
                <Link
                  to="/digital-marketing"
                  className="inline-flex items-center gap-2 px-6 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm hover:bg-[#42633A] transition-colors"
                >
                  Explore marketing services <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Software Engineering */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-center pt-8 md:pt-12 border-t border-[#DDE3DC]">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <span className="text-xs font-mono uppercase tracking-wider text-[#42633A] block mb-3">02 · Platforms &amp; Infrastructure</span>
                <h3 className="font-display font-bold text-3xl md:text-4xl text-[#191D19] mb-4">
                  Software engineering
                </h3>
                <p className="text-[#616860] text-base md:text-lg leading-relaxed mb-6">
                  We design and develop websites, business applications, mobile platforms and enterprise software.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#191D19] mb-8">
                  <Link to="/software-development/website-development" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Websites</Link>
                  <Link to="/software-development/web-apps" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Web applications</Link>
                  <Link to="/software-development/mobile-apps" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Mobile apps</Link>
                  <Link to="/software-development/erp-solutions" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">ERP &amp; CRM</Link>
                </div>
                <Link
                  to="/software-development"
                  className="inline-flex items-center gap-2 px-6 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm hover:bg-[#42633A] transition-colors"
                >
                  Explore software development <ArrowRight size={16} />
                </Link>
              </div>
              <div className="lg:col-span-6 aspect-[16/9] md:aspect-[16/11] rounded-xl overflow-hidden border border-[#DDE3DC] bg-[#0B100D] order-1 lg:order-2">
                <img
                  src="/images/mints-erp-finance-hub.jpg"
                  alt="Mints ERP Finance Hub interface built by Mints Global"
                  loading="lazy"
                  className="w-full h-full object-cover object-left-top"
                />
              </div>
            </div>

            {/* Cybersecurity */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-center pt-8 md:pt-12 border-t border-[#DDE3DC]">
              <div className="lg:col-span-6 aspect-[16/9] md:aspect-[16/11] rounded-xl overflow-hidden border border-[#DDE3DC] bg-[#0B100D]">
                <img
                  src="/images/shielddesk-security-ops.jpg"
                  alt="ShieldDesk security operations workspace by Mints Global"
                  loading="lazy"
                  className="w-full h-full object-cover object-left-top"
                />
              </div>
              <div className="lg:col-span-6">
                <span className="text-xs font-mono uppercase tracking-wider text-[#42633A] block mb-3">03 · Security &amp; Assurance</span>
                <h3 className="font-display font-bold text-3xl md:text-4xl text-[#191D19] mb-4">
                  Cybersecurity
                </h3>
                <p className="text-[#616860] text-base md:text-lg leading-relaxed mb-6">
                  We assess security risks, help teams resolve vulnerabilities and strengthen application, cloud and network security.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#191D19] mb-8">
                  <Link to="/cyber-security/offensive-security" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Penetration testing</Link>
                  <Link to="/cyber-security/cloud-security" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Cloud security</Link>
                  <Link to="/cyber-security/compliance-grc" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Compliance &amp; GRC</Link>
                  <Link to="/cyber-security/emergency-response" className="hover:text-[#42633A] underline underline-offset-4 decoration-[#DDE3DC]">Incident response</Link>
                </div>
                <Link
                  to="/cyber-security"
                  className="inline-flex items-center gap-2 px-6 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm hover:bg-[#42633A] transition-colors"
                >
                  Explore cybersecurity services <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. MINTS GLOBAL PRODUCTS */}
      <section className="py-8 md:py-22 bg-white border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-7 md:mb-12">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-2">{t('homeExtra.productsEyebrow', 'Software Platforms')}</p>
              <h2 className="font-display font-bold text-[clamp(1.85rem,4vw,3.5rem)] leading-[1.08] text-[#191D19]">
                {t('home.productsTitle', 'Products built by Mints Global')}
              </h2>
            </div>
            <Link to="/products" className="text-sm font-semibold text-[#10251B] hover:text-[#42633A] inline-flex items-center gap-2">
              {t('homeExtra.viewAllProducts', 'View all products')} <ArrowRight size={15} className="rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8">
            <div className="border border-[#DDE3DC] rounded-xl p-5 md:p-10 bg-[#F8F8F4] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#E4EBDD] text-[#10251B] font-semibold">
                    Live Platform
                  </span>
                  <a
                    href="https://erp.mintsglobal.ae/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#42633A] hover:text-[#10251B] inline-flex items-center gap-1"
                  >
                    erp.mintsglobal.ae <ArrowUpRight size={14} />
                  </a>
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl text-[#191D19] mb-3">Mints ERP</h3>
                <p className="text-[#616860] text-base leading-relaxed mb-6">
                  Manage HR, sales, finance, projects and support from one integrated business management platform. Mints ERP connects your teams and automates everyday operations.
                </p>
                <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#191D19] mb-8">
                  {['HR and timesheets', 'Sales pipeline management', 'Finance management', 'Projects and Gantt charts', 'Workflow automation', 'Role-based access control'].map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check size={15} className="text-[#42633A] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/products/mints-erp"
                  className="inline-flex items-center gap-2 px-6 h-11 rounded-lg bg-[#10251B] text-white font-semibold text-sm hover:bg-[#42633A] transition-colors"
                >
                  Explore Mints ERP <ArrowRight size={15} />
                </Link>
                <Link
                  to="/products/mints-erp/request-demo"
                  className="inline-flex items-center gap-2 px-6 h-11 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] font-semibold text-sm hover:border-[#42633A] transition-colors"
                >
                  Request demonstration
                </Link>
              </div>
            </div>

            <div className="border border-[#DDE3DC] rounded-xl p-5 md:p-10 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#F8F8F4] border border-[#DDE3DC] text-[#616860] font-semibold">
                    Security Operations
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl text-[#191D19] mb-3">ShieldDesk</h3>
                <p className="text-[#616860] text-base leading-relaxed mb-6">
                  An AI-assisted Security Operations Centre (SOC) and remediation platform that helps security teams detect threats, investigate incidents, contain attacks and prove compliance.
                </p>
                <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#191D19] mb-8">
                  {['Incident workspace', 'Endpoint fleet & PKI', 'Native YARA engine', 'Dual-custody approvals', 'Compliance evidence vault', 'Trivy & Gitleaks scanning'].map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check size={15} className="text-[#42633A] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/products/shielddesk"
                  className="inline-flex items-center gap-2 px-6 h-11 rounded-lg bg-[#10251B] text-white font-semibold text-sm hover:bg-[#42633A] transition-colors"
                >
                  Explore ShieldDesk <ArrowRight size={15} />
                </Link>
                <Link
                  to="/products/shielddesk/early-access"
                  className="inline-flex items-center gap-2 px-6 h-11 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] font-semibold text-sm hover:border-[#42633A] transition-colors"
                >
                  Request early access
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. WHY MINTS GLOBAL */}
      <section className="py-8 md:py-20 bg-[#10251B] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono uppercase tracking-widest text-[#A5BD79] mb-3">Why Mints Global</p>
              <h2 className="font-display font-bold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] text-white mb-5">
                {t('home.whyTitle', 'One team responsible for your project')}
              </h2>
              <p className="text-[#E4EBDD]/80 text-base leading-relaxed">
                Most organisations split creative agencies, software vendors and security consultants across disconnected contracts. We align all three under shared technical standards.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                {
                  title: 'Designers and engineers working together',
                  body: 'Designers, developers and security analysts work in the same delivery cycle so campaigns and platforms ship together without handoff gaps.',
                },
                {
                  title: 'Security built into delivery',
                  body: 'Applications and cloud deployments follow defensive architecture reviews, least-privilege access and verification.',
                },
                {
                  title: 'Clear scope and pricing',
                  body: 'We define deliverables, timelines and reporting metrics upfront rather than hiding behind vanity impressions.',
                },
                {
                  title: 'Regional & international reach',
                  body: 'Headquartered in Dubai with cross-border delivery for clients across the GCC, the United Kingdom and Europe.',
                },
              ].map((item) => (
                <div key={item.title} className="border-t border-white/15 pt-5">
                  <h3 className="font-display font-semibold text-lg text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-[#E4EBDD]/75 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06. SELECTED CLIENT RESULTS & TRUSTED BRANDS */}
      <section className="py-8 md:py-20 bg-[#F8F8F4] border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="mb-7 md:mb-12">
            <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-2">{t('homeExtra.resultsEyebrow', 'Selected Client Results')}</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19]">
              {t('home.resultsTitle', 'Client results')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 pb-10 md:pb-16 border-b border-[#DDE3DC]">
            {[
              { value: '+42%', label: 'Brand recall lift', client: 'NUX Audio Dynamics — UAE & GCC retail repositioning', slug: 'nux-brand-identity' },
              { value: 'AED 45M+', label: 'Qualified investor pipeline', client: 'Garden Ville — Luxury real estate web & CRM integration', slug: 'garden-ville-real-estate' },
              { value: '35+', label: 'Luxury retail placements', client: 'Idukki Gold — Heritage packaging & export launch', slug: 'idukki-gold-branding' },
            ].map((stat) => (
              <Link
                key={stat.label}
                to={`/work/${stat.slug}`}
                className="group bg-white border border-[#DDE3DC] rounded-xl p-8 hover:border-[#42633A] transition-colors block"
              >
                <div className="font-display font-bold text-4xl md:text-5xl text-[#10251B] mb-2">{stat.value}</div>
                <div className="font-semibold text-base text-[#191D19] mb-2 group-hover:text-[#42633A] transition-colors">{stat.label}</div>
                <p className="text-sm text-[#616860] mb-3">{stat.client}</p>
                <span className="text-xs font-semibold text-[#42633A] inline-flex items-center gap-1">
                  Read case study <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>

          {/* Trusted Brands Strip */}
          <div className="pt-12">
            <p className="text-center text-xs font-mono uppercase tracking-widest text-[#616860] mb-8">
              {t('trusted', 'Trusted by Global Brands')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
              <div className="opacity-60 hover:opacity-100 transition-opacity font-serif flex flex-col items-center">
                <span className="text-2xl font-bold tracking-widest text-[#191D19]">IDUKKI GOLD</span>
                <span className="text-[10px] tracking-[0.35em] text-[#616860] uppercase">Premium Spices</span>
              </div>
              <div className="opacity-60 hover:opacity-100 transition-opacity font-serif flex flex-col items-center">
                <span className="text-3xl font-light italic tracking-widest text-[#191D19]">OUD</span>
                <span className="text-[10px] tracking-[0.25em] text-[#616860] uppercase">Fragrances</span>
              </div>
              <div className="opacity-60 hover:opacity-100 transition-opacity font-sans flex flex-col items-center text-center">
                <span className="text-lg font-extrabold text-[#191D19] leading-none">INDIAN PRAVASI</span>
                <span className="text-sm font-light text-[#616860] leading-none mt-1">MOVEMENT</span>
              </div>
              <div className="opacity-60 hover:opacity-100 transition-opacity font-sans flex flex-col items-center">
                <span className="text-2xl font-bold text-[#191D19]">GARDEN VILLE</span>
                <span className="text-[10px] tracking-[0.3em] text-[#616860] uppercase">Real Estate</span>
              </div>
              <div className="opacity-60 hover:opacity-100 transition-opacity font-sans">
                <span className="text-2xl font-black text-[#191D19] tracking-tighter">MOSTRADOR</span>
              </div>
              <div className="opacity-60 hover:opacity-100 transition-opacity flex items-center justify-center shrink-0">
                <img
                  src="/images/indie-summer-logo.png"
                  alt="Indie Summer"
                  className="w-8 h-14 md:w-10 md:h-16 shrink-0 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. MEET THE TEAM */}
      <section className="py-8 md:py-20 bg-white border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-7 md:mb-12">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Leadership</p>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19]">{t('home.teamTitle', 'Meet the team')}</h2>
            </div>
            <Link to="/about" className="text-sm font-semibold text-[#10251B] hover:text-[#42633A] inline-flex items-center gap-2">
              About Mints Global <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[
              {
                name: 'Arya Lakshmi',
                role: 'Chief Executive Officer',
                img: '/executives/Arya Lakshmi_ceo.jpg-800w.webp',
                fallback: '/executives/Arya Lakshmi_ceo.jpg.jpeg',
              },
              {
                name: 'Anand Binu Arjun',
                role: 'Chief Technical Officer',
                img: '/executives/anand binu arjun_Cheif technical officer-800w.webp',
                fallback: '/executives/anand binu arjun_Cheif technical officer.png',
              },
              {
                name: 'Jishnu Das',
                role: 'Chief Client Officer',
                img: '/executives/Jishnu Das _Cheif client officer-800w.webp',
                fallback: '/executives/Jishnu Das _Cheif client officer.png',
              },
              {
                name: 'Razal Basheer',
                role: 'Creative Director',
                img: '/executives/Razal Basheer _Creative director.JPG-800w.webp',
                fallback: '/executives/Razal Basheer _Creative director.JPG.jpeg',
              },
            ].map((member) => (
              <div key={member.name} className="group">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#F8F8F4] border border-[#DDE3DC] mb-4">
                  <SafeImage
                    src={member.img}
                    fallbackSrc={member.fallback}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="font-display font-bold text-lg text-[#191D19]">{member.name}</h3>
                <p className="text-sm text-[#616860]">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08. CLIENT TESTIMONIALS */}
      <section className="py-8 md:py-20 bg-[#F8F8F4] border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 md:mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Client Feedback</p>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19]">{t('home.testimonialsTitle', 'What clients say')}</h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-lg bg-white border border-[#DDE3DC] flex items-center justify-center text-[#191D19] hover:border-[#42633A] transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-lg bg-white border border-[#DDE3DC] flex items-center justify-center text-[#191D19] hover:border-[#42633A] transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#DDE3DC] rounded-xl p-8 md:p-12">
            <blockquote className="font-display text-xl md:text-3xl text-[#191D19] leading-relaxed mb-8">
              &ldquo;{testimonials[activeTestimonial].doc}&rdquo;
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E4EBDD] flex items-center justify-center text-[#42633A] shrink-0">
                <User size={20} />
              </div>
              <div>
                <div className="font-display font-bold text-base text-[#191D19]">{testimonials[activeTestimonial].name}</div>
                <div className="text-sm text-[#616860]">{testimonials[activeTestimonial].role}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09. INTERNATIONAL PRESENCE */}
      <section className="py-8 md:py-20 bg-white border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="max-w-2xl mb-7 md:mb-12">
            <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Regional Coverage</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19] mb-4">{t('home.presenceTitle', 'International presence')}</h2>
            <p className="text-[#616860] text-base">
              Headquartered in Dubai with dedicated engineering and consulting delivery across the Middle East and Europe.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                region: 'United Arab Emirates',
                type: 'Headquarters & Physical Office',
                detail: 'Office #315, 3rd Floor, Bank Street Building, Bur Dubai, Dubai.',
                tel: '+971 50 294 3916',
                href: 'tel:+971502943916',
              },
              {
                region: 'GCC Markets',
                type: 'Client Market & Regional Delivery',
                detail: 'Serving enterprise and growth-stage clients across Saudi Arabia, Qatar and the wider Gulf.',
              },
              {
                region: 'United Kingdom',
                type: 'Client Market & UK Contact Line',
                detail: 'Remote engineering, digital marketing and security advisory for UK organisations.',
                tel: '+44 7899 727950',
                href: 'tel:+447899727950',
              },
              {
                region: 'Germany & DACH',
                type: 'Remote Service Coverage',
                detail: 'Bespoke software, GDPR-aligned engineering and security consulting.',
                link: '/europe-services/software-development',
              },
            ].map((loc) => (
              <div key={loc.region} className="border border-[#DDE3DC] rounded-xl p-6 bg-[#F8F8F4]">
                <div className="text-xs font-mono uppercase tracking-wider text-[#42633A] mb-2">{loc.type}</div>
                <h3 className="font-display font-bold text-xl text-[#191D19] mb-2">{loc.region}</h3>
                <p className="text-sm text-[#616860] leading-relaxed mb-4">{loc.detail}</p>
                {loc.tel && loc.href && (
                  <a href={loc.href} className="text-sm font-semibold text-[#10251B] hover:text-[#42633A]">
                    {loc.tel}
                  </a>
                )}
                {loc.link && (
                  <Link to={loc.link} className="text-sm font-semibold text-[#10251B] hover:text-[#42633A] inline-flex items-center gap-1">
                    European services <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LATEST INSIGHTS */}
      <section className="py-8 md:py-20 bg-[#F8F8F4] border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-7 md:mb-12">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Insights</p>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19]">{t('home.insightsTitle', 'Latest articles')}</h2>
            </div>
            <Link to="/blog" className="text-sm font-semibold text-[#10251B] hover:text-[#42633A] inline-flex items-center gap-2">
              All insights <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {recentPosts.map((post, idx) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className={`${idx === 2 ? 'hidden md:flex' : 'flex'} group bg-white border border-[#DDE3DC] rounded-xl overflow-hidden flex-col hover:border-[#42633A] transition-colors`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E4EBDD]">
                  <img
                    src={post.image}
                    alt={post.imageAlt || post.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#616860] mb-3">
                      <Calendar size={13} className="text-[#42633A]" />
                      <span>{post.date}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#191D19] mb-2 group-hover:text-[#42633A] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#616860] line-clamp-2 mb-4">{post.excerpt}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#10251B] inline-flex items-center gap-1.5">
                    Read article <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL CONTACT SECTION */}
      <section className="py-8 md:py-22 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw]">
          <div className="bg-[#10251B] text-white rounded-xl p-6 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-widest text-[#A5BD79] mb-3">Get in touch</p>
              <h2 className="font-display font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] text-white mb-4">
                {t('home.contactTitle', 'Tell us about your project')}
              </h2>
              <p className="text-[#E4EBDD]/85 text-base md:text-lg max-w-2xl">
                {t('home.contactSubtitle', 'Speak directly with our Dubai engineering, marketing or cybersecurity team about scope, timelines and next steps.')}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                to="/contact"
                className="h-12 px-6 rounded-lg bg-white text-[#10251B] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#E4EBDD] transition-colors"
              >
                <span>Talk to our team</span>
                <ArrowRight size={16} />
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+971502943916"
                  className="h-11 px-4 rounded-lg bg-white/10 border border-white/20 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/15 transition-colors"
                >
                  <Phone size={15} /> Call UAE
                </a>
                <a
                  href="https://wa.me/971502943916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 rounded-lg bg-white/10 border border-white/20 text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/15 transition-colors"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </div>
              <Link
                to="/cyber-security/emergency-response"
                className="text-xs text-[#E4EBDD]/80 hover:text-white inline-flex items-center justify-center gap-1.5 pt-2"
              >
                <ShieldAlert size={14} className="text-[#A5BD79]" /> Experiencing a security incident? Go to Emergency Response
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
