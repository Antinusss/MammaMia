"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Baby,
  CalendarDays,
  Heart,
  Home,
  MessageCircle,
  ShoppingBag,
  UserCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "My Child", href: "/dashboard/child", icon: Baby },
  { label: "Timeline", href: "/dashboard/timeline", icon: CalendarDays },
  { label: "Marketplace", href: "/dashboard/marketplace", icon: ShoppingBag },
  { label: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
  { label: "AI Assistant", href: "/dashboard/ai-assistant", icon: MessageCircle },
  { label: "Profile", href: "/dashboard/profile", icon: UserCircle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex h-full w-64 flex-col gap-1 border-r border-charcoal/10 bg-warm-white p-4">
      <div className="mb-6 px-2 text-lg font-semibold text-forest">Mamma Mia!</div>
      {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-forest text-warm-white"
                : "text-charcoal/70 hover:bg-soft-beige hover:text-charcoal"
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
