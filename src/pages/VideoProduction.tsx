import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { JsonLd } from '../components/JsonLd';
import { buildFaqSchema } from '../lib/schema-helpers';
import { SEO } from '../components/SEO';
import { ServicesAccordion } from '../components/ServicesAccordion';
import { SafeImage } from '../components/SafeImage';

const faqs = [
  {
    "q": "Do you formulate the concept, or do we?",
    "a": "We can do both! If you have a script or concept ready, we can execute it. If you are starting from scratch, our creative team will develop concepts, storyboards, and scripts."
  },
  {
    "q": "Do you provide equipment and crew?",
    "a": "Yes. Our production packages include all necessary professional cinema cameras, lighting, audio equipment, and a full crew (directors, DOPs, gaffers, sound engineers)."
  },
  {
    "q": "How long is the editing process?",
    "a": "Standard post-production takes roughly 1 to 3 weeks depending on the length of the video and the complexity of the editing, motion graphics, and color grading required."
  },
  {
    "q": "Can we use the video for broadcast TV?",
    "a": "Yes, if required, we can export your final videos in specific broadcast-safe formats meeting all loudness and color space requirements for television networks."
  }
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Mints Global",
  "url": "https://www.mintsglobal.ae",
  "logo": "https://www.mintsglobal.ae/logo.png",
  "description": "Digital marketing agency specializing in video production",
  "sameAs": [
    "https://www.facebook.com/mintsglobal",
    "https://www.instagram.com/mintsglobal",
    "https://www.linkedin.com/company/mintsglobal"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Office #315, 3rd Floor, Bank Street Building, Bur Dubai",
    "addressLocality": "Dubai",
    "addressCountry": "AE"
  }
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Professional Video Production",
  "description": "Video production services including commercial, corporate, product, and social media videos",
  "provider": {
    "@type": "Organization",
    "name": "Mints Global"
  },
  "serviceType": "Video Production & Editing",
  "areaServed": [
    { "@type": "City", "name": "Dubai" },
    { "@type": "City", "name": "Abu Dhabi" },
    { "@type": "Country", "name": "United Arab Emirates" }
  ]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.mintsglobal.ae"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Digital Marketing",
      "item": "https://www.mintsglobal.ae/digital-marketing"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Video Production",
      "item": "https://www.mintsglobal.ae/digital-marketing/video-production"
    }
  ]
};

export function VideoProduction() {
  return (
    <div className="w-full relative z-10 min-h-screen bg-brand-black">
      <SEO 
        title="Professional Video Production Services | Mints Global Dubai" 
        description="Create stunning video content with Mints Global. Professional video production, editing, and distribution services for brands in Dubai & UAE."
        keywords={["video production agency", "corporate video Dubai", "commercial video production", "explainer videos", "high-end video assets"]}
        canonical="/digital-marketing/video-production"
        ogImage="https://www.mintsglobal.ae/images/video-production-dubai-hero.webp"
        twitterImage="https://www.mintsglobal.ae/images/video-production-dubai-hero.webp"
        geoTarget={true}
        rawTitle={true}
      />
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-4 mb-6">
              <span className="px-4 py-1.5 rounded-full border border-[#E4E4E4] bg-white text-xs font-bold uppercase tracking-widest text-[#5A644D] shadow-sm">
                Cinematic Storytelling
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-black mb-8 uppercase leading-[0.9] text-[#182012]">
              Video<br/>
              <span className="text-olive-500">Production.</span>
            </h1>
            <p className="text-brand-white-70 text-lg md:text-xl max-w-3xl leading-relaxed mb-12">
              Engage your audience with high-quality, cinematic video content. From brand films and commercials to social media shorts, we handle end-to-end production.
            </p>
            
            <div className="flex flex-wrap gap-4">
               <Link to="/contact" className="bg-olive-500 text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm hover:bg-olive-400 transition-colors inline-flex items-center gap-2 relative z-20">
                 Tell Your Story <ArrowRight size={18} />
               </Link>
            </div>
          </motion.div>

          <div className="relative w-full aspect-[12/6] rounded-[2rem] overflow-hidden border border-[#E4E4E4] shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-olive-950 via-transparent to-transparent z-10 pointer-events-none opacity-40" />
            <SafeImage
              src="/images/video-production-dubai-hero.webp"
              fallbackSrc="/hero.webp"
              alt="Video production camera setup on commercial set"
              title="Video Production Services Dubai"
              width={1200}
              height={600}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#F0F0F0] border-t border-[#E4E4E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-black uppercase mb-6 text-[#182012]">Production Capabilities</h2>
            <p className="text-brand-white-70 text-lg max-w-3xl">We provide complete, end-to-end video services — handling concept development, filming, and post-production under one roof.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="bg-white border border-[#E4E4E4] p-8 sm:p-10 rounded-3xl hover:border-olive-500/30 transition-all shadow-sm hover:shadow-md">
              <CheckCircle2 className="text-olive-500 mb-6" size={32} />
              <h3 className="font-display font-bold text-xl uppercase mb-4 text-[#182012]">Brand Films</h3>
              <p className="text-brand-white-70 text-sm leading-relaxed">Cinematic, documentary-style films that tell the story of your business, your mission, and your values.</p>
            </div>
            <div className="bg-white border border-[#E4E4E4] p-8 sm:p-10 rounded-3xl hover:border-olive-500/30 transition-all shadow-sm hover:shadow-md">
              <CheckCircle2 className="text-olive-500 mb-6" size={32} />
              <h3 className="font-display font-bold text-xl uppercase mb-4 text-[#182012]">Commercial Production</h3>
              <p className="text-brand-white-70 text-sm leading-relaxed">High-end commercials designed for TV, YouTube, or social media advertising, optimized for conversions.</p>
            </div>
            <div className="bg-white border border-[#E4E4E4] p-8 sm:p-10 rounded-3xl hover:border-olive-500/30 transition-all shadow-sm hover:shadow-md">
              <CheckCircle2 className="text-olive-500 mb-6" size={32} />
              <h3 className="font-display font-bold text-xl uppercase mb-4 text-[#182012]">Corporate Videos</h3>
              <p className="text-brand-white-70 text-sm leading-relaxed">Professional internal communications, training videos, and executive interviews filmed with premium setups.</p>
            </div>
            <div className="bg-white border border-[#E4E4E4] p-8 sm:p-10 rounded-3xl hover:border-olive-500/30 transition-all shadow-sm hover:shadow-md">
              <CheckCircle2 className="text-olive-500 mb-6" size={32} />
              <h3 className="font-display font-bold text-xl uppercase mb-4 text-[#182012]">Social Media Reels</h3>
              <p className="text-brand-white-70 text-sm leading-relaxed">Short, engaging, and vertically-optimized videos designed specifically for Instagram Reels and TikTok.</p>
            </div>
            <div className="bg-white border border-[#E4E4E4] p-8 sm:p-10 rounded-3xl hover:border-olive-500/30 transition-all shadow-sm hover:shadow-md">
              <CheckCircle2 className="text-olive-500 mb-6" size={32} />
              <h3 className="font-display font-bold text-xl uppercase mb-4 text-[#182012]">Event Coverage</h3>
              <p className="text-brand-white-70 text-sm leading-relaxed">Capture the energy and scale of your corporate events, conferences, and product launches with dynamic highlight reels.</p>
            </div>
            <div className="bg-white border border-[#E4E4E4] p-8 sm:p-10 rounded-3xl hover:border-olive-500/30 transition-all shadow-sm hover:shadow-md">
              <CheckCircle2 className="text-olive-500 mb-6" size={32} />
              <h3 className="font-display font-bold text-xl uppercase mb-4 text-[#182012]">Post-Production</h3>
              <p className="text-brand-white-70 text-sm leading-relaxed">Expert video editing, color grading, sound design, and motion graphics to polish your raw footage into a masterpiece.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#F5F7F4] border-t border-[#E4E4E4]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-black uppercase mb-4 text-[#182012]">Frequently Asked Questions</h2>
            <p className="text-brand-white-70 text-lg">Everything you need to know about our video production services.</p>
          </div>
          <div className="space-y-4">
            <ServicesAccordion items={faqs.map(f => ({ title: f.q, content: f.a }))} />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-[#F5F7F4] border-t border-[#E4E4E4] text-center">
         <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <h2 className="font-display text-4xl lg:text-5xl font-black uppercase mb-6 text-[#182012] leading-tight">
              Ready To Get Started?
            </h2>
            <p className="text-brand-white-70 text-lg leading-relaxed mb-10">
              Words tell, but video sells. Let's capture your story in motion.
            </p>
            <Link to="/contact" className="bg-[#687838] hover:bg-[#515E2C] text-white px-10 py-4 rounded-xl font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg block w-fit mx-auto">
              Contact Us Today
            </Link>
         </div>
      </section>
    
      {/* Related Services */}
      <section className="py-16 border-t border-[#E4E4E4] bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h3 className="font-display text-2xl font-black uppercase mb-8 text-[#182012]">Related Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/digital-marketing/seo" className="text-olive-500 hover:text-olive-400 font-bold transition-colors">SEO Optimization &rarr;</Link>
            <Link to="/digital-marketing/smm" className="text-olive-500 hover:text-olive-400 font-bold transition-colors">Social Media Marketing &rarr;</Link>
            <Link to="/digital-marketing/branding" className="text-olive-500 hover:text-olive-400 font-bold transition-colors">Brand Strategy &rarr;</Link>
          </div>
        </div>
      </section>
      
      {/* Removed duplicate organizationSchema; Layout.tsx provides authoritative #organization */}
      <JsonLd data={serviceSchema} />
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema} />
    </div>
  );
}