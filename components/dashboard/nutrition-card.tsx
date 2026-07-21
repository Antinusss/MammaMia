import { Apple } from "lucide-react";

export function NutritionCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <Apple className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">Nutrition</h2>
      <p className="mt-2 text-lg font-semibold text-charcoal">
        3 solid meals/day
      </p>
      <p className="text-charcoal/70">Introducing new textures this week.</p>
    </div>
  );
}
