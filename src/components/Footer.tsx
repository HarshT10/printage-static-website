import { Link } from "react-router-dom";
import { Mail, Share2 } from "lucide-react";
import logo from "../assets/printage-logo.png";

const Footer = () => (
  <footer className="bg-on-surface w-full">
    {/* Top accent */}
    <div className="h-[2px] w-full bg-primary/60" />

    <div className="max-w-7xl mx-auto px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
      <div className="space-y-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Printage Logo" className="h-14" />
        </Link>
        {/* <span className="text-xl font-headline font-black tracking-tighter text-surface">
          Printage
        </span> */}
        <p className="text-surface/50 font-sans text-sm leading-relaxed max-w-xs">
          Setting the standard in precision editorial printing since 1984.
          Industrial capability, artisanal care.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col space-y-3">
          <p className="text-primary font-headline text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
            Company
          </p>
          {[
            { label: "About Us", to: "/about" },
            { label: "Portfolio", to: "/portfolio" },
          ].map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="text-surface/50 font-sans text-sm hover:text-surface transition-colors duration-200"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col space-y-3">
          <p className="text-primary font-headline text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
            Support
          </p>
          <Link
            to="/contact"
            className="text-surface/50 font-sans text-sm hover:text-surface transition-colors duration-200"
          >
            Contact
          </Link>
          <a
            href="#"
            className="text-surface/50 font-sans text-sm hover:text-surface transition-colors duration-200"
          >
            Shipping Info
          </a>
        </div>
      </div>

      <div className="space-y-4 flex flex-col items-start md:items-end">
        <div className="flex gap-3">
          <button className="w-9 h-9 flex items-center justify-center border border-surface/10 hover:border-primary hover:text-primary text-surface/30 transition-all duration-200">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center border border-surface/10 hover:border-primary hover:text-primary text-surface/30 transition-all duration-200">
            <Mail className="w-4 h-4" />
          </button>
        </div>
        <p className="text-surface/30 font-sans text-xs md:text-right">
          © 2026 Printage.
          <br />
          Precision Editorial Excellence.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
