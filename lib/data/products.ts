export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  condition: "Like new" | "Excellent" | "Good" | "Fair";
  distanceKm: number;
  badge: "Nearby" | "Verified" | "Available soon" | "Excellent condition";
}

const CATEGORIES = [
  "Stroller",
  "High Chair",
  "Baby Monitor",
  "Crib",
  "Car Seat",
  "Baby Bike",
  "Bassinet",
  "Play Mat",
  "Baby Carrier",
  "Bouncer",
] as const;

const BADGES = [
  "Nearby",
  "Verified",
  "Available soon",
  "Excellent condition",
] as const;

const CONDITIONS = ["Like new", "Excellent", "Good", "Fair"] as const;

export const products: Product[] = CATEGORIES.flatMap((category, categoryIndex) =>
  Array.from({ length: 4 }, (_, variantIndex) => {
    const index = categoryIndex * 4 + variantIndex;
    return {
      id: `product-${index + 1}`,
      name: category,
      category,
      price: 30 + index * 15,
      condition: CONDITIONS[index % CONDITIONS.length],
      distanceKm: Number((0.5 + (index % 10) * 0.8).toFixed(1)),
      badge: BADGES[index % BADGES.length],
    };
  })
);
