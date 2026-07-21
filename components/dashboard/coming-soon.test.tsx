import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Baby } from "lucide-react";
import { ComingSoon } from "./coming-soon";

describe("ComingSoon", () => {
  it("renders the given title, a coming-soon message, and a link back to Home", () => {
    render(<ComingSoon title="My Child" icon={Baby} />);
    expect(screen.getByRole("heading", { name: "My Child" })).toBeInTheDocument();
    expect(screen.getByText("This section is coming soon.")).toBeInTheDocument();
    const backLink = screen.getByRole("link", { name: "Back to Home" });
    expect(backLink).toHaveAttribute("href", "/dashboard");
  });
});
