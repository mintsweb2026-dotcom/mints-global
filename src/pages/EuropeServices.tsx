import { Link } from 'react-router-dom';
import { ArrowRight, Code2, ShieldAlert, Globe2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { COMPANY_INFO } from '../lib/company';

export function EuropeServices() {
  return (
    <div className="w-full bg-white text-[#191D19]">
      <SEO
        title="European Services | Software, Cybersecurity & Marketing | Mints Global"
        description="Mints Global supports European and UK businesses with software engineering, cybersecurity and digital marketing delivered from Dubai."
        canonical="/europe-services"
        rawTitle={true}
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-14 md:py-24">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">
            United Kingdom · Germany &amp; DACH · Europe
          </p>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-5 leading-[1.05]">
            Technology and digital services for European businesses
          </h1>
          <p className="text-lg text-[#616860] leading-relaxed">
            Mints Global supports European businesses with software development, cybersecurity and digital marketing services delivered remotely by our Dubai-based engineering and creative teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Link
            to="/europe-services/software-development"
            className="group border border-[#DDE3DC] rounded-xl p-8 bg-[#F8F8F4] hover:border-[#42633A] transition-colors flex flex-col justify-between"
          >
            <div>
              <Code2 size={22} className="text-[#42633A] mb-4" />
              <h2 className="font-display font-bold text-2xl text-[#191D19] mb-3 group-hover:text-[#42633A] transition-colors">
                Software Engineering
              </h2>
              <p className="text-sm text-[#616860] leading-relaxed mb-6">
                Custom web applications, mobile platforms, ERP/CRM systems and API integrations built for European teams.
              </p>
            </div>
            <span className="text-sm font-semibold text-[#10251B] inline-flex items-center gap-1.5">
              Explore European software services <ArrowRight size={15} />
            </span>
          </Link>

          <Link
            to="/europe-services/cyber-security"
            className="group border border-[#DDE3DC] rounded-xl p-8 bg-[#F8F8F4] hover:border-[#42633A] transition-colors flex flex-col justify-between"
          >
            <div>
              <ShieldAlert size={22} className="text-[#42633A] mb-4" />
              <h2 className="font-display font-bold text-2xl text-[#191D19] mb-3 group-hover:text-[#42633A] transition-colors">
                Cybersecurity
              </h2>
              <p className="text-sm text-[#616860] leading-relaxed mb-6">
                Penetration testing, cloud security reviews, incident response and technical alignment for GDPR, NIS2 and ISO 27001.
              </p>
            </div>
            <span className="text-sm font-semibold text-[#10251B] inline-flex items-center gap-1.5">
              Explore European cybersecurity <ArrowRight size={15} />
            </span>
          </Link>

          <Link
            to="/europe-services/digital-marketing"
            className="group border border-[#DDE3DC] rounded-xl p-8 bg-[#F8F8F4] hover:border-[#42633A] transition-colors flex flex-col justify-between"
          >
            <div>
              <Globe2 size={22} className="text-[#42633A] mb-4" />
              <h2 className="font-display font-bold text-2xl text-[#191D19] mb-3 group-hover:text-[#42633A] transition-colors">
                Digital Marketing
              </h2>
              <p className="text-sm text-[#616860] leading-relaxed mb-6">
                Multilingual SEO, performance advertising, brand strategy and creative production for UK and European markets.
              </p>
            </div>
            <span className="text-sm font-semibold text-[#10251B] inline-flex items-center gap-1.5">
              Explore European marketing <ArrowRight size={15} />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="border border-[#DDE3DC] rounded-xl p-8 bg-white">
            <h2 className="font-display font-bold text-xl text-[#191D19] mb-3">United Kingdom &amp; DACH Coverage</h2>
            <p className="text-sm text-[#616860] leading-relaxed mb-4">
              Our physical headquarters is in Dubai, UAE, with overlapping time-zone collaboration and a dedicated UK contact line for British and European clients.
            </p>
            <a href={COMPANY_INFO.ukPhoneHref} className="text-sm font-semibold text-[#10251B] hover:text-[#42633A]">
              UK Contact: {COMPANY_INFO.ukPhoneDisplay}
            </a>
          </div>
          <div className="border border-[#DDE3DC] rounded-xl p-8 bg-white">
            <h2 className="font-display font-bold text-xl text-[#191D19] mb-3">Remote Delivery Model</h2>
            <p className="text-sm text-[#616860] leading-relaxed mb-4">
              Engagements follow clear sprint milestones, documented deliverables and direct access to engineering and security leads.
            </p>
            <Link to="/contact" className="text-sm font-semibold text-[#10251B] hover:text-[#42633A] inline-flex items-center gap-1.5">
              Discuss a European project <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
