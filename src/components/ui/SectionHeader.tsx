import Eyebrow from "./Eyebrow";

interface SectionHeaderProps {
  eyebrow?: string;
  heading: React.ReactNode;
  description?: React.ReactNode;
  watermark?: string;         // big faded number/text, e.g. "01"
  level?: 1 | 2;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  heading,
  description,
  watermark,
  level = 2,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const Tag = level === 1 ? "h1" : "h2";
  const headingSize = level === 1
    ? "font-headline text-6xl font-black tracking-tighter uppercase leading-tight mb-4"
    : "font-headline text-5xl font-black tracking-tighter uppercase leading-tight mb-4";

  return (
    <div className={`flex flex-col md:flex-row justify-between items-end gap-8 ${className}`}>
      <div className={`max-w-xl ${align === "center" ? "text-center mx-auto" : ""}`}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Tag className={headingSize}>{heading}</Tag>
        {description && (
          <p className="text-on-surface-variant leading-relaxed text-lg">{description}</p>
        )}
      </div>
      {watermark && (
        <span className="font-headline text-primary font-bold text-[7rem] leading-none opacity-[0.07] select-none shrink-0">
          {watermark}
        </span>
      )}
    </div>
  );
}
