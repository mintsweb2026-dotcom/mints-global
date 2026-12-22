import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { getPostBySlug } from '../data/posts';
import { projects as staticProjects, getProjectSlug } from '../data/projects';
import { JsonLd } from './JsonLd';
import { buildLocalizedPath, normalizeCanonicalUrl, stripLanguagePrefix, SupportedLang } from '../lib/url-normalizer';

const ROUTE_LABELS: Record<string, string> = {
  'mints-erp': 'Mints ERP',
  'shielddesk': 'ShieldDesk',
  'request-demo': 'Request a demo',
  'early-access': 'Early access',
  'cyber-security': 'Cybersecurity',
  'erp-solutions': 'ERP solutions',
  'crm-development': 'CRM development',
  'seo': 'SEO',
  'smm': 'Social media marketing',
  'ot-iot-security': 'OT/IoT security',
  'emergency-response': 'Emergency response',
  'compliance-grc': 'Compliance & GRC',
  'trust': 'Security & Trust Centre',
  'security': 'Security & Trust Centre',
  'products': 'Products',
  'digital-marketing': 'Digital marketing',
  'software-development': 'Software development',
  'work': 'Work',
  'blog': 'Insights',
  'about': 'About',
  'contact': 'Contact',
  'services': 'Services',
};

export function Breadcrumbs() {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [postTitle, setPostTitle] = useState<string | null>(null);
  const lang = ((['en', 'ar', 'de'].includes(i18n.language) ? i18n.language : 'en') as SupportedLang);

  const cleanPathname = stripLanguagePrefix(location.pathname);
  const paths = cleanPathname.split('/').filter((p) => p !== '');

  useEffect(() => {
    const fetchTitle = async () => {
      const blogIdx = paths.indexOf('blog');
      if (blogIdx !== -1 && blogIdx + 1 < paths.length) {
        const slug = paths[blogIdx + 1];
        const post = await getPostBySlug(slug);
        if (post) {
          setPostTitle(post.title);
        }
      }
    };
    fetchTitle();
  }, [location.pathname]);

  // Don't show breadcrumbs on home page
  if (cleanPathname === '/') {
    return null;
  }

  // Format path segments for display
  const formatPath = (path: string, index: number, allPaths: string[]) => {
    if (index > 0 && allPaths[index - 1] === 'blog' && postTitle) {
      return postTitle;
    }

    if (index > 0 && allPaths[index - 1] === 'work') {
      const matchedProject = staticProjects.find(
        (p) => p._id === path || getProjectSlug(p).toLowerCase() === path.toLowerCase()
      );
      if (matchedProject) return matchedProject.title;
    }

    const lower = path.toLowerCase();
    const mapped = ROUTE_LABELS[lower];
    const bcKey = `breadcrumbs.${lower}`;
    const bcTranslated = t(bcKey);
    if (bcTranslated !== bcKey) return bcTranslated;
    if (mapped) return mapped;

    const translationKey = `nav.${path.replace(/-/g, '')}`;
    const translated = t(translationKey);
    if (translated !== translationKey) return translated;

    return path
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const homeLabel = t('breadcrumbs.home', 'Home');

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": homeLabel, "item": normalizeCanonicalUrl('/', lang) },
      ...paths.map((path, index) => {
        const routeTo = `/${paths.slice(0, index + 1).join('/')}`;
        return {
          "@type": "ListItem",
          position: index + 2,
          name: formatPath(path, index, paths),
          item: normalizeCanonicalUrl(routeTo, lang)
        };
      })
    ]
  };

  return (
    <div className="w-full bg-[#F0F0F0]/70 border-y border-[#E4E4E4] py-3.5">
      <JsonLd data={breadcrumbSchema} />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center space-x-3 text-sm text-[#5A644D] pb-0.5 breadcrumb-nav w-full min-w-0" 
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center space-x-2 sm:space-x-3 w-full min-w-0 overflow-x-auto no-scrollbar py-0.5">
            <li className="flex-shrink-0">
              <Link to={buildLocalizedPath('/', lang)} className="flex items-center text-[#5A644D] hover:text-olive-500 transition-colors">
                <Home size={16} className="mr-1 sm:mr-1.5" />
                <span className="sr-only">{homeLabel}</span>
              </Link>
            </li>
            
            {paths.map((path, index) => {
              const routeTo = `/${paths.slice(0, index + 1).join('/')}`;
              const isLast = index === paths.length - 1;
              const displayName = formatPath(path, index, paths);
              
              return (
                <li key={path} className={`flex items-center space-x-2 sm:space-x-3 ${isLast ? 'min-w-0 flex-1' : 'flex-shrink-0'}`}>
                  <ChevronRight size={15} className="text-[#182012]/30 flex-shrink-0" />
                  {isLast ? (
                    <span className="text-olive-500 font-bold hover:text-olive-400 transition-colors truncate block text-sm sm:text-base" aria-current="page" title={displayName}>
                      {displayName}
                    </span>
                  ) : (
                    <Link to={routeTo} className="text-[#5A644D] hover:text-olive-500 transition-colors font-medium">
                      {displayName}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </motion.nav>
      </div>
    </div>
  );
}
