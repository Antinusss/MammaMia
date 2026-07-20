import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Section } from "@/components/ui/section";

export function ProblemStats() {
  return (
    <Section className="bg-soft-beige rounded-3xl">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="rounded-2xl bg-warm-white p-8 shadow-sm">
          <p className="text-4xl font-semibold text-forest">
            <AnimatedCounter target={2800} prefix="€" suffix="+" />
          </p>
          <p className="mt-4 text-charcoal/80">
            Parents spend thousands on products used for only a few months.
          </p>
        </div>
        <div className="rounded-2xl bg-warm-white p-8 shadow-sm">
          <p className="text-4xl font-semibold text-forest">
            <AnimatedCounter target={70} suffix="%" />
          </p>
          <p className="mt-4 text-charcoal/80">
            Thousands of perfectly usable baby products sit unused in garages.
          </p>
        </div>
        <div className="rounded-2xl bg-warm-white p-8 shadow-sm">
          <p className="text-4xl font-semibold text-forest">0</p>
          <p className="mt-4 text-charcoal/80">Every family starts from zero.</p>
        </div>
      </div>
    </Section>
  );
}
