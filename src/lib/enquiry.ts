import { getServiceById, ServiceDefinition } from './services-registry';

export type EnquiryType =
  | 'General Enquiry'
  | 'Digital Marketing'
  | 'Branding & Creative'
  | 'Website Development'
  | 'Software Development'
  | 'Cybersecurity'
  | 'Security Assessment'
  | 'Mints ERP Demo'
  | 'ShieldDesk Early Access'
  | 'ShieldDesk Demo'
  | 'Consultancy'
  | 'Partnership'
  | 'Emergency Incident Response';

export interface EnquiryConfig {
  type: EnquiryType;
  code: string;
  label: string;
  heading: string;
  subheading: string;
  department: 'sales' | 'engineering' | 'cybersecurity' | 'erp-product' | 'shielddesk-product' | 'executive' | 'emergency';
  productId?: 'mints-erp' | 'shielddesk';
  isProductEnquiry: boolean;
  showPreferredDemoDate?: boolean;
  showOrganisationSize?: boolean;
  confirmationTitle: string;
  confirmationMessage: string;
}

export const ENQUIRY_CONFIGS: Record<EnquiryType, EnquiryConfig> = {
  'General Enquiry': {
    type: 'General Enquiry',
    code: 'GENERAL_ENQUIRY',
    label: 'General enquiry',
    heading: "Let's discuss your project.",
    subheading: "Tell us what you need and we'll connect you with the right person at Mints Global.",
    department: 'sales',
    isProductEnquiry: false,
    confirmationTitle: 'Enquiry received',
    confirmationMessage: 'Thank you for contacting Mints Global. Our Dubai team will review your message and respond within one business day.',
  },
  'Digital Marketing': {
    type: 'Digital Marketing',
    code: 'DIGITAL_MARKETING',
    label: 'Digital marketing',
    heading: "Let's discuss your marketing goals.",
    subheading: 'Share your campaign objectives, target markets and timeline with our growth team.',
    department: 'sales',
    isProductEnquiry: false,
    confirmationTitle: 'Marketing enquiry received',
    confirmationMessage: 'Our digital marketing team has received your brief and will follow up with next steps.',
  },
  'Branding & Creative': {
    type: 'Branding & Creative',
    code: 'BRANDING_CREATIVE',
    label: 'Branding & creative',
    heading: "Let's discuss your brand project.",
    subheading: 'Tell us about your brand identity, packaging or studio photography requirements.',
    department: 'sales',
    isProductEnquiry: false,
    confirmationTitle: 'Creative enquiry received',
    confirmationMessage: 'Our creative team has received your brief and will follow up shortly.',
  },
  'Website Development': {
    type: 'Website Development',
    code: 'WEBSITE_DEVELOPMENT',
    label: 'Website development',
    heading: "Let's discuss your website.",
    subheading: 'Share your site goals, content needs and target launch window.',
    department: 'engineering',
    isProductEnquiry: false,
    confirmationTitle: 'Website enquiry received',
    confirmationMessage: 'Our web engineering team will review your requirements and get back to you.',
  },
  'Software Development': {
    type: 'Software Development',
    code: 'SOFTWARE_DEVELOPMENT',
    label: 'Software development',
    heading: "Let's discuss your software project.",
    subheading: 'Tell us about the application, integrations or internal workflows you want to build.',
    department: 'engineering',
    isProductEnquiry: false,
    confirmationTitle: 'Engineering enquiry received',
    confirmationMessage: 'Our software engineering team has received your project details.',
  },
  'Cybersecurity': {
    type: 'Cybersecurity',
    code: 'CYBERSECURITY',
    label: 'Cybersecurity',
    heading: 'Discuss your cybersecurity requirements.',
    subheading: 'Share your environment scope, compliance goals or advisory needs.',
    department: 'cybersecurity',
    isProductEnquiry: false,
    confirmationTitle: 'Cybersecurity enquiry received',
    confirmationMessage: 'Our cybersecurity team will review your request and follow up via your preferred contact method.',
  },
  'Security Assessment': {
    type: 'Security Assessment',
    code: 'SECURITY_ASSESSMENT',
    label: 'Security assessment',
    heading: 'Request a security assessment.',
    subheading: 'Outline the applications, cloud environments or infrastructure you would like assessed.',
    department: 'cybersecurity',
    isProductEnquiry: false,
    confirmationTitle: 'Assessment request received',
    confirmationMessage: 'Our security assessment team will contact you to confirm scope and scheduling.',
  },
  'Mints ERP Demo': {
    type: 'Mints ERP Demo',
    code: 'MINTS_ERP_DEMO',
    label: 'Product demonstration',
    heading: 'Request a Mints ERP demo',
    subheading: 'See how Mints ERP unifies HR, sales CRM, finance, projects and helpdesk for your organisation.',
    department: 'erp-product',
    productId: 'mints-erp',
    isProductEnquiry: true,
    showPreferredDemoDate: true,
    showOrganisationSize: true,
    confirmationTitle: 'Mints ERP demo request received',
    confirmationMessage: 'Our Mints ERP product team will contact you to confirm a tailored walkthrough time.',
  },
  'ShieldDesk Early Access': {
    type: 'ShieldDesk Early Access',
    code: 'SHIELDDESK_EARLY_ACCESS',
    label: 'Early access',
    heading: 'Request ShieldDesk early access',
    subheading: 'Join controlled early access for ShieldDesk vulnerability management and remediation verification.',
    department: 'shielddesk-product',
    productId: 'shielddesk',
    isProductEnquiry: true,
    showPreferredDemoDate: false,
    showOrganisationSize: true,
    confirmationTitle: 'ShieldDesk early-access request received',
    confirmationMessage: 'Our ShieldDesk product team has logged your early-access request and will follow up with onboarding details.',
  },
  'ShieldDesk Demo': {
    type: 'ShieldDesk Demo',
    code: 'SHIELDDESK_DEMO',
    label: 'Product demonstration',
    heading: 'Request a ShieldDesk demo',
    subheading: 'Walk through vulnerability triage, approval workflows and retest verification with our security team.',
    department: 'shielddesk-product',
    productId: 'shielddesk',
    isProductEnquiry: true,
    showPreferredDemoDate: true,
    showOrganisationSize: true,
    confirmationTitle: 'ShieldDesk demo request received',
    confirmationMessage: 'Our ShieldDesk team will reach out to schedule your live product demonstration.',
  },
  'Consultancy': {
    type: 'Consultancy',
    code: 'CONSULTANCY',
    label: 'Consultancy',
    heading: 'Request advisory & consultancy.',
    subheading: 'Tell us about your technical, security or digital strategy challenge.',
    department: 'executive',
    isProductEnquiry: false,
    confirmationTitle: 'Consultancy enquiry received',
    confirmationMessage: 'Our advisory team will review your note and respond shortly.',
  },
  'Partnership': {
    type: 'Partnership',
    code: 'PARTNERSHIP',
    label: 'Partnership',
    heading: 'Explore a partnership.',
    subheading: 'Share how your organisation would like to collaborate with Mints Global.',
    department: 'executive',
    isProductEnquiry: false,
    confirmationTitle: 'Partnership enquiry received',
    confirmationMessage: 'Thank you for reaching out. Our leadership team will review your proposal.',
  },
  'Emergency Incident Response': {
    type: 'Emergency Incident Response',
    code: 'EMERGENCY_RESPONSE',
    label: 'Emergency incident response',
    heading: 'Emergency Incident Response',
    subheading: 'Active security incidents are handled through our dedicated incident triage channel.',
    department: 'emergency',
    isProductEnquiry: false,
    confirmationTitle: 'Incident request logged',
    confirmationMessage: 'Your request has been routed to our security triage team.',
  },
};

const ALIAS_MAP: Record<string, EnquiryType> = {
  'general': 'General Enquiry',
  'general enquiry': 'General Enquiry',
  'digital marketing': 'Digital Marketing',
  'marketing': 'Digital Marketing',
  'seo': 'Digital Marketing',
  'branding': 'Branding & Creative',
  'branding & creative': 'Branding & Creative',
  'website development': 'Website Development',
  'software development': 'Software Development',
  'software': 'Software Development',
  'cybersecurity': 'Cybersecurity',
  'cyber security': 'Cybersecurity',
  'security assessment': 'Security Assessment',
  'mints erp': 'Mints ERP Demo',
  'mints erp demo': 'Mints ERP Demo',
  'mints-erp': 'Mints ERP Demo',
  'shielddesk': 'ShieldDesk Early Access',
  'shielddesk early access': 'ShieldDesk Early Access',
  'shielddesk-early-access': 'ShieldDesk Early Access',
  'shielddesk demo': 'ShieldDesk Demo',
  'consultancy': 'Consultancy',
  'partnership': 'Partnership',
  'emergency': 'Emergency Incident Response',
  'emergency incident response': 'Emergency Incident Response',
  'offensive-security': 'Security Assessment',
  'offensive security': 'Security Assessment',
  'cloud-security': 'Security Assessment',
  'cloud security': 'Security Assessment',
  'incident-response': 'Cybersecurity',
  'incident response': 'Cybersecurity',
  'managed-advisory': 'Cybersecurity',
  'managed advisory': 'Cybersecurity',
  'compliance-grc': 'Security Assessment',
  'compliance & grc': 'Security Assessment',
  'ot-iot-security': 'Security Assessment',
  'ot/iot security': 'Security Assessment',
  'performance-marketing': 'Digital Marketing',
  'performance marketing': 'Digital Marketing',
  'smm': 'Digital Marketing',
  'social media management': 'Digital Marketing',
  'video-production': 'Branding & Creative',
  'video production': 'Branding & Creative',
  'photography-graphics': 'Branding & Creative',
  'photography & graphics': 'Branding & Creative',
  'web-apps': 'Software Development',
  'web apps': 'Software Development',
  'mobile-apps': 'Software Development',
  'mobile apps': 'Software Development',
  'website-development': 'Website Development',
  'erp-solutions': 'Software Development',
  'erp solutions': 'Software Development',
  'crm-development': 'Software Development',
  'crm development': 'Software Development',
  'ecommerce': 'Software Development',
};

/**
 * Resolves a validated service definition from ?service=<slug>.
 * Returns null for unknown/untrusted values.
 */
export function resolveServiceContext(rawParam?: string | null): ServiceDefinition | null {
  return getServiceById(rawParam);
}

/**
 * Resolves an enquiry type from route overrides or untrusted query strings.
 * Unknown values safely fall back to 'General Enquiry'.
 */
export function resolveEnquiryType(
  rawParam?: string | null,
  explicitType?: EnquiryType
): EnquiryType {
  if (explicitType && ENQUIRY_CONFIGS[explicitType]) {
    return explicitType;
  }
  if (!rawParam) return 'General Enquiry';
  const normalized = rawParam.trim().toLowerCase().replace(/\+/g, ' ');
  return ALIAS_MAP[normalized] || 'General Enquiry';
}
