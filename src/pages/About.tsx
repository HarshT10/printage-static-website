import { Leaf, Recycle, Droplets, History, Users, Building2 } from "lucide-react";
import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";
import Eyebrow from "../components/ui/Eyebrow";
import IconBox from "../components/ui/IconBox";

const PILLARS = [
  { icon: History, title: "1984 Heritage", desc: "Started with a single offset press and a commitment to editorial quality that hasn't wavered in four decades." },
  { icon: Users, title: "Master Team", desc: "Our pressmen average 20 years of experience in high-end reproduction. Craft isn't learned overnight." },
  { icon: Building2, title: "Advanced Tech", desc: "Operating the latest Heidelberg and HP Indigo digital presses alongside time-tested offset machinery." },
];

const SUSTAINABILITY = [
  { icon: Leaf, title: "FSC Certified Stock", desc: "All paper sourced from responsibly managed forests with full chain-of-custody documentation." },
  { icon: Droplets, title: "Veg-Based Inks", desc: "90% of our offset inks are vegetable-oil based, dramatically reducing VOC emissions on-press." },
  { icon: Recycle, title: "Zero-to-Landfill", desc: "All press waste — plates, chemistry, off-cuts — is recycled or reclaimed through certified partners." },
  { icon: Leaf, title: "Carbon Offset Shipping", desc: "Every delivery is offset through a Gold Standard certified reforestation programme." },
];

const About = () => (
  <PageTransition>
    <SEO
      title="About Us"
      description="Printage Press — founded in 1984, operating the most advanced print facility in the region. Artisanal care at industrial scale."
    />
    <section className="pt-28.75 pb-28 px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <Breadcrumbs />

        {/* Hero block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24 pb-12">
          <ScrollReveal className="lg:col-span-6">
            <Eyebrow>Our Heritage</Eyebrow>
            <h1 className="font-headline text-6xl font-black tracking-tighter uppercase leading-tight mb-8">
              The Master <br /> Pressman
            </h1>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-10">
              Founded in 1984, Printage began as a small boutique press with a single goal: to treat every print job as a work of art. Today, we operate one of the most advanced industrial facilities in the region, but our soul remains in the artisanal details.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-on-surface/10">
              {[
                { value: "40+", label: "Years of Excellence" },
                { value: "12k", label: "Projects Delivered" },
              ].map((s, i) => (
                <ScrollReveal key={s.value} delay={i * 0.1}>
                  <span className="font-headline text-5xl font-black text-primary leading-none block">{s.value}</span>
                  <p className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] text-on-surface/40 mt-1">{s.label}</p>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-6 relative" direction="right">
            <div className="aspect-square bg-surface-container-low overflow-hidden shadow-ambient">
              <img
                src="https://picsum.photos/seed/facility/1000/1000"
                alt="Our Facility"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-6 bg-primary text-on-primary p-8 max-w-70 shadow-ambient z-10">
              <p className="font-headline font-bold text-sm leading-snug italic mb-3">
                "Precision is not an act, it is a habit."
              </p>
              <div className="flex items-center gap-2">
                <span className="w-4 h-0.5 bg-on-primary/40" />
                <p className="text-xs opacity-70 font-sans">Arthur V., Founder</p>
              </div>
            </div>
            <div className="absolute -top-5 -right-5 w-32 h-32 border-2 border-primary/20 pointer-events-none" />
          </ScrollReveal>
        </div>

        {/* Pillars */}
        <div className="pt-16">
          <ScrollReveal>
            <Eyebrow className="mb-10">What Sets Us Apart</Eyebrow>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-on-surface/8">
            {PILLARS.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.1}>
                <div className="bg-surface-container-low p-10 hover:bg-surface-container-high transition-colors duration-300 group h-full">
                  <IconBox icon={p.icon} size="lg" className="mb-8" />
                  <h3 className="font-headline text-xl font-bold uppercase mb-4 tracking-tight">{p.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed text-sm">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Sustainability */}
        <div className="mt-24 pt-20 border-t border-on-surface/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <ScrollReveal className="lg:col-span-5">
              <Eyebrow>Our Responsibility</Eyebrow>
              <h2 className="font-headline text-4xl font-black tracking-tighter uppercase leading-tight mb-6">
                Printing <br /> with Purpose
              </h2>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                Since 2010 we've operated under a strict environmental management programme. Industrial capability doesn't have to mean industrial waste.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/8 border border-primary/20">
                <Leaf className="w-3.5 h-3.5 text-primary" />
                <span className="text-primary font-headline font-bold text-[9px] uppercase tracking-[0.2em]">
                  FSC · ISO 14001 · Carbon Neutral Delivery
                </span>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-on-surface/8">
              {SUSTAINABILITY.map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 0.08}>
                  <div className="bg-surface-container-low p-8 group hover:bg-surface-container-high transition-colors duration-300 h-full">
                    <IconBox icon={item.icon} size="sm" className="mb-5" />
                    <h4 className="font-headline font-bold uppercase text-sm tracking-tight mb-2">{item.title}</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </PageTransition>
);

export default About;
