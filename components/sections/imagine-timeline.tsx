"use client";

import { useState } from "react";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

interface Stage {
  label: string;
  development: string;
  milestone: string;
  products: string;
  decisions: string;
}

const STAGES: Stage[] = [
  {
    label: "Pregnancy",
    development: "Preparing for arrival",
    milestone: "Nursery ready",
    products: "Crib, car seat",
    decisions: "Choose a pediatrician",
  },
  {
    label: "0 months",
    development: "Newborn reflexes",
    milestone: "First smile",
    products: "Bassinet, swaddles",
    decisions: "Feeding routine",
  },
  {
    label: "6 months",
    development: "Sitting up, babbling",
    milestone: "First solid food",
    products: "High chair, baby monitor",
    decisions: "Start solids?",
  },
  {
    label: "1 year",
    development: "First steps",
    milestone: "First words",
    products: "Walker, toddler bed",
    decisions: "Childcare options",
  },
  {
    label: "2 years",
    development: "Running, climbing",
    milestone: "Potty training starts",
    products: "Balance bike, booster seat",
    decisions: "Preschool timing",
  },
  {
    label: "3 years",
    development: "Independent play",
    milestone: "Full sentences",
    products: "Bicycle, backpack",
    decisions: "School readiness",
  },
];

export function ImagineTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = STAGES[activeIndex];

  return (
    <Section>
      <h2 className="text-3xl font-semibold text-charcoal">Imagine if...</h2>
      <div role="tablist" className="mt-8 flex flex-wrap gap-2">
        {STAGES.map((stage, index) => (
          <button
            key={stage.label}
            role="tab"
            aria-selected={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              index === activeIndex
                ? "bg-forest text-warm-white"
                : "bg-soft-beige text-charcoal/70 hover:bg-soft-beige/80"
            )}
          >
            {stage.label}
          </button>
        ))}
      </div>
      <dl className="mt-8 grid gap-6 rounded-2xl bg-soft-beige p-8 md:grid-cols-4">
        <div>
          <dt className="text-sm font-medium text-charcoal/60">Development</dt>
          <dd className="mt-1 text-charcoal">{active.development}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-charcoal/60">Milestone</dt>
          <dd className="mt-1 text-charcoal">{active.milestone}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-charcoal/60">Recommended products</dt>
          <dd className="mt-1 text-charcoal">{active.products}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-charcoal/60">Decisions to make</dt>
          <dd className="mt-1 text-charcoal">{active.decisions}</dd>
        </div>
      </dl>
    </Section>
  );
}
