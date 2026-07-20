import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Section } from "@/components/ui/section";

const METRICS = [
  { label: "Money saved", target: 1850000, prefix: "€", suffix: "+" },
  { label: "CO₂ avoided", target: 340, suffix: "t" },
  { label: "Products reused", target: 18200, suffix: "+" },
  { label: "Families helped", target: 6400, suffix: "+" },
];

export function ImpactCounters() {
  return (
    <Section className="bg-forest rounded-3xl text-warm-white">
      <h2 className="text-3xl font-semibold">Impact</h2>
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((metric) => (
          <div key={metric.label}>
            <p className="text-4xl font-semibold">
              <AnimatedCounter target={metric.target} prefix={metric.prefix} suffix={metric.suffix} />
            </p>
            <p className="mt-2 text-warm-white/80">{metric.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
