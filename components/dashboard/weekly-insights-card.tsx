import { TrendingUp } from "lucide-react";
import { demoUser } from "@/lib/data/user";
import { milestones } from "@/lib/data/milestones";

const insight =
  milestones.find((m) => m.ageMonths >= demoUser.child.ageMonths) ?? milestones[0];

export function WeeklyInsightsCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <TrendingUp className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">Weekly insights</h2>
      <p className="mt-2 text-charcoal">{insight.description}</p>
    </div>
  );
}
