# Interactive Tools & Calculator Methodology (Phase 13)

1. **Software Development Cost Estimator** (`/tools/software-development-cost-calculator`, `estimateSoftwareCost`):
   - Effort hours derived from base project type (`120–680 hrs`), complexity multiplier (`1.0x`, `1.35x`, `1.75x`), user roles, integrations, payments, AI features, migration, and security hardening.
   - Converts USD reference hourly rate (user-configurable, default `$65/hr`) into `USD`, `GBP`, `EUR`, `AED`, or `INR`. Indicative only; final pricing requires formal discovery.
2. **Cybersecurity Readiness Assessment** (`/tools/cybersecurity-readiness-assessment`, `scoreCyberReadiness`):
   - 14 defensive control questions across 7 categories (`Implemented = 1`, `Partially implemented = 0.5`, `N/A` excluded). Local browser processing only; not an audit or certification.
3. **ERP Requirements & Selection Assistant** (`/tools/erp-requirements-assessment`, `assessErpRequirements`):
   - Maps user count, locations, and operational modules against verified Mints ERP modules, explicitly flagging requirements requiring discovery validation (e.g., BOM manufacturing, multi-currency tax localisation).
4. **Business Automation ROI Calculator** (`/tools/business-automation-roi-calculator`, `calculateAutomationRoi`):
   - Computes annual hours saved, productivity capacity value, net annual benefit, Year-1 ROI %, and break-even months. Clamps negative/invalid inputs safely.
5. **ERP ROI & Total Cost of Ownership Calculator** (`/tools/erp-roi-calculator`, `calculateErpRoi`):
   - Models current annual software + admin overhead against 3-year and 5-year proposed ERP TCO using strictly user-supplied inputs.
