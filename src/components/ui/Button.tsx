import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type Variant = "primary" | "outline" | "outline-inverse" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  href?: string;         // external link → <a>
  to?: string;           // internal link → <Link>
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

const BASE =
  "inline-flex items-center justify-center gap-3 font-headline font-bold uppercase tracking-[0.15em] transition-colors duration-200";

const SIZES: Record<Size, string> = {
  sm: "px-6 py-2.5 text-[9px]",
  md: "px-10 py-4 text-xs",
  lg: "px-12 py-5 text-xs",
};

const VARIANTS: Record<Variant, string> = {
  primary:          "bg-primary hover:bg-primary-container text-on-primary disabled:opacity-60",
  outline:          "border border-on-surface/20 hover:border-primary hover:text-primary text-on-surface",
  "outline-inverse":"border border-surface/20 hover:border-surface/50 text-surface",
  ghost:            "text-primary border-b border-primary/30 pb-1 hover:border-primary",
};

export default function Button({
  variant = "primary",
  size = "md",
  arrow,
  loading,
  fullWidth,
  href,
  to,
  onClick,
  type = "button",
  disabled,
  className = "",
  children,
}: ButtonProps) {
  const cls = `${BASE} ${SIZES[size]} ${VARIANTS[variant]}${fullWidth ? " w-full" : ""} ${className}`.trim();

  const inner = (
    <>
      {loading ? (
        <span className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
      ) : null}
      {children}
      {arrow && !loading && (
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      )}
    </>
  );

  if (to) return <Link to={to} className={`group ${cls}`}>{inner}</Link>;
  if (href) return <a href={href} className={`group ${cls}`} target="_blank" rel="noopener noreferrer">{inner}</a>;
  return (
    <button type={type} disabled={disabled || loading} onClick={onClick} className={`group ${cls}`}>
      {inner}
    </button>
  );
}
