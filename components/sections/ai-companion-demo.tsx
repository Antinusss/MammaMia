"use client";

import { Section } from "@/components/ui/section";
import { useChatDemoPhase } from "@/lib/hooks/use-chat-demo-phase";

const AI_REPLY =
  "Totally normal around 8 months — this is a common sleep regression. I can walk you through a few gentle routines that tend to help, based on what's worked for families at Emma's stage.";

export function AiCompanionDemo() {
  const phase = useChatDemoPhase(1000, 1600);

  return (
    <Section>
      <h2 className="text-3xl font-semibold text-charcoal">AI Companion</h2>
      <div className="mt-8 max-w-lg space-y-4 rounded-2xl bg-soft-beige p-8">
        <div className="ml-auto max-w-xs rounded-2xl rounded-br-sm bg-forest px-4 py-3 text-warm-white">
          My baby doesn&apos;t sleep.
        </div>
        {phase === "typing" && (
          <div className="max-w-xs rounded-2xl rounded-bl-sm bg-warm-white px-4 py-3 text-charcoal/60">
            Mamma Mia! is typing…
          </div>
        )}
        {phase === "reply" && (
          <div className="max-w-sm rounded-2xl rounded-bl-sm bg-warm-white px-4 py-3 text-charcoal">
            {AI_REPLY}
          </div>
        )}
      </div>
    </Section>
  );
}
