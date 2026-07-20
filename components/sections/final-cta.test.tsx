import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FinalCta } from "./final-cta";

describe("FinalCta", () => {
  it("shows an error when submitting an invalid email", async () => {
    const user = userEvent.setup();
    render(<FinalCta />);
    await user.type(screen.getByLabelText("Email address"), "not-an-email");
    await user.click(screen.getByRole("button", { name: "Join the waitlist" }));
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
  });

  it("shows a success message when submitting a valid email", async () => {
    const user = userEvent.setup();
    render(<FinalCta />);
    await user.type(screen.getByLabelText("Email address"), "emily@example.com");
    await user.click(screen.getByRole("button", { name: "Join the waitlist" }));
    expect(screen.getByText("You're on the list! We'll be in touch soon.")).toBeInTheDocument();
  });
});
