import { products } from "./products";

export interface Notification {
  id: string;
  type: "readyFor" | "nearbyInterest" | "timeToSell" | "priceChange";
  message: string;
  timestamp: string;
}

const TEMPLATES: Array<Notification["type"]> = [
  "readyFor",
  "nearbyInterest",
  "timeToSell",
  "priceChange",
];

export const notifications: Notification[] = Array.from({ length: 15 }, (_, index) => {
  const type = TEMPLATES[index % TEMPLATES.length];
  const product = products[index % products.length];
  const categoryName = product.category.toLowerCase();
  const message =
    type === "readyFor"
      ? `Emma is ready for a ${categoryName}.`
      : type === "nearbyInterest"
        ? `Parents nearby are looking for a ${categoryName}.`
        : type === "timeToSell"
          ? `Time to sell your ${categoryName}.`
          : `Price increased for ${categoryName} listings near you.`;

  return {
    id: `notification-${index + 1}`,
    type,
    message,
    timestamp: `2026-07-${String((index % 20) + 1).padStart(2, "0")}T09:00:00.000Z`,
  };
});
