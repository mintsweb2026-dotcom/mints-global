import { Link } from 'react-router-dom';
import { Instagram, Linkedin, MapPin, Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { Logo } from '../Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#10251B] text-[#E4EBDD] border-t border-[#1D3A2B] pt-16 pb-10 md:pt-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-[5vw]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <Link to="/" className="block w-fit hover:opacity-85 transition-opacity" aria-label="Mints Global — Home">
              <Logo variant="light" className="text-[2.6rem]" />
            </Link>
            <p className="text-sm text-[#E4EBDD]/75 leading-relaxed max-w-xs">
              Mints Global brings software engineering, cybersecurity and digital marketing together for organisations in the UAE and international markets.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/mints-dubai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Mints Global on LinkedIn"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#E4EBDD]/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="https://www.instagram.com/mints.global/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Mints Global on Instagram"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#E4EBDD]/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Instagram size={17} />
              </a>
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-[#E4EBDD]/75">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/about#leadership" className="hover:text-white transition-colors">Leadership</Link></li>
              <li><Link to="/work" className="hover:text-white transition-colors">Work</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Insights</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-white mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-[#E4EBDD]/75">
              <li><Link to="/digital-marketing" className="hover:text-white transition-colors">Digital Marketing</Link></li>
              <li><Link to="/software-development" className="hover:text-white transition-colors">Software Engineering</Link></li>
              <li><Link to="/cyber-security" className="hover:text-white transition-colors">Cybersecurity</Link></li>
              <li><Link to="/europe-services/software-development" className="hover:text-white transition-colors">Europe & UK Delivery</Link></li>
            </ul>
          </div>

          {/* Products & Resources */}
          <div className="lg:col-span-2">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-white mb-4">Products & Trust</h4>
            <ul className="space-y-2.5 text-sm text-[#E4EBDD]/75">
              <li><Link to="/products/mints-erp" className="hover:text-white transition-colors">Mints ERP</Link></li>
              <li><Link to="/products/shielddesk" className="hover:text-white transition-colors">ShieldDesk</Link></li>
              <li>
                <a
                  href="https://portfolio.mintsglobal.tech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Interactive Demos <ArrowUpRight size={13} />
                </a>
              </li>
              <li><Link to="/trust" className="hover:text-white transition-colors">Trust Centre</Link></li>
              <li><Link to="/cyber-security/emergency-response" className="hover:text-white transition-colors">Incident Response</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-white mb-4">Contact</h4>
            <address className="not-italic space-y-3 text-sm text-[#E4EBDD]/75">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#A5BD79] shrink-0 mt-0.5" />
                <span>Office #315, 3rd Floor, Bank Street Building, Bur Dubai, Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-[#A5BD79] shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+971502943916" className="hover:text-white transition-colors">UAE: +971 50 294 3916</a>
                  <a href="tel:+447899727950" className="hover:text-white transition-colors">UK: +44 7899 727950</a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#A5BD79] shrink-0" />
                <a href="mailto:info@mintsglobal.ae" className="hover:text-white transition-colors">info@mintsglobal.ae</a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle size={16} className="text-[#A5BD79] shrink-0" />
                <a
                  href="https://wa.me/971502943916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Business
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E4EBDD]/60">
          <p className="text-[#E4EBDD]/60">
            &copy; {year} Mints Global. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/impressum" className="hover:text-white transition-colors">Impressum</Link>
            <Link to="/trust" className="hover:text-white transition-colors">Security &amp; Trust</Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-cookie-preferences'))}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
