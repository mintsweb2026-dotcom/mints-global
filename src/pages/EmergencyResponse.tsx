import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Phone, Mail, ShieldAlert, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { sendEmail } from '../lib/emailService';

const INCIDENT_CATEGORIES = [
  'Suspected Account or Credential Compromise',
  'Ransomware / Malware Activity',
  'Web Application or API Breach',
  'Cloud Environment Misconfiguration / Intrusion',
  'Data Exfiltration / Unauthorised Access',
  'Other Security Incident',
];

export function EmergencyResponse() {
  const [organisation, setOrganisation] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(INCIDENT_CATEGORIES[0]);
  const [preferredMethod, setPreferredMethod] = useState('Telephone');
  const [summary, setSummary] = useState('');
  const [acknowledged, setAcknowledged] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!organisation.trim() || !contactName.trim() || !phone.trim() || !summary.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!acknowledged) {
      setError('Please confirm that you have not included passwords, private keys, or confidential evidence.');
      return;
    }

    setSubmitting(true);
    try {
      await sendEmail({
        name: contactName.trim(),
        email: email.trim() || 'emergency-triage@mintsglobal.ae',
        company: organisation.trim(),
        services: `EMERGENCY INCIDENT: ${category}`,
        message: `[Phone: ${phone.trim()}] [Preferred Contact: ${preferredMethod}]\n\n${summary.trim()}`,
      });
      setSubmitted(true);
    } catch {
      setError('Unable to submit the callback request online. Please call our incident line directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#F8F8F4] text-[#191D19]">
      <SEO
        title="Emergency Incident Response | Mints Global Cybersecurity"
        description="Dedicated security incident triage and callback request for organisations experiencing suspected cyber incidents."
        canonical="/cyber-security/emergency-response"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#10251B] bg-[#E4EBDD] border border-[#DDE3DC] px-3 py-1.5 rounded-md mb-6">
            <ShieldAlert size={14} className="text-[#42633A]" /> Security Incident Triage
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-[#191D19] tracking-tight mb-6 leading-[1.05]">
            Emergency Incident Response
          </h1>
          <p className="text-lg text-[#616860] leading-relaxed">
            Use this dedicated channel to request immediate security triage or a callback from our cybersecurity team. Emergency requests are routed separately from general marketing enquiries.
          </p>
        </div>

        {/* Sensitive Data Warning */}
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-6 mb-12 flex items-start gap-4">
          <AlertTriangle className="text-amber-700 shrink-0 mt-0.5" size={22} />
          <div>
            <h2 className="font-display font-bold text-base text-amber-950 mb-1">
              Do not submit sensitive data through this public form
            </h2>
            <p className="text-sm text-amber-900 leading-relaxed">
              Never paste passwords, API tokens, private keys, personal customer records, or confidential forensic logs here. Provide only a high-level summary so our team can establish a secure out-of-band channel with you.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Direct Escalation Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#10251B] text-white rounded-xl p-8">
              <h2 className="font-display text-2xl font-bold text-white mb-4">Direct Escalation</h2>
              <p className="text-[#E4EBDD] text-sm leading-relaxed mb-6">
                For urgent assistance, contact our team directly by telephone before modifying or rebooting affected systems.
              </p>

              <div className="space-y-4">
                <a
                  href="tel:+971502943916"
                  className="flex items-center gap-3 p-4 rounded-lg bg-white/10 hover:bg-white/15 transition-colors"
                >
                  <Phone size={18} className="text-[#A5BD79]" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#E4EBDD]/70">UAE Direct Line</div>
                    <div className="font-semibold text-white">+971 50 294 3916</div>
                  </div>
                </a>

                <a
                  href="tel:+447899727950"
                  className="flex items-center gap-3 p-4 rounded-lg bg-white/10 hover:bg-white/15 transition-colors"
                >
                  <Phone size={18} className="text-[#A5BD79]" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#E4EBDD]/70">UK Direct Line</div>
                    <div className="font-semibold text-white">+44 7899 727950</div>
                  </div>
                </a>

                <a
                  href="mailto:info@mintsglobal.ae?subject=URGENT%20Security%20Incident%20Triage"
                  className="flex items-center gap-3 p-4 rounded-lg bg-white/10 hover:bg-white/15 transition-colors"
                >
                  <Mail size={18} className="text-[#A5BD79]" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#E4EBDD]/70">Security Contact Email</div>
                    <div className="font-semibold text-white">info@mintsglobal.ae</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#DDE3DC] rounded-xl p-6">
              <h3 className="font-display font-bold text-base text-[#191D19] mb-3">Immediate next steps</h3>
              <ol className="space-y-2.5 text-sm text-[#616860] list-decimal list-inside">
                <li>Preserve volatile logs and avoid powering off affected hosts.</li>
                <li>Isolate suspected compromised endpoints from the network where safe.</li>
                <li>Submit the callback request or call our direct line to initiate triage.</li>
              </ol>
              <div className="mt-5 pt-4 border-t border-[#DDE3DC]">
                <Link to="/trust" className="text-sm font-semibold text-[#42633A] hover:text-[#10251B] inline-flex items-center gap-1.5">
                  View Security & Trust Centre <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Immediate Callback Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DDE3DC] rounded-xl p-8 md:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#E4EBDD] text-[#42633A] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={24} />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#191D19] mb-2">
                    Incident Callback Request Logged
                  </h2>
                  <p className="text-[#616860] text-sm max-w-md mx-auto mb-6">
                    Your request has been routed to our security team. For immediate voice escalation, call{' '}
                    <a href="tel:+971502943916" className="font-semibold text-[#10251B] underline">+971 50 294 3916</a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-semibold text-[#42633A] hover:text-[#10251B] cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <h2 className="font-display text-2xl font-bold text-[#191D19]">Request Immediate Callback</h2>

                  {error && (
                    <div role="alert" className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="er-org" className="block text-sm font-medium text-[#191D19] mb-1.5">
                        Organisation name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="er-org"
                        type="text"
                        required
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="er-name" className="block text-sm font-medium text-[#191D19] mb-1.5">
                        Contact person <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="er-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="er-phone" className="block text-sm font-medium text-[#191D19] mb-1.5">
                        Telephone number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="er-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 50 000 0000"
                        className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="er-email" className="block text-sm font-medium text-[#191D19] mb-1.5">
                        Business email (optional)
                      </label>
                      <input
                        id="er-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="er-category" className="block text-sm font-medium text-[#191D19] mb-1.5">
                        Incident category
                      </label>
                      <select
                        id="er-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                      >
                        {INCIDENT_CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="er-method" className="block text-sm font-medium text-[#191D19] mb-1.5">
                        Preferred contact method
                      </label>
                      <select
                        id="er-method"
                        value={preferredMethod}
                        onChange={(e) => setPreferredMethod(e.target.value)}
                        className="w-full h-12 px-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                      >
                        <option value="Telephone">Telephone call</option>
                        <option value="WhatsApp">WhatsApp call / message</option>
                        <option value="Email">Encrypted email follow-up</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="er-summary" className="block text-sm font-medium text-[#191D19] mb-1.5">
                      High-level incident summary <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="er-summary"
                      rows={4}
                      required
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Briefly describe what was observed and when it began (do not include credentials or sensitive data)."
                      className="w-full p-4 rounded-lg border border-[#DDE3DC] bg-white text-[#191D19] text-base md:text-sm focus:outline-none focus:border-[#42633A] focus:ring-2 focus:ring-[#42633A]/20"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-sm text-[#616860] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acknowledged}
                      onChange={(e) => setAcknowledged(e.target.checked)}
                      className="mt-1 rounded border-[#DDE3DC] text-[#42633A] focus:ring-[#42633A]"
                    />
                    <span>
                      I confirm this summary contains no passwords, private keys, or confidential incident evidence.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full md:w-auto px-8 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm hover:bg-[#42633A] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? 'Submitting...' : 'Request emergency callback'}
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
