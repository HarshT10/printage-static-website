import { ArrowRight } from "lucide-react";
import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";
import Eyebrow from "../components/ui/Eyebrow";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/Button";

const CATEGORIES = ["All", "Editorial", "Packaging", "Branding", "Technical"];

const GRID_PROJECTS = [
  { title: "Brand Identity", cat: "Branding", seed: "brand" },
  { title: "Art Gallery Catalog", cat: "Editorial", seed: "art" },
  { title: "Industrial Manual", cat: "Technical", seed: "tech" },
];

const Portfolio = () => (
  <PageTransition>
    <SEO
      title="Portfolio"
      description="Browse Printage Press's portfolio — editorial magazines, luxury packaging, brand identities, and large-format gallery work."
    />
    <section className="pt-28.75 pb-28 px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <Breadcrumbs />

        <ScrollReveal>
          <SectionHeader
            eyebrow="Showcase"
            heading="The Gallery"
            description="A curated selection of our most challenging and rewarding editorial and industrial print projects."
            watermark="02"
            level={1}
            className="mb-14"
          />
        </ScrollReveal>

        {/* Category filter */}
        <ScrollReveal>
          <div className="flex flex-wrap gap-2 mb-12">
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat}
                className={`px-4 py-1.5 font-headline font-bold text-[10px] uppercase tracking-[0.2em] border transition-colors duration-200 ${
                  i === 0
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-transparent text-on-surface/50 border-on-surface/15 hover:border-on-surface/40 hover:text-on-surface"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

          {/* Featured */}
          <ScrollReveal className="md:col-span-8">
            <div className="group relative overflow-hidden bg-surface-container-low aspect-video shadow-ambient">
              <img
                src="https://picsum.photos/seed/editorial/1200/800"
                alt="Editorial Magazine"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-on-surface/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <Eyebrow className="text-primary">Editorial</Eyebrow>
                <h3 className="text-surface font-headline text-3xl font-bold uppercase mb-3">The Modernist Quarterly</h3>
                <p className="text-surface/60 text-sm mb-5 max-w-sm">High-gloss spot UV finish on 300gsm recycled silk stock.</p>
                <button className="flex items-center gap-2 text-surface font-headline font-bold uppercase tracking-[0.15em] text-[10px] border-b border-surface/30 pb-1 hover:border-surface transition-colors">
                  View Case Study <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 font-headline font-bold text-[9px] uppercase tracking-[0.2em]">
                Featured
              </div>
            </div>
          </ScrollReveal>

          {/* Side */}
          <ScrollReveal className="md:col-span-4" delay={0.1}>
            <div className="group relative overflow-hidden bg-surface-container-low aspect-square shadow-ambient">
              <img
                src="https://picsum.photos/seed/packaging/800/800"
                alt="Packaging Design"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-on-surface/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 p-7 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <Eyebrow>Packaging</Eyebrow>
                <h3 className="text-surface font-headline text-xl font-bold uppercase">Luxe Cosmetic Box</h3>
              </div>
            </div>
          </ScrollReveal>

          {GRID_PROJECTS.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1} className="md:col-span-4">
              <div className="group relative overflow-hidden bg-surface-container-low aspect-square shadow-ambient">
                <img
                  src={`https://picsum.photos/seed/${item.seed}/800/800`}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-on-surface/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 p-7 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <Eyebrow>{item.cat}</Eyebrow>
                  <h3 className="text-surface font-headline text-xl font-bold uppercase">{item.title}</h3>
                </div>
              </div>
            </ScrollReveal>
          ))}

          <div className="md:col-span-12 pt-10 text-center">
            <ScrollReveal>
              <Button variant="primary" className="bg-on-surface hover:bg-primary">Load More Projects</Button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  </PageTransition>
);

export default Portfolio;
