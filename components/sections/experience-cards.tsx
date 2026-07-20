import { BookOpen, CalendarCheck, ShoppingBag, Recycle } from "lucide-react";
import { Section } from "@/components/ui/section";

const CARDS = [
  { icon: BookOpen, title: "Learn", tagline: "Weekly personalized guidance." },
  { icon: CalendarCheck, title: "Prepare", tagline: "Know exactly what comes next." },
  { icon: ShoppingBag, title: "Buy smarter", tagline: "Discover what's actually worth buying." },
  { icon: Recycle, title: "Pass it on", tagline: "Sell or rent products when your child outgrows them." },
];

export function ExperienceCards() {
  return (
    <Section>
      <h2 className="text-3xl font-semibold text-charcoal">The Experience</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map(({ icon: Icon, title, tagline }) => (
          <div key={title} className="rounded-2xl bg-soft-beige p-8 shadow-sm">
            <Icon className="h-8 w-8 text-forest" />
            <h3 className="mt-4 text-xl font-medium text-charcoal">{title}</h3>
            <p className="mt-2 text-charcoal/80">{tagline}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
