import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useCountUp } from "./use-count-up";

describe("useCountUp", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("stays at 0 when start is false", () => {
    const { result } = renderHook(() => useCountUp({ target: 100, start: false }));
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current).toBe(0);
  });

  it("counts up to target when start is true", () => {
    const { result } = renderHook(() =>
      useCountUp({ target: 100, start: true, durationMs: 300, steps: 3 })
    );
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current).toBe(100);
  });

  it("reaches an intermediate value partway through", () => {
    const { result } = renderHook(() =>
      useCountUp({ target: 90, start: true, durationMs: 300, steps: 3 })
    );
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current).toBe(30);
  });
});
