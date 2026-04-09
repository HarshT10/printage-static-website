import { Link } from "react-router-dom";
import { ArrowRight, Printer, Layers, Type, Zap, Shield, Package, Palette } from "lucide-react";
import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const SERVICES = [
  {
    icon: Layers,
    number: "01",
    title: "Offset Printing",
    tag: "Master Level Production",
    desc: "The gold standard for high-volume quality. Our Heidelberg presses deliver unmatched colour consistency across millions of impressions. Every job is managed by a certified Master Pressman from plate to delivery.",
    specs: [
      { label: "Sheet Size", value: "Up to B1 (700 × 1000mm)" },
      { label: "Colour", value: "Up to 8-colour CMYK + PMS" },
      { label: "Min. Run", value: "500 units" },
      { label: "Turnaround", value: "7–14 business days" },
    ],
    best: ["Magazines", "Catalogues", "Bulk Packaging", "Annual Reports"],
  },
  {
    icon: Printer,
    number: "02",
    title: "Digital Press",
    tag: "Short-Run Specialist",
    desc: "HP Indigo technology delivers offset-comparable quality without minimum run requirements. Ideal for variable data, personalised campaigns, and fast-turnaround bespoke editorial work.",
    specs: [
      { label: "Sheet Size", value: "Up to SRA3 (450 × 320mm)" },
      { label: "Colour", value: "7-colour extended gamut" },
      { label: "Min. Run", value: "1 unit" },
      { label: "Turnaround", value: "3–5 business days" },
    ],
    best: ["Short Runs", "Variable Data", "Proofing", "Personalised Mailers"],
  },
  {
    icon: Type,
    number: "03",
    title: "Large Format",
    tag: "Scale Without Compromise",
    desc: "From building wraps to exhibition graphics, our UV-curable large-format printers produce razor-sharp output at any scale. We print on rigid substrates, fabric, vinyl, and specialty materials.",
    specs: [
      { label: "Max Width", value: "3200mm roll media" },
      { label: "Resolution", value: "Up to 1200 DPI" },
      { label: "Media", value: "Fabric, Vinyl, Foamex, Dibond" },
      { label: "Finish", value: "UV-resistant, weatherproof" },
    ],
    best: ["Signage", "Exhibition Stands", "Building Wraps", "Gallery Prints"],
  },
];

const FINISHES = [
  { icon: Zap, name: "Spot UV", desc: "High-gloss coating on select areas for dramatic contrast against matte stock." },
  { icon: Shield, name: "Soft-Touch Laminate", desc: "Velvet-feel matte coating with tactile premium quality and scratch resistance." },
  { icon: Package, name: "Foil Blocking", desc: "Metallic and holographic foil stamps hot-pressed into stock for luxury impact." },
  { icon: Palette, name: "Pantone Matching", desc: "Exact brand colour reproduction across all press technologies and stock types." },
];

const Services = () => (
  <PageTransition>
    <SEO
      title="Services"
      description="Offset printing, digital press, and large format — Printage Press offers the full spectrum of high-end print services with Master Pressmen on every job."
    />
    <section className="pt-28.75 pb-28 px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <Breadcrumbs />

        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">What We Do</p>
              <h1 className="font-headline text-6xl font-black tracking-tighter uppercase leading-tight mb-4">Our Services</h1>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                Three press technologies. One standard of excellence. Every method backed by 40 years of editorial craftsmanship.
              </p>
            </div>
            <span className="font-headline text-primary font-bold text-[7rem] leading-none opacity-[0.07] select-none">01</span>
          </div>
        </ScrollReveal>

        <div className="space-y-px">
          {SERVICES.map((svc, i) => (
            <ScrollReveal key={svc.title} delay={i * 0.08}>
              <div className="bg-surface-container-low hover:bg-surface-container-high transition-colors duration-300 grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-1 bg-on-surface flex items-center justify-center py-6 px-4">
                  <span className="font-headline font-black text-primary text-sm select-none opacity-60">{svc.number}</span>
                </div>
                <div className="lg:col-span-5 p-10 border-r border-on-surface/8">
                  <div className="flex items-center gap-3 mb-6">
                    <svc.icon className="w-6 h-6 text-primary" />
                    <span className="text-primary font-headline font-bold text-[9px] uppercase tracking-[0.2em]">{svc.tag}</span>
                  </div>
                  <h2 className="font-headline text-3xl font-bold uppercase tracking-tight mb-4">{svc.title}</h2>
                  <p className="text-on-surface-variant leading-relaxed text-sm mb-8">{svc.desc}</p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-primary font-headline font-bold uppercase tracking-[0.15em] text-[10px] border-b border-primary/30 pb-1 hover:border-primary transition-colors group/link"
                  >
                    Get a Quote
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <div className="lg:col-span-3 p-10 border-r border-on-surface/8">
                  <p className="font-headline font-bold text-[9px] uppercase tracking-[0.2em] text-on-surface/40 mb-6">Specifications</p>
                  <div className="space-y-4">
                    {svc.specs.map((sp) => (
                      <div key={sp.label} className="flex justify-between items-baseline gap-4">
                        <span className="text-on-surface/40 text-xs font-sans shrink-0">{sp.label}</span>
                        <span className="text-on-surface text-xs font-headline font-bold text-right">{sp.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-3 p-10">
                  <p className="font-headline font-bold text-[9px] uppercase tracking-[0.2em] text-on-surface/40 mb-6">Best For</p>
                  <ul className="space-y-2.5">
                    {svc.best.map((b) => (
                      <li key={b} className="flex items-center gap-2.5 text-xs font-headline font-bold uppercase tracking-wider">
                        <span className="w-1 h-1 bg-primary shrink-0" />{b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Finishes */}
        <div className="mt-24">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
              <div>
                <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">Post-Press</p>
                <h2 className="font-headline text-4xl font-black tracking-tighter uppercase leading-tight">Finishing Options</h2>
              </div>
              <span className="font-headline text-primary font-bold text-[7rem] leading-none opacity-[0.07] select-none">02</span>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-on-surface/8">
            {FINISHES.map((f, i) => (
              <ScrollReveal key={f.name} delay={i * 0.08}>
                <div className="bg-surface-container-low p-8 group hover:bg-on-surface transition-colors duration-300 h-full">
                  <div className="w-10 h-10 flex items-center justify-center border border-primary/20 group-hover:bg-primary group-hover:border-primary transition-all duration-300 mb-6">
                    <f.icon className="w-4 h-4 text-primary group-hover:text-on-primary transition-colors duration-300" />
                  </div>
                  <h3 className="font-headline font-bold uppercase text-sm tracking-tight mb-2 group-hover:text-surface transition-colors">{f.name}</h3>
                  <p className="text-on-surface-variant group-hover:text-surface/60 text-xs leading-relaxed transition-colors">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Equipment link + CTA */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-on-surface/10">
          <ScrollReveal>
            <div className="bg-surface-container-low p-10 group hover:bg-surface-container-high transition-colors duration-300 h-full">
              <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">The Press Room</p>
              <h3 className="font-headline text-2xl font-bold uppercase tracking-tight mb-3">See Our Equipment</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                Six world-class machines — Heidelberg, HP Indigo, Canon Arizona, and more. Full specs and capabilities.
              </p>
              <Link
                to="/services/equipment"
                className="inline-flex items-center gap-2 text-primary font-headline font-bold uppercase tracking-[0.15em] text-[10px] border-b border-primary/30 pb-1 hover:border-primary transition-colors group/link"
              >
                View Equipment
                <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="bg-on-surface p-10 relative overflow-hidden h-full">
              <div className="absolute top-0 left-0 w-full h-0.75 bg-primary" />
              <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">Ready to Start?</p>
              <h3 className="font-headline text-2xl font-bold uppercase tracking-tight mb-3 text-surface">Talk to a Pressman Today.</h3>
              <p className="text-surface/50 text-sm leading-relaxed mb-6">
                Not sure which press is right for your job? We'll advise — no commitment required.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-primary hover:bg-primary-container text-on-primary px-8 py-3 font-headline font-bold uppercase tracking-[0.15em] text-xs transition-colors duration-200 group"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  </PageTransition>
);

export default Services;
