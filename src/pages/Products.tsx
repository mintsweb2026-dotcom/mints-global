import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SEO } from '../components/SEO';
import { buildLocalizedPath, SupportedLang } from '../lib/url-normalizer';

export function Products() {
  const { t, i18n } = useTranslation();
  const lang = ((['en', 'ar', 'de'].includes(i18n.language) ? i18n.language : 'en') as SupportedLang);
  const lp = (p: string) => buildLocalizedPath(p, lang);
  const seoTitle =
    lang === 'ar'
      ? 'منتجات البرمجيات والأمن السيبراني | مينتس جلوبال'
      : lang === 'de'
        ? 'Unternehmenssoftware & Sicherheitsprodukte | Mints Global'
        : 'Business Software & Security Products | Mints Global';
  const seoDesc =
    lang === 'ar'
      ? 'اكتشف المنصات البرمجية من مينتس جلوبال: نظام Mints ERP لإدارة الأعمال المتكاملة ومنصة ShieldDesk لعمليات الأمن السيبراني.'
      : lang === 'de'
        ? 'Entdecken Sie die Softwareplattformen von Mints Global: Mints ERP für Unternehmenssteuerung und ShieldDesk für KI-gestützte SOC-Prozesse.'
        : 'Explore software platforms built by Mints Global: Mints ERP for integrated business management and ShieldDesk for AI-assisted SOC and security remediation.';
  return (
    <div className="w-full bg-white text-[#191D19]">
      <SEO
        title={seoTitle}
        description={seoDesc}
        canonical="/products"
        rawTitle={true}
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-16 md:py-24">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">{t('productsPage.eyebrow', 'Software Platforms')}</p>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-5 leading-[1.05]">
            {t('productsPage.title', 'Products built by Mints Global')}
          </h1>
          <p className="text-lg text-[#616860] leading-relaxed">
            {t('productsPage.subtitle', 'Alongside client engineering engagements, we develop focused software platforms for business operations and security workflow management.')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-[#DDE3DC] rounded-xl p-8 md:p-10 bg-[#F8F8F4] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#E4EBDD] text-[#10251B] font-semibold">
                  {t('productsPage.erpBadge', 'Live Platform')}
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
              <h2 className="font-display font-bold text-3xl text-[#191D19] mb-3">Mints ERP</h2>
              <p className="text-[#616860] leading-relaxed mb-6">
                {t('productsPage.erpDesc', 'Manage HR, sales, finance, projects and support from one business platform. Mints ERP connects your teams and automates everyday operations.')}
              </p>
              <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#191D19] mb-8">
                {[
                  t('productsFeatures.erp1', 'HR & live attendance'),
                  t('productsFeatures.erp2', 'CRM pipeline Kanban'),
                  t('productsFeatures.erp3', 'Finance & PDF invoicing'),
                  t('productsFeatures.erp4', 'Projects & Gantt charts'),
                  t('productsFeatures.erp5', 'Workflow automation'),
                  t('productsFeatures.erp6', 'Helpdesk & Cloud Drive'),
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={15} className="text-[#42633A]" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to={lp('/products/mints-erp')} className="px-6 h-11 rounded-lg bg-[#10251B] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors">
                {t('productsPage.erpCta', 'View Mints ERP')} <ArrowRight size={15} className="rtl:rotate-180" />
              </Link>
              <Link to={lp('/products/mints-erp/request-demo')} className="px-6 h-11 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-sm font-semibold inline-flex items-center hover:border-[#42633A] transition-colors">
                {t('productsPage.erpDemoCta', 'Request demonstration')}
              </Link>
            </div>
          </div>

          <div className="border border-[#DDE3DC] rounded-xl p-8 md:p-10 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#F8F8F4] border border-[#DDE3DC] text-[#616860] font-semibold">
                  {t('productsPage.sdBadge', 'Security Operations')}
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl text-[#191D19] mb-3">ShieldDesk</h2>
              <p className="text-[#616860] leading-relaxed mb-6">
                {t('productsPage.sdDesc', 'AI-assisted Security Operations Centre (SOC) and remediation platform to detect threats, investigate incidents, contain endpoints and verify compliance evidence.')}
              </p>
              <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#191D19] mb-8">
                {[
                  t('productsFeatures.sd1', 'Incident triage & AI copilot'),
                  t('productsFeatures.sd2', 'Endpoint fleet & mTLS PKI'),
                  t('productsFeatures.sd3', 'Native YARA threat engine'),
                  t('productsFeatures.sd4', 'Dual-custody approvals'),
                  t('productsFeatures.sd5', 'Trivy & Gitleaks scanning'),
                  t('productsFeatures.sd6', 'Compliance evidence vault'),
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={15} className="text-[#42633A]" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to={lp('/products/shielddesk')} className="px-6 h-11 rounded-lg bg-[#10251B] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors">
                {t('productsPage.sdCta', 'View ShieldDesk')} <ArrowRight size={15} className="rtl:rotate-180" />
              </Link>
              <Link to={lp('/products/shielddesk/early-access')} className="px-6 h-11 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] text-sm font-semibold inline-flex items-center hover:border-[#42633A] transition-colors">
                {t('productsPage.sdEarlyCta', 'Request early access')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
