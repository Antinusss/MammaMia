import { Recycle } from "lucide-react";
import { products } from "@/lib/data/products";

const productsToSell = [products[12], products[16], products[20]];

export function ProductsToSellCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <Recycle className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">
        Products to sell soon
      </h2>
      <ul className="mt-2 space-y-1">
        {productsToSell.map((product) => (
          <li key={product.id} className="text-charcoal">
            {product.name} — €{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
