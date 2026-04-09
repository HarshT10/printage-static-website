import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const LABELS: Record<string, string> = {
  services: "Services",
  portfolio: "Portfolio",
  about: "About",
  contact: "Contact",
  equipment: "Equipment",
  estimate: "Get Estimate",
};

const Breadcrumbs = () => {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  return (
    <nav
      aria-label="breadcrumb"
      className="flex items-center gap-2 text-[9px] font-headline font-bold uppercase tracking-[0.15em] mb-8"
    >
      <Link to="/" className="text-on-surface/30 hover:text-primary transition-colors duration-200">
        Home
      </Link>
      {segments.map((seg, i) => {
        const path = "/" + segments.slice(0, i + 1).join("/");
        const isLast = i === segments.length - 1;
        return (
          <span key={path} className="flex items-center gap-2">
            <ChevronRight className="w-3 h-3 text-on-surface/15 shrink-0" />
            {isLast ? (
              <span className="text-primary">{LABELS[seg] ?? seg}</span>
            ) : (
              <Link to={path} className="text-on-surface/30 hover:text-primary transition-colors duration-200">
                {LABELS[seg] ?? seg}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
