import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Shield } from 'lucide-react';
import { SEO } from '../components/SEO';

const MODULES = [
  { name: 'Human Resources', desc: 'Employee records, attendance, leave workflows and onboarding.' },
  { name: 'Sales CRM', desc: 'Lead pipelines, account tracking, quotations and follow-up tasks.' },
  { name: 'Finance', desc: 'Invoicing, expense tracking and structured financial reporting.' },
  { name: 'Project & Task Management', desc: 'Milestones, task assignments, time tracking and delivery visibility.' },
  { name: 'Business Automation', desc: 'Approval routing, notifications and recurring operational triggers.' },
  { name: 'Corporate Communication', desc: 'Internal announcements and team collaboration channels.' },
  { name: 'Helpdesk', desc: 'Internal and client ticket intake, assignment and resolution tracking.' },
  { name: 'Document Management', desc: 'Centralised document storage with structured folder permissions.' },
  { name: 'Role-Based Access', desc: 'Granular permission controls aligned to organisational roles.' },
];

export function MintsERP() {
  return (
    <div className="w-full bg-white text-[#191D19]">
      <SEO
        title="Mints ERP | Business Management Platform | Mints Global"
        description="Mints ERP unifies human resources, sales CRM, finance, projects, helpdesk and role-based access for organisations across UAE, GCC and international markets."
        canonical="/products/mints-erp"
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-mono uppercase tracking-widest px-3 py-1 rounded bg-[#E4EBDD] text-[#10251B] font-semibold mb-5">
              Live Platform · erp.mintsglobal.ae
            </span>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-5 leading-[1.05]">
              Mints ERP
            </h1>
            <p className="text-lg text-[#616860] leading-relaxed mb-8">
              An integrated business management platform designed to consolidate human resources, sales CRM, finance, project delivery, helpdesk and document control into one governed workspace.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact?service=Mints+ERP+Demo"
                className="px-7 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors"
              >
                Request a demonstration <ArrowRight size={16} />
              </Link>
              <a
                href="https://erp.mintsglobal.ae/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 h-12 rounded-lg border border-[#DDE3DC] bg-[#F8F8F4] text-[#191D19] font-semibold text-sm inline-flex items-center gap-2 hover:border-[#42633A] transition-colors"
              >
                Visit Mints ERP <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[16/10] rounded-xl overflow-hidden border border-[#DDE3DC] bg-[#0B100D]">
            <img
              src="/images/mints-erp-finance-hub.jpg"
              alt="Mints ERP Finance Hub workspace"
              className="w-full h-full object-cover object-left-top"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#F8F8F4] border-y border-[#DDE3DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw]">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#191D19] mb-10">Available Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((m) => (
              <div key={m.name} className="bg-white border border-[#DDE3DC] rounded-xl p-6">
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

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw] grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-[#DDE3DC] rounded-xl p-6">
            <h3 className="font-display font-bold text-lg text-[#191D19] mb-2">Supported Regions</h3>
            <p className="text-sm text-[#616860]">Configured for organisations operating in the UAE, GCC, United Kingdom and Europe.</p>
          </div>
          <div className="border border-[#DDE3DC] rounded-xl p-6">
            <h3 className="font-display font-bold text-lg text-[#191D19] mb-2">Deployment</h3>
            <p className="text-sm text-[#616860]">Available as a managed cloud deployment or dedicated single-tenant instance upon scoping.</p>
          </div>
          <div className="border border-[#DDE3DC] rounded-xl p-6">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={17} className="text-[#42633A]" />
              <h3 className="font-display font-bold text-lg text-[#191D19]">Security &amp; Access</h3>
            </div>
            <p className="text-sm text-[#616860]">Role-based access controls and HTTPS transport encryption. See our <Link to="/trust" className="underline text-[#42633A]">Trust Centre</Link>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
