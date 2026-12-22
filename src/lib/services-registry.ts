import type { EnquiryType } from './enquiry';

export type ServiceCategory = 'cybersecurity' | 'digital-marketing' | 'software-development';

export interface ServiceDefinition {
  id: string;
  name: string;
  category: ServiceCategory;
  route: string;
  translationKey: string;
  enquiryCategory: EnquiryType;
  relatedIds: string[];
}

export const SERVICES_REGISTRY: ServiceDefinition[] = [
  // Cybersecurity
  {
    id: 'offensive-security',
    name: 'Offensive Security',
    category: 'cybersecurity',
    route: '/cyber-security/offensive-security',
    translationKey: 'breadcrumbs.offensive-security',
    enquiryCategory: 'Security Assessment',
    relatedIds: ['cloud-security', 'incident-response', 'compliance-grc'],
  },
  {
    id: 'incident-response',
    name: 'Incident Response',
    category: 'cybersecurity',
    route: '/cyber-security/incident-response',
    translationKey: 'breadcrumbs.incident-response',
    enquiryCategory: 'Cybersecurity',
    relatedIds: ['offensive-security', 'managed-advisory', 'cloud-security'],
  },
  {
    id: 'managed-advisory',
    name: 'Managed Advisory',
    category: 'cybersecurity',
    route: '/cyber-security/managed-advisory',
    translationKey: 'breadcrumbs.managed-advisory',
    enquiryCategory: 'Cybersecurity',
    relatedIds: ['compliance-grc', 'offensive-security', 'cloud-security'],
  },
  {
    id: 'compliance-grc',
    name: 'Compliance & GRC',
    category: 'cybersecurity',
    route: '/cyber-security/compliance-grc',
    translationKey: 'breadcrumbs.compliance-grc',
    enquiryCategory: 'Security Assessment',
    relatedIds: ['managed-advisory', 'cloud-security', 'offensive-security'],
  },
  {
    id: 'cloud-security',
    name: 'Cloud Security',
    category: 'cybersecurity',
    route: '/cyber-security/cloud-security',
    translationKey: 'breadcrumbs.cloud-security',
    enquiryCategory: 'Security Assessment',
    relatedIds: ['offensive-security', 'compliance-grc', 'incident-response'],
  },
  {
    id: 'ot-iot-security',
    name: 'OT/IoT Security',
    category: 'cybersecurity',
    route: '/cyber-security/ot-iot-security',
    translationKey: 'breadcrumbs.ot-iot-security',
    enquiryCategory: 'Security Assessment',
    relatedIds: ['offensive-security', 'incident-response', 'managed-advisory'],
  },

  // Digital Marketing
  {
    id: 'seo',
    name: 'SEO & Content Strategy',
    category: 'digital-marketing',
    route: '/digital-marketing/seo',
    translationKey: 'breadcrumbs.seo',
    enquiryCategory: 'Digital Marketing',
    relatedIds: ['performance-marketing', 'branding', 'smm'],
  },
  {
    id: 'performance-marketing',
    name: 'Performance Marketing',
    category: 'digital-marketing',
    route: '/digital-marketing/performance-marketing',
    translationKey: 'breadcrumbs.performance-marketing',
    enquiryCategory: 'Digital Marketing',
    relatedIds: ['seo', 'smm', 'branding'],
  },
  {
    id: 'smm',
    name: 'Social Media Management',
    category: 'digital-marketing',
    route: '/digital-marketing/smm',
    translationKey: 'breadcrumbs.smm',
    enquiryCategory: 'Digital Marketing',
    relatedIds: ['performance-marketing', 'video-production', 'photography-graphics'],
  },
  {
    id: 'branding',
    name: 'Brand Strategy',
    category: 'digital-marketing',
    route: '/digital-marketing/branding',
    translationKey: 'breadcrumbs.branding',
    enquiryCategory: 'Branding & Creative',
    relatedIds: ['photography-graphics', 'video-production', 'seo'],
  },
  {
    id: 'video-production',
    name: 'Video Production',
    category: 'digital-marketing',
    route: '/digital-marketing/video-production',
    translationKey: 'breadcrumbs.video-production',
    enquiryCategory: 'Branding & Creative',
    relatedIds: ['photography-graphics', 'smm', 'branding'],
  },
  {
    id: 'photography-graphics',
    name: 'Photography & Graphics',
    category: 'digital-marketing',
    route: '/digital-marketing/photography-graphics',
    translationKey: 'breadcrumbs.photography-graphics',
    enquiryCategory: 'Branding & Creative',
    relatedIds: ['branding', 'video-production', 'smm'],
  },

  // Software Development
  {
    id: 'web-apps',
    name: 'Custom Web Apps',
    category: 'software-development',
    route: '/software-development/web-apps',
    translationKey: 'breadcrumbs.web-apps',
    enquiryCategory: 'Software Development',
    relatedIds: ['mobile-apps', 'website-development', 'crm-development'],
  },
  {
    id: 'mobile-apps',
    name: 'Mobile Ecosystems',
    category: 'software-development',
    route: '/software-development/mobile-apps',
    translationKey: 'breadcrumbs.mobile-apps',
    enquiryCategory: 'Software Development',
    relatedIds: ['web-apps', 'ecommerce', 'website-development'],
  },
  {
    id: 'website-development',
    name: 'Website Development',
    category: 'software-development',
    route: '/software-development/website-development',
    translationKey: 'breadcrumbs.website-development',
    enquiryCategory: 'Website Development',
    relatedIds: ['web-apps', 'ecommerce', 'seo'],
  },
  {
    id: 'erp-solutions',
    name: 'ERP Solutions',
    category: 'software-development',
    route: '/software-development/erp-solutions',
    translationKey: 'breadcrumbs.erp-solutions',
    enquiryCategory: 'Software Development',
    relatedIds: ['crm-development', 'web-apps', 'ecommerce'],
  },
  {
    id: 'crm-development',
    name: 'CRM Development',
    category: 'software-development',
    route: '/software-development/crm-development',
    translationKey: 'breadcrumbs.crm-development',
    enquiryCategory: 'Software Development',
    relatedIds: ['erp-solutions', 'web-apps', 'performance-marketing'],
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Platforms',
    category: 'software-development',
    route: '/software-development/ecommerce',
    translationKey: 'breadcrumbs.ecommerce',
    enquiryCategory: 'Software Development',
    relatedIds: ['website-development', 'mobile-apps', 'performance-marketing'],
  },
];

export function getServiceById(rawId?: string | null): ServiceDefinition | null {
  if (!rawId) return null;
  const slug = rawId.trim().toLowerCase().replace(/\s+/g, '-');
  return SERVICES_REGISTRY.find((s) => s.id === slug) || null;
}

export function getServicesByCategory(category: ServiceCategory): ServiceDefinition[] {
  return SERVICES_REGISTRY.filter((s) => s.category === category);
}
