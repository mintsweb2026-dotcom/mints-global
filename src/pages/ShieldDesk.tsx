import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Shield, Maximize2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SEO } from '../components/SEO';
import { JsonLd } from '../components/JsonLd';
import { trackEvent } from '../lib/analytics';
import { buildLocalizedPath, SupportedLang } from '../lib/url-normalizer';

const shieldDeskSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': 'https://www.mintsglobal.ae/products/shielddesk#software',
  name: 'ShieldDesk',
  applicationCategory: 'SecurityApplication',
  operatingSystem: 'Web',
  url: 'https://www.mintsglobal.ae/products/shielddesk',
  description: 'AI-assisted Security Operations Centre (SOC) and evidence-driven vulnerability remediation platform.',
  author: { '@id': 'https://www.mintsglobal.ae/#organization' },
  publisher: { '@id': 'https://www.mintsglobal.ae/#organization' },
};

const WORKFLOW_STEPS = [
  'Telemetry & finding ingestion',
  'Risk & attack-path prioritisation',
  '3-horizon remediation plan',
  'Dual-custody & MFA approval',
  'Signed execution',
  'Physical state verification',
  'Merkle-hashed closure',
];

const CAPABILITIES = [
  {
    name: 'Security Operations & Incident Workspace',
    desc: 'Correlates alerts across CrowdStrike Falcon, Microsoft Defender and Wazuh with severity classification, attack timelines and AI-assisted investigation.',
  },
  {
    name: 'Fleet Management & Endpoint PKI',
    desc: 'Manages mTLS X.509 certificate lifecycles, universal Go agents for Windows and Linux, host isolation and cryptographically signed command dispatch.',
  },
  {
    name: 'Native YARA Threat Engine',
    desc: 'Runs a sandboxed YARA rule compiler, custom syntax validator and streaming telemetry match monitor for malware detection.',
  },
  {
    name: '3-Horizon Remediation Governance',
    desc: 'Separates immediate containment, short-term patching and long-term hardening with 4-tier human approvals, separation of duties and TOTP MFA gates.',
  },
  {
    name: 'Continuous Compliance & Evidence Vault',
    desc: 'Maps technical evidence to ISO 27001:2022, SOC 2 Type II, NIST CSF 2.0, HIPAA and PCI-DSS v4.0 using SHA-256 Merkle hash-chain audit ledgers.',
  },
  {
    name: 'Vulnerability & Secret Scanning',
    desc: 'Integrates container, dependency and secret scanning (Trivy and Gitleaks) alongside executive Cyber Posture Index and MTTD/MTTR reporting.',
  },
];

const ARCHITECTURE_ITEMS = [
  {
    title: 'Multi-Tenant Isolation & RBAC',
    body: 'PostgreSQL Row-Level Security (RLS), 6-tier role-based access control, SAML 2.0 / OIDC single sign-on and SCIM 2.0 provisioning.',
  },
  {
    title: 'Prove Before You Act',
    body: 'Remediation actions enforce verification checks and automated rollback if physical host state fails post-execution validation.',
  },
  {
    title: 'Controlled Pilot Deployment',
    body: 'Available as a cloud-hosted pilot or isolated single-tenant deployment tailored to GDPR and UAE PDPL data residency requirements.',
  },
];

const FAQS = [
  {
    q: 'What is ShieldDesk?',
    a: 'ShieldDesk is Mints Global’s evidence-driven Security Operations Centre (SOC) and remediation platform, built to detect threats, investigate incidents, contain endpoints and verify compliance from one interface.',
  },
  {
    q: 'Which telemetry and security tools does ShieldDesk integrate with?',
    a: 'It supports telemetry and scanning integrations including CrowdStrike Falcon, Microsoft Defender, Wazuh, Trivy, Gitleaks and native YARA rulesets.',
  },
  {
    q: 'How can an organisation request access?',
    a: 'ShieldDesk is currently offered for controlled enterprise pilots and guided demonstrations. Submit an early-access request and our security team will follow up.',
  },
];

export function ShieldDesk() {
  const { t, i18n } = useTranslation();
  const lang = ((['en', 'ar', 'de'].includes(i18n.language) ? i18n.language : 'en') as SupportedLang);
  const lp = (p: string) => buildLocalizedPath(p, lang);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    trackEvent('product_view', { product: 'shielddesk' });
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
        title="ShieldDesk | AI-Assisted SOC & Security Remediation"
        description="ShieldDesk helps security teams investigate incidents, prioritise vulnerabilities, manage remediation and verify security improvements through evidence-based workflows."
        canonical="/products/shielddesk"
        rawTitle={true}
      />
      <JsonLd data={shieldDeskSchema} />

      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-mono uppercase tracking-widest px-3 py-1 rounded bg-[#E4EBDD] text-[#10251B] font-semibold mb-5">
              {t('shielddeskPage.badge', 'Security Operations · Controlled Pilot')}
            </span>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-5 leading-[1.05]">
              {t('shielddeskPage.title', 'ShieldDesk')}
            </h1>
            <p className="text-lg text-[#616860] leading-relaxed mb-8">
              {t('shielddeskPage.subtitle', 'An AI-assisted Security Operations Centre (SOC) and remediation platform that helps security teams detect threats, investigate incidents, contain endpoints and maintain verifiable compliance records from one interface.')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={lp('/products/shielddesk/early-access')}
                onClick={() => trackEvent('shielddesk_early_access_click')}
                className="px-7 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors"
              >
                {t('shielddeskPage.earlyAccess', 'Request early access')} <ArrowRight size={16} className="rtl:rotate-180" />
              </Link>
              <Link
                to={lp('/products/shielddesk/request-demo')}
                className="px-7 h-12 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] font-semibold text-sm inline-flex items-center gap-2 hover:border-[#42633A] transition-colors"
              >
                {t('shielddeskPage.requestDemo', 'Request demo')}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              aria-label="Enlarge ShieldDesk Security Operations screenshot"
              className="group relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#DDE3DC] bg-[#0B100D] text-left cursor-pointer"
            >
              <img
                src="/images/shielddesk-security-ops.jpg"
                alt="ShieldDesk security operations incident queue and mitigation workflow"
                className="w-full h-full object-cover object-left-top group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-md bg-[#0B100D]/80 text-white text-xs font-medium inline-flex items-center gap-1.5 border border-white/15">
                <Maximize2 size={13} /> Enlarge preview
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Remediation Lifecycle */}
      <section className="py-16 bg-[#F8F8F4] border-y border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw]">
          <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Prove Before You Act</p>
          <h2 className="font-display font-bold text-3xl text-[#191D19] mb-8">Remediation Lifecycle</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {WORKFLOW_STEPS.map((step, idx) => (
              <div key={step} className="bg-white border border-[#DDE3DC] rounded-xl p-4 flex flex-col justify-between">
                <span className="text-xs font-mono text-[#42633A] mb-2">0{idx + 1}</span>
                <div className="font-semibold text-sm text-[#191D19]">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-16 md:py-24 bg-white border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw]">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19] mb-10">Platform Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((c) => (
              <div key={c.name} className="bg-[#F8F8F4] border border-[#DDE3DC] rounded-xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Check size={16} className="text-[#42633A] shrink-0" />
                  <h3 className="font-display font-bold text-lg text-[#191D19]">{c.name}</h3>
                </div>
                <p className="text-sm text-[#616860] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & Governance */}
      <section className="py-16 bg-[#F8F8F4] border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw] grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARCHITECTURE_ITEMS.map((item) => (
            <div key={item.title} className="bg-white border border-[#DDE3DC] rounded-xl p-6">
              <h3 className="font-display font-bold text-lg text-[#191D19] mb-2">{item.title}</h3>
              <p className="text-sm text-[#616860] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw]">
          <h2 className="font-display font-bold text-3xl text-[#191D19] mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FAQS.map((item) => (
              <div key={item.q} className="bg-[#F8F8F4] border border-[#DDE3DC] rounded-xl p-6">
                <h3 className="font-display font-bold text-base text-[#191D19] mb-2">{item.q}</h3>
                <p className="text-sm text-[#616860] leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#DDE3DC] rounded-xl p-8 bg-[#F8F8F4]">
          <div className="flex items-start gap-4">
            <Shield size={24} className="text-[#42633A] shrink-0 mt-1" />
            <div>
              <h3 className="font-display font-bold text-lg text-[#191D19] mb-1">Product Security &amp; Governance</h3>
              <p className="text-sm text-[#616860]">Review our data handling, responsible disclosure and security practices in the Trust Centre.</p>
            </div>
          </div>
          <Link to="/trust" className="px-6 h-11 rounded-lg bg-[#10251B] text-white text-sm font-semibold inline-flex items-center gap-2 shrink-0 hover:bg-[#42633A] transition-colors">
            Visit Trust Centre <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ShieldDesk Security Operations enlarged preview"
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
            src="/images/shielddesk-security-ops.jpg"
            alt="ShieldDesk Security Operations full-size interface"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] rounded-xl border border-white/15 object-contain"
          />
        </div>
      )}
    </div>
  );
}
