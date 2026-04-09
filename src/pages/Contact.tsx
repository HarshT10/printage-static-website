import { useState } from "react";
import { MapPin, Phone, Clock, ArrowRight, ChevronDown, Upload, CheckCircle } from "lucide-react";
import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";

const CONTACT_DETAILS = [
  { icon: MapPin, label: "Headquarters", lines: ["1200 Industrial Way, Suite 400", "Press District, NY 10012"] },
  { icon: Phone, label: "Phone", lines: ["+1 (212) 555-0198"] },
  { icon: Clock, label: "Hours", lines: ["Mon – Fri: 8:00 AM – 6:00 PM", "Sat: 10:00 AM – 2:00 PM"] },
];

const PROJECT_TYPES = [
  "Editorial / Magazine",
  "Industrial Packaging",
  "Large Format / Signage",
  "Bespoke Branding",
];

const FAQS = [
  { q: "What's the minimum print run for offset?", a: "Offset becomes cost-effective from around 500 units. For smaller runs, our digital press delivers comparable quality without the setup overhead." },
  { q: "How long does production take?", a: "Digital jobs typically ship in 3–5 business days. Offset runs depend on quantity — most complete within 7–14 days. Rush scheduling is available on request." },
  { q: "Do you handle file preparation?", a: "Yes. Our prepress team reviews every file for resolution, colour profiles, bleed, and trim before any job hits the press. We'll flag and fix issues before they cost you." },
  { q: "Can I get a physical proof before full production?", a: "Absolutely — and we recommend it for colour-critical work. A physical proof is included on all offset jobs and available as an add-on for digital." },
  { q: "Do you ship internationally?", a: "We ship to over 40 countries via tracked freight. Contact us for a delivery estimate based on your region and order volume." },
];

const inputBase =
  "w-full bg-transparent border-b border-on-surface/20 focus:border-primary outline-none py-3 font-sans text-sm text-on-surface placeholder:text-on-surface/30 transition-colors duration-200";
const labelBase =
  "block font-headline font-bold uppercase text-[9px] tracking-[0.2em] text-on-surface/40 mb-2";

const FaqItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-on-surface/10 last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="font-headline font-bold text-sm uppercase tracking-wide group-hover:text-primary transition-colors duration-200">
          {q}
        </span>
        <ChevronDown className={`w-4 h-4 text-primary shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="pb-5 text-on-surface-variant text-sm leading-relaxed">{a}</p>}
    </div>
  );
};

interface FormValues {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
  file: File | null;
}

const Contact = () => {
  const [values, setValues] = useState<FormValues>({
    name: "", email: "", company: "", projectType: PROJECT_TYPES[0], message: "", file: null,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormValues, string>> = {};
    if (!values.name.trim() || values.name.trim().length < 2) e.name = "Please enter your full name";
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "Please enter a valid email address";
    if (!values.message.trim() || values.message.trim().length < 20) e.message = "Please describe your project (min. 20 characters)";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <SEO
        title="Contact"
        description="Get in touch with Printage Press for a consultation on your next print project. Specialist advice, physical proofs, and fast turnaround."
      />
      <section className="pt-28.75 pb-28 px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-24">
            {/* Left: info */}
            <ScrollReveal className="lg:col-span-5">
              <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">Get in Touch</p>
              <h1 className="font-headline text-6xl font-black tracking-tighter uppercase leading-tight mb-6">
                Consult with <br /> the Experts
              </h1>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-14">
                Have a complex project? Our technical specialists are ready to help you select the perfect stock, finish, and binding.
              </p>
              <div className="space-y-10">
                {CONTACT_DETAILS.map(({ icon: Icon, label, lines }, i) => (
                  <ScrollReveal key={label} delay={i * 0.1}>
                    <div className="flex gap-5 items-start">
                      <div className="w-10 h-10 shrink-0 border border-primary/20 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-headline font-bold uppercase text-[10px] tracking-[0.2em] mb-2 text-on-surface/50">{label}</h4>
                        {lines.map((line) => (
                          <p key={line} className="text-on-surface-variant text-sm leading-relaxed">{line}</p>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>

            {/* Right: form */}
            <ScrollReveal className="lg:col-span-7" delay={0.1}>
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="w-16 h-16 bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                    <CheckCircle className="w-7 h-7 text-primary" />
                  </div>
                  <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">Submission Received</p>
                  <h3 className="font-headline text-3xl font-black tracking-tighter uppercase mb-4">We'll Be in Touch.</h3>
                  <p className="text-on-surface-variant leading-relaxed max-w-sm text-sm">
                    Your consultation request has been sent to our press team. A specialist will respond within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className={labelBase}>Full Name</label>
                      <input type="text" value={values.name} onChange={set("name")} className={inputBase} placeholder="John Doe" />
                      {errors.name && <p className="text-primary text-[10px] font-sans mt-1.5">{errors.name}</p>}
                    </div>
                    <div>
                      <label className={labelBase}>Email Address</label>
                      <input type="email" value={values.email} onChange={set("email")} className={inputBase} placeholder="john@example.com" />
                      {errors.email && <p className="text-primary text-[10px] font-sans mt-1.5">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className={labelBase}>Company</label>
                    <input type="text" value={values.company} onChange={set("company")} className={inputBase} placeholder="Acme Publishing Co." />
                  </div>

                  <div>
                    <label className={labelBase}>Project Type</label>
                    <div className="relative">
                      <select value={values.projectType} onChange={set("projectType")} className={`${inputBase} cursor-pointer appearance-none pr-8`}>
                        {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
                      </select>
                      <ChevronDown className="absolute right-0 bottom-3.5 w-4 h-4 text-on-surface/40 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className={labelBase}>Message</label>
                    <textarea rows={4} value={values.message} onChange={set("message")} className={`${inputBase} resize-none`} placeholder="Tell us about your project requirements…" />
                    {errors.message && <p className="text-primary text-[10px] font-sans mt-1.5">{errors.message}</p>}
                  </div>

                  {/* File upload */}
                  <div>
                    <label className={labelBase}>Project Files <span className="normal-case font-normal opacity-60">(optional — PDF, AI, EPS, PNG)</span></label>
                    <label className="flex flex-col items-center justify-center w-full h-28 border border-dashed border-on-surface/20 hover:border-primary cursor-pointer transition-colors duration-200 group">
                      <input
                        type="file"
                        accept=".pdf,.ai,.eps,.png,.jpg,.tiff,.psd"
                        className="hidden"
                        onChange={(e) => setValues((v) => ({ ...v, file: e.target.files?.[0] ?? null }))}
                      />
                      {values.file ? (
                        <div className="text-center px-4">
                          <p className="font-headline font-bold text-xs uppercase tracking-wider text-primary truncate max-w-xs">{values.file.name}</p>
                          <p className="text-on-surface/30 text-[10px] mt-1 font-sans">{(values.file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Upload className="w-5 h-5 text-on-surface/25 group-hover:text-primary mb-2 mx-auto transition-colors" />
                          <p className="text-on-surface/30 font-sans text-xs">Drop file here or <span className="text-primary">browse</span></p>
                        </div>
                      )}
                    </label>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-primary hover:bg-primary-container disabled:opacity-60 text-on-primary py-4 font-headline font-bold uppercase tracking-[0.2em] text-xs transition-colors duration-200 flex items-center justify-center gap-3 group"
                    >
                      {submitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Consultation Request
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-on-surface/30 text-xs font-sans text-center">We typically respond within one business day.</p>
                </form>
              )}
            </ScrollReveal>
          </div>

          {/* FAQ */}
          <div className="border-t border-on-surface/10 pt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <ScrollReveal className="lg:col-span-4">
                <p className="text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4">FAQ</p>
                <h2 className="font-headline text-4xl font-black tracking-tighter uppercase leading-tight">Common <br /> Questions</h2>
              </ScrollReveal>
              <ScrollReveal className="lg:col-span-8" delay={0.1}>
                {FAQS.map((faq) => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
