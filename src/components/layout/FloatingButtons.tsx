import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { cn } from '../../lib/utils';
import { COMPANY_INFO } from '../../lib/company';
import { trackEvent } from '../../lib/analytics';

export function FloatingButtons({ hidden }: { hidden: boolean }) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [ctaCollision, setCtaCollision] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 360);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const targets = document.querySelectorAll('[data-primary-cta], footer');
    if (targets.length === 0) return;

    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target);
          } else {
            visibleSet.delete(entry.target);
          }
        });
        setCtaCollision(visibleSet.size > 0);
      },
      { threshold: 0.15 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const isSuppressed = hidden || ctaCollision;

  return (
    <div
      className={cn(
        'fixed z-40 flex flex-col items-end gap-3 transition-all duration-200',
        isSuppressed ? 'opacity-0 pointer-events-none translate-y-2' : 'opacity-100 translate-y-0'
      )}
      style={{
        bottom: 'max(1.5rem, env(safe-area-inset-bottom))',
        right: 'max(1.5rem, env(safe-area-inset-right))',
      }}
    >
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="hidden md:flex w-11 h-11 rounded-lg bg-white border border-[#DDE3DC] text-[#191D19] shadow-sm hover:border-[#42633A] hover:text-[#42633A] transition-colors items-center justify-center cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      <a
        href={`${COMPANY_INFO.whatsappHref}?text=Hello%2C%20I%27d%20like%20to%20discuss%20a%20project`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { source: 'floating_button' })}
        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#10251B] text-white border border-[#42633A] shadow-lg hover:bg-[#42633A] transition-colors flex items-center justify-center"
        aria-label="Chat with Mints Global on WhatsApp"
      >
        <FaWhatsapp size={26} />
      </a>
    </div>
  );
}
