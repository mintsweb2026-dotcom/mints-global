/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/common/ErrorBoundary';

import { Home } from './pages/Home';
import { Contact } from './pages/Contact';
import { Services } from './pages/Services';
import { Work } from './pages/Portfolio';
import { Blog } from './pages/Blog';
import { About } from './pages/About';
import { DigitalMarketing } from './pages/DigitalMarketing';
import { SoftwareDevelopment } from './pages/SoftwareDevelopment';
import { CyberSecurity } from './pages/CyberSecurity';
import { BlogPost } from './pages/BlogPost';
import { SeoOptimization } from './pages/SeoOptimization';
import { SocialMediaMarketing } from './pages/SocialMediaMarketing';
import { PerformanceMarketing } from './pages/PerformanceMarketing';
import { BrandStrategy } from './pages/BrandStrategy';
import { VideoProduction } from './pages/VideoProduction';
import { PhotographyGraphics } from './pages/PhotographyGraphics';
import { WebApps } from './pages/WebApps';
import { MobileApps } from './pages/MobileApps';
import { WebsiteDevelopment } from './pages/WebsiteDevelopment';
import { ERPSolutions } from './pages/ERPSolutions';
import { CRMDevelopment } from './pages/CRMDevelopment';
import { Ecommerce } from './pages/Ecommerce';
import { OffensiveSecurity } from './pages/OffensiveSecurity';
import { IncidentResponse } from './pages/IncidentResponse';
import { ManagedAdvisory } from './pages/ManagedAdvisory';
import { ComplianceGRC } from './pages/ComplianceGRC';
import { CloudSecurity } from './pages/CloudSecurity';
import { OTIoTSecurity } from './pages/OTIoTSecurity';
import { SoftwareDevelopmentEurope } from './pages/europe/SoftwareDevelopment';
import { DigitalMarketingEurope } from './pages/europe/DigitalMarketing';
import { CyberSecurityEurope } from './pages/europe/CyberSecurity';
import { EuropeServices } from './pages/EuropeServices';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { Terms } from './pages/Terms';
import { Impressum } from './pages/Impressum';
import { ProjectDetail } from './pages/ProjectDetail';
import { NotFound } from './pages/NotFound';
import { Products } from './pages/Products';
import { MintsERP } from './pages/MintsERP';
import { ShieldDesk } from './pages/ShieldDesk';
import { TrustCentre } from './pages/TrustCentre';
import { EmergencyResponse } from './pages/EmergencyResponse';
import { Resources } from './pages/Resources';
import { ToolsDirectory } from './pages/ToolsDirectory';
import {
  SoftwareCostCalculatorPage,
  CyberReadinessPage,
  ErpRequirementsPage,
  AutomationRoiPage,
  ErpRoiPage,
} from './pages/ToolCalculators';

const AdminPanel = lazy(() => import('./pages/AdminPanel').then(m => ({ default: m.AdminPanel })));

// ─── Shared Route Tree (mounted at /, /ar, and /de) ─────────────────────────
function renderChildRoutes() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="services" element={<Services />} />
      <Route path="digital-marketing" element={<DigitalMarketing />} />
      <Route path="digital-marketing/seo" element={<SeoOptimization />} />
      <Route path="digital-marketing/smm" element={<SocialMediaMarketing />} />
      <Route path="digital-marketing/performance-marketing" element={<PerformanceMarketing />} />
      <Route path="digital-marketing/branding" element={<BrandStrategy />} />
      <Route path="digital-marketing/video-production" element={<VideoProduction />} />
      <Route path="digital-marketing/photography-graphics" element={<PhotographyGraphics />} />

      <Route path="software-development" element={<SoftwareDevelopment />} />
      <Route path="software-development/web-apps" element={<WebApps />} />
      <Route path="software-development/mobile-apps" element={<MobileApps />} />
      <Route path="software-development/website-development" element={<WebsiteDevelopment />} />
      <Route path="software-development/erp-solutions" element={<ERPSolutions />} />
      <Route path="software-development/crm-development" element={<CRMDevelopment />} />
      <Route path="software-development/ecommerce" element={<Ecommerce />} />

      <Route path="cyber-security" element={<CyberSecurity />} />
      <Route path="cyber-security/offensive-security" element={<OffensiveSecurity />} />
      <Route path="cyber-security/incident-response" element={<IncidentResponse />} />
      <Route path="cyber-security/managed-advisory" element={<ManagedAdvisory />} />
      <Route path="cyber-security/compliance-grc" element={<ComplianceGRC />} />
      <Route path="cyber-security/cloud-security" element={<CloudSecurity />} />
      <Route path="cyber-security/ot-iot-security" element={<OTIoTSecurity />} />
      <Route path="cyber-security/emergency-response" element={<EmergencyResponse />} />

      <Route path="products" element={<Products />} />
      <Route path="products/mints-erp" element={<MintsERP />} />
      <Route path="products/mints-erp/request-demo" element={<Contact initialEnquiryType="Mints ERP Demo" />} />
      <Route path="products/shielddesk" element={<ShieldDesk />} />
      <Route path="products/shielddesk/early-access" element={<Contact initialEnquiryType="ShieldDesk Early Access" />} />
      <Route path="products/shielddesk/request-demo" element={<Contact initialEnquiryType="ShieldDesk Demo" />} />
      <Route path="trust" element={<TrustCentre />} />
      <Route path="security" element={<TrustCentre />} />

      <Route path="resources" element={<Resources />} />
      <Route path="tools" element={<ToolsDirectory />} />
      <Route path="tools/software-development-cost-calculator" element={<SoftwareCostCalculatorPage />} />
      <Route path="tools/cybersecurity-readiness-assessment" element={<CyberReadinessPage />} />
      <Route path="tools/erp-requirements-assessment" element={<ErpRequirementsPage />} />
      <Route path="tools/business-automation-roi-calculator" element={<AutomationRoiPage />} />
      <Route path="tools/erp-roi-calculator" element={<ErpRoiPage />} />

      <Route path="europe-services" element={<EuropeServices />} />
      <Route path="europe-services/software-development" element={<SoftwareDevelopmentEurope />} />
      <Route path="europe-services/digital-marketing" element={<DigitalMarketingEurope />} />
      <Route path="europe-services/cyber-security" element={<CyberSecurityEurope />} />

      <Route path="privacy-policy" element={<PrivacyPolicy />} />
      <Route path="terms-of-service" element={<Terms />} />
      <Route path="impressum" element={<Impressum />} />

      <Route path="work" element={<Work />} />
      <Route path="work/:id" element={<ProjectDetail />} />
      <Route path="blog" element={<Blog />} />
      <Route path="blog/:slug" element={<BlogPost />} />
      <Route path="contact" element={<Contact />} />
      <Route path="admin" element={<AdminPanel />} />
      <Route path="*" element={<NotFound />} />
    </>
  );
}

// ─── Page transition animation ────────────────────────────────────────────────
function AnimatedOutlet() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        style={{ minHeight: '100%' }}
      >
        <Suspense fallback={<PageSkeleton />}>
          <Routes location={location}>
            <Route path="/" element={<Layout />}>{renderChildRoutes()}</Route>
            <Route path="/ar" element={<Layout />}>{renderChildRoutes()}</Route>
            <Route path="/de" element={<Layout />}>{renderChildRoutes()}</Route>
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Minimal page skeleton shown during lazy-load ─────────────────────────────
function PageSkeleton() {
  return (
    <div className="min-h-screen bg-olive-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-2 border-olive-500/30 border-t-olive-500 rounded-full animate-spin" />
        <span className="text-brand-white-40 text-xs uppercase tracking-widest font-bold">Loading</span>
      </div>
    </div>
  );
}

// ─── AppRoutes — used by both CSR (BrowserRouter) and SSR (StaticRouter) ─────
export function AppRoutes() {
  return (
    <ErrorBoundary>
      <AnimatedOutlet />
    </ErrorBoundary>
  );
}

// ─── Default export wraps with BrowserRouter for CSR dev mode ─────────────────
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
