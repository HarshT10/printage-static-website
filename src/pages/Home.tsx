import { Link } from "react-router-dom";
import {
  ArrowRight,
  Printer,
  Layers,
  Type,
  Settings2,
  FileText,
  MessageSquare,
  CheckCircle,
  Truck,
} from "lucide-react";
import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";
import Marquee from "../components/Marquee";
import ClientLogos from "../components/ClientLogos";
import SEO from "../components/SEO";

const STATS = [
  { value: "40+", label: "Years of Excellence" },
  { value: "12k", label: "Projects Delivered" },
  { value: "6", label: "Heidelberg Presses" },
  { value: "99%", label: "On-Time Delivery" },
];

const SERVICES = [
  {
    icon: Printer,
    title: "Digital Press",
    desc: "Short-run, high-precision prints with variable data capabilities. Ideal for targeted marketing and bespoke editorial projects.",
    features: ["Quick Turnaround", "Variable Data", "Custom Finishes"],
    featured: false,
  },
  {
    icon: Layers,
    title: "Offset Printing",
    desc: "The gold standard for high-volume quality. Our Heidelberg presses deliver unmatched colour consistency across millions of impressions.",
    badge: "Master Level Production",
    note: "Best for: Magazines, Catalogues, Bulk Packaging.",
    featured: true,
  },
  {
    icon: Type,
    title: "Large Format",
    desc: "Scale your brand with massive precision. From building wraps to high-resolution gallery exhibits.",
    features: ["UV Resistant", "Fabric & Vinyl", "1200 DPI Max"],
    featured: false,
  },
];

const PROCESS = [
  {
    icon: FileText,
    step: "01",
    title: "Submit Brief",
    desc: "Share your specs, quantity, and deadline. We handle everything from file prep to stock selection.",
  },
  {
    icon: MessageSquare,
    step: "02",
    title: "Consultation",
    desc: "A dedicated pressman reviews your project and advises on the ideal press, finish, and binding method.",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "Proof & Approve",
    desc: "Receive a physical or digital proof. No production begins until you're completely satisfied.",
  },
  {
    icon: Truck,
    step: "04",
    title: "Production & Ship",
    desc: "Your job runs on our presses with real-time quality control. Tracked delivery to your door.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Printage delivered 50,000 copies of our quarterly magazine on time, with colour consistency that made our design team weep with joy.",
    name: "Sarah K.",
    role: "Creative Director, Meridian Publishing",
  },
  {
    quote:
      "We've used five printers over the years. Printage is the only one that treats every single job — large or small — like it matters.",
    name: "James R.",
    role: "Brand Manager, Altura Cosmetics",
  },
  {
    quote:
      "The technical consultation alone is worth it. They caught a colour profile issue that would have cost us a full reprint.",
    name: "Dana M.",
    role: "Production Lead, Axiom Agency",
  },
];

const Home = () => (
  <PageTransition>
    <SEO
      title="Printage"
      description="Printage Press — high-end editorial and industrial printing since 1984. Digital, offset, and large format with Master Pressmen on every job."
    />

    {/* Hero */}
    <section className="relative min-h-[92vh] flex items-center px-8 overflow-hidden bg-surface pt-[75px]">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 z-10">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 border border-primary/20 bg-surface-container-low text-primary text-[10px] font-bold uppercase tracking-[0.25em]">
              <Settings2 className="w-3 h-3" />
              Est. 1984 &mdash; Precision Excellence
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <h1 className="font-headline text-6xl md:text-8xl font-black leading-[0.88] tracking-tighter text-on-surface mb-8">
              Precision{" "}
              <span className="text-precision-gradient">Printing</span>,
              <br />
              Delivered.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.16}>
            <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed mb-10">
              The Master Pressman's touch for modern brands. High-end editorial
              quality meets industrial-scale speed and reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-primary hover:bg-primary-container text-on-primary px-10 py-4 font-headline font-bold uppercase tracking-[0.15em] text-xs transition-colors duration-200 flex items-center justify-center gap-3 group"
              >
                Start Your Order
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/estimate"
                className="bg-transparent border border-on-surface/20 hover:border-primary hover:text-primary text-on-surface px-10 py-4 font-headline font-bold uppercase tracking-[0.15em] text-xs transition-all duration-200 flex items-center justify-center"
              >
                Get Estimate
              </Link>
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-5 relative">
          <ScrollReveal delay={0.22} direction="right">
            <div className="aspect-4/5 relative bg-surface-container-low overflow-hidden group shadow-ambient">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoSOegqNid-MNYa1n_X-vjiXO4yn4aOm7uXp6KlGnNbrzdQdN2yUtVnPUBy8WuEq0r6ye1egtadJavruKG7N_-FF1epPVQCoY39V4LGfBRdKPpkYzOrqk2sQnRbjOoVp9OoOscSmcIgcr3gzTPUMl5YZfHGV1rX0iyN4cX7I_FL-QaLoqvpqvJ43BjEYP4fHjGkbmM8JAqfxIYljWnFCXNETLhYnbX9ochB_4zCp7OP1OkZ107a_AW17iiVZMwYYAvIrjjU6qSo4ma"
                alt="Industrial Precision"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-on-surface/85 backdrop-blur-md">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <p className="font-headline font-bold text-[10px] uppercase tracking-[0.2em] text-surface">
                    Live Production
                  </p>
                </div>
                <p className="text-[11px] text-surface/50 font-sans">
                  Printage Press X-1200 &bull; CMYK Calibration Active
                </p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/20 pointer-events-none" />
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Stats strip */}
    <div className="bg-on-surface border-y border-surface/5">
      <div className="max-w-7xl mx-auto px-8 py-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-surface/10">
        {STATS.map((s, i) => (
          <ScrollReveal
            key={s.value}
            delay={i * 0.07}
            className="flex flex-col items-center py-2"
          >
            <span className="font-headline font-black text-3xl text-primary leading-none">
              {s.value}
            </span>
            <span className="text-surface/40 font-sans text-[10px] uppercase tracking-[0.2em] mt-1">
              {s.label}
            </span>
          </ScrollReveal>
        ))}
      </div>
    </div>

    {/* Marquee */}
    <Marquee />

    {/* Client logos */}
    <ClientLogos />

    {/* Services */}
    <section id="services" className="py-28 px-8 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">
                What We Do
              </p>
              <h2 className="font-headline text-5xl font-black tracking-tighter uppercase leading-tight mb-4">
                Our Services
              </h2>
              <p className="text-on-surface-variant leading-relaxed">
                Cutting-edge offset and digital technology to provide the most
                precise reproduction available in the industry today.
              </p>
            </div>
            <span className="font-headline text-primary font-bold text-[7rem] leading-none opacity-[0.07] select-none">
              01
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-on-surface/10">
          {SERVICES.map((svc, i) =>
            svc.featured ? (
              <ScrollReveal key={svc.title} delay={i * 0.1} className="flex">
                <div className="bg-on-surface p-10 flex flex-col relative overflow-hidden w-full">
                  <div className="absolute top-0 left-0 w-full h-0.75 bg-primary" />
                  <svc.icon className="w-9 h-9 text-primary mb-8" />
                  <h3 className="font-headline text-2xl font-bold uppercase mb-4 text-surface">
                    {svc.title}
                  </h3>
                  <p className="text-surface/60 mb-8 leading-relaxed text-sm">
                    {svc.desc}
                  </p>
                  <div className="mt-auto pt-6 border-t border-surface/10 space-y-3">
                    <span className="inline-block bg-primary/20 text-primary font-headline font-bold text-[9px] uppercase tracking-[0.2em] px-3 py-1">
                      {svc.badge}
                    </span>
                    <p className="text-surface/40 text-xs font-sans">
                      {svc.note}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ) : (
              <ScrollReveal key={svc.title} delay={i * 0.1} className="flex">
                <div className="bg-surface-container-lowest p-10 group hover:bg-on-surface transition-colors duration-500 flex flex-col w-full">
                  <svc.icon className="w-9 h-9 text-primary mb-8 transition-colors" />
                  <h3 className="font-headline text-2xl font-bold uppercase mb-4 group-hover:text-surface transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-on-surface-variant group-hover:text-surface/60 mb-8 leading-relaxed text-sm transition-colors">
                    {svc.desc}
                  </p>
                  <ul className="mt-auto space-y-2.5">
                    {svc.features?.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-xs font-headline font-bold uppercase tracking-wider group-hover:text-surface transition-colors"
                      >
                        <span className="w-1 h-1 bg-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ),
          )}
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="py-28 px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">
                How It Works
              </p>
              <h2 className="font-headline text-5xl font-black tracking-tighter uppercase leading-tight">
                From Brief <br /> to Press
              </h2>
            </div>
            <span className="font-headline text-primary font-bold text-[7rem] leading-none opacity-[0.07] select-none">
              02
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-on-surface/8">
          {PROCESS.map((p, i) => (
            <ScrollReveal key={p.step} delay={i * 0.1}>
              <div className="bg-surface p-8 group relative h-full">
                <span className="font-headline font-black text-[4rem] leading-none text-on-surface/4 select-none absolute top-6 right-6">
                  {p.step}
                </span>
                <div className="w-11 h-11 flex items-center justify-center border border-primary/20 group-hover:bg-primary group-hover:border-primary transition-all duration-300 mb-8">
                  <p.icon className="w-5 h-5 text-primary group-hover:text-on-primary transition-colors duration-300" />
                </div>
                <h3 className="font-headline text-lg font-bold uppercase tracking-tight mb-3">
                  {p.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-24 px-8 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-12 text-center">
            Client Voices
          </p>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-on-surface/10">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <div className="bg-surface-container-lowest p-10 h-full flex flex-col">
                <p className="text-primary font-headline font-black text-4xl leading-none mb-6 select-none">
                  "
                </p>
                <p className="text-on-surface leading-relaxed mb-8 text-sm grow">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3 pt-6 border-t border-on-surface/8">
                  <div className="w-8 h-8 bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-headline font-black text-xs text-primary">
                      {t.name[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-headline font-bold text-xs uppercase tracking-wider">
                      {t.name}
                    </p>
                    <p className="text-on-surface/40 text-[10px] font-sans mt-0.5">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <ScrollReveal>
      <section className="py-24 px-8 bg-on-surface">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">
              Ready to Print?
            </p>
            <h2 className="font-headline text-4xl md:text-5xl font-black tracking-tighter uppercase text-surface leading-tight">
              Let's Build Something <br className="hidden md:block" />{" "}
              Exceptional.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              to="/contact"
              className="bg-primary hover:bg-primary-container text-on-primary px-10 py-4 font-headline font-bold uppercase tracking-[0.15em] text-xs transition-colors duration-200 flex items-center justify-center gap-3 group"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/estimate"
              className="border border-surface/20 hover:border-surface/50 text-surface px-10 py-4 font-headline font-bold uppercase tracking-[0.15em] text-xs transition-all duration-200 flex items-center justify-center"
            >
              Estimate Price
            </Link>
          </div>
        </div>
      </section>
    </ScrollReveal>
  </PageTransition>
);

export default Home;
