import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { AppointmentCard } from "./appointment-card";
import { nextAppointment } from "@/lib/data/user";

describe("AppointmentCard", () => {
  it("renders the next appointment's title, date, and location", () => {
    render(<AppointmentCard />);
    expect(screen.getByText("Next doctor's appointment")).toBeInTheDocument();
    expect(screen.getByText(nextAppointment.title)).toBeInTheDocument();
    expect(screen.getByText(nextAppointment.date)).toBeInTheDocument();
    expect(screen.getByText(nextAppointment.location)).toBeInTheDocument();
  });
});
