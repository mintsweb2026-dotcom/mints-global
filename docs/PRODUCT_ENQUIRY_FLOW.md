# Product Enquiry Flow

## Supported Entry Points
- **Mints ERP Demo**: `/products/mints-erp/request-demo` or `/contact?service=Mints+ERP+Demo`
- **ShieldDesk Early Access**: `/products/shielddesk/early-access` or `/contact?service=ShieldDesk+Early+Access`
- **ShieldDesk Demo**: `/products/shielddesk/request-demo` or `/contact?service=ShieldDesk+Demo`
- **Unknown Parameters**: Any unrecognised `?service=`, `?type=`, or `?product=` value falls back safely to `General Enquiry`.
- **Emergency Incidents**: `?service=Emergency` redirects to `/cyber-security/emergency-response`.

## Routing & Payload
- Department routing (`erp-product`, `shielddesk-product`, `sales`, `engineering`, `cybersecurity`, `executive`) and `productId` are derived strictly from `ENQUIRY_CONFIGS` in `src/lib/enquiry.ts`, never from untrusted query string values.
