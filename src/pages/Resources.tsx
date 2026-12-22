import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, BookOpen, CheckSquare, Calculator } from 'lucide-react';
import { SEO } from '../components/SEO';

interface ResourceItem {
  id: string;
  title: string;
  summary: string;
  category: 'Cybersecurity' | 'Software Engineering' | 'ERP & Operations' | 'Digital Marketing';
  type: 'Interactive Tool' | 'Technical Guide' | 'Checklist';
  readTime: string;
  href: string;
}

const RESOURCES: ResourceItem[] = [
  {
    id: 'software-cost',
    title: 'Software Development Cost & Effort Estimator',
    summary: 'Estimate engineering hours, indicative budget ranges across 5 currencies, and project phases based on scope.',
    category: 'Software Engineering',
    type: 'Interactive Tool',
    readTime: 'Interactive · 3 min',
    href: '/tools/software-development-cost-calculator',
  },
  {
    id: 'cyber-readiness',
    title: 'Cybersecurity Readiness Self-Assessment',
    summary: 'Evaluate IAM, MFA, backups, endpoint protection, cloud governance, and incident preparedness across 14 controls.',
    category: 'Cybersecurity',
    type: 'Interactive Tool',
    readTime: 'Interactive · 5 min',
    href: '/tools/cybersecurity-readiness-assessment',
  },
  {
    id: 'erp-requirements',
    title: 'ERP Requirements & Selection Assistant',
    summary: 'Map team size, locations, and operational modules against Mints ERP capabilities and custom scoping needs.',
    category: 'ERP & Operations',
    type: 'Interactive Tool',
    readTime: 'Interactive · 4 min',
    href: '/tools/erp-requirements-assessment',
  },
  {
    id: 'automation-roi',
    title: 'Business Automation ROI Calculator',
    summary: 'Model annual time savings, capacity value, and break-even timelines for workflow automation initiatives.',
    category: 'ERP & Operations',
    type: 'Interactive Tool',
    readTime: 'Interactive · 2 min',
    href: '/tools/business-automation-roi-calculator',
  },
  {
    id: 'erp-roi',
    title: 'ERP ROI & Total Cost of Ownership Calculator',
    summary: 'Compare current fragmented software and admin hours against 3-year and 5-year ERP TCO.',
    category: 'ERP & Operations',
    type: 'Interactive Tool',
    readTime: 'Interactive · 3 min',
    href: '/tools/erp-roi-calculator',
  },
  {
    id: 'vapt-guide',
    title: 'Vulnerability Assessment & Penetration Testing Guide (UAE)',
    summary: 'Scope preparation, testing methodology, remediation verification, and reporting expectations.',
    category: 'Cybersecurity',
    type: 'Technical Guide',
    readTime: '7 min read',
    href: '/blog/ai-powered-vapt-uae',
  },
  {
    id: 'iso-27001-guide',
    title: 'ISO 27001 Readiness & Governance Checklist',
    summary: 'Practical preparation steps for information security policies, risk registers, and control evidence.',
    category: 'Cybersecurity',
    type: 'Checklist',
    readTime: '8 min read',
    href: '/blog/iso-27001-certification-in-dubai',
  },
  {
    id: 'erp-guide',
    title: 'ERP Implementation & Selection Planning Guide',
    summary: 'Requirements discovery, data migration preparation, role permissions, and phased rollout planning.',
    category: 'ERP & Operations',
    type: 'Technical Guide',
    readTime: '6 min read',
    href: '/blog/choosing-erp-solutions-uae-guide',
  },
  {
    id: 'bilingual-seo',
    title: 'Bilingual & International SEO Architecture Guide',
    summary: 'Hreflang implementation, Arabic RTL usability, canonical normalisation, and crawlable multilingual routing.',
    category: 'Digital Marketing',
    type: 'Technical Guide',
    readTime: '6 min read',
    href: '/blog/bilingual-seo-uae-guide',
  },
];

const CATEGORIES = ['All', 'Cybersecurity', 'Software Engineering', 'ERP & Operations', 'Digital Marketing'] as const;
const TYPES = ['All', 'Interactive Tool', 'Technical Guide', 'Checklist'] as const;

export function Resources() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [type, setType] = useState<string>('All');

  const filtered = RESOURCES.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const matchesType = type === 'All' || item.type === type;
    const q = query.trim().toLowerCase();
    const matchesQ = !q || item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q);
    return matchesCat && matchesType && matchesQ;
  });

  return (
    <div className="w-full bg-white text-[#191D19]">
      <SEO
        title="Resource Centre & Interactive Tools | Mints Global"
        description="Explore technical guides, security readiness checklists, and interactive software and ERP planning calculators by Mints Global."
        canonical="/resources"
        rawTitle={true}
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-14 md:py-20">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Resource Centre</p>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-4 leading-[1.06]">
            Technical guides, checklists and planning tools
          </h1>
          <p className="text-base md:text-lg text-[#616860] leading-relaxed">
            Practical engineering, cybersecurity, ERP, and digital growth resources designed for technical and commercial decision-makers. No account required.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="bg-[#F8F8F4] border border-[#DDE3DC] rounded-xl p-5 mb-10 space-y-4">
          <div className="relative">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#616860]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides, checklists, or calculators..."
              aria-label="Search resources"
              className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#DDE3DC] bg-white text-sm focus:outline-none focus:border-[#42633A]"
            />
          </div>
          <div className="flex flex-wrap gap-2 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`px-3.5 h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    category === c
                      ? 'bg-[#10251B] text-white'
                      : 'bg-white border border-[#DDE3DC] text-[#191D19] hover:border-[#42633A]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {TYPES.map((tp) => (
                <button
                  key={tp}
                  type="button"
                  onClick={() => setType(tp)}
                  className={`px-3 h-9 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    type === tp
                      ? 'bg-[#E4EBDD] text-[#10251B] font-semibold'
                      : 'bg-white border border-[#DDE3DC] text-[#616860] hover:text-[#191D19]'
                  }`}
                >
                  {tp}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              className="group border border-[#DDE3DC] rounded-xl p-6 bg-white hover:border-[#42633A] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#E4EBDD] text-[#10251B] font-semibold">
                    {item.category}
                  </span>
                  <span className="text-xs text-[#616860] inline-flex items-center gap-1">
                    {item.type === 'Interactive Tool' ? <Calculator size={13} /> : item.type === 'Checklist' ? <CheckSquare size={13} /> : <BookOpen size={13} />}
                    {item.readTime}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-[#191D19] mb-2.5 group-hover:text-[#42633A] transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-[#616860] leading-relaxed mb-6">{item.summary}</p>
              </div>
              <span className="text-sm font-semibold text-[#10251B] inline-flex items-center gap-1.5 group-hover:text-[#42633A]">
                Open {item.type.toLowerCase()} <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
