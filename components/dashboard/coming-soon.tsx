import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface ComingSoonProps {
  title: string;
  icon: LucideIcon;
}

export function ComingSoon({ title, icon: Icon }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-soft-beige py-24 text-center">
      <Icon className="h-10 w-10 text-forest" />
      <h1 className="text-2xl font-semibold text-charcoal">{title}</h1>
      <p className="text-charcoal/70">This section is coming soon.</p>
      <Link
        href="/dashboard"
        className="text-sm font-medium text-forest underline-offset-4 hover:underline"
      >
        Back to Home
      </Link>
    </div>
  );
}
