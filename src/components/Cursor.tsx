import { useEffect, useRef, useState } from "react";

const Cursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const posRef = useRef({ x: -200, y: -200 });
  const ringPosRef = useRef({ x: -200, y: -200 });
  const hoveredRef = useRef(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setMounted(true);
    document.body.classList.add("cursor-none");

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const onOver = (e: MouseEvent) => {
      const isHovered = !!(e.target as HTMLElement).closest(
        "a, button, [role='button'], input, textarea, select, label"
      );
      hoveredRef.current = isHovered;
      setHovered(isHovered);
    };

    let rafId: number;
    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${posRef.current.x - 3}px, ${posRef.current.y - 3}px)`;
      }
      if (ringRef.current) {
        ringPosRef.current.x += (posRef.current.x - ringPosRef.current.x) * 0.13;
        ringPosRef.current.y += (posRef.current.y - ringPosRef.current.y) * 0.13;
        const size = hoveredRef.current ? 44 : 28;
        const half = size / 2;
        ringRef.current.style.transform = `translate(${ringPosRef.current.x - half}px, ${ringPosRef.current.y - half}px)`;
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(rafId);
      document.body.classList.remove("cursor-none");
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-primary rounded-full pointer-events-none z-[9999]"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9998] border transition-[border-color,background-color] duration-200 ${
          hovered ? "border-primary/50 bg-primary/8" : "border-on-surface/20 bg-transparent"
        }`}
        style={{ width: "28px", height: "28px", willChange: "transform" }}
      />
    </>
  );
};

export default Cursor;
