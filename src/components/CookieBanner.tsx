import { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function CookieBanner() {
  const { t } = useTranslation();
  const bannerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    analytics: false,
    marketing: false,
    chat: false,
  });

  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookie-consent');
      if (!consent) {
        setIsVisible(true);
      } else {
        const parsed = JSON.parse(consent);
        setPreferences({
          analytics: Boolean(parsed.analytics),
          marketing: Boolean(parsed.marketing),
          chat: Boolean(parsed.chat),
        });
      }
    } catch {
      setIsVisible(true);
    }

    const handleOpenPreferences = () => {
      setShowPreferences(true);
      setIsVisible(true);
    };
    window.addEventListener('open-cookie-preferences', handleOpenPreferences);
    return () => window.removeEventListener('open-cookie-preferences', handleOpenPreferences);
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookie-consent', JSON.stringify({ necessary: true, analytics: true, marketing: true, chat: true }));
    window.dispatchEvent(new Event('cookie-consent-updated'));
    setIsVisible(false);
    setShowPreferences(false);
  };

  const acceptNecessary = () => {
    localStorage.setItem('cookie-consent', JSON.stringify({ necessary: true, analytics: false, marketing: false, chat: false }));
    window.dispatchEvent(new Event('cookie-consent-updated'));
    setIsVisible(false);
    setShowPreferences(false);
  };

  const savePreferences = () => {
    localStorage.setItem('cookie-consent', JSON.stringify({ necessary: true, ...preferences }));
    window.dispatchEvent(new Event('cookie-consent-updated'));
    setIsVisible(false);
    setShowPreferences(false);
  };

  const togglePreference = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    if (!isVisible || !bannerRef.current) {
      document.documentElement.style.setProperty('--cookie-banner-height', '0px');
      return;
    }
    const el = bannerRef.current;
    const update = () => {
      document.documentElement.style.setProperty('--cookie-banner-height', `${el.offsetHeight}px`);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.setProperty('--cookie-banner-height', '0px');
    };
  }, [isVisible, showPreferences]);

  if (!isVisible) return null;

  return (
    <div
      ref={bannerRef}
      role="region"
      aria-label={t('consent.ariaRegion', 'Cookie preferences')}
      className="fixed bottom-0 inset-x-0 md:bottom-5 md:left-auto md:right-5 md:w-[400px] bg-white border-t md:border border-[#DDE3DC] md:rounded-xl px-4 py-3 md:p-5 shadow-lg z-[45] font-sans"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <p className="text-xs md:text-sm text-[#191D19] leading-snug">
          {t('consent.message', 'We use cookies to improve your experience and measure website usage.')}
        </p>
        {showPreferences && (
          <button
            type="button"
            onClick={() => setShowPreferences(false)}
            aria-label={t('consent.closeAria', 'Close cookie preferences')}
            className="p-1 text-[#616860] hover:text-[#191D19] shrink-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#42633A] rounded"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {showPreferences && (
        <div className="space-y-2 mb-3 max-h-[40vh] overflow-y-auto">
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8F8F4] border border-[#DDE3DC]">
            <div>
              <div className="text-xs font-semibold text-[#191D19]">{t('consent.necessaryTitle', 'Necessary')}</div>
              <div className="text-[11px] text-[#616860]">{t('consent.necessaryDesc', 'Required for security and navigation.')}</div>
            </div>
            <span className="text-[11px] font-mono text-[#42633A] font-semibold">{t('consent.active', 'Active')}</span>
          </div>
          {(
            [
              { key: 'analytics', title: t('consent.analyticsTitle', 'Analytics'), desc: t('consent.analyticsDesc', 'Anonymous usage measurement.') },
              { key: 'marketing', title: t('consent.marketingTitle', 'Marketing'), desc: t('consent.marketingDesc', 'Campaign attribution.') },
              { key: 'chat', title: t('consent.chatTitle', 'Chat Support'), desc: t('consent.chatDesc', 'Live customer support widget.') },
            ] as const
          ).map((item) => (
            <label key={item.key} className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8F8F4] border border-[#DDE3DC] cursor-pointer">
              <div>
                <div className="text-xs font-semibold text-[#191D19]">{item.title}</div>
                <div className="text-[11px] text-[#616860]">{item.desc}</div>
              </div>
              <input
                type="checkbox"
                checked={preferences[item.key]}
                onChange={() => togglePreference(item.key)}
                className="w-4 h-4 rounded border-[#DDE3DC] text-[#10251B] focus:ring-[#42633A]"
              />
            </label>
          ))}
        </div>
      )}

      {!showPreferences ? (
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={acceptAll}
            className="min-h-[44px] px-2 rounded-lg bg-[#10251B] text-white font-semibold text-xs hover:bg-[#42633A] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#42633A]"
          >
            {t('consent.acceptAll', 'Accept all')}
          </button>
          <button
            type="button"
            onClick={acceptNecessary}
            className="min-h-[44px] px-2 rounded-lg bg-[#F8F8F4] border border-[#DDE3DC] text-[#191D19] font-semibold text-xs hover:bg-[#E4EBDD] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#42633A]"
          >
            {t('consent.necessaryOnly', 'Necessary only')}
          </button>
          <button
            type="button"
            onClick={() => setShowPreferences(true)}
            className="min-h-[44px] px-2 rounded-lg bg-white border border-[#DDE3DC] text-[#616860] hover:text-[#191D19] font-semibold text-xs inline-flex items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#42633A]"
          >
            {t('consent.preferences', 'Preferences')} <ChevronDown size={13} />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={savePreferences}
            className="min-h-[44px] px-3 rounded-lg bg-[#10251B] text-white font-semibold text-xs hover:bg-[#42633A] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#42633A]"
          >
            {t('consent.save', 'Save preferences')}
          </button>
          <button
            type="button"
            onClick={() => setShowPreferences(false)}
            className="min-h-[44px] px-3 rounded-lg bg-[#F8F8F4] border border-[#DDE3DC] text-[#191D19] font-semibold text-xs inline-flex items-center justify-center gap-1 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#42633A]"
          >
            {t('consent.back', 'Back')} <ChevronUp size={13} />
          </button>
        </div>
      )}
    </div>
  );
}
