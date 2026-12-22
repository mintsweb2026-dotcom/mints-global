# Security & Privacy Review

## Implemented Controls
1. **Dedicated Emergency Incident Channel (`/cyber-security/emergency-response`)**:
   - Separated from general marketing lead forms.
   - Displays an explicit warning instructing users not to submit passwords, private keys, API tokens, or confidential forensic evidence through the public form.
   - No unrestricted file upload inputs.
2. **Security & Trust Centre (`/trust`)**:
   - Documents data handling, responsible disclosure, product security, and framework alignment (clearly distinguishing alignment from formal third-party certification).
3. **Consent-Aware Analytics (`src/lib/analytics.ts`)**:
   - `trackEvent()` checks `localStorage.getItem('cookie-consent')` (`analytics === true`) before emitting events and never forwards PII or form contents.
4. **No Exposed Secrets**:
   - All Firebase/EmailJS keys remain environment-configured (`import.meta.env`); no server secrets or private keys are embedded in frontend bundles.
