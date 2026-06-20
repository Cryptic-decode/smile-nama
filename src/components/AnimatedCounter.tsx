"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

type Props = {
  value: string;
  label: string;
};

/**
 * Parses the numeric part from a stat value like "500+" or "4.9 ★"
 * and animates it counting up when scrolled into view.
 */
function parseValue(raw: string): { prefix: string; number: number; suffix: string } {
  const match = raw.match(/^([^\d]*)([\d.]+)(.*)$/);
  if (!match) return { prefix: "", number: 0, suffix: raw };
  return {
    prefix: match[1],
    number: parseFloat(match[2]),
    suffix: match[3],
  };
}

export function AnimatedCounter({ value, label }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  const { prefix, number, suffix } = parseValue(value);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1500; // ms
    const steps = 30;
    const increment = number / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(increment * step, number);
      setCount(current);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, number]);

  const displayNumber = number % 1 === 0
    ? Math.round(count)
    : count.toFixed(1);

  return (
    <div ref={ref} className="text-center">
      <p className="heading-font text-2xl font-bold text-[#2A1F1C] sm:text-3xl tabular-nums">
        {prefix}
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.3 }}
        >
          {displayNumber}
        </motion.span>
        {suffix}
      </p>
      <p className="mt-1 text-xs font-medium text-[#2A1F1C]/50 uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
}
