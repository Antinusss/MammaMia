import { describe, expect, it } from "vitest";
import { aiConversations } from "./ai-conversations";

describe("aiConversations", () => {
  it("contains exactly 10 conversations", () => {
    expect(aiConversations).toHaveLength(10);
  });

  it("has a question and reply for every conversation", () => {
    for (const conversation of aiConversations) {
      expect(conversation.question.length).toBeGreaterThan(0);
      expect(conversation.reply.length).toBeGreaterThan(0);
    }
  });

  it("includes the PRD homepage question verbatim", () => {
    expect(
      aiConversations.some((c) => c.question === "My baby doesn't sleep.")
    ).toBe(true);
  });
});
