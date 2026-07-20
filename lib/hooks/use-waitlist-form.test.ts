import { describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useWaitlistForm } from "./use-waitlist-form";

describe("useWaitlistForm", () => {
  it("starts idle with an empty email", () => {
    const { result } = renderHook(() => useWaitlistForm());
    expect(result.current.email).toBe("");
    expect(result.current.status).toBe("idle");
  });

  it("sets status to error on an invalid email", () => {
    const { result } = renderHook(() => useWaitlistForm());
    act(() => result.current.setEmail("not-an-email"));
    act(() => result.current.submit());
    expect(result.current.status).toBe("error");
  });

  it("sets status to success on a valid email", () => {
    const { result } = renderHook(() => useWaitlistForm());
    act(() => result.current.setEmail("emily@example.com"));
    act(() => result.current.submit());
    expect(result.current.status).toBe("success");
  });

  it("reset clears email and status back to idle", () => {
    const { result } = renderHook(() => useWaitlistForm());
    act(() => result.current.setEmail("emily@example.com"));
    act(() => result.current.submit());
    act(() => result.current.reset());
    expect(result.current.email).toBe("");
    expect(result.current.status).toBe("idle");
  });
});
