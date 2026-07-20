import { useEffect, useState } from "react";

interface UseCountUpOptions {
  target: number;
  start: boolean;
  durationMs?: number;
  steps?: number;
}

export function useCountUp({
  target,
  start,
  durationMs = 1500,
  steps = 30,
}: UseCountUpOptions): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    setValue(0);
    let currentStep = 0;
    const stepMs = durationMs / steps;

    const intervalId = setInterval(() => {
      currentStep += 1;
      const progress = Math.min(currentStep / steps, 1);
      setValue(Math.round(target * progress));
      if (currentStep >= steps) {
        clearInterval(intervalId);
      }
    }, stepMs);

    return () => clearInterval(intervalId);
  }, [start, target, durationMs, steps]);

  return value;
}
