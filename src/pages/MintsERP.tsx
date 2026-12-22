import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Shield, Maximize2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SEO } from '../components/SEO';
import { JsonLd } from '../components/JsonLd';
import { trackEvent } from '../lib/analytics';
import { buildLocalizedPath, SupportedLang } from '../lib/url-normalizer';

const mintsErpSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': 'https://www.mintsglobal.ae/products/mints-erp#software',
  name: 'Mints ERP',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://www.mintsglobal.ae/products/mints-erp',
  description: 'Integrated business management platform unifying HR, sales CRM, finance, projects, workflow automation and helpdesk.',
  author: { '@id': 'https://www.mintsglobal.ae/#organization' },
  publisher: { '@id': 'https://www.mintsglobal.ae/#organization' },
};

const MODULES = [
  { name: 'HR and timesheets', desc: 'Employee directory, org tree, attendance tracking, timesheets and leave planning.' },
  { name: 'Sales pipeline management', desc: 'Deal pipeline tracking, lead-to-quotation workflows and an external client portal.' },
  { name: 'Projects and Gantt timelines', desc: 'Multi-day project schedules, task boards, capacity planning and time tracking.' },
  { name: 'Finance management', desc: 'Client billing, invoice ledger, expense tracking and downloadable PDF invoices.' },
  { name: 'Workflow automation', desc: 'Conditional approval rules and automated alerts for leave, attendance and onboarding.' },
  { name: 'IT and HR helpdesk', desc: 'Support ticket tracking and an internal corporate memo room.' },
  { name: 'Team chat and Cloud Drive', desc: 'Department chat channels and permission-controlled document storage.' },
  { name: 'Command palette (Ctrl+K)', desc: 'Fast keyboard navigation across modules with dark and light themes.' },
  { name: 'Role-based access control', desc: 'Permission controls, server-side token verification and admin audit logs.' },
];

const WORKFLOWS = [
  'Lead to quotation pipeline',
  'Quotation to PDF invoice',
  'Employee onboarding & org tree',
  'Live attendance & timesheet matrix',
  'Project Gantt & capacity planning',
  'Conditional approval workflows',
  'IT/HR helpdesk ticket Kanban',
  'RBAC Cloud Drive & audit trails',
];

const FAQS = [
  {
    q: 'What does Mints ERP include?',
    a: 'Mints ERP brings human resources, sales CRM, finance, project management, helpdesk, document management and role-based access control into a single workspace.',
  },
  {
    q: 'How is Mints ERP deployed?',
    a: 'Organisations can run Mints ERP on managed cloud hosting or request a dedicated single-tenant deployment scoped to regional data requirements.',
  },
  {
    q: 'How can a business request a Mints ERP demonstration?',
    a: 'Use our dedicated demonstration form to choose a preferred date and tell us about your team workflows. Our product team follows up to schedule a guided walkthrough.',
  },
];

export function MintsERP() {
  const { t, i18n } = useTranslation();
  const lang = ((['en', 'ar', 'de'].includes(i18n.language) ? i18n.language : 'en') as SupportedLang);
  const lp = (p: string) => buildLocalizedPath(p, lang);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    trackEvent('product_view', { product: 'mints-erp' });
  }, []);

  useEffect(() => {
    if (!previewOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewOpen]);

  return (
    <div className="w-full bg-white text-[#191D19]">
      <SEO
        title="Mints ERP | Business Management Software"
        description="Mints ERP unifies human resources, sales CRM, finance, projects, helpdesk and role-based access for organisations across the UAE, GCC and international markets."
        canonical="/products/mints-erp"
        rawTitle={true}
      />
      <JsonLd data={mintsErpSchema} />

      {/* Introduction & Actual Product Interface */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-mono uppercase tracking-widest px-3 py-1 rounded bg-[#E4EBDD] text-[#10251B] font-semibold mb-5">
              {t('erpPage.badge', 'Active Production · erp.mintsglobal.ae')}
            </span>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-5 leading-[1.05]">
              {t('erpPage.title', 'Mints ERP')}
            </h1>
            <p className="text-lg text-[#616860] leading-relaxed mb-8">
              {t('erpPage.subtitle', 'Manage HR, sales, finance, projects and support from one integrated business management platform. Mints ERP connects your teams and automates everyday operations.')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={lp('/products/mints-erp/request-demo')}
                onClick={() => trackEvent('erp_demo_click')}
                className="px-7 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors"
              >
                {t('erpPage.requestDemo', 'Request a demonstration')} <ArrowRight size={16} className="rtl:rotate-180" />
              </Link>
              <a
                href="https://erp.mintsglobal.ae/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 h-12 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] font-semibold text-sm inline-flex items-center gap-2 hover:border-[#42633A] transition-colors"
              >
                {t('erpPage.visitLive', 'Visit Mints ERP')} <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              aria-label="Enlarge Mints ERP Finance Hub screenshot"
              className="group relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#DDE3DC] bg-[#0B100D] text-left cursor-pointer"
            >
              <img
                src="/images/mints-erp-finance-hub.jpg"
                alt="Mints ERP Finance Hub workspace showing executive summary, cash flow and expense tracking"
                className="w-full h-full object-cover object-left-top group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-md bg-[#0B100D]/80 text-white text-xs font-medium inline-flex items-center gap-1.5 border border-white/15">
                <Maximize2 size={13} /> Enlarge preview
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Business Problems & Key Workflows */}
      <section className="py-16 md:py-20 bg-[#F8F8F4] border-y border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Operational Fit</p>
            <h2 className="font-display font-bold text-3xl text-[#191D19] mb-4">
              Built to replace fragmented spreadsheets and disconnected tools
            </h2>
            <p className="text-[#616860] leading-relaxed">
              Growing teams often manage sales in one tool, HR leave in email, project tasks in another app and invoicing in static spreadsheets. Mints ERP connects those day-to-day workflows with role-based permissions.
            </p>
          </div>
          <div className="lg:col-span-7 bg-white border border-[#DDE3DC] rounded-xl p-7 md:p-8">
            <h3 className="font-display font-bold text-lg text-[#191D19] mb-4">Supported Workflows</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#191D19]">
              {WORKFLOWS.map((wf) => (
                <div key={wf} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F8F8F4] border border-[#DDE3DC]">
                  <Check size={15} className="text-[#42633A] shrink-0" />
                  <span>{wf}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-16 md:py-24 bg-white border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw]">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19] mb-10">Available Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((m) => (
              <div key={m.name} className="bg-[#F8F8F4] border border-[#DDE3DC] rounded-xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Check size={16} className="text-[#42633A]" />
                  <h3 className="font-display font-bold text-lg text-[#191D19]">{m.name}</h3>
                </div>
                <p className="text-sm text-[#616860] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deployment, Commercial Model & Security */}
      <section className="py-16 md:py-20 bg-[#F8F8F4] border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw] grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-[#DDE3DC] rounded-xl p-6">
            <h3 className="font-display font-bold text-lg text-[#191D19] mb-2">Deployment &amp; Regions</h3>
            <p className="text-sm text-[#616860]">Managed cloud or scoped single-tenant deployment for organisations in the UAE, GCC, UK and Europe.</p>
          </div>
          <div className="bg-white border border-[#DDE3DC] rounded-xl p-6">
            <h3 className="font-display font-bold text-lg text-[#191D19] mb-2">Commercial Model</h3>
            <p className="text-sm text-[#616860]">Scoped by active modules, team size and onboarding requirements. Quotations are provided following a discovery walkthrough.</p>
          </div>
          <div className="bg-white border border-[#DDE3DC] rounded-xl p-6">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={17} className="text-[#42633A]" />
              <h3 className="font-display font-bold text-lg text-[#191D19]">Security &amp; Privacy</h3>
            </div>
            <p className="text-sm text-[#616860]">Role-based access controls and HTTPS transport encryption. See our <Link to="/trust" className="underline text-[#42633A]">Trust Centre</Link>.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw]">
          <h2 className="font-display font-bold text-3xl text-[#191D19] mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FAQS.map((item) => (
              <div key={item.q} className="border border-[#DDE3DC] rounded-xl p-6 bg-[#F8F8F4]">
                <h3 className="font-display font-bold text-base text-[#191D19] mb-2">{item.q}</h3>
                <p className="text-sm text-[#616860] leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mints ERP Finance Hub enlarged preview"
          onClick={() => setPreviewOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
        >
          <button
            type="button"
            onClick={() => setPreviewOpen(false)}
            aria-label="Close preview"
            className="absolute top-6 right-6 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X size={24} />
          </button>
          <img
            src="/images/mints-erp-finance-hub.jpg"
            alt="Mints ERP Finance Hub full-size interface"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] rounded-xl border border-white/15 object-contain"
          />
        </div>
      )}
    </div>
  );
}
