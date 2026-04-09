const ITEMS = [
  "CMYK Master Calibration",
  "Heidelberg Certified",
  "40 Years Excellence",
  "ISO 9001:2015",
  "12,000+ Projects",
  "Pantone® Partner",
  "Digital · Offset · Large Format",
  "Master Pressmen On-Site",
  "99% On-Time Delivery",
  "FSC Certified Stock",
  "Carbon Offset Shipping",
];

const Marquee = () => (
  <div className="bg-on-surface overflow-hidden py-3.5 border-y border-surface/5 select-none">
    <div
      className="flex whitespace-nowrap"
      style={{ animation: "marquee 38s linear infinite" }}
    >
      {[...ITEMS, ...ITEMS].map((item, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-5 mx-5 text-surface/30 font-headline font-bold uppercase tracking-[0.2em] text-[10px]"
        >
          <span className="w-1 h-1 bg-primary rounded-full shrink-0 inline-block" />
          {item}
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
