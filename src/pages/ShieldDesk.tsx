import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Shield, Maximize2, X } from 'lucide-react';
import { SEO } from '../components/SEO';
import { trackEvent } from '../lib/analytics';

const WORKFLOW_STEPS = [
  'Security finding',
  'Risk prioritisation',
  'Remediation proposal',
  'Approval',
  'Remediation',
  'Verification',
  'Evidence & closure',
];

const CAPABILITIES = [
  { name: 'Vulnerability Management', desc: 'Centralised tracking of findings across web applications, APIs and cloud infrastructure.' },
  { name: 'Evidence-Based Remediation', desc: 'Attachment of remediation proof and engineering notes prior to finding closure.' },
  { name: 'Risk Prioritisation', desc: 'Severity and business-context triage so engineering teams address critical exposures first.' },
  { name: 'Approval Workflows', desc: 'Controlled sign-off and exception tracking with clear ownership.' },
  { name: 'Remediation Verification', desc: 'Dedicated retest workflow to confirm fixes before closing findings.' },
  { name: 'Audit Trails & Policy Controls', desc: 'Timestamped change history supporting internal governance and compliance reviews.' },
];

const FAQS = [
  {
    q: 'What is ShieldDesk?',
    a: 'ShieldDesk is Mints Global’s vulnerability management and remediation verification platform, built to track security findings from discovery through retest closure.',
  },
  {
    q: 'Who is ShieldDesk designed for?',
    a: 'It is designed for engineering, DevOps and security teams that need clear remediation ownership, approval trails and verification records without spreadsheet sprawl.',
  },
  {
    q: 'How can an organisation request access?',
    a: 'ShieldDesk is currently offered through controlled early access and guided demonstrations. Submit an early-access request and our security team will follow up.',
  },
];

export function ShieldDesk() {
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
        title="ShieldDesk | Vulnerability & Remediation Management"
        description="ShieldDesk helps security and engineering teams manage vulnerabilities, evidence-based remediation, approval workflows and retest verification."
        canonical="/products/shielddesk"
        rawTitle={true}
      />

      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-mono uppercase tracking-widest px-3 py-1 rounded bg-[#F8F8F4] border border-[#DDE3DC] text-[#616860] font-semibold mb-5">
              Security Operations · Early Access
            </span>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-5 leading-[1.05]">
              ShieldDesk
            </h1>
            <p className="text-lg text-[#616860] leading-relaxed mb-8">
              A vulnerability management and remediation verification workspace built to bridge security assessments and engineering delivery without spreadsheet sprawl.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products/shielddesk/early-access"
                onClick={() => trackEvent('shielddesk_early_access_click')}
                className="px-7 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors"
              >
                Request early access <ArrowRight size={16} />
              </Link>
              <Link
                to="/products/shielddesk/request-demo"
                className="px-7 h-12 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] font-semibold text-sm inline-flex items-center gap-2 hover:border-[#42633A] transition-colors"
              >
                Request demo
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
          <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Workflow</p>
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
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19] mb-10">Core Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((c) => (
              <div key={c.name} className="bg-[#F8F8F4] border border-[#DDE3DC] rounded-xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Check size={16} className="text-[#42633A]" />
                  <h3 className="font-display font-bold text-lg text-[#191D19]">{c.name}</h3>
                </div>
                <p className="text-sm text-[#616860] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#F8F8F4] border-b border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw]">
          <h2 className="font-display font-bold text-3xl text-[#191D19] mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FAQS.map((item) => (
              <div key={item.q} className="bg-white border border-[#DDE3DC] rounded-xl p-6">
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
