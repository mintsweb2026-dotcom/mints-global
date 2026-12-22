import assert from 'assert';
import {
  estimateSoftwareCost,
  scoreCyberReadiness,
  READINESS_QUESTIONS,
  assessErpRequirements,
  calculateAutomationRoi,
  calculateErpRoi,
} from '../src/lib/calculators';

// 1. Software Development Cost Estimator
const swBase = estimateSoftwareCost({
  projectKind: 'web-app',
  complexity: 'moderate',
  userRoles: 3,
  integrations: 2,
  hasAuth: true,
  hasPayments: false,
  hasAdminDashboard: true,
  hasReporting: false,
  hasMobileApp: false,
  hasAiFeatures: false,
  hasDataMigration: false,
  securityLevel: 'standard',
  hourlyRateUsd: 65,
  currency: 'USD',
});
assert(swBase.effortHoursMin > 0 && swBase.effortHoursMax > swBase.effortHoursMin);
assert(swBase.budgetMin > 0 && swBase.budgetMax > swBase.budgetMin);

const swAed = estimateSoftwareCost({
  projectKind: 'web-app',
  complexity: 'moderate',
  userRoles: -5,
  integrations: -2,
  hasAuth: false,
  hasPayments: false,
  hasAdminDashboard: false,
  hasReporting: false,
  hasMobileApp: false,
  hasAiFeatures: false,
  hasDataMigration: false,
  securityLevel: 'standard',
  hourlyRateUsd: 0,
  currency: 'AED',
});
assert(swAed.budgetMin > swBase.budgetMin * 2, 'AED conversion should scale from USD');

// 2. Cybersecurity Readiness Assessment
const allImpl = {};
for (const q of READINESS_QUESTIONS) allImpl[q.id] = 'implemented';
assert.strictEqual(scoreCyberReadiness(allImpl).scorePercent, 100);

const allNa = {};
for (const q of READINESS_QUESTIONS) allNa[q.id] = 'na';
assert.strictEqual(scoreCyberReadiness(allNa).scorePercent, 0);

const mixed = scoreCyberReadiness({ 'iam-1': 'implemented', 'iam-2': 'partial' });
assert(mixed.scorePercent > 0 && mixed.scorePercent < 100);

// 3. ERP Requirements Assistant
const erpStandard = assessErpRequirements({
  users: 25,
  locations: 1,
  needsHr: true,
  needsCrm: true,
  needsFinance: true,
  needsProjects: false,
  needsWorkflows: false,
  needsHelpdesk: false,
  needsMultiCurrency: false,
  needsManufacturingBom: false,
  needsLegacyMigration: false,
});
assert.strictEqual(erpStandard.complexity, 'Standard');
assert.strictEqual(erpStandard.validationRequired.length, 0);

const erpEnterprise = assessErpRequirements({
  users: -10,
  locations: 6,
  needsHr: true,
  needsCrm: false,
  needsFinance: false,
  needsProjects: false,
  needsWorkflows: false,
  needsHelpdesk: false,
  needsMultiCurrency: true,
  needsManufacturingBom: true,
  needsLegacyMigration: true,
});
assert.strictEqual(erpEnterprise.complexity, 'Enterprise / Custom Scoped');
assert(erpEnterprise.validationRequired.length >= 2);

// 4. Business Automation ROI
const autoPos = calculateAutomationRoi({
  employees: 10,
  hoursPerWeekPerEmployee: 5,
  hourlyCost: 30,
  expectedTimeSavedPercent: 150, // clamps to 100
  adoptionRatePercent: 80,
  implementationCost: 12000,
  monthlyOperatingCost: 250,
});
assert(autoPos.annualHoursSaved > 0);
assert(autoPos.breakEvenMonths !== null && autoPos.breakEvenMonths > 0);

const autoNeg = calculateAutomationRoi({
  employees: 0,
  hoursPerWeekPerEmployee: 5,
  hourlyCost: -10,
  expectedTimeSavedPercent: 20,
  adoptionRatePercent: 50,
  implementationCost: 10000,
  monthlyOperatingCost: 500,
});
assert.strictEqual(autoNeg.annualCapacityValue, 0);
assert.strictEqual(autoNeg.breakEvenMonths, null);

// 5. ERP ROI & TCO
const erpRoi = calculateErpRoi({
  currentAnnualSoftwareCost: 18000,
  employees: 30,
  adminHoursPerMonthPerEmployee: 6,
  hourlyCost: 28,
  currentIntegrationCost: 5000,
  erpImplementationCost: 20000,
  monthlyErpOperatingCost: 900,
  migrationAndTrainingCost: 4000,
});
assert(erpRoi.threeYearTco === 24000 + 10800 * 3);
assert(erpRoi.fiveYearTco === 24000 + 10800 * 5);

console.log('All Phase 13 calculator unit tests passed.');
