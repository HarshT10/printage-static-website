import ScrollReveal from "./ScrollReveal";

const LOGOS = [
  { name: "MERIDIAN", cls: "font-black tracking-tighter text-lg" },
  { name: "ALTURA", cls: "font-light tracking-[0.5em] text-sm" },
  { name: "AXIS MEDIA", cls: "font-bold tracking-widest text-xs" },
  { name: "LUMINOS", cls: "font-black italic text-lg" },
  { name: "HERALD CO.", cls: "font-bold tracking-[0.3em] text-[11px]" },
  { name: "FORSA GROUP", cls: "font-thin tracking-[0.25em] text-sm" },
];

const ClientLogos = () => (
  <div className="py-14 px-8 bg-surface border-b border-on-surface/8">
    <div className="max-w-7xl mx-auto">
      <ScrollReveal>
        <p className="text-on-surface/20 font-headline font-bold text-[9px] uppercase tracking-[0.3em] text-center mb-10">
          Trusted by leading publishers &amp; brands
        </p>
      </ScrollReveal>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center">
        {LOGOS.map((logo, i) => (
          <ScrollReveal key={logo.name} delay={i * 0.07} className="flex items-center justify-center py-2 group">
            <span className={`font-headline text-on-surface/20 group-hover:text-on-surface/60 transition-colors duration-300 ${logo.cls}`}>
              {logo.name}
            </span>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </div>
);

export default ClientLogos;
