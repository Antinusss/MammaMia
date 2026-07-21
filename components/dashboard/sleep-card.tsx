import { Moon } from "lucide-react";

export function SleepCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <Moon className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">Sleep</h2>
      <p className="mt-2 text-lg font-semibold text-charcoal">
        13.5 hrs / day average
      </p>
      <p className="text-charcoal/70">On track for Emma&apos;s age.</p>
    </div>
  );
}
