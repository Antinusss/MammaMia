import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useChatDemoPhase } from "./use-chat-demo-phase";

describe("useChatDemoPhase", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts in the question phase", () => {
    const { result } = renderHook(() => useChatDemoPhase(1000, 1000));
    expect(result.current).toBe("question");
  });

  it("moves to typing after typingDelayMs", () => {
    const { result } = renderHook(() => useChatDemoPhase(1000, 1000));
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current).toBe("typing");
  });

  it("moves to reply after typingDelayMs + replyDelayMs", () => {
    const { result } = renderHook(() => useChatDemoPhase(1000, 1000));
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current).toBe("reply");
  });
});
