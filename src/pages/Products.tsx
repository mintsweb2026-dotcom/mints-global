import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SEO } from '../components/SEO';

export function Products() {
  return (
    <div className="w-full bg-white text-[#191D19]">
      <SEO
        title="Business Software & Security Products | Mints Global"
        description="Explore software platforms built by Mints Global: Mints ERP for integrated business management and ShieldDesk for AI-assisted SOC and security remediation."
        canonical="/products"
        rawTitle={true}
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-16 md:py-24">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Software Platforms</p>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-5 leading-[1.05]">
            Products built by Mints Global
          </h1>
          <p className="text-lg text-[#616860] leading-relaxed">
            Alongside client engineering engagements, we develop focused software platforms for enterprise operations and security workflow management.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-[#DDE3DC] rounded-xl p-8 md:p-10 bg-[#F8F8F4] flex flex-col justify-between">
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
              <h2 className="font-display font-bold text-3xl text-[#191D19] mb-3">Mints ERP</h2>
              <p className="text-[#616860] leading-relaxed mb-6">
                Enterprise resource planning command centre uniting HR &amp; attendance, CRM pipelines, Gantt project timelines, finance treasury, automated workflows and RBAC governance.
              </p>
              <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#191D19] mb-8">
                {['HR & live attendance', 'CRM pipeline Kanban', 'Finance & PDF invoicing', 'Projects & Gantt charts', 'Workflow automation', 'Helpdesk & Cloud Drive'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={15} className="text-[#42633A]" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/products/mints-erp" className="px-6 h-11 rounded-lg bg-[#10251B] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors">
                View Mints ERP <ArrowRight size={15} />
              </Link>
              <Link to="/contact?service=Mints+ERP+Demo" className="px-6 h-11 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-sm font-semibold inline-flex items-center hover:border-[#42633A] transition-colors">
                Request demonstration
              </Link>
            </div>
          </div>

          <div className="border border-[#DDE3DC] rounded-xl p-8 md:p-10 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#F8F8F4] border border-[#DDE3DC] text-[#616860] font-semibold">
                  Security Operations
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl text-[#191D19] mb-3">ShieldDesk</h2>
              <p className="text-[#616860] leading-relaxed mb-6">
                AI-assisted Security Operations Centre (SOC) and remediation platform to detect threats, investigate incidents, contain endpoints and verify compliance evidence.
              </p>
              <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#191D19] mb-8">
                {['Incident triage & AI copilot', 'Endpoint fleet & mTLS PKI', 'Native YARA threat engine', 'Dual-custody approvals', 'Trivy & Gitleaks scanning', 'Compliance evidence vault'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={15} className="text-[#42633A]" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/products/shielddesk" className="px-6 h-11 rounded-lg bg-[#10251B] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors">
                View ShieldDesk <ArrowRight size={15} />
              </Link>
              <Link to="/contact?service=ShieldDesk+Early+Access" className="px-6 h-11 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] text-sm font-semibold inline-flex items-center hover:border-[#42633A] transition-colors">
                Request early access
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
