import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, TrendingUp, Calendar, Building2, Layers, MapPin } from 'lucide-react';
import { useWorks } from '../hooks/useWorks';
import { projects as staticProjects, getProjectSlug } from '../data/projects';
import { SEO } from '../components/SEO';
import { JsonLd } from '../components/JsonLd';
import { getOptimizedUrl, getSrcSet } from './Portfolio';
import { slugify } from '../lib/utils';

export function ProjectDetail() {
  const { id } = useParams();
  const { works: dynamicWorks, loading } = useWorks();
  
  // Resolve synchronously against dynamic works + static fallback for instant SSR & SEO indexing
  const normalizedId = id?.toLowerCase();
  const allProjects = dynamicWorks.length > 0 ? dynamicWorks : staticProjects;
  const project = allProjects.find(p => 
    p._id === id || 
    getProjectSlug(p).toLowerCase() === normalizedId ||
    slugify(p.title) === normalizedId ||
    p.title.toLowerCase() === normalizedId
  ) || staticProjects.find(p => 
    p._id === id || 
    getProjectSlug(p).toLowerCase() === normalizedId ||
    slugify(p.title) === normalizedId ||
    p.title.toLowerCase() === normalizedId
  );

  if (!project) {
    if (loading) {
      return <div className="w-full min-h-[60vh] flex items-center justify-center pt-32 text-olive-500 font-semibold tracking-wider uppercase">Loading case study...</div>;
    }
    return (
      <div className="w-full flex flex-col items-center justify-center min-h-[60vh] pt-32">
        <h1 className="text-4xl font-bold text-[#191D19] mb-6">Project not found</h1>
        <Link to="/work" className="text-[#42633A] hover:text-[#10251B] transition-colors flex items-center gap-2 font-semibold tracking-wider uppercase text-sm">
          <ArrowLeft size={16} /> Back to work
        </Link>
      </div>
    );
  }

  const canonicalSlug = getProjectSlug(project);
  if (id && id === project._id && canonicalSlug !== project._id) {
    return <Navigate to={`/work/${canonicalSlug}`} replace />;
  }

  const canonicalUrl = `https://www.mintsglobal.ae/work/${canonicalSlug}`;
  const seoTitle = `${project.title} Case Study | ${project.category.name} | Mints Global`;
  const seoDescription = project.description || `${project.title} - ${project.category.name} case study by Mints Global Dubai. Discover our creative approach, technical strategy, and business impact.`;

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": `${project.title} — ${project.category.name} Case Study`,
    "headline": project.title,
    "description": seoDescription,
    "url": canonicalUrl,
    "image": project.titleImage,
    "creator": {
      "@type": "Organization",
      "name": "Mints Global",
      "url": "https://www.mintsglobal.ae"
    },
    "genre": project.category.name,
    "keywords": project.tags.join(", "),
    "dateCreated": project.createdAt,
    "dateModified": project.updatedAt
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mintsglobal.ae/" },
      { "@type": "ListItem", "position": 2, "name": "Work", "item": "https://www.mintsglobal.ae/work" },
      { "@type": "ListItem", "position": 3, "name": project.title, "item": canonicalUrl }
    ]
  };

  return (
    <div className="w-full relative z-10">
      <SEO 
        title={seoTitle} 
        rawTitle={true}
        description={seoDescription}
        keywords={[...project.tags, "case study", "digital agency dubai", "mints global portfolio", project.category.name]} 
        canonical={`/work/${canonicalSlug}`}
        ogTitle={seoTitle}
        ogDescription={seoDescription}
        ogImage={project.titleImage}
        twitterTitle={seoTitle}
        twitterDescription={seoDescription}
        twitterImage={project.titleImage}
      />
      <JsonLd data={projectSchema} />
      <JsonLd data={breadcrumbSchema} />
      
      {/* Header & Meta Overview */}
      <section className="relative w-full px-6 lg:px-8 pt-32 pb-12 max-w-7xl mx-auto">
        <Link to="/work" className="text-brand-white-70 hover:text-olive-500 transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest mb-10 w-fit">
          <ArrowLeft size={16} /> Back to All Work
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-olive-500 text-xs font-bold tracking-widest uppercase border border-olive-500/30 px-4 py-1.5 rounded-full">
              {project.category.name}
            </span>
            {project.kpi && (
              <span className="text-[#182012] text-xs font-bold tracking-wider uppercase bg-white border border-[#E4E4E4] px-4 py-1.5 rounded-full flex items-center gap-1.5">
                <TrendingUp size={13} className="text-olive-500" /> {project.kpi}
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-[1.05] text-[#191D19]">
            {project.title}
          </h1>

          <p className="text-[#616860] text-lg md:text-xl max-w-4xl leading-relaxed mb-10">
            {project.description}
          </p>

          {/* Project Details Matrix */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 md:p-8 bg-white border border-[#DDE3DC] rounded-xl mb-12">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#616860] uppercase tracking-wider mb-1.5">
                <Building2 size={14} className="text-[#42633A]" /> Client
              </div>
              <div className="text-[#191D19] font-display font-semibold text-base md:text-lg">
                {project.client || project.title}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#616860] uppercase tracking-wider mb-1.5">
                <Layers size={14} className="text-[#42633A]" /> {project.industry ? 'Industry' : 'Service'}
              </div>
              <div className="text-[#191D19] font-display font-semibold text-base md:text-lg">
                {project.industry || project.category.name}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#616860] uppercase tracking-wider mb-1.5">
                {project.location ? <MapPin size={14} className="text-[#42633A]" /> : <Calendar size={14} className="text-[#42633A]" />}
                {project.location ? 'Location' : 'Timeline'}
              </div>
              <div className="text-[#191D19] font-display font-semibold text-base md:text-lg">
                {project.location || project.duration || 'Completed'}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#616860] uppercase tracking-wider mb-1.5">
                <TrendingUp size={14} className="text-[#42633A]" /> Outcome
              </div>
              <div className="text-[#10251B] font-display font-bold text-base md:text-lg">
                {project.kpi || 'Delivered'}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      
      {/* Hero Visual Asset */}
      <section className="px-6 lg:px-8 pb-16 max-w-7xl mx-auto">
        <motion.div 
           initial={{ opacity: 0, y: 30 }} 
           animate={{ opacity: 1, y: 0 }} 
           transition={{ duration: 0.8, delay: 0.2 }}
           className="w-full rounded-[2.5rem] overflow-hidden bg-[#F0F0F0] border border-[#E4E4E4] shadow-2xl aspect-video relative group"
        >
          <img 
            src={getOptimizedUrl(project.titleImage, 1400)} 
            srcSet={getSrcSet(project.titleImage, [800, 1200, 2000])}
            sizes="100vw"
            alt={project.titleImageAlt || `${project.title} primary case study presentation`} 
            loading="eager"
            className="w-full h-full object-cover" 
          />
        </motion.div>
      </section>

      {/* Narrative Section: Challenge, Approach & Results */}
      {(project.challenge || project.approach || project.results) && (
        <section className="px-6 lg:px-8 py-16 max-w-7xl mx-auto border-t border-[#E4E4E4]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {project.challenge && (
              <div className="bg-white border border-[#E4E4E4] p-8 rounded-3xl hover:border-olive-500/30 transition-colors shadow-sm">
                <div className="text-xs font-black text-olive-500 uppercase tracking-widest mb-3">01 / The Challenge</div>
                <h2 className="font-display font-black text-2xl uppercase mb-4 text-[#182012]">The Challenge</h2>
                <p className="text-brand-white-70 leading-relaxed text-sm md:text-base">
                  {project.challenge}
                </p>
              </div>
            )}

            {project.approach && (
              <div className="bg-white border border-[#E4E4E4] p-8 rounded-3xl hover:border-olive-500/30 transition-colors shadow-sm">
                <div className="text-xs font-black text-olive-500 uppercase tracking-widest mb-3">02 / The Strategy</div>
                <h2 className="font-display font-black text-2xl uppercase mb-4 text-[#182012]">Strategic Approach</h2>
                <p className="text-brand-white-70 leading-relaxed text-sm md:text-base">
                  {project.approach}
                </p>
              </div>
            )}

            {project.results && (
              <div className="bg-white border border-[#E4E4E4] p-8 rounded-3xl hover:border-olive-500/30 transition-colors shadow-sm">
                <div className="text-xs font-black text-olive-500 uppercase tracking-widest mb-3">03 / The Outcome</div>
                <h2 className="font-display font-black text-2xl uppercase mb-4 text-[#182012]">Results & Impact</h2>
                <p className="text-brand-white-70 leading-relaxed text-sm md:text-base">
                  {project.results}
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Visual Gallery */}
      {project.mediaUrls && project.mediaUrls.length > 0 && (
        <section className="px-6 lg:px-8 py-16 max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-black uppercase text-[#182012]">
              Project <span className="text-olive-500">Deliverables</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {project.mediaUrls.map((url: string, idx: number) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx} 
                className="rounded-3xl overflow-hidden bg-[#F0F0F0] border border-[#E4E4E4] aspect-square"
              >
                <img 
                  src={getOptimizedUrl(url, 800)} 
                  srcSet={getSrcSet(url, [400, 800])}
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  alt={`${project.title} deliverable and visual asset ${idx + 1}`} 
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Tags */}
      {project.tags && project.tags.length > 0 && (
        <section className="px-6 lg:px-8 py-8 max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-brand-white-40 uppercase tracking-widest mr-2">Expertise Areas:</span>
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-white border border-[#E4E4E4] text-brand-white-70">
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Related Projects Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8 border-t border-[#E4E4E4]">
        <h2 className="font-display text-4xl font-black mb-12 uppercase text-[#182012]">Related <span className="text-olive-500">Projects</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(() => {
            const otherProjects = allProjects.filter(p => p._id !== project._id);
            const sameCategory = otherProjects.filter(p => p.category._id === project.category._id);
            
            sameCategory.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            otherProjects.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

            const candidates = Array.from(new Set([...sameCategory, ...otherProjects]));

            return candidates
              .slice(0, 3)
              .map(p => (
                <Link to={`/work/${getProjectSlug(p)}`} key={p._id} className="group block focus:outline-none">
                  <div className="rounded-xl overflow-hidden bg-[#F8F8F4] border border-[#DDE3DC] aspect-video mb-4 relative">
                     <img src={getOptimizedUrl(p.titleImage, 800)} alt={p.titleImageAlt || p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#191D19] group-hover:text-[#42633A] transition-colors mb-1 line-clamp-1">{p.title}</h3>
                  <p className="text-[#616860] text-sm">{p.category.name}</p>
                </Link>
              ));
          })()}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#F8F8F4] border-t border-[#DDE3DC] text-center px-6">
         <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4 text-[#191D19] leading-tight">Tell us about your project</h2>
         <p className="text-[#616860] text-lg max-w-2xl mx-auto mb-8">
           Partner with Mints Global in Dubai for brand strategy, software engineering and cybersecurity.
         </p>
         <Link to="/contact" className="bg-[#10251B] text-white px-8 py-4 rounded-lg font-semibold text-sm hover:bg-[#42633A] transition-colors inline-flex items-center gap-3">
           Talk to our team <ArrowLeft size={18} className="rotate-180" />
         </Link>
      </section>
    </div>
  );
}
