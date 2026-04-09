import type { LucideIcon } from "lucide-react";

type Size = "sm" | "md" | "lg";

interface IconBoxProps {
  icon: LucideIcon;
  size?: Size;
  className?: string;
}

const SIZES: Record<Size, { box: string; icon: string }> = {
  sm: { box: "w-9 h-9",  icon: "w-4 h-4" },
  md: { box: "w-10 h-10", icon: "w-4 h-4" },
  lg: { box: "w-12 h-12", icon: "w-5 h-5" },
};

export default function IconBox({ icon: Icon, size = "md", className = "" }: IconBoxProps) {
  const { box, icon } = SIZES[size];
  return (
    <div
      className={`${box} flex items-center justify-center border border-primary/20 group-hover:bg-primary group-hover:border-primary transition-all duration-300 ${className}`}
    >
      <Icon className={`${icon} text-primary group-hover:text-on-primary transition-colors duration-300`} />
    </div>
  );
}
