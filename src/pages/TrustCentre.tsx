import { Link } from 'react-router-dom';
import { Shield, Lock, FileText, Mail, AlertTriangle, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';

export function TrustCentre() {
  return (
    <div className="w-full bg-white text-[#191D19]">
      <SEO
        title="Security & Trust Centre | Mints Global"
        description="Overview of Mints Global security practices, data protection, responsible disclosure, vulnerability reporting and business continuity."
        canonical="/trust"
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-16 md:py-24">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-3">Security &amp; Governance</p>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-[#191D19] tracking-tight mb-5 leading-[1.05]">
            Security &amp; Trust Centre
          </h1>
          <p className="text-lg text-[#616860] leading-relaxed">
            How Mints Global approaches data protection, application security, responsible vulnerability disclosure and operational continuity across our services and software platforms.
          </p>
          <p className="text-xs font-mono text-[#616860] mt-4">Last reviewed: December 2026</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: Shield,
              title: 'Company Security Overview',
              body: 'We apply least-privilege access controls, HTTPS/TLS transport encryption, environment-isolated secrets management and regular dependency reviews across client and internal systems.',
            },
            {
              icon: Lock,
              title: 'Data Protection & Handling',
              body: 'Personal and project enquiry data is collected solely for stated operational purposes and handled in accordance with our Privacy Policy and applicable regional data protection rules.',
            },
            {
              icon: FileText,
              title: 'Framework Alignment',
              body: 'Our advisory and engineering practices align with recognised standards including ISO/IEC 27001 controls, OWASP ASVS/Top 10, UAE PDPL and GDPR principles. Alignment is distinct from third-party formal certification.',
            },
            {
              icon: AlertTriangle,
              title: 'Responsible Disclosure',
              body: 'If you identify a potential security issue affecting a Mints Global public domain or application, please report it responsibly to our security contact before public disclosure.',
            },
            {
              icon: Shield,
              title: 'Product Security',
              body: 'Mints ERP and ShieldDesk enforce role-based access control, authenticated administrative routes and input validation. Sensitive credentials are never stored in client-side code.',
            },
            {
              icon: FileText,
              title: 'Business Continuity',
              body: 'Critical web properties and client workspaces use automated cloud backups, versioned deployments and documented rollback procedures.',
            },
          ].map((card) => (
            <div key={card.title} className="border border-[#DDE3DC] rounded-xl p-7 bg-[#F8F8F4]">
              <card.icon size={20} className="text-[#42633A] mb-4" />
              <h2 className="font-display font-bold text-xl text-[#191D19] mb-2">{card.title}</h2>
              <p className="text-sm text-[#616860] leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>

        <div className="border border-[#DDE3DC] rounded-xl p-8 md:p-10 bg-[#10251B] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-white mb-2">Security &amp; Vulnerability Contact</h2>
            <p className="text-sm text-[#E4EBDD]/80 max-w-xl">
              To report a security vulnerability or request data protection documentation, contact our team directly. For active incidents, use our dedicated Emergency Response channel.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="mailto:info@mintsglobal.ae?subject=Security%20Disclosure%20%2F%20Trust%20Enquiry"
              className="px-6 h-11 rounded-lg bg-white text-[#10251B] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#E4EBDD] transition-colors"
            >
              <Mail size={15} /> info@mintsglobal.ae
            </a>
            <Link
              to="/cyber-security/emergency-response"
              className="px-6 h-11 rounded-lg border border-white/25 text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              Emergency Response <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-6 text-sm font-medium text-[#42633A]">
          <Link to="/privacy-policy" className="hover:text-[#10251B] underline underline-offset-4">Privacy Policy</Link>
          <Link to="/terms-of-service" className="hover:text-[#10251B] underline underline-offset-4">Terms of Service</Link>
          <Link to="/impressum" className="hover:text-[#10251B] underline underline-offset-4">Impressum</Link>
        </div>
      </section>
    </div>
  );
}
