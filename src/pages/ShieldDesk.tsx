import { Link } from 'react-router-dom';
import { ArrowRight, Check, Shield } from 'lucide-react';
import { SEO } from '../components/SEO';

const CAPABILITIES = [
  { name: 'Vulnerability Management', desc: 'Centralised tracking of findings across web applications, APIs and cloud infrastructure.' },
  { name: 'Evidence-Based Remediation', desc: 'Structured attachment of remediation proof and developer notes prior to closure.' },
  { name: 'Risk Prioritisation', desc: 'Severity and business-context triage so engineering teams address critical exposures first.' },
  { name: 'Approval Workflows', desc: 'Controlled sign-off and exception tracking with clear ownership.' },
  { name: 'Remediation Verification', desc: 'Dedicated retest workflow to confirm fixes before closing findings.' },
  { name: 'Audit Trails & Policy Controls', desc: 'Timestamped change history supporting internal governance and compliance reviews.' },
];

export function ShieldDesk() {
  return (
    <div className="w-full bg-white text-[#191D19]">
      <SEO
        title="ShieldDesk | Vulnerability & Remediation Management | Mints Global"
        description="ShieldDesk helps security and engineering teams manage vulnerabilities, evidence-based remediation, approval workflows and retest verification."
        canonical="/products/shielddesk"
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-mono uppercase tracking-widest px-3 py-1 rounded bg-[#F8F8F4] border border-[#DDE3DC] text-[#616860] font-semibold mb-5">
              Security Operations · Controlled Access
            </span>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-5 leading-[1.05]">
              ShieldDesk
            </h1>
            <p className="text-lg text-[#616860] leading-relaxed mb-8">
              A structured vulnerability management and remediation verification workspace built to bridge security assessments and engineering delivery without spreadsheet sprawl.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact?service=ShieldDesk+Early+Access"
                className="px-7 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors"
              >
                Request demo or early access <ArrowRight size={16} />
              </Link>
              <Link
                to="/cyber-security"
                className="px-7 h-12 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] font-semibold text-sm inline-flex items-center gap-2 hover:border-[#42633A] transition-colors"
              >
                Cybersecurity services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[16/10] rounded-xl overflow-hidden border border-[#DDE3DC] bg-[#0B100D]">
            <img
              src="/images/shielddesk-security-ops.jpg"
              alt="ShieldDesk security operations and vulnerability remediation workflow"
              className="w-full h-full object-cover object-left-top"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#F8F8F4] border-y border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw]">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19] mb-10">Core Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((c) => (
              <div key={c.name} className="bg-white border border-[#DDE3DC] rounded-xl p-6">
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
    </div>
  );
}
