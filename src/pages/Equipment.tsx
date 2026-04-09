import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";
import Eyebrow from "../components/ui/Eyebrow";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/Button";

const EQUIPMENT = [
  {
    model: "Heidelberg Speedmaster XL 106",
    type: "Offset Press",
    highlight: true,
    desc: "Our flagship press. 8-colour with inline coating, printing at 18,000 sheets per hour with Anicolor 2 short-inking for faster makeready and less waste.",
    specs: [
      { label: "Colours", value: "Up to 8 (CMYK + 4 special)" },
      { label: "Max Format", value: "750 × 1060mm (B1)" },
      { label: "Speed", value: "18,000 sh/hr" },
      { label: "Coating", value: "Aqueous / UV / Dispersion" },
      { label: "Plates", value: "CtP direct — Prinect workflow" },
    ],
  },
  {
    model: "HP Indigo 7900",
    type: "Digital Press",
    desc: "ElectroInk technology delivers offset-comparable colour on virtually any substrate. Ideal for short runs, variable data, and personalised campaigns.",
    specs: [
      { label: "Colour", value: "7-colour (CMYK + White + Clear + Metallic)" },
      { label: "Resolution", value: "812 × 812 dpi" },
      { label: "Speed", value: "3,600 A4/hr" },
      { label: "Max Format", value: "350 × 480mm" },
      { label: "Substrates", value: "Paper, board, synthetics, labels" },
    ],
  },
  {
    model: "Canon Arizona 6170 XTS",
    type: "Large Format UV Flatbed",
    desc: "UV-curable wide-format printing on rigid and flexible media up to 2.5m. Sharp, weather-resistant output for indoor and outdoor applications.",
    specs: [
      { label: "Max Width", value: "2540mm (roll) / 2500mm (rigid)" },
      { label: "Resolution", value: "Up to 1200 dpi" },
      { label: "Inks", value: "UV-curable CMYK + White + Varnish" },
      { label: "Media", value: "Board, vinyl, fabric, glass, foamex" },
      { label: "Speed", value: "113 m²/hr (production mode)" },
    ],
  },
  {
    model: "Horizon BQ-470",
    type: "Perfect Binder",
    desc: "High-speed perfect binding for softcover books and catalogues. Auto-milling, gluing, and cover pressing in one continuous line.",
    specs: [
      { label: "Speed", value: "1,100 books/hr" },
      { label: "Book Height", value: "100–297mm" },
      { label: "Spine Width", value: "1–60mm" },
      { label: "Glue", value: "PUR / EVA hot-melt" },
      { label: "Cover", value: "0.06–0.5mm thickness" },
    ],
  },
  {
    model: "Polar 115 X",
    type: "High-Speed Guillotine",
    desc: "Precision cutting to ±0.1mm tolerances. Programmable for complex multi-cut sequences with full safety and ergonomic air-table support.",
    specs: [
      { label: "Cut Width", value: "Up to 1150mm" },
      { label: "Tolerance", value: "±0.1mm" },
      { label: "Stack Height", value: "120mm" },
      { label: "Speed", value: "15 cuts/min" },
      { label: "Programs", value: "86-job memory, touchscreen" },
    ],
  },
  {
    model: "GBC LaminePro 65",
    type: "Laminator",
    desc: "Hot and cold lamination across the full sheet width. Handles matt, gloss, soft-touch, and anti-scratch films from single-sheet to production run volumes.",
    specs: [
      { label: "Max Width", value: "650mm" },
      { label: "Speed", value: "25m/min" },
      { label: "Films", value: "Matt, Gloss, Soft-Touch, Anti-Scratch" },
      { label: "Film Thickness", value: "75–250 micron" },
      { label: "Mode", value: "Hot / Cold / Encapsulation" },
    ],
  },
];

const Equipment = () => (
  <PageTransition>
    <SEO
      title="Our Equipment"
      description="Printage Press operates Heidelberg Speedmaster, HP Indigo, and Canon Arizona equipment — the world's leading print technology."
    />
    <section className="pt-28.75 pb-28 px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <Breadcrumbs />

        <ScrollReveal>
          <SectionHeader
            eyebrow="The Press Room"
            heading="Our Equipment"
            description="Six world-class machines. Every print technology you'll ever need, under one roof — operated by Master Pressmen with decades of experience."
            watermark="06"
            level={1}
            className="mb-20"
          />
        </ScrollReveal>

        <div className="space-y-px">
          {EQUIPMENT.map((eq, i) => (
            <ScrollReveal key={eq.model} delay={i * 0.06}>
              <div className={`grid grid-cols-1 lg:grid-cols-12 ${eq.highlight ? "bg-on-surface" : "bg-surface-container-low hover:bg-surface-container-high"} transition-colors duration-300`}>
                {/* Number badge */}
                <div className={`lg:col-span-1 flex items-center justify-center py-6 px-4 ${eq.highlight ? "bg-primary" : "bg-on-surface/5"}`}>
                  <span className={`font-headline font-black text-sm select-none ${eq.highlight ? "text-on-primary" : "text-on-surface/20"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div className="lg:col-span-5 p-8 lg:p-10 border-r border-on-surface/8">
                  <Eyebrow>{eq.type}</Eyebrow>
                  <h2 className={`font-headline text-2xl font-bold tracking-tight mb-4 ${eq.highlight ? "text-surface" : ""}`}>
                    {eq.model}
                  </h2>
                  <p className={`text-sm leading-relaxed ${eq.highlight ? "text-surface/60" : "text-on-surface-variant"}`}>
                    {eq.desc}
                  </p>
                </div>

                {/* Specs */}
                <div className="lg:col-span-6 p-8 lg:p-10">
                  <p className={`font-headline font-bold text-[9px] uppercase tracking-[0.2em] mb-6 ${eq.highlight ? "text-surface/30" : "text-on-surface/30"}`}>
                    Specifications
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3">
                    {eq.specs.map((sp) => (
                      <div key={sp.label} className="flex justify-between items-baseline gap-4 border-b border-on-surface/8 pb-3">
                        <span className={`text-[11px] font-sans shrink-0 ${eq.highlight ? "text-surface/40" : "text-on-surface/40"}`}>
                          {sp.label}
                        </span>
                        <span className={`text-xs font-headline font-bold text-right ${eq.highlight ? "text-surface" : ""}`}>
                          {sp.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal className="mt-20">
          <div className="bg-surface-container-low p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <Eyebrow>Ready to Run?</Eyebrow>
              <h3 className="font-headline text-3xl font-black tracking-tighter uppercase">
                Put Our Presses to Work.
              </h3>
            </div>
            <Button to="/contact" arrow className="shrink-0">Get a Quote</Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </PageTransition>
);

export default Equipment;
