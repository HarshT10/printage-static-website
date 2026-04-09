import { useState } from "react";
import { Link } from "react-router-dom";
import { Printer, Layers, Type, ArrowRight, ChevronLeft } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

type PressType = "digital" | "offset" | "large-format";

const PRESS_OPTIONS: { id: PressType; icon: typeof Printer; title: string; desc: string; minQty: number }[] = [
  {
    id: "digital",
    icon: Printer,
    title: "Digital Press",
    desc: "HP Indigo · 1–999 units · Fast turnaround",
    minQty: 1,
  },
  {
    id: "offset",
    icon: Layers,
    title: "Offset Printing",
    desc: "Heidelberg · 500+ units · Highest quality",
    minQty: 500,
  },
  {
    id: "large-format",
    icon: Type,
    title: "Large Format",
    desc: "Canon Arizona · Any quantity · Up to 2.5m wide",
    minQty: 1,
  },
];

const QTY_BANDS = [
  { label: "1–99", value: 50, note: "Sample / proof run" },
  { label: "100–499", value: 250, note: "Short run" },
  { label: "500–999", value: 750, note: "Medium run" },
  { label: "1,000–4,999", value: 2500, note: "Standard run" },
  { label: "5,000+", value: 7500, note: "High volume" },
];

const SIZES = ["A5", "A4", "A3", "B2 / Tabloid"];
const FINISHES = ["None", "Soft-Touch Laminate", "Spot UV", "Foil Blocking"];

const SIZE_MULT: Record<string, number> = { A5: 0.6, A4: 1, A3: 1.75, "B2 / Tabloid": 3.2 };
const FINISH_ADD: Record<string, number> = {
  None: 0,
  "Soft-Touch Laminate": 0.09,
  "Spot UV": 0.16,
  "Foil Blocking": 0.26,
};

function calcEstimate(press: PressType, qty: number, size: string, finish: string) {
  const sm = SIZE_MULT[size] ?? 1;
  const fa = FINISH_ADD[finish] ?? 0;

  let setup = 0;
  let unitCost = 0;

  if (press === "digital") {
    setup = 45;
    unitCost = qty < 100 ? 1.35 : qty < 500 ? 0.72 : 0.48;
  } else if (press === "offset") {
    setup = 290;
    unitCost = qty < 1000 ? 0.38 : qty < 5000 ? 0.19 : 0.11;
  } else {
    setup = 65;
    unitCost = qty < 50 ? 9.2 : qty < 200 ? 5.8 : 3.6;
  }

  const base = setup + (unitCost + fa) * sm * qty;
  const min = Math.max(50, Math.round(base * 0.82));
  const max = Math.round(base * 1.2);

  const fmt = (n: number) =>
    n >= 1000 ? `£${(n / 1000).toFixed(1)}k` : `£${n.toLocaleString()}`;

  return `${fmt(min)} – ${fmt(max)}`;
}

interface State {
  press: PressType | null;
  qtyBand: number | null;
  size: string;
  finish: string;
}

const Estimate = () => {
  const [step, setStep] = useState(1);
  const [cfg, setCfg] = useState<State>({ press: null, qtyBand: null, size: "A4", finish: "None" });

  const selectedBand = QTY_BANDS[cfg.qtyBand ?? 0];
  const estimate =
    cfg.press && cfg.qtyBand !== null
      ? calcEstimate(cfg.press, selectedBand.value, cfg.size, cfg.finish)
      : null;

  const isOffsetLowQty = cfg.press === "offset" && cfg.qtyBand !== null && cfg.qtyBand < 2;

  return (
    <PageTransition>
      <SEO
        title="Get an Estimate"
        description="Use our interactive print estimator to get an instant price range for your project before speaking to a specialist."
      />
      <section className="pt-28.75 pb-28 px-8 bg-surface min-h-screen">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs />

          {/* Header */}
          <div className="mb-14">
            <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">
              Instant Pricing
            </p>
            <h1 className="font-headline text-5xl font-black tracking-tighter uppercase leading-tight mb-4">
              Get an Estimate
            </h1>
            <p className="text-on-surface-variant leading-relaxed">
              Answer three quick questions for an instant ballpark price. No commitment — a specialist will follow up with a precise quote.
            </p>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-14">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 flex items-center justify-center font-headline font-bold text-[10px] transition-all duration-300 ${
                    s < step
                      ? "bg-primary text-on-primary"
                      : s === step
                      ? "bg-on-surface text-surface"
                      : "bg-surface-container-high text-on-surface/30"
                  }`}
                >
                  {s}
                </div>
                {s < 4 && <div className={`w-12 h-0.5 transition-colors duration-300 ${s < step ? "bg-primary" : "bg-on-surface/10"}`} />}
              </div>
            ))}
            <span className="ml-2 text-[10px] font-headline font-bold uppercase tracking-[0.15em] text-on-surface/40">
              {step === 1 ? "Press Type" : step === 2 ? "Quantity" : step === 3 ? "Size & Finish" : "Your Estimate"}
            </span>
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <div>
              <p className="font-headline font-bold uppercase text-[10px] tracking-[0.2em] text-on-surface/40 mb-6">
                What press do you need?
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-on-surface/10">
                {PRESS_OPTIONS.map(({ id, icon: Icon, title, desc }) => (
                  <button
                    key={id}
                    onClick={() => { setCfg((c) => ({ ...c, press: id, qtyBand: null })); setStep(2); }}
                    className="bg-surface-container-lowest p-8 text-left group hover:bg-on-surface transition-colors duration-300 flex flex-col gap-4"
                  >
                    <div className="w-10 h-10 border border-primary/20 group-hover:bg-primary group-hover:border-primary flex items-center justify-center transition-all duration-300">
                      <Icon className="w-4 h-4 text-primary group-hover:text-on-primary transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="font-headline font-bold uppercase tracking-tight text-sm mb-1 group-hover:text-surface transition-colors">
                        {title}
                      </h3>
                      <p className="text-on-surface/40 group-hover:text-surface/40 text-xs font-sans transition-colors">
                        {desc}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary mt-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div>
              <p className="font-headline font-bold uppercase text-[10px] tracking-[0.2em] text-on-surface/40 mb-6">
                How many units?
              </p>
              <div className="space-y-px bg-on-surface/10">
                {QTY_BANDS.map((band, i) => {
                  const tooLow = cfg.press === "offset" && i < 2;
                  return (
                    <button
                      key={band.label}
                      disabled={tooLow}
                      onClick={() => { setCfg((c) => ({ ...c, qtyBand: i })); setStep(3); }}
                      className={`w-full flex items-center justify-between px-8 py-5 text-left transition-colors duration-200 ${
                        tooLow
                          ? "bg-surface-container-lowest opacity-30 cursor-not-allowed"
                          : "bg-surface-container-lowest hover:bg-on-surface group"
                      }`}
                    >
                      <div>
                        <span className="font-headline font-bold text-sm uppercase tracking-tight group-hover:text-surface transition-colors">
                          {band.label}
                        </span>
                        <span className="ml-4 text-on-surface/30 font-sans text-xs group-hover:text-surface/30 transition-colors">
                          {tooLow ? "Minimum 500 for offset" : band.note}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                    </button>
                  );
                })}
              </div>
              <button onClick={() => setStep(1)} className="mt-6 flex items-center gap-2 text-on-surface/40 hover:text-primary font-headline font-bold uppercase text-[10px] tracking-[0.15em] transition-colors">
                <ChevronLeft className="w-3.5 h-3.5" /> Back
              </button>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-10">
              <div>
                <p className="font-headline font-bold uppercase text-[10px] tracking-[0.2em] text-on-surface/40 mb-4">
                  Print size
                </p>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setCfg((c) => ({ ...c, size: s }))}
                      className={`px-5 py-2.5 font-headline font-bold text-[10px] uppercase tracking-[0.2em] border transition-colors duration-200 ${
                        cfg.size === s
                          ? "bg-primary text-on-primary border-primary"
                          : "border-on-surface/20 text-on-surface/60 hover:border-primary hover:text-primary"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-headline font-bold uppercase text-[10px] tracking-[0.2em] text-on-surface/40 mb-4">
                  Finish
                </p>
                <div className="flex flex-wrap gap-2">
                  {FINISHES.map((f) => (
                    <button
                      key={f}
                      onClick={() => setCfg((c) => ({ ...c, finish: f }))}
                      className={`px-5 py-2.5 font-headline font-bold text-[10px] uppercase tracking-[0.2em] border transition-colors duration-200 ${
                        cfg.finish === f
                          ? "bg-primary text-on-primary border-primary"
                          : "border-on-surface/20 text-on-surface/60 hover:border-primary hover:text-primary"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setStep(4)}
                  className="bg-primary hover:bg-primary-container text-on-primary px-10 py-4 font-headline font-bold uppercase tracking-[0.15em] text-xs transition-colors duration-200 flex items-center gap-3 group"
                >
                  Calculate Estimate
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button onClick={() => setStep(2)} className="flex items-center gap-2 text-on-surface/40 hover:text-primary font-headline font-bold uppercase text-[10px] tracking-[0.15em] transition-colors">
                  <ChevronLeft className="w-3.5 h-3.5" /> Back
                </button>
              </div>
            </div>
          )}

          {/* Step 4 — Result */}
          {step === 4 && (
            <div>
              <div className="bg-on-surface p-12 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-0.75 bg-primary" />
                <p className="text-surface/30 font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-6">
                  {PRESS_OPTIONS.find((p) => p.id === cfg.press)?.title} ·{" "}
                  {selectedBand?.label} units · {cfg.size} · {cfg.finish}
                </p>
                <p className="text-surface/50 font-sans text-sm mb-3">Estimated price range</p>
                <p className="font-headline font-black text-5xl md:text-6xl text-primary tracking-tighter leading-none mb-6">
                  {isOffsetLowQty ? "Not recommended" : estimate}
                </p>
                {isOffsetLowQty ? (
                  <p className="text-surface/40 text-sm font-sans">
                    Offset printing requires a minimum run of 500 units. Consider our Digital Press for smaller quantities.
                  </p>
                ) : (
                  <p className="text-surface/40 text-sm font-sans max-w-lg">
                    This is a ballpark estimate based on typical jobs. Final pricing depends on stock choice, binding, and delivery requirements.
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-primary hover:bg-primary-container text-on-primary px-10 py-4 font-headline font-bold uppercase tracking-[0.15em] text-xs transition-colors duration-200 flex items-center justify-center gap-3 group"
                >
                  Get an Exact Quote
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button
                  onClick={() => { setStep(1); setCfg({ press: null, qtyBand: null, size: "A4", finish: "None" }); }}
                  className="border border-on-surface/20 hover:border-primary text-on-surface/60 hover:text-primary px-10 py-4 font-headline font-bold uppercase tracking-[0.15em] text-xs transition-all duration-200"
                >
                  Start Over
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};

export default Estimate;
