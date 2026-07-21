import { describe, expect, it } from "vitest";
import { demoUser, nextAppointment } from "./user";

describe("demoUser", () => {
  it("matches the PRD demo user", () => {
    expect(demoUser).toEqual({
      name: "Emily Johnson",
      age: 32,
      city: "London",
      child: { name: "Emma", ageMonths: 8 },
    });
  });
});

describe("nextAppointment", () => {
  it("has a title, date, and location", () => {
    expect(nextAppointment.title).toBeTruthy();
    expect(nextAppointment.date).toBeTruthy();
    expect(nextAppointment.location).toBeTruthy();
  });
});
