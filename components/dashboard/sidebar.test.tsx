import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Sidebar } from "./sidebar";

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
}));

describe("Sidebar", () => {
  it("renders all seven nav items with correct hrefs", () => {
    render(<Sidebar />);
    const expected: Array<[string, string]> = [
      ["Home", "/dashboard"],
      ["My Child", "/dashboard/child"],
      ["Timeline", "/dashboard/timeline"],
      ["Marketplace", "/dashboard/marketplace"],
      ["Wishlist", "/dashboard/wishlist"],
      ["AI Assistant", "/dashboard/ai-assistant"],
      ["Profile", "/dashboard/profile"],
    ];
    for (const [label, href] of expected) {
      const link = screen.getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
    }
  });

  it("marks the current route as active", () => {
    render(<Sidebar />);
    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink.className).toContain("bg-forest");
  });
});
