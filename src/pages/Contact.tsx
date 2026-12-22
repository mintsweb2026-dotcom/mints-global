import { useState, useEffect, FormEvent } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import {
  Mail, MapPin, Phone, MessageCircle, ShieldAlert, CheckCircle2, ChevronDown, ChevronUp, Loader2, ArrowRight,
} from 'lucide-react';
import { sendEmail } from '../lib/emailService';
import { SEO } from '../components/SEO';
import { JsonLd } from '../components/JsonLd';
import { SEO_DATA } from '../lib/seo-data';
import { COMPANY_INFO } from '../lib/company';
import { ENQUIRY_CONFIGS, EnquiryType, resolveEnquiryType, resolveServiceContext } from '../lib/enquiry';
import { trackEvent } from '../lib/analytics';
import { useTranslation } from 'react-i18next';

const SERVICE_OPTIONS: EnquiryType[] = [
  'General Enquiry',
  'Digital Marketing',
  'Branding & Creative',
  'Website Development',
  'Software Development',
  'Cybersecurity',
  'Security Assessment',
  'Mints ERP Demo',
  'ShieldDesk Early Access',
  'Consultancy',
  'Partnership',
];

const contactPageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': 'https://www.mintsglobal.ae/contact#webpage',
      url: 'https://www.mintsglobal.ae/contact',
      name: 'Contact Mints Global | Dubai, UAE',
      isPartOf: { '@id': 'https://www.mintsglobal.ae/#website' },
      mainEntity: { '@id': 'https://www.mintsglobal.ae/#localbusiness' },
    },
  ],
};

export function Contact({ initialEnquiryType }: { initialEnquiryType?: EnquiryType }) {
  const [searchParams] = useSearchParams();
  const { t, i18n } = useTranslation();
  const lang = (i18n.language as 'en' | 'ar' | 'de') || 'en';
  const meta = SEO_DATA.contact[lang] || SEO_DATA.contact.en;

  const rawParam = searchParams.get('service') || searchParams.get('type') || searchParams.get('product');
  const resolvedInitial = resolveEnquiryType(rawParam, initialEnquiryType);

  const [enquiryType, setEnquiryType] = useState<EnquiryType>(resolvedInitial);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [orgSize, setOrgSize] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [showOptionalBrief, setShowOptionalBrief] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [formStarted, setFormStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setEnquiryType(resolveEnquiryType(rawParam, initialEnquiryType));
  }, [rawParam, initialEnquiryType]);

  if (enquiryType === 'Emergency Incident Response') {
    return <Navigate to="/cyber-security/emergency-response" replace />;
  }

  const config = ENQUIRY_CONFIGS[enquiryType];
  const serviceContext = resolveServiceContext(rawParam);

  const handleFirstInteraction = () => {
    if (!formStarted) {
      setFormStarted(true);
      if (config.productId === 'mints-erp') {
        trackEvent('erp_demo_start');
      } else if (config.productId === 'shielddesk') {
        trackEvent('shielddesk_early_access_start');
      } else {
        trackEvent('contact_form_start');
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || submitted) return;
    setError('');

    // Spam honeypot check
    if (honeypot.trim()) {
      setSubmitted(true);
      return;
    }

    if (!name.trim() || name.trim().length < 2) {
      setError(t('contactPage.errName', 'Please enter your full name.'));
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t('contactPage.errEmail', 'Please enter a valid business email address.'));
      return;
    }
    if (config.isProductEnquiry && !company.trim()) {
      setError(t('contactPage.errCompany', 'Please enter your company name.'));
      return;
    }
    if (!config.isProductEnquiry && (!message.trim() || message.trim().length < 10)) {
      setError(t('contactPage.errMessage', 'Please provide a short description of your project (at least 10 characters).'));
      return;
    }
    if (!privacyAccepted) {
      setError(t('contactPage.errPrivacy', 'Please acknowledge the Privacy Policy before submitting.'));
      return;
    }

    setSubmitting(true);
    try {
      const details = [
        `Enquiry Code: ${config.code}`,
        `Department Routing: ${config.department}`,
        serviceContext ? `Originating Service: ${serviceContext.id} (${serviceContext.name})` : null,
        config.productId ? `Product ID: ${config.productId}` : null,
        phone.trim() ? `Telephone: ${phone.trim()}` : null,
        country.trim() ? `Country: ${country.trim()}` : null,
        orgSize.trim() ? `Organisation Size: ${orgSize.trim()}` : null,
        preferredDate ? `Preferred Demo Date: ${preferredDate}` : null,
      ]
        .filter(Boolean)
        .join('\n');

      await sendEmail({
        name: name.trim(),
        email: email.trim(),
        company: company.trim() || undefined,
        services: config.type,
        timeline: timeline || undefined,
        budget: budget || undefined,
        message: `${details}\n\n${message.trim() || 'Product demonstration / early-access request.'}`,
      });

      setSubmitted(true);
      if (config.productId === 'mints-erp') {
        trackEvent('erp_demo_success');
      } else if (config.productId === 'shielddesk') {
        trackEvent('shielddesk_early_access_success');
      } else {
        trackEvent('contact_form_success', { enquiry_type: config.type });
      }
    } catch {
      trackEvent('contact_form_error');
      setError(t('contactPage.errDelivery', 'Unable to send your request right now. Please contact us directly at info@mintsglobal.ae or +971 50 294 3916.'));
    } finally {
      setSubmitting(false);
    }
  };

  const displayHeading =
    config.type === 'Mints ERP Demo'
      ? t('erpPage.requestDemo', config.heading)
      : config.type === 'ShieldDesk Early Access'
        ? t('shielddeskPage.earlyAccess', config.heading)
        : config.type === 'ShieldDesk Demo'
          ? t('shielddeskPage.requestDemo', config.heading)
          : serviceContext?.category === 'cybersecurity'
            ? t('contactExtra.cyberHeading', 'Request a cybersecurity assessment')
            : serviceContext
              ? config.heading
              : config.type === 'General Enquiry'
                ? t('contactPage.eyebrowContact', config.heading)
                : config.heading;

  const displaySubheading =
    config.type === 'Mints ERP Demo'
      ? t('erpPage.subtitle', config.subheading)
      : config.type === 'ShieldDesk Early Access' || config.type === 'ShieldDesk Demo'
        ? t('shielddeskPage.subtitle', config.subheading)
        : serviceContext?.category === 'cybersecurity'
          ? t('contactExtra.cyberSubheading', 'Tell us which systems you would like assessed and what security objectives you want to achieve.')
          : config.subheading;

  const contactMeta = SEO_DATA.contact[lang] || SEO_DATA.contact.en;

  const pageTitle =
    config.type === 'Mints ERP Demo'
      ? lang === 'ar'
        ? 'طلب عرض توضيحي لـ Mints ERP | مينتس جلوبال'
        : lang === 'de'
          ? 'Mints ERP Demo anfordern | Mints Global'
          : 'Request a Mints ERP Demo | Mints Global'
      : config.type === 'ShieldDesk Demo'
        ? lang === 'ar'
          ? 'طلب عرض توضيحي لـ ShieldDesk | مينتس جلوبال'
          : lang === 'de'
            ? 'ShieldDesk Demo anfordern | Mints Global'
            : 'Request a ShieldDesk Demo | Mints Global'
        : config.type === 'ShieldDesk Early Access'
          ? lang === 'ar'
            ? 'طلب الوصول المبكر لـ ShieldDesk | مينتس جلوبال'
            : lang === 'de'
              ? 'ShieldDesk Early Access anfordern | Mints Global'
              : 'Join ShieldDesk Early Access | Mints Global'
          : lang === 'en'
            ? 'Contact Mints Global | Technology & Digital Services UAE'
            : contactMeta.title;

  const pageDescription =
    config.type === 'Mints ERP Demo'
      ? 'Book a personalised Mints ERP demo and explore how your team can manage HR, sales, finance, projects and business operations together.'
      : config.type === 'ShieldDesk Demo'
        ? 'Explore ShieldDesk through a personalised demo covering vulnerability prioritisation, remediation workflows and security verification.'
        : config.type === 'ShieldDesk Early Access'
          ? 'Request early access to ShieldDesk and explore evidence-driven vulnerability remediation, security prioritisation and verification.'
          : lang === 'en'
            ? 'Contact Mints Global to discuss software development, cybersecurity, ERP solutions and digital marketing services for your business.'
            : contactMeta.description;

  const canonicalPath =
    config.type === 'Mints ERP Demo'
      ? '/products/mints-erp/request-demo'
      : config.type === 'ShieldDesk Early Access'
        ? '/products/shielddesk/early-access'
        : config.type === 'ShieldDesk Demo'
          ? '/products/shielddesk/request-demo'
          : '/contact';

  return (
    <div className="w-full bg-[#F8F8F4] text-[#191D19]">
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonical={canonicalPath}
        rawTitle={true}
      />
      <JsonLd data={contactPageSchema} />

      <section className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-[5vw] py-8 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-16 lg:gap-y-8 items-start">
          {/* Intro (Single semantic H1 — top on both mobile and desktop left column) */}
          <div className="lg:col-span-5 lg:col-start-1">
            <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-2 md:mb-3">
              {config.isProductEnquiry ? t('contactPage.eyebrowProduct', 'Product Enquiry') : t('contactPage.eyebrowContact', 'Contact Mints Global')}
            </p>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-[#191D19] tracking-tight leading-[1.06] mb-3 md:mb-4">
              {displayHeading}
            </h1>
            <p className="text-[#616860] text-sm md:text-lg leading-relaxed">
              {displaySubheading}
            </p>
            <div className="grid grid-cols-2 gap-2.5 mt-4 lg:hidden">
              <a
                href={COMPANY_INFO.uaePhoneHref}
                onClick={() => trackEvent('telephone_click', { region: 'uae' })}
                className="flex items-center justify-center gap-2 px-3 min-h-[44px] rounded-lg bg-white border border-[#DDE3DC] text-[#191D19] text-xs font-semibold"
              >
                <Phone size={14} className="text-[#42633A]" /> {t('contactPage.callUae', 'Call UAE')}
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { source: 'contact_page' })}
                className="flex items-center justify-center gap-2 px-3 min-h-[44px] rounded-lg bg-[#E4EBDD] border border-[#DDE3DC] text-[#10251B] text-xs font-semibold"
              >
                <MessageCircle size={14} className="text-[#42633A]" /> {t('contactPage.whatsappShort', 'WhatsApp')}
              </a>
            </div>
          </div>

          {/* Office Details & Contacts — after Form on mobile, below Intro on desktop */}
          <div className="lg:col-span-5 lg:col-start-1 space-y-6 order-3 lg:order-none">

            <div className="border-t border-[#DDE3DC] pt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-[#42633A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#191D19]">{t('contactPage.dubaiOffice', 'Dubai Office')}</div>
                  <div className="text-[#616860] mt-0.5">{COMPANY_INFO.dubaiAddress}</div>
                  <div className="text-xs text-[#616860] mt-1">{COMPANY_INFO.businessHours}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={COMPANY_INFO.uaePhoneHref}
                  onClick={() => trackEvent('telephone_click', { region: 'uae' })}
                  className="flex items-center gap-2.5 px-4 h-11 rounded-lg bg-white border border-[#DDE3DC] text-[#191D19] font-medium hover:border-[#42633A] transition-colors"
                >
                  <Phone size={15} className="text-[#42633A] shrink-0" />
                  <span>{t('contactPage.callUae', 'Call UAE')}: <span dir="ltr" className="inline-block">{COMPANY_INFO.uaePhoneDisplay}</span></span>
                </a>
                <a
                  href={COMPANY_INFO.ukPhoneHref}
                  onClick={() => trackEvent('telephone_click', { region: 'uk' })}
                  className="flex items-center gap-2.5 px-4 h-11 rounded-lg bg-white border border-[#DDE3DC] text-[#191D19] font-medium hover:border-[#42633A] transition-colors"
                >
                  <Phone size={15} className="text-[#42633A] shrink-0" />
                  <span>{t('contactPage.callUk', 'Call UK')}: <span dir="ltr" className="inline-block">{COMPANY_INFO.ukPhoneDisplay}</span></span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'contact_page' })}
                  className="flex items-center gap-2.5 px-4 h-11 rounded-lg bg-[#E4EBDD] border border-[#DDE3DC] text-[#10251B] font-semibold hover:bg-[#DDE3DC] transition-colors"
                >
                  <MessageCircle size={15} className="text-[#42633A] shrink-0" />
                  <span>{t('contactPage.whatsappUae', 'WhatsApp UAE')}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  onClick={() => trackEvent('email_click')}
                  className="flex items-center gap-2.5 px-4 h-11 rounded-lg bg-white border border-[#DDE3DC] text-[#191D19] font-medium hover:border-[#42633A] transition-colors"
                >
                  <Mail size={15} className="text-[#42633A] shrink-0" />
                  <span dir="ltr" className="inline-block">{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#DDE3DC] flex items-start gap-3">
              <ShieldAlert size={18} className="text-[#42633A] shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-[#191D19] mb-1">{t('contactPage.incidentTitle', 'Active security incident?')}</div>
                <p className="text-[#616860] mb-2">
                  {t('contactPage.incidentDesc', 'Do not submit security incidents through the general sales form.')}
                </p>
                <Link to="/cyber-security/emergency-response" className="font-semibold text-[#10251B] hover:text-[#42633A] inline-flex items-center gap-1">
                  {t('contactPage.incidentLink', 'Go to Emergency Response')} <ArrowRight size={14} className="rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>

          {/* Enquiry Form — right after Intro on mobile, right column spanning 2 rows on desktop */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 order-2 lg:order-none">
            <div className="bg-white border border-[#DDE3DC] rounded-xl p-6 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#E4EBDD] text-[#42633A] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={24} />
                  </div>
                  <h2 className="font-display font-bold text-2xl text-[#191D19] mb-2">
                    {config.confirmationTitle}
                  </h2>
                  <p className="text-[#616860] text-sm max-w-md mx-auto mb-6">
                    {config.confirmationMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="text-sm font-semibold text-[#42633A] hover:text-[#10251B] cursor-pointer"
                  >
                    {t('contactPage.sendAnother', 'Send another enquiry')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} onFocus={handleFirstInteraction} className="space-y-5" noValidate>
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {error && (
                    <div role="alert" className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm">
                      {error}
                    </div>
                  )}

                  {config.isProductEnquiry ? (
                    <div className="p-4 rounded-lg bg-[#E4EBDD]/60 border border-[#DDE3DC] flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-[#42633A]">{t('contactPage.selectedProduct', 'Selected Product')}</div>
                        <div className="font-semibold text-sm text-[#10251B]">
                          {config.productId === 'mints-erp' ? 'Mints ERP' : 'ShieldDesk'} — {t(`enquiryOptions.${config.type}`, config.label)}
                        </div>
                      </div>
                      <Link to="/contact" className="text-xs font-medium text-[#616860] hover:text-[#191D19] underline">
                        {t('contactPage.changeEnquiry', 'Change enquiry type')}
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {serviceContext && (
                        <div className="p-3.5 rounded-lg bg-[#E4EBDD]/60 border border-[#DDE3DC] flex items-center justify-between gap-4">
                          <div>
                            <div className="text-xs font-mono uppercase tracking-wider text-[#42633A]">
                              {t(`enquiryOptions.${serviceContext.enquiryCategory}`, serviceContext.enquiryCategory)}
                            </div>
                            <div className="font-semibold text-sm text-[#10251B]">
                              {t(serviceContext.translationKey, serviceContext.name)}
                            </div>
                          </div>
                          <Link to="/contact" className="text-xs font-medium text-[#616860] hover:text-[#191D19] underline">
                            {t('contactPage.changeEnquiry', 'Change enquiry type')}
                          </Link>
                        </div>
                      )}
                      <div>
                        <label htmlFor="c-type" className="block text-sm font-medium text-[#191D19] mb-1.5">
                          {t('contactPage.enquiryType', 'Enquiry type')} <span className="text-red-600">*</span>
                        </label>
                        <select
                          id="c-type"
                          value={enquiryType}
                          onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                          className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{t(`enquiryOptions.${opt}`, opt)}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className="block text-sm font-medium text-[#191D19] mb-1.5">
                        {t('contactPage.fullName', 'Full name')} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-sm font-medium text-[#191D19] mb-1.5">
                        {t('contactPage.businessEmail', 'Business email')} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                      />
                    </div>
                  </div>

                  {config.isProductEnquiry ? (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="c-company" className="block text-sm font-medium text-[#191D19] mb-1.5">
                            {t('contactPage.companyName', 'Company name')} <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="c-company"
                            type="text"
                            required
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                          />
                        </div>
                        <div>
                          <label htmlFor="c-country" className="block text-sm font-medium text-[#191D19] mb-1.5">
                            {t('contactPage.country', 'Country')}
                          </label>
                          <input
                            id="c-country"
                            type="text"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            placeholder={t('contactPage.countryPlaceholder', 'e.g. United Arab Emirates')}
                            className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="c-phone" className="block text-sm font-medium text-[#191D19] mb-1.5">
                            {t('contactPage.phoneOptional', 'Telephone number (optional)')}
                          </label>
                          <input
                            id="c-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+971 / +44 / +1 ..."
                            className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                          />
                        </div>
                        {config.showOrganisationSize && (
                          <div>
                            <label htmlFor="c-orgsize" className="block text-sm font-medium text-[#191D19] mb-1.5">
                              {t('contactPage.orgSizeOptional', 'Organisation size (optional)')}
                            </label>
                            <select
                              id="c-orgsize"
                              value={orgSize}
                              onChange={(e) => setOrgSize(e.target.value)}
                              className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                            >
                              <option value="">{t('contactPage.selectSize', 'Select size')}</option>
                              <option value="1-10">1–10 employees</option>
                              <option value="11-50">11–50 employees</option>
                              <option value="51-250">51–250 employees</option>
                              <option value="250+">250+ employees</option>
                            </select>
                          </div>
                        )}
                      </div>

                      {config.showPreferredDemoDate && (
                        <div>
                          <label htmlFor="c-date" className="block text-sm font-medium text-[#191D19] mb-1.5">
                            {t('contactPage.demoDateOptional', 'Preferred demonstration date (optional)')}
                          </label>
                          <input
                            id="c-date"
                            type="date"
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                            className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                          />
                        </div>
                      )}
                    </>
                  ) : null}

                  <div>
                    <label htmlFor="c-message" className="block text-sm font-medium text-[#191D19] mb-1.5">
                      {config.isProductEnquiry ? t('contactPage.additionalReq', 'Additional requirements (optional)') : t('contactPage.messageLabel', 'Message')}{' '}
                      {!config.isProductEnquiry && <span className="text-red-600">*</span>}
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      required={!config.isProductEnquiry}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        config.isProductEnquiry
                          ? t('contactPage.messagePlaceholderProduct', 'Share team size, workflows or questions for the walkthrough.')
                          : t('contactPage.messagePlaceholderGeneral', 'Briefly describe what you are looking to build, grow or secure.')
                      }
                      className="w-full p-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                    />
                  </div>

                  {/* Expandable Optional Project Brief for General Enquiries */}
                  {!config.isProductEnquiry && (
                    <div className="border border-[#DDE3DC] rounded-lg">
                      <button
                        type="button"
                        onClick={() => setShowOptionalBrief(!showOptionalBrief)}
                        aria-expanded={showOptionalBrief}
                        className="w-full px-4 py-3 flex items-center justify-between text-sm font-medium text-[#191D19] hover:bg-[#F8F8F4] transition-colors cursor-pointer"
                      >
                        <span>{t('contactPage.optionalDetailsToggle', 'Optional project details (company, telephone, budget, timeline)')}</span>
                        {showOptionalBrief ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                      {showOptionalBrief && (
                        <div className="p-4 pt-2 border-t border-[#DDE3DC] grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="c-opt-phone" className="block text-xs font-medium text-[#616860] mb-1">{t('contactPage.phoneLabel', 'Telephone')}</label>
                            <input
                              id="c-opt-phone"
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+971 / +44 / +1 ..."
                              className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] text-sm"
                            />
                          </div>
                          <div>
                            <label htmlFor="c-opt-company" className="block text-xs font-medium text-[#616860] mb-1">{t('contactPage.companyLabel', 'Company')}</label>
                            <input
                              id="c-opt-company"
                              type="text"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] text-sm"
                            />
                          </div>
                          <div>
                            <label htmlFor="c-opt-budget" className="block text-xs font-medium text-[#616860] mb-1">{t('contactPage.budgetLabel', 'Estimated budget')}</label>
                            <select
                              id="c-opt-budget"
                              value={budget}
                              onChange={(e) => setBudget(e.target.value)}
                              className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] bg-white text-sm"
                            >
                              <option value="">{t('contactPage.selectRange', 'Select range')}</option>
                              <option value="Under AED 25,000">Under AED 25,000</option>
                              <option value="AED 25,000 - 75,000">AED 25,000 – 75,000</option>
                              <option value="AED 75,000 - 200,000">AED 75,000 – 200,000</option>
                              <option value="AED 200,000+">AED 200,000+</option>
                            </select>
                          </div>
                          <div>
                            <label htmlFor="c-opt-timeline" className="block text-xs font-medium text-[#616860] mb-1">{t('contactPage.timelineLabel', 'Preferred timeline')}</label>
                            <select
                              id="c-opt-timeline"
                              value={timeline}
                              onChange={(e) => setTimeline(e.target.value)}
                              className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] bg-white text-sm"
                            >
                              <option value="">{t('contactPage.selectTimeline', 'Select timeline')}</option>
                              <option value="Immediate (1-2 weeks)">Immediate (1–2 weeks)</option>
                              <option value="1-2 months">1–2 months</option>
                              <option value="Quarter / Flexible">This quarter / flexible</option>
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <label className="flex items-start gap-3 text-sm text-[#616860] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1 rounded border-[#DDE3DC] text-[#42633A] focus:ring-[#42633A]"
                    />
                    <span>
                      {t('contactPage.privacyPrefix', 'I acknowledge the')}{' '}
                      <Link to="/privacy-policy" className="underline text-[#191D19] hover:text-[#42633A]">
                        {t('contactPage.privacyLink', 'Privacy Policy')}
                      </Link>{' '}
                      {t('contactPage.privacySuffix', 'and consent to Mints Global using these details to respond to my enquiry.')}
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm hover:bg-[#42633A] transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting && <Loader2 size={16} className="animate-spin" />}
                    <span>{submitting ? t('contactPage.sending', 'Sending...') : config.isProductEnquiry ? displayHeading : t('contactPage.sendEnquiry', 'Send enquiry')}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
