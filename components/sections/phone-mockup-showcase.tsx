"use client";

import { AnimatePresence, motion } from "framer-motion";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Section } from "@/components/ui/section";
import { useCycleIndex } from "@/lib/hooks/use-cycle-index";
import { cn } from "@/lib/utils";

const SCREENS = [
  { label: "Dashboard", title: "Good morning, Emily.", subtitle: "Emma is 8 months old today." },
  { label: "Timeline", title: "Emma's Journey", subtitle: "6 months: first solid food" },
  { label: "Marketplace", title: "Stroller near you — €120", subtitle: "1.2 km away · Nearby" },
  { label: "AI Companion", title: "“My baby doesn’t sleep.”", subtitle: "Mamma Mia! is typing…" },
  { label: "Sell Flow", title: "Estimated value: €420", subtitle: "Demand nearby: High" },
];

export function PhoneMockupShowcase() {
  const [activeIndex, setActiveIndex] = useCycleIndex(SCREENS.length, 3000);
  const active = SCREENS[activeIndex];

  return (
    <Section className="flex flex-col items-center">
      <h2 className="text-3xl font-semibold text-charcoal">See it in action</h2>
      <div className="mt-10">
        <PhoneFrame>
          <AnimatePresence initial={false}>
            <motion.div
              key={active.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex h-full flex-col justify-center gap-2 p-6"
            >
              <p className="text-lg font-semibold text-charcoal">{active.title}</p>
              <p className="text-sm text-charcoal/70">{active.subtitle}</p>
            </motion.div>
          </AnimatePresence>
        </PhoneFrame>
      </div>
      <div className="mt-6 flex gap-2">
        {SCREENS.map((screen, index) => (
          <button
            key={screen.label}
            aria-label={`Show ${screen.label} screen`}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-colors",
              index === activeIndex ? "bg-forest" : "bg-soft-beige"
            )}
          />
        ))}
      </div>
    </Section>
  );
}
