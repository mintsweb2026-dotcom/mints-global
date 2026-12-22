export type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'AED' | 'INR';

export const CURRENCY_META: Record<CurrencyCode, { symbol: string; rateFromUsd: number }> = {
  USD: { symbol: '$', rateFromUsd: 1 },
  GBP: { symbol: '£', rateFromUsd: 0.79 },
  EUR: { symbol: '€', rateFromUsd: 0.92 },
  AED: { symbol: 'AED ', rateFromUsd: 3.67 },
  INR: { symbol: '₹', rateFromUsd: 83.5 },
};

export function clampNonNegative(n: number, max = 1e9): number {
  if (!Number.isFinite(n) || Number.isNaN(n) || n < 0) return 0;
  return Math.min(n, max);
}

export function clampPercent(n: number): number {
  if (!Number.isFinite(n) || Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(100, n));
}

// ─── 1. Software Development Cost Estimator ──────────────────────────────────
export type ProjectKind =
  | 'website'
  | 'web-app'
  | 'mobile-app'
  | 'erp'
  | 'crm'
  | 'saas'
  | 'ecommerce'
  | 'enterprise';

export interface SoftwareEstimateInput {
  projectKind: ProjectKind;
  complexity: 'standard' | 'moderate' | 'high';
  userRoles: number;
  integrations: number;
  hasAuth: boolean;
  hasPayments: boolean;
  hasAdminDashboard: boolean;
  hasReporting: boolean;
  hasMobileApp: boolean;
  hasAiFeatures: boolean;
  hasDataMigration: boolean;
  securityLevel: 'standard' | 'enhanced';
  hourlyRateUsd: number;
  currency: CurrencyCode;
}

const BASE_HOURS: Record<ProjectKind, number> = {
  website: 120,
  'web-app': 320,
  'mobile-app': 380,
  ecommerce: 280,
  crm: 420,
  saas: 520,
  erp: 680,
  enterprise: 640,
};

export function estimateSoftwareCost(input: SoftwareEstimateInput) {
  const roles = clampNonNegative(input.userRoles, 50);
  const integrations = clampNonNegative(input.integrations, 50);
  const rateUsd = clampNonNegative(input.hourlyRateUsd, 1000) || 65;

  let hours = BASE_HOURS[input.projectKind] ?? 320;
  const drivers: string[] = [];

  if (input.complexity === 'moderate') {
    hours *= 1.35;
    drivers.push('Moderate business logic complexity');
  } else if (input.complexity === 'high') {
    hours *= 1.75;
    drivers.push('High architectural & domain complexity');
  }

  if (roles > 2) {
    hours += (roles - 2) * 28;
    drivers.push(`${roles} distinct user roles & permissions`);
  }
  if (integrations > 0) {
    hours += integrations * 36;
    drivers.push(`${integrations} third-party API/system integrations`);
  }
  if (input.hasAuth) hours += 32;
  if (input.hasPayments) {
    hours += 56;
    drivers.push('Payment gateway & reconciliation');
  }
  if (input.hasAdminDashboard) hours += 64;
  if (input.hasReporting) hours += 52;
  if (input.hasMobileApp && input.projectKind !== 'mobile-app') {
    hours += 240;
    drivers.push('Companion mobile application');
  }
  if (input.hasAiFeatures) {
    hours += 110;
    drivers.push('AI workflow / retrieval integration');
  }
  if (input.hasDataMigration) {
    hours += 72;
    drivers.push('Legacy data mapping & migration');
  }
  if (input.securityLevel === 'enhanced') {
    hours *= 1.18;
    drivers.push('Enhanced security hardening & verification');
  }

  const effortHoursMin = Math.round(hours * 0.85);
  const effortHoursMax = Math.round(hours * 1.2);
  const rateLocal = rateUsd * (CURRENCY_META[input.currency]?.rateFromUsd ?? 1);
  const budgetMin = Math.round(effortHoursMin * rateLocal);
  const budgetMax = Math.round(effortHoursMax * rateLocal);
  const deliveryWeeksMin = Math.max(3, Math.round(effortHoursMin / 110));
  const deliveryWeeksMax = Math.max(deliveryWeeksMin + 2, Math.round(effortHoursMax / 95));

  return {
    effortHoursMin,
    effortHoursMax,
    budgetMin,
    budgetMax,
    deliveryWeeksMin,
    deliveryWeeksMax,
    phases: [
      'Discovery, architecture & UX specification',
      'Core engineering, data model & integrations',
      'Security review, QA & user acceptance testing',
      'Production rollout, handover & documentation',
    ],
    costDrivers: drivers.length > 0 ? drivers : ['Core platform scope'],
  };
}

// ─── 2. Cybersecurity Readiness Self-Assessment ────────────────────────────
export type ReadinessAnswer =
  | 'implemented'
  | 'partial'
  | 'planned'
  | 'not-implemented'
  | 'not-sure'
  | 'na';

export interface ReadinessQuestion {
  id: string;
  category: string;
  prompt: string;
}

export const READINESS_QUESTIONS: ReadinessQuestion[] = [
  { id: 'iam-1', category: 'Identity & MFA', prompt: 'Is multi-factor authentication (MFA) enforced for all email, VPN, and administrative accounts?' },
  { id: 'iam-2', category: 'Identity & MFA', prompt: 'Are user access rights reviewed and revoked promptly when staff change roles or leave?' },
  { id: 'asset-1', category: 'Assets & Updates', prompt: 'Do you maintain an up-to-date inventory of servers, endpoints, cloud accounts, and SaaS tools?' },
  { id: 'asset-2', category: 'Assets & Updates', prompt: 'Are critical operating system and application security patches applied within a defined window?' },
  { id: 'backup-1', category: 'Backup & Continuity', prompt: 'Are automated backups stored offline or immutably, separate from production credentials?' },
  { id: 'backup-2', category: 'Backup & Continuity', prompt: 'Have backup restoration procedures been tested within the past 6 months?' },
  { id: 'endpoint-1', category: 'Endpoint & Monitoring', prompt: 'Are company laptops and servers protected with centrally managed endpoint protection or EDR?' },
  { id: 'endpoint-2', category: 'Endpoint & Monitoring', prompt: 'Are security logs from critical systems collected centrally and reviewed for anomalies?' },
  { id: 'cloud-1', category: 'Cloud & Data', prompt: 'Are cloud storage buckets, databases, and administrative consoles restricted from public exposure?' },
  { id: 'cloud-2', category: 'Cloud & Data', prompt: 'Is sensitive business and customer data encrypted in transit and at rest?' },
  { id: 'ir-1', category: 'Incident & Governance', prompt: 'Do you have a documented incident response plan with named escalation contacts?' },
  { id: 'ir-2', category: 'Incident & Governance', prompt: 'Do employees receive regular security awareness training, including phishing simulations?' },
  { id: 'vendor-1', category: 'Third-Party & Policies', prompt: 'Are third-party vendors with data or network access reviewed for basic security practices?' },
  { id: 'vendor-2', category: 'Third-Party & Policies', prompt: 'Are written information security and acceptable-use policies approved and communicated?' },
];

export function scoreCyberReadiness(answers: Record<string, ReadinessAnswer>) {
  const categoryTotals: Record<string, { earned: number; possible: number }> = {};
  let totalEarned = 0;
  let totalPossible = 0;
  const gaps: string[] = [];

  for (const q of READINESS_QUESTIONS) {
    const ans = answers[q.id] || 'not-sure';
    if (ans === 'na') continue;

    if (!categoryTotals[q.category]) {
      categoryTotals[q.category] = { earned: 0, possible: 0 };
    }
    categoryTotals[q.category].possible += 1;
    totalPossible += 1;

    if (ans === 'implemented') {
      categoryTotals[q.category].earned += 1;
      totalEarned += 1;
    } else if (ans === 'partial') {
      categoryTotals[q.category].earned += 0.5;
      totalEarned += 0.5;
      gaps.push(`${q.category}: strengthen partial control (${q.prompt})`);
    } else {
      gaps.push(`${q.category}: address gap (${q.prompt})`);
    }
  }

  const scorePercent = totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;
  const categoryScores = Object.entries(categoryTotals).map(([category, v]) => ({
    category,
    score: v.possible > 0 ? Math.round((v.earned / v.possible) * 100) : 0,
  }));

  return {
    scorePercent,
    categoryScores,
    topGaps: gaps.slice(0, 6),
    plan30Days: [
      'Enforce MFA on all administrative, email, and cloud accounts.',
      'Verify immutable backups and run a documented restore drill.',
      'Confirm endpoint protection coverage and critical patch status.',
    ],
    plan90Days: [
      'Centralise security logging and define incident escalation roles.',
      'Review cloud IAM least-privilege policies and public exposure.',
      'Schedule an independent vulnerability assessment or penetration test.',
    ],
  };
}

// ─── 3. ERP Requirements & Selection Assistant ─────────────────────────────
export interface ErpRequirementsInput {
  users: number;
  locations: number;
  needsHr: boolean;
  needsCrm: boolean;
  needsFinance: boolean;
  needsProjects: boolean;
  needsWorkflows: boolean;
  needsHelpdesk: boolean;
  needsMultiCurrency: boolean;
  needsManufacturingBom: boolean;
  needsLegacyMigration: boolean;
}

export function assessErpRequirements(input: ErpRequirementsInput) {
  const users = clampNonNegative(input.users, 10000);
  const locations = Math.max(1, clampNonNegative(input.locations, 500));
  const modules: string[] = [];
  const validationRequired: string[] = [];

  if (input.needsHr) modules.push('HR & Live Attendance');
  if (input.needsCrm) modules.push('Sales CRM & Pipeline Kanban');
  if (input.needsFinance) modules.push('Finance & PDF Invoicing');
  if (input.needsProjects) modules.push('Projects, Tasks & Gantt Timelines');
  if (input.needsWorkflows) modules.push('Workflow Automation & Approvals');
  if (input.needsHelpdesk) modules.push('Helpdesk & Knowledge Base');

  if (input.needsMultiCurrency) {
    validationRequired.push('Multi-currency accounting & tax localisation rules require discovery review.');
  }
  if (input.needsManufacturingBom) {
    validationRequired.push('Shop-floor / Bill-of-Materials (BOM) workflows are not standard out-of-the-box modules and require scoping.');
  }
  if (locations > 3) {
    validationRequired.push(`Multi-location roll-out across ${locations} sites requires phased change management.`);
  }

  const complexity =
    users > 150 || locations > 5 || input.needsManufacturingBom
      ? 'Enterprise / Custom Scoped'
      : users > 30 || modules.length >= 4 || input.needsLegacyMigration
        ? 'Moderate'
        : 'Standard';

  return {
    recommendedModules: modules.length > 0 ? modules : ['Core Role-Based Access & Workspace'],
    validationRequired,
    complexity,
    migrationChecklist: [
      'Export and deduplicate customer, vendor, and employee master records.',
      'Reconcile open invoices and active project balances prior to cutover.',
      'Define role-based permissions and approval thresholds per department.',
    ],
  };
}

// ─── 4. Business Automation ROI Calculator ─────────────────────────────────
export interface AutomationRoiInput {
  employees: number;
  hoursPerWeekPerEmployee: number;
  hourlyCost: number;
  expectedTimeSavedPercent: number;
  adoptionRatePercent: number;
  implementationCost: number;
  monthlyOperatingCost: number;
}

export function calculateAutomationRoi(input: AutomationRoiInput) {
  const employees = clampNonNegative(input.employees, 10000);
  const hoursWeek = clampNonNegative(input.hoursPerWeekPerEmployee, 80);
  const hourlyCost = clampNonNegative(input.hourlyCost, 1000);
  const savedPct = clampPercent(input.expectedTimeSavedPercent) / 100;
  const adoptionPct = clampPercent(input.adoptionRatePercent) / 100;
  const implCost = clampNonNegative(input.implementationCost, 1e8);
  const monthlyOpCost = clampNonNegative(input.monthlyOperatingCost, 1e7);

  const currentAnnualCost = Math.round(employees * hoursWeek * 52 * hourlyCost);
  const annualHoursSaved = Math.round(employees * hoursWeek * 52 * savedPct * adoptionPct);
  const annualCapacityValue = Math.round(annualHoursSaved * hourlyCost);
  const annualOperatingCost = Math.round(monthlyOpCost * 12);
  const netAnnualBenefit = annualCapacityValue - annualOperatingCost;
  const totalYearOneCost = implCost + annualOperatingCost;
  const roiPercent =
    totalYearOneCost > 0
      ? Math.round(((annualCapacityValue - totalYearOneCost) / totalYearOneCost) * 100)
      : 0;
  const monthlyNetSavings = netAnnualBenefit / 12;
  const breakEvenMonths =
    monthlyNetSavings > 0 && implCost > 0 ? Number((implCost / monthlyNetSavings).toFixed(1)) : null;

  return {
    currentAnnualCost,
    annualHoursSaved,
    annualCapacityValue,
    netAnnualBenefit,
    roiPercent,
    breakEvenMonths,
  };
}

// ─── 5. ERP ROI & Total Cost of Ownership Calculator ───────────────────────
export interface ErpRoiInput {
  currentAnnualSoftwareCost: number;
  employees: number;
  adminHoursPerMonthPerEmployee: number;
  hourlyCost: number;
  currentIntegrationCost: number;
  erpImplementationCost: number;
  monthlyErpOperatingCost: number;
  migrationAndTrainingCost: number;
}

export function calculateErpRoi(input: ErpRoiInput) {
  const currentSoftware = clampNonNegative(input.currentAnnualSoftwareCost, 1e8);
  const employees = clampNonNegative(input.employees, 10000);
  const adminHoursMonth = clampNonNegative(input.adminHoursPerMonthPerEmployee, 160);
  const hourlyCost = clampNonNegative(input.hourlyCost, 1000);
  const integrationCost = clampNonNegative(input.currentIntegrationCost, 1e8);
  const implCost = clampNonNegative(input.erpImplementationCost, 1e8);
  const monthlyErp = clampNonNegative(input.monthlyErpOperatingCost, 1e7);
  const migrationTraining = clampNonNegative(input.migrationAndTrainingCost, 1e8);

  const currentAdminAnnualCost = Math.round(employees * adminHoursMonth * 12 * hourlyCost);
  const currentAnnualCost = Math.round(currentSoftware + currentAdminAnnualCost + integrationCost);
  const proposedAnnualOperatingCost = Math.round(monthlyErp * 12);
  const upfrontCost = Math.round(implCost + migrationTraining);
  const threeYearTco = upfrontCost + proposedAnnualOperatingCost * 3;
  const fiveYearTco = upfrontCost + proposedAnnualOperatingCost * 5;

  // Indicative 25% administrative time capacity improvement
  const estimatedAnnualCapacitySavings = Math.round(currentAdminAnnualCost * 0.25 + currentSoftware * 0.4);
  const annualNetDifference = estimatedAnnualCapacitySavings - proposedAnnualOperatingCost;
  const breakEvenMonths =
    annualNetDifference > 0 && upfrontCost > 0
      ? Number((upfrontCost / (annualNetDifference / 12)).toFixed(1))
      : null;

  return {
    currentAnnualCost,
    proposedAnnualOperatingCost,
    threeYearTco,
    fiveYearTco,
    estimatedAnnualCapacitySavings,
    breakEvenMonths,
  };
}
