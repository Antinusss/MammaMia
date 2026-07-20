"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { useCountUp } from "@/lib/hooks/use-count-up";

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  formatter?: (value: number) => string;
}

export function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  formatter,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const value = useCountUp({ target, start: inView });
  const display = formatter ? formatter(value) : value.toLocaleString("en-US");

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
