import React from "react";
import { motion } from "motion/react";

interface Props {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}

const ScrollReveal = ({ children, delay = 0, className = "", direction = "up" }: Props) => (
  <motion.div
    initial={{
      opacity: 0,
      y: direction === "up" ? 28 : 0,
      x: direction === "left" ? -28 : direction === "right" ? 28 : 0,
    }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default ScrollReveal;
