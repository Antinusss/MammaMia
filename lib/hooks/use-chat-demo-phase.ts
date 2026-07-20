import { useEffect, useState } from "react";

export type ChatDemoPhase = "question" | "typing" | "reply";

export function useChatDemoPhase(typingDelayMs = 1000, replyDelayMs = 1600) {
  const [phase, setPhase] = useState<ChatDemoPhase>("question");

  useEffect(() => {
    const toTyping = setTimeout(() => setPhase("typing"), typingDelayMs);
    const toReply = setTimeout(
      () => setPhase("reply"),
      typingDelayMs + replyDelayMs
    );
    return () => {
      clearTimeout(toTyping);
      clearTimeout(toReply);
    };
  }, [typingDelayMs, replyDelayMs]);

  return phase;
}
