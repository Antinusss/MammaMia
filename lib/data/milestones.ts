export interface Milestone {
  id: string;
  ageMonths: number;
  category: "Milestone" | "Growth" | "Vaccine" | "Activity" | "Product";
  title: string;
  description: string;
}

const CATEGORIES: Milestone["category"][] = [
  "Milestone",
  "Growth",
  "Vaccine",
  "Activity",
  "Product",
];

const TITLES: Record<Milestone["category"], string> = {
  Milestone: "New milestone reached",
  Growth: "Growth check-in",
  Vaccine: "Vaccination due",
  Activity: "Recommended activity",
  Product: "Product recommendation",
};

export const milestones: Milestone[] = Array.from({ length: 50 }, (_, index) => {
  const category = CATEGORIES[index % CATEGORIES.length];
  const ageMonths = Math.round((index / 49) * 36);
  const title = TITLES[category];
  return {
    id: `milestone-${index + 1}`,
    ageMonths,
    category,
    title,
    description: `${title} around month ${ageMonths}.`,
  };
});
