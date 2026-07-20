import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useCycleIndex } from "./use-cycle-index";

describe("useCycleIndex", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts at index 0", () => {
    const { result } = renderHook(() => useCycleIndex(5, 1000));
    expect(result.current[0]).toBe(0);
  });

  it("advances to the next index after the interval elapses", () => {
    const { result } = renderHook(() => useCycleIndex(5, 1000));
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current[0]).toBe(1);
  });

  it("wraps back to 0 after the last index", () => {
    const { result } = renderHook(() => useCycleIndex(3, 1000));
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(result.current[0]).toBe(0);
  });

  it("allows manual override via the setter", () => {
    const { result } = renderHook(() => useCycleIndex(5, 1000));
    act(() => {
      result.current[1](3);
    });
    expect(result.current[0]).toBe(3);
  });
});
