import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";

const PRODUCTS = [
  { name: "Stroller", price: "€120", badge: "Nearby" },
  { name: "High Chair", price: "€45", badge: "Verified" },
  { name: "Baby Monitor", price: "€60", badge: "Available soon" },
  { name: "Crib", price: "€90", badge: "Excellent condition" },
];

export function MarketplacePreview() {
  return (
    <Section>
      <h2 className="text-3xl font-semibold text-charcoal">Marketplace Preview</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((product) => (
          <div key={product.name} className="rounded-2xl bg-soft-beige p-6 shadow-sm">
            <Badge className="bg-forest text-warm-white">{product.badge}</Badge>
            <h3 className="mt-4 text-lg font-medium text-charcoal">{product.name}</h3>
            <p className="mt-1 text-charcoal/70">{product.price}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
