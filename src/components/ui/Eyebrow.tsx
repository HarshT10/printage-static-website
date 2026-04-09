interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export default function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p className={`text-primary font-headline font-bold text-[10px] uppercase tracking-[0.25em] mb-4 ${className}`}>
      {children}
    </p>
  );
}
