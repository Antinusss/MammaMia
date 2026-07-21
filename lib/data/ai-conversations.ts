export interface AiConversation {
  id: string;
  question: string;
  reply: string;
}

export const aiConversations: AiConversation[] = [
  {
    id: "ai-1",
    question: "My baby doesn't sleep.",
    reply:
      "Totally normal around 8 months — this is a common sleep regression. I can walk you through a few gentle routines that tend to help.",
  },
  {
    id: "ai-2",
    question: "My baby has a fever.",
    reply:
      "A mild fever is common after vaccinations or teething. Keep an eye on their temperature, offer fluids, and contact your pediatrician if it climbs above 38.5°C.",
  },
  {
    id: "ai-3",
    question: "When should I introduce solids?",
    reply:
      "Most babies are ready around 6 months. Look for signs like sitting up unassisted and showing interest in food.",
  },
  {
    id: "ai-4",
    question: "Should I buy a high chair now?",
    reply:
      "At 8 months, yes — Emma is likely ready to start solids and a high chair will make mealtimes much easier.",
  },
  {
    id: "ai-5",
    question: "How much should my baby be sleeping?",
    reply:
      "At 8 months, most babies sleep 12-15 hours total, including 2-3 daytime naps.",
  },
  {
    id: "ai-6",
    question: "When should I start potty training?",
    reply:
      "Most children show readiness between 18 months and 3 years — there's no rush, follow Emma's cues.",
  },
  {
    id: "ai-7",
    question: "Is it normal for my baby to not be crawling yet?",
    reply:
      "Yes — the range for crawling is wide, anywhere from 6 to 10 months. Some babies skip crawling entirely.",
  },
  {
    id: "ai-8",
    question: "What vaccines are due soon?",
    reply:
      "Based on Emma's age, her next scheduled vaccinations are typically due around 12 months — I'll remind you closer to the date.",
  },
  {
    id: "ai-9",
    question: "Should I sell the bassinet now?",
    reply:
      "Since Emma has outgrown it, now is a great time — demand for bassinets nearby is currently high.",
  },
  {
    id: "ai-10",
    question: "How do I childproof my home?",
    reply:
      "Start with stairs, outlets, and cabinets with cleaning supplies — I can share a full room-by-room checklist.",
  },
];
