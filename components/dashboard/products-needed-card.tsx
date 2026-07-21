import { ShoppingBag } from "lucide-react";
import { products } from "@/lib/data/products";

const upcomingProducts = [products[0], products[4], products[8]];

export function ProductsNeededCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <ShoppingBag className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">
        Products you&apos;ll need soon
      </h2>
      <ul className="mt-2 space-y-1">
        {upcomingProducts.map((product) => (
          <li key={product.id} className="text-charcoal">
            {product.name} — €{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
