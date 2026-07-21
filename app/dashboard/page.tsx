import { GreetingHeader } from "@/components/dashboard/greeting-header";
import { AppointmentCard } from "@/components/dashboard/appointment-card";
import { ProductsNeededCard } from "@/components/dashboard/products-needed-card";
import { ProductsToSellCard } from "@/components/dashboard/products-to-sell-card";
import { WeeklyInsightsCard } from "@/components/dashboard/weekly-insights-card";
import { SleepCard } from "@/components/dashboard/sleep-card";
import { NutritionCard } from "@/components/dashboard/nutrition-card";

export default function DashboardHomePage() {
  return (
    <div>
      <GreetingHeader />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AppointmentCard />
        <ProductsNeededCard />
        <ProductsToSellCard />
        <WeeklyInsightsCard />
        <SleepCard />
        <NutritionCard />
      </div>
    </div>
  );
}
