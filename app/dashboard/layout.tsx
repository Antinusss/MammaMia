import type { ReactNode } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-warm-white">
      <Sidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
