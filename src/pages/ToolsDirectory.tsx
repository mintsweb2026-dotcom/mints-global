import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, ShieldCheck, Layers, TrendingUp, BarChart3 } from 'lucide-react';
import { SEO } from '../components/SEO';

const TOOLS = [
  {
    title: 'Software Development Cost Estimator',
    desc: 'Estimate development hours, indicative budget ranges (USD, GBP, EUR, AED, INR), and delivery phases.',
    href: '/tools/software-development-cost-calculator',
    icon: Calculator,
    tag: 'Software Planning',
  },
  {
    title: 'Cybersecurity Readiness Assessment',
    desc: 'Self-assess 14 defensive security controls and generate a prioritised 30-day and 90-day improvement plan.',
    href: '/tools/cybersecurity-readiness-assessment',
    icon: ShieldCheck,
    tag: 'Security Readiness',
  },
  {
    title: 'ERP Requirements & Selection Assistant',
    desc: 'Map team size, locations, and operational modules against Mints ERP capabilities and scoping needs.',
    href: '/tools/erp-requirements-assessment',
    icon: Layers,
    tag: 'ERP Scoping',
  },
  {
    title: 'Business Automation ROI Calculator',
    desc: 'Calculate annual hours saved, capacity value, net benefit, and break-even timelines for workflow automation.',
    href: '/tools/business-automation-roi-calculator',
    icon: TrendingUp,
    tag: 'Automation ROI',
  },
  {
    title: 'ERP ROI & Total Cost of Ownership Calculator',
    desc: 'Compare current fragmented software and administrative costs against 3-year and 5-year ERP TCO.',
    href: '/tools/erp-roi-calculator',
    icon: BarChart3,
    tag: 'Financial Planning',
  },
];

export function ToolsDirectory() {
  return (
    <div className="w-full bg-white text-[#191D19]">
      <SEO
        title="Interactive Business & Technology Tools | Mints Global"
        description="Free browser-based calculators and readiness assessments for software budgeting, cybersecurity posture, ERP scoping, and automation ROI."
        canonical="/tools"
        rawTitle={true}
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-14 md:py-20">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Planning Tools</p>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-4 leading-[1.06]">
            Interactive calculators &amp; readiness assessments
          </h1>
          <p className="text-base md:text-lg text-[#616860] leading-relaxed">
            Transparent, browser-only planning tools to help technology and operations leaders scope budgets, assess security posture, and evaluate ERP requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOOLS.map((tool) => (
            <Link
              key={tool.href}
              to={tool.href}
              className="group border border-[#DDE3DC] rounded-xl p-7 bg-[#F8F8F4] hover:border-[#42633A] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#E4EBDD] text-[#10251B] flex items-center justify-center">
                    <tool.icon size={20} />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#42633A] font-semibold">
                    {tool.tag}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-[#191D19] mb-2.5 group-hover:text-[#42633A] transition-colors">
                  {tool.title}
                </h2>
                <p className="text-sm text-[#616860] leading-relaxed mb-6">{tool.desc}</p>
              </div>
              <span className="text-sm font-semibold text-[#10251B] inline-flex items-center gap-1.5 group-hover:text-[#42633A]">
                Launch tool <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
