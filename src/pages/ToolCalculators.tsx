import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { SEO } from '../components/SEO';
import {
  CURRENCY_META,
  CurrencyCode,
  ProjectKind,
  estimateSoftwareCost,
  READINESS_QUESTIONS,
  ReadinessAnswer,
  scoreCyberReadiness,
  assessErpRequirements,
  calculateAutomationRoi,
  calculateErpRoi,
} from '../lib/calculators';

function ToolShell({
  title,
  description,
  canonical,
  eyebrow,
  heading,
  intro,
  methodology,
  ctaLabel,
  ctaHref,
  onReset,
  children,
}: {
  title: string;
  description: string;
  canonical: string;
  eyebrow: string;
  heading: string;
  intro: string;
  methodology: string;
  ctaLabel: string;
  ctaHref: string;
  onReset: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full bg-[#F8F8F4] text-[#191D19]">
      <SEO title={title} description={description} canonical={canonical} rawTitle={true} />
      <section className="max-w-[1440px] mx-auto px-5 md:px-[5vw] py-12 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#42633A] mb-2">{eyebrow}</p>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-[#191D19] tracking-tight mb-3 leading-[1.08]">
              {heading}
            </h1>
            <p className="text-base text-[#616860] leading-relaxed">{intro}</p>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="h-10 px-4 rounded-lg border border-[#DDE3DC] bg-white text-xs font-semibold text-[#191D19] hover:border-[#42633A] inline-flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
          >
            <RotateCcw size={14} /> Reset inputs
          </button>
        </div>

        {children}

        <div className="mt-12 bg-white border border-[#DDE3DC] rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-lg text-[#191D19] mb-1.5">Methodology &amp; limitations</h2>
            <p className="text-sm text-[#616860] leading-relaxed">{methodology}</p>
          </div>
          <Link
            to={ctaHref}
            className="px-6 h-12 rounded-lg bg-[#10251B] text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#42633A] transition-colors shrink-0"
          >
            {ctaLabel} <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}

// ─── 1. Software Development Cost Estimator ──────────────────────────────────
export function SoftwareCostCalculatorPage() {
  const [projectKind, setProjectKind] = useState<ProjectKind>('web-app');
  const [complexity, setComplexity] = useState<'standard' | 'moderate' | 'high'>('moderate');
  const [userRoles, setUserRoles] = useState(3);
  const [integrations, setIntegrations] = useState(2);
  const [hasAuth, setHasAuth] = useState(true);
  const [hasPayments, setHasPayments] = useState(false);
  const [hasAdminDashboard, setHasAdminDashboard] = useState(true);
  const [hasReporting, setHasReporting] = useState(false);
  const [hasMobileApp, setHasMobileApp] = useState(false);
  const [hasAiFeatures, setHasAiFeatures] = useState(false);
  const [hasDataMigration, setHasDataMigration] = useState(false);
  const [securityLevel, setSecurityLevel] = useState<'standard' | 'enhanced'>('standard');
  const [hourlyRateUsd, setHourlyRateUsd] = useState(65);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  const res = estimateSoftwareCost({
    projectKind, complexity, userRoles, integrations, hasAuth, hasPayments,
    hasAdminDashboard, hasReporting, hasMobileApp, hasAiFeatures, hasDataMigration,
    securityLevel, hourlyRateUsd, currency,
  });
  const sym = CURRENCY_META[currency].symbol;

  const reset = () => {
    setProjectKind('web-app'); setComplexity('moderate'); setUserRoles(3); setIntegrations(2);
    setHasAuth(true); setHasPayments(false); setHasAdminDashboard(true); setHasReporting(false);
    setHasMobileApp(false); setHasAiFeatures(false); setHasDataMigration(false);
    setSecurityLevel('standard'); setHourlyRateUsd(65); setCurrency('USD');
  };

  return (
    <ToolShell
      title="Software Development Cost Estimator | Mints Global"
      description="Estimate software engineering effort hours, indicative budget ranges across 5 currencies, and project phases."
      canonical="/tools/software-development-cost-calculator"
      eyebrow="Interactive Estimator"
      heading="Software development cost estimator"
      intro="Configure application type, user roles, integrations, and your reference hourly rate to estimate engineering effort and indicative budget ranges."
      methodology="Indicative estimates multiply baseline engineering hours by your chosen hourly rate (default $65/hr reference). Final commercial proposals depend on formal discovery and technical architecture."
      ctaLabel="Discuss your project estimate"
      ctaHref="/contact?service=software-development"
      onReset={reset}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-[#DDE3DC] rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sc-kind" className="block text-sm font-medium mb-1">Project type</label>
              <select id="sc-kind" value={projectKind} onChange={(e) => setProjectKind(e.target.value as ProjectKind)} className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] bg-white text-sm">
                <option value="website">Corporate Website</option>
                <option value="web-app">Web Application</option>
                <option value="mobile-app">Mobile Application</option>
                <option value="ecommerce">E-commerce Platform</option>
                <option value="crm">Custom CRM</option>
                <option value="saas">SaaS Platform</option>
                <option value="erp">ERP System</option>
                <option value="enterprise">Custom Enterprise Application</option>
              </select>
            </div>
            <div>
              <label htmlFor="sc-comp" className="block text-sm font-medium mb-1">Complexity</label>
              <select id="sc-comp" value={complexity} onChange={(e) => setComplexity(e.target.value as 'standard' | 'moderate' | 'high')} className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] bg-white text-sm">
                <option value="standard">Standard</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label htmlFor="sc-roles" className="block text-sm font-medium mb-1">User roles</label>
              <input id="sc-roles" type="number" min={1} max={50} value={userRoles} onChange={(e) => setUserRoles(Number(e.target.value))} className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] text-sm" />
            </div>
            <div>
              <label htmlFor="sc-int" className="block text-sm font-medium mb-1">Third-party integrations</label>
              <input id="sc-int" type="number" min={0} max={50} value={integrations} onChange={(e) => setIntegrations(Number(e.target.value))} className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] text-sm" />
            </div>
            <div>
              <label htmlFor="sc-rate" className="block text-sm font-medium mb-1">Reference hourly rate (USD)</label>
              <input id="sc-rate" type="number" min={10} max={500} value={hourlyRateUsd} onChange={(e) => setHourlyRateUsd(Number(e.target.value))} className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] text-sm" />
            </div>
            <div>
              <label htmlFor="sc-curr" className="block text-sm font-medium mb-1">Display currency</label>
              <select id="sc-curr" value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)} className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] bg-white text-sm">
                {Object.keys(CURRENCY_META).map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-sm">
            {[
              ['Authentication & RBAC', hasAuth, setHasAuth],
              ['Payment processing', hasPayments, setHasPayments],
              ['Admin dashboard', hasAdminDashboard, setHasAdminDashboard],
              ['Analytics & reporting', hasReporting, setHasReporting],
              ['Companion mobile app', hasMobileApp, setHasMobileApp],
              ['AI workflow features', hasAiFeatures, setHasAiFeatures],
              ['Legacy data migration', hasDataMigration, setHasDataMigration],
            ].map(([label, checked, setter]) => (
              <label key={label as string} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={checked as boolean} onChange={(e) => (setter as (v: boolean) => void)(e.target.checked)} className="rounded border-[#DDE3DC]" />
                <span>{label as string}</span>
              </label>
            ))}
          </div>

          <div>
            <label htmlFor="sc-sec" className="block text-sm font-medium mb-1">Security hardening tier</label>
            <select id="sc-sec" value={securityLevel} onChange={(e) => setSecurityLevel(e.target.value as 'standard' | 'enhanced')} className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] bg-white text-sm">
              <option value="standard">Standard secure engineering</option>
              <option value="enhanced">Enhanced security hardening &amp; verification</option>
            </select>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#10251B] text-white rounded-xl p-6 md:p-8 space-y-5">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#A5BD79]">Indicative Budget Estimate</div>
            <div className="font-display font-bold text-3xl md:text-4xl mt-1">
              {sym}{res.budgetMin.toLocaleString()} – {sym}{res.budgetMax.toLocaleString()}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-sm">
            <div>
              <div className="text-[#E4EBDD]/70">Estimated effort</div>
              <div className="font-semibold text-base">{res.effortHoursMin}–{res.effortHoursMax} hrs</div>
            </div>
            <div>
              <div className="text-[#E4EBDD]/70">Delivery window</div>
              <div className="font-semibold text-base">{res.deliveryWeeksMin}–{res.deliveryWeeksMax} weeks</div>
            </div>
          </div>
          <div className="border-t border-white/15 pt-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#A5BD79] mb-2">Primary Cost Drivers</div>
            <ul className="space-y-1.5 text-sm text-[#E4EBDD]/85">
              {res.costDrivers.map((d) => <li key={d}>• {d}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

// ─── 2. Cybersecurity Readiness Self-Assessment ────────────────────────────
export function CyberReadinessPage() {
  const [answers, setAnswers] = useState<Record<string, ReadinessAnswer>>({});
  const result = scoreCyberReadiness(answers);

  return (
    <ToolShell
      title="Cybersecurity Readiness Self-Assessment | Mints Global"
      description="Self-assess 14 defensive security controls across IAM, MFA, backups, endpoints, and cloud governance in your browser."
      canonical="/tools/cybersecurity-readiness-assessment"
      eyebrow="Self-Assessment"
      heading="Cybersecurity readiness assessment"
      intro="Answer these defensive control questions locally in your browser. No answers are stored or transmitted, and no sensitive infrastructure details are collected."
      methodology="This self-assessment provides an educational readiness score based on your responses. It is not an independent security audit, penetration test, or proof of regulatory compliance."
      ctaLabel="Discuss your security readiness"
      ctaHref="/contact?service=offensive-security"
      onReset={() => setAnswers({})}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          {READINESS_QUESTIONS.map((q) => (
            <div key={q.id} className="bg-white border border-[#DDE3DC] rounded-xl p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#42633A] mb-1">{q.category}</div>
              <p className="text-sm font-medium text-[#191D19] mb-3">{q.prompt}</p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['implemented', 'Implemented'],
                    ['partial', 'Partially implemented'],
                    ['planned', 'Planned'],
                    ['not-implemented', 'Not implemented'],
                    ['na', 'N/A'],
                  ] as [ReadinessAnswer, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: val }))}
                    className={`px-3 h-8 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      (answers[q.id] || 'not-sure') === val
                        ? 'bg-[#10251B] text-white'
                        : 'bg-[#F8F8F4] border border-[#DDE3DC] text-[#191D19] hover:border-[#42633A]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-[#10251B] text-white rounded-xl p-6 md:p-8 space-y-5 lg:sticky lg:top-28">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#A5BD79]">Self-Reported Readiness Score</div>
            <div className="font-display font-bold text-5xl mt-1">{result.scorePercent}%</div>
          </div>
          <div className="border-t border-white/15 pt-4 space-y-2">
            {result.categoryScores.map((c) => (
              <div key={c.category} className="flex items-center justify-between text-sm">
                <span className="text-[#E4EBDD]/85">{c.category}</span>
                <span className="font-mono font-semibold text-[#A5BD79]">{c.score}%</span>
              </div>
            ))}
          </div>
          <div className="border-t border-white/15 pt-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#A5BD79] mb-2">30-Day Priorities</div>
            <ul className="space-y-1.5 text-sm text-[#E4EBDD]/85">
              {result.plan30Days.map((p) => <li key={p}>• {p}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

// ─── 3. ERP Requirements & Selection Assistant ─────────────────────────────
export function ErpRequirementsPage() {
  const [users, setUsers] = useState(25);
  const [locations, setLocations] = useState(1);
  const [needsHr, setNeedsHr] = useState(true);
  const [needsCrm, setNeedsCrm] = useState(true);
  const [needsFinance, setNeedsFinance] = useState(true);
  const [needsProjects, setNeedsProjects] = useState(true);
  const [needsWorkflows, setNeedsWorkflows] = useState(false);
  const [needsHelpdesk, setNeedsHelpdesk] = useState(false);
  const [needsMultiCurrency, setNeedsMultiCurrency] = useState(false);
  const [needsManufacturingBom, setNeedsManufacturingBom] = useState(false);
  const [needsLegacyMigration, setNeedsLegacyMigration] = useState(false);

  const res = assessErpRequirements({
    users, locations, needsHr, needsCrm, needsFinance, needsProjects,
    needsWorkflows, needsHelpdesk, needsMultiCurrency, needsManufacturingBom, needsLegacyMigration,
  });

  const reset = () => {
    setUsers(25); setLocations(1); setNeedsHr(true); setNeedsCrm(true); setNeedsFinance(true);
    setNeedsProjects(true); setNeedsWorkflows(false); setNeedsHelpdesk(false);
    setNeedsMultiCurrency(false); setNeedsManufacturingBom(false); setNeedsLegacyMigration(false);
  };

  return (
    <ToolShell
      title="ERP Requirements & Selection Assistant | Mints Global"
      description="Evaluate your ERP functional requirements, data migration scope, and fit against verified Mints ERP modules."
      canonical="/tools/erp-requirements-assessment"
      eyebrow="ERP Scoping Assistant"
      heading="ERP requirements & selection assistant"
      intro="Select your team size, locations, and operational modules to generate a structured ERP scope summary and verify which capabilities need custom scoping."
      methodology="Module recommendations cross-reference verified Mints ERP capabilities. Requirements flagged for validation (such as BOM manufacturing or multi-currency tax localisation) require a scoping walkthrough."
      ctaLabel="Request a Mints ERP demonstration"
      ctaHref="/products/mints-erp/request-demo"
      onReset={reset}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-[#DDE3DC] rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="erp-users" className="block text-sm font-medium mb-1">Active users</label>
              <input id="erp-users" type="number" min={1} max={10000} value={users} onChange={(e) => setUsers(Number(e.target.value))} className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] text-sm" />
            </div>
            <div>
              <label htmlFor="erp-locs" className="block text-sm font-medium mb-1">Operating locations</label>
              <input id="erp-locs" type="number" min={1} max={500} value={locations} onChange={(e) => setLocations(Number(e.target.value))} className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-2">
            {[
              ['HR & attendance', needsHr, setNeedsHr],
              ['Sales CRM pipeline', needsCrm, setNeedsCrm],
              ['Finance & invoicing', needsFinance, setNeedsFinance],
              ['Projects & Gantt timelines', needsProjects, setNeedsProjects],
              ['Workflow automation', needsWorkflows, setNeedsWorkflows],
              ['Helpdesk & tickets', needsHelpdesk, setNeedsHelpdesk],
              ['Multi-currency tax localisation', needsMultiCurrency, setNeedsMultiCurrency],
              ['Manufacturing BOM / shop floor', needsManufacturingBom, setNeedsManufacturingBom],
              ['Legacy data migration', needsLegacyMigration, setNeedsLegacyMigration],
            ].map(([label, checked, setter]) => (
              <label key={label as string} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={checked as boolean} onChange={(e) => (setter as (v: boolean) => void)(e.target.checked)} className="rounded border-[#DDE3DC]" />
                <span>{label as string}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#10251B] text-white rounded-xl p-6 md:p-8 space-y-5">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#A5BD79]">Implementation Complexity</div>
            <div className="font-display font-bold text-2xl mt-1">{res.complexity}</div>
          </div>
          <div className="border-t border-white/15 pt-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#A5BD79] mb-2">Recommended Modules</div>
            <ul className="space-y-1.5 text-sm text-[#E4EBDD]/90">
              {res.recommendedModules.map((m) => <li key={m}>• {m}</li>)}
            </ul>
          </div>
          {res.validationRequired.length > 0 && (
            <div className="border-t border-white/15 pt-4">
              <div className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-2">Requires Discovery Validation</div>
              <ul className="space-y-1.5 text-sm text-amber-100/90">
                {res.validationRequired.map((v) => <li key={v}>• {v}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

// ─── 4. Business Automation ROI Calculator ─────────────────────────────────
export function AutomationRoiPage() {
  const [employees, setEmployees] = useState(10);
  const [hoursWeek, setHoursWeek] = useState(5);
  const [hourlyCost, setHourlyCost] = useState(30);
  const [savedPct, setSavedPct] = useState(50);
  const [adoptionPct, setAdoptionPct] = useState(80);
  const [implCost, setImplCost] = useState(12000);
  const [monthlyOpCost, setMonthlyOpCost] = useState(250);

  const res = calculateAutomationRoi({
    employees,
    hoursPerWeekPerEmployee: hoursWeek,
    hourlyCost,
    expectedTimeSavedPercent: savedPct,
    adoptionRatePercent: adoptionPct,
    implementationCost: implCost,
    monthlyOperatingCost: monthlyOpCost,
  });

  const reset = () => {
    setEmployees(10); setHoursWeek(5); setHourlyCost(30); setSavedPct(50);
    setAdoptionPct(80); setImplCost(12000); setMonthlyOpCost(250);
  };

  return (
    <ToolShell
      title="Business Automation ROI Calculator | Mints Global"
      description="Estimate annual hours saved, productivity capacity value, net benefit, and break-even period for workflow automation."
      canonical="/tools/business-automation-roi-calculator"
      eyebrow="ROI Calculator"
      heading="Business automation ROI calculator"
      intro="Model repetitive process costs against automation implementation and operating expenses. Capacity value reflects freed staff hours rather than guaranteed cash reduction."
      methodology="Formula: Annual Hours Saved = Employees × Weekly Hours × 52 × (% Saved) × (% Adoption). Net Annual Benefit = Capacity Value − (Monthly Operating Cost × 12)."
      ctaLabel="Explore business automation"
      ctaHref="/contact?service=software-development"
      onReset={reset}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-[#DDE3DC] rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            ['Employees involved', employees, setEmployees, 1, 10000],
            ['Repetitive hours / week / employee', hoursWeek, setHoursWeek, 0, 80],
            ['Average hourly employment cost ($)', hourlyCost, setHourlyCost, 0, 1000],
            ['Expected time saved (%)', savedPct, setSavedPct, 0, 100],
            ['Expected adoption rate (%)', adoptionPct, setAdoptionPct, 0, 100],
            ['Implementation cost ($)', implCost, setImplCost, 0, 10000000],
            ['Monthly operating cost ($)', monthlyOpCost, setMonthlyOpCost, 0, 1000000],
          ].map(([label, val, setter, min, max]) => (
            <div key={label as string}>
              <label className="block text-sm font-medium mb-1">{label as string}</label>
              <input
                type="number"
                min={min as number}
                max={max as number}
                value={val as number}
                onChange={(e) => (setter as (n: number) => void)(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] text-sm"
              />
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-[#10251B] text-white rounded-xl p-6 md:p-8 space-y-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#A5BD79]">Estimated Annual Capacity Value</div>
            <div className="font-display font-bold text-4xl mt-1">${res.annualCapacityValue.toLocaleString()}</div>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-sm">
            <div>
              <div className="text-[#E4EBDD]/70">Hours saved / year</div>
              <div className="font-semibold text-base">{res.annualHoursSaved.toLocaleString()} hrs</div>
            </div>
            <div>
              <div className="text-[#E4EBDD]/70">Year-1 ROI</div>
              <div className="font-semibold text-base">{res.roiPercent}%</div>
            </div>
            <div>
              <div className="text-[#E4EBDD]/70">Net annual benefit</div>
              <div className="font-semibold text-base">${res.netAnnualBenefit.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-[#E4EBDD]/70">Break-even</div>
              <div className="font-semibold text-base">{res.breakEvenMonths !== null ? `${res.breakEvenMonths} months` : 'N/A'}</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

// ─── 5. ERP ROI & TCO Calculator ───────────────────────────────────────────
export function ErpRoiPage() {
  const [currentSoftware, setCurrentSoftware] = useState(18000);
  const [employees, setEmployees] = useState(30);
  const [adminHoursMonth, setAdminHoursMonth] = useState(6);
  const [hourlyCost, setHourlyCost] = useState(28);
  const [integrationCost, setIntegrationCost] = useState(5000);
  const [implCost, setImplCost] = useState(20000);
  const [monthlyErp, setMonthlyErp] = useState(900);
  const [migrationCost, setMigrationCost] = useState(4000);

  const res = calculateErpRoi({
    currentAnnualSoftwareCost: currentSoftware,
    employees,
    adminHoursPerMonthPerEmployee: adminHoursMonth,
    hourlyCost,
    currentIntegrationCost: integrationCost,
    erpImplementationCost: implCost,
    monthlyErpOperatingCost: monthlyErp,
    migrationAndTrainingCost: migrationCost,
  });

  const reset = () => {
    setCurrentSoftware(18000); setEmployees(30); setAdminHoursMonth(6); setHourlyCost(28);
    setIntegrationCost(5000); setImplCost(20000); setMonthlyErp(900); setMigrationCost(4000);
  };

  return (
    <ToolShell
      title="ERP ROI & Total Cost of Ownership Calculator | Mints Global"
      description="Compare current fragmented software subscriptions and administrative overhead against 3-year and 5-year ERP TCO."
      canonical="/tools/erp-roi-calculator"
      eyebrow="ERP Financial Planning"
      heading="ERP ROI & total cost of ownership"
      intro="Enter your own user-controlled software, administration, and implementation assumptions to model 3-year and 5-year ERP Total Cost of Ownership (TCO)."
      methodology="All figures derive strictly from your inputs with an indicative 25% administrative time capacity improvement assumption. No commercial Mints ERP pricing is hardcoded."
      ctaLabel="Request a Mints ERP demonstration"
      ctaHref="/products/mints-erp/request-demo"
      onReset={reset}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-[#DDE3DC] rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            ['Current annual software spend ($)', currentSoftware, setCurrentSoftware],
            ['Employees using business tools', employees, setEmployees],
            ['Admin hours / month / employee', adminHoursMonth, setAdminHoursMonth],
            ['Estimated hourly cost ($)', hourlyCost, setHourlyCost],
            ['Current annual integration cost ($)', integrationCost, setIntegrationCost],
            ['Proposed ERP implementation ($)', implCost, setImplCost],
            ['Proposed monthly ERP operating ($)', monthlyErp, setMonthlyErp],
            ['Migration & training cost ($)', migrationCost, setMigrationCost],
          ].map(([label, val, setter]) => (
            <div key={label as string}>
              <label className="block text-sm font-medium mb-1">{label as string}</label>
              <input
                type="number"
                min={0}
                value={val as number}
                onChange={(e) => (setter as (n: number) => void)(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-lg border border-[#DDE3DC] text-sm"
              />
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-[#10251B] text-white rounded-xl p-6 md:p-8 space-y-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#A5BD79]">3-Year Proposed ERP TCO</div>
            <div className="font-display font-bold text-4xl mt-1">${res.threeYearTco.toLocaleString()}</div>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-sm">
            <div>
              <div className="text-[#E4EBDD]/70">Current annual cost</div>
              <div className="font-semibold text-base">${res.currentAnnualCost.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-[#E4EBDD]/70">5-Year ERP TCO</div>
              <div className="font-semibold text-base">${res.fiveYearTco.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-[#E4EBDD]/70">Est. annual capacity savings</div>
              <div className="font-semibold text-base">${res.estimatedAnnualCapacitySavings.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-[#E4EBDD]/70">Break-even</div>
              <div className="font-semibold text-base">{res.breakEvenMonths !== null ? `${res.breakEvenMonths} months` : 'N/A'}</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}
