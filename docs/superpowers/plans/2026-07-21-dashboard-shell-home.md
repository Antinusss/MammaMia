# Dashboard Shell + Home (Phase 2a) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the dashboard sidebar shell, a functional Home page, and the full mock dataset, entered directly from the landing page — per `docs/superpowers/specs/2026-07-21-dashboard-shell-home-design.md`.

**Architecture:** `/dashboard` App Router route group with `layout.tsx` (sidebar) wrapping seven routes — Home is fully built, the other six render a shared `ComingSoon` stub. All dashboard content reads from typed, deterministic mock-data modules under `lib/data/`. The landing page's Hero CTA becomes a `Link` into `/dashboard`.

**Tech Stack:** Same as the landing page — Next.js (App Router) + TypeScript, TailwindCSS, shadcn/ui, Lucide Icons, Vitest + React Testing Library.

## Global Constraints

- No backend, no database, no real authentication — dashboard is a read-only, fully static experience (PRD "Technical Constraints").
- Reuse the existing brand palette (Tailwind tokens `warm-white`, `soft-beige`, `forest`, `charcoal`, `coral`) and Inter font already established on the landing page — no new colors/fonts introduced.
- Mock data is fully static: computed once at module load from deterministic literal seed arrays (`Array.from`/`.map`/`.flatMap` over fixed constants). No `Math.random()`, no `Date.now()`, no non-deterministic values anywhere in `lib/data/`.
- Sidebar must contain exactly these 7 items, in this order, with these exact labels: Home, My Child, Timeline, Marketplace, Wishlist, AI Assistant, Profile.
- The six non-Home dashboard routes (`/dashboard/child`, `/dashboard/timeline`, `/dashboard/marketplace`, `/dashboard/wishlist`, `/dashboard/ai-assistant`, `/dashboard/profile`) must render a shared `ComingSoon` component — never a 404, never a blank page.
- The landing page's "See how it works" CTA (`components/sections/hero.tsx`) must become a real navigable link to `/dashboard` (a Next.js `Link`, not a static `Button`/no-op).
- Every task must leave both `npm test` and `npm run build` passing.
- Per project convention, the finished dashboard must be exercised in a real browser (dev server) before being called done — this happens in the final task.

---

## File Structure

```
app/dashboard/
  layout.tsx              # sidebar shell, wraps all dashboard routes (Task 8)
  page.tsx                 # Home (Task 12)
  child/page.tsx             # stub (Task 8)
  timeline/page.tsx           # stub (Task 8)
  marketplace/page.tsx         # stub (Task 8)
  wishlist/page.tsx             # stub (Task 8)
  ai-assistant/page.tsx          # stub (Task 8)
  profile/page.tsx                # stub (Task 8)
components/dashboard/
  sidebar.tsx                      # Task 7
  sidebar.test.tsx
  coming-soon.tsx                   # Task 8
  coming-soon.test.tsx
  greeting-header.tsx                # Task 9
  greeting-header.test.tsx
  appointment-card.tsx                # Task 9
  appointment-card.test.tsx
  products-needed-card.tsx             # Task 10
  products-needed-card.test.tsx
  products-to-sell-card.tsx             # Task 10
  products-to-sell-card.test.tsx
  weekly-insights-card.tsx               # Task 11
  weekly-insights-card.test.tsx
  sleep-card.tsx                           # Task 11
  sleep-card.test.tsx
  nutrition-card.tsx                        # Task 11
  nutrition-card.test.tsx
lib/data/
  user.ts                                    # Task 1
  user.test.ts
  products.ts                                  # Task 2
  products.test.ts
  families.ts                                    # Task 3
  families.test.ts
  notifications.ts                                 # Task 4
  notifications.test.ts
  milestones.ts                                      # Task 5
  milestones.test.ts
  ai-conversations.ts                                  # Task 6
  ai-conversations.test.ts
components/sections/
  hero.tsx                                               # Modified (Task 13)
  hero.test.tsx                                            # Modified (Task 13)
```

---

### Task 1: Mock Data — Demo User

**Files:**
- Create: `lib/data/user.ts`
- Test: `lib/data/user.test.ts`

**Interfaces:**
- Produces: `demoUser: { name: string; age: number; city: string; child: { name: string; ageMonths: number } }` — consumed by `GreetingHeader` (Task 9), `WeeklyInsightsCard` (Task 11).
- Produces: `nextAppointment: { title: string; date: string; location: string }` — consumed by `AppointmentCard` (Task 9).

- [ ] **Step 1: Write the failing test**

Create `lib/data/user.test.ts`:
```ts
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
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run lib/data/user.test.ts`
Expected: FAIL — `Cannot find module './user'`.

- [ ] **Step 3: Implement the data module**

Create `lib/data/user.ts`:
```ts
export interface DemoChild {
  name: string;
  ageMonths: number;
}

export interface DemoUser {
  name: string;
  age: number;
  city: string;
  child: DemoChild;
}

export interface Appointment {
  title: string;
  date: string;
  location: string;
}

export const demoUser: DemoUser = {
  name: "Emily Johnson",
  age: 32,
  city: "London",
  child: { name: "Emma", ageMonths: 8 },
};

export const nextAppointment: Appointment = {
  title: "8-month checkup",
  date: "Thursday, July 24",
  location: "Dr. Patel — London Family Clinic",
};
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run lib/data/user.test.ts`
Expected: 2 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/data/user.ts lib/data/user.test.ts
git commit -m "feat: add demo user and next-appointment mock data"
```

---

### Task 2: Mock Data — Products (40)

**Files:**
- Create: `lib/data/products.ts`
- Test: `lib/data/products.test.ts`

**Interfaces:**
- Produces: `products: Product[]` (length 40), `Product = { id: string; name: string; category: string; price: number; condition: "Like new"|"Excellent"|"Good"|"Fair"; distanceKm: number; badge: "Nearby"|"Verified"|"Available soon"|"Excellent condition" }` — consumed by `notifications.ts` (Task 4), `ProductsNeededCard` and `ProductsToSellCard` (Task 10).

- [ ] **Step 1: Write the failing test**

Create `lib/data/products.test.ts`:
```ts
import { describe, expect, it } from "vitest";
import { products } from "./products";

const VALID_BADGES = ["Nearby", "Verified", "Available soon", "Excellent condition"];

describe("products", () => {
  it("contains exactly 40 products", () => {
    expect(products).toHaveLength(40);
  });

  it("has unique ids", () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(40);
  });

  it("only uses PRD-defined badges", () => {
    for (const product of products) {
      expect(VALID_BADGES).toContain(product.badge);
    }
  });

  it("has positive prices and distances", () => {
    for (const product of products) {
      expect(product.price).toBeGreaterThan(0);
      expect(product.distanceKm).toBeGreaterThan(0);
    }
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run lib/data/products.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement the data module**

Create `lib/data/products.ts`:
```ts
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  condition: "Like new" | "Excellent" | "Good" | "Fair";
  distanceKm: number;
  badge: "Nearby" | "Verified" | "Available soon" | "Excellent condition";
}

const CATEGORIES = [
  "Stroller",
  "High Chair",
  "Baby Monitor",
  "Crib",
  "Car Seat",
  "Baby Bike",
  "Bassinet",
  "Play Mat",
  "Baby Carrier",
  "Bouncer",
] as const;

const BADGES = [
  "Nearby",
  "Verified",
  "Available soon",
  "Excellent condition",
] as const;

const CONDITIONS = ["Like new", "Excellent", "Good", "Fair"] as const;

export const products: Product[] = CATEGORIES.flatMap((category, categoryIndex) =>
  Array.from({ length: 4 }, (_, variantIndex) => {
    const index = categoryIndex * 4 + variantIndex;
    return {
      id: `product-${index + 1}`,
      name: category,
      category,
      price: 30 + index * 15,
      condition: CONDITIONS[index % CONDITIONS.length],
      distanceKm: Number((0.5 + (index % 10) * 0.8).toFixed(1)),
      badge: BADGES[index % BADGES.length],
    };
  })
);
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run lib/data/products.test.ts`
Expected: 4 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/data/products.ts lib/data/products.test.ts
git commit -m "feat: add 40-product mock dataset"
```

---

### Task 3: Mock Data — Families (20)

**Files:**
- Create: `lib/data/families.ts`
- Test: `lib/data/families.test.ts`

**Interfaces:**
- Produces: `families: Family[]` (length 20), `Family = { id: string; name: string; city: string; childAgeMonths: number }` — no consumer this phase (feeds later Marketplace/Timeline phases), included now for a single consistent dataset.

- [ ] **Step 1: Write the failing test**

Create `lib/data/families.test.ts`:
```ts
import { describe, expect, it } from "vitest";
import { families } from "./families";

describe("families", () => {
  it("contains exactly 20 families", () => {
    expect(families).toHaveLength(20);
  });

  it("has unique ids", () => {
    const ids = families.map((f) => f.id);
    expect(new Set(ids).size).toBe(20);
  });

  it("has a valid childAgeMonths for every family", () => {
    for (const family of families) {
      expect(family.childAgeMonths).toBeGreaterThanOrEqual(0);
      expect(family.childAgeMonths).toBeLessThanOrEqual(36);
    }
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run lib/data/families.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement the data module**

Create `lib/data/families.ts`:
```ts
export interface Family {
  id: string;
  name: string;
  city: string;
  childAgeMonths: number;
}

const SURNAMES = [
  "Johnson", "Smith", "Williams", "Brown", "Jones",
  "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
  "Wilson", "Anderson", "Taylor", "Thomas", "Moore",
  "Jackson", "Martin", "Lee", "Perez", "Thompson",
] as const;

const CITIES = ["London", "Manchester", "Bristol", "Leeds", "Edinburgh"] as const;

export const families: Family[] = SURNAMES.map((surname, index) => ({
  id: `family-${index + 1}`,
  name: `The ${surname} Family`,
  city: CITIES[index % CITIES.length],
  childAgeMonths: 1 + ((index * 3) % 36),
}));
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run lib/data/families.test.ts`
Expected: 3 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/data/families.ts lib/data/families.test.ts
git commit -m "feat: add 20-family mock dataset"
```

---

### Task 4: Mock Data — Notifications (15)

**Files:**
- Create: `lib/data/notifications.ts`
- Test: `lib/data/notifications.test.ts`

**Interfaces:**
- Consumes: `products` from `lib/data/products.ts` (Task 2).
- Produces: `notifications: Notification[]` (length 15), `Notification = { id: string; type: "readyFor"|"nearbyInterest"|"timeToSell"|"priceChange"; message: string; timestamp: string }` — no consumer this phase (feeds a later Notifications phase).

- [ ] **Step 1: Write the failing test**

Create `lib/data/notifications.test.ts`:
```ts
import { describe, expect, it } from "vitest";
import { notifications } from "./notifications";

const VALID_TYPES = ["readyFor", "nearbyInterest", "timeToSell", "priceChange"];

describe("notifications", () => {
  it("contains exactly 15 notifications", () => {
    expect(notifications).toHaveLength(15);
  });

  it("only uses the four PRD notification types", () => {
    for (const notification of notifications) {
      expect(VALID_TYPES).toContain(notification.type);
    }
  });

  it("has a non-empty message for every notification", () => {
    for (const notification of notifications) {
      expect(notification.message.length).toBeGreaterThan(0);
    }
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run lib/data/notifications.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement the data module**

Create `lib/data/notifications.ts`:
```ts
import { products } from "./products";

export interface Notification {
  id: string;
  type: "readyFor" | "nearbyInterest" | "timeToSell" | "priceChange";
  message: string;
  timestamp: string;
}

const TEMPLATES: Array<Notification["type"]> = [
  "readyFor",
  "nearbyInterest",
  "timeToSell",
  "priceChange",
];

export const notifications: Notification[] = Array.from({ length: 15 }, (_, index) => {
  const type = TEMPLATES[index % TEMPLATES.length];
  const product = products[index % products.length];
  const categoryName = product.category.toLowerCase();
  const message =
    type === "readyFor"
      ? `Emma is ready for a ${categoryName}.`
      : type === "nearbyInterest"
        ? `Parents nearby are looking for a ${categoryName}.`
        : type === "timeToSell"
          ? `Time to sell your ${categoryName}.`
          : `Price increased for ${categoryName} listings near you.`;

  return {
    id: `notification-${index + 1}`,
    type,
    message,
    timestamp: `2026-07-${String((index % 20) + 1).padStart(2, "0")}T09:00:00.000Z`,
  };
});
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run lib/data/notifications.test.ts`
Expected: 3 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/data/notifications.ts lib/data/notifications.test.ts
git commit -m "feat: add 15-notification mock dataset"
```

---

### Task 5: Mock Data — Milestones (50)

**Files:**
- Create: `lib/data/milestones.ts`
- Test: `lib/data/milestones.test.ts`

**Interfaces:**
- Produces: `milestones: Milestone[]` (length 50), `Milestone = { id: string; ageMonths: number; category: "Milestone"|"Growth"|"Vaccine"|"Activity"|"Product"; title: string; description: string }` — consumed by `WeeklyInsightsCard` (Task 11).

- [ ] **Step 1: Write the failing test**

Create `lib/data/milestones.test.ts`:
```ts
import { describe, expect, it } from "vitest";
import { milestones } from "./milestones";

describe("milestones", () => {
  it("contains exactly 50 milestones", () => {
    expect(milestones).toHaveLength(50);
  });

  it("keeps ageMonths within the 0-3 year range and spans it", () => {
    for (const milestone of milestones) {
      expect(milestone.ageMonths).toBeGreaterThanOrEqual(0);
      expect(milestone.ageMonths).toBeLessThanOrEqual(36);
    }
    expect(milestones[0].ageMonths).toBe(0);
    expect(milestones[milestones.length - 1].ageMonths).toBe(36);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run lib/data/milestones.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement the data module**

Create `lib/data/milestones.ts`:
```ts
export interface Milestone {
  id: string;
  ageMonths: number;
  category: "Milestone" | "Growth" | "Vaccine" | "Activity" | "Product";
  title: string;
  description: string;
}

const CATEGORIES: Milestone["category"][] = [
  "Milestone",
  "Growth",
  "Vaccine",
  "Activity",
  "Product",
];

const TITLES: Record<Milestone["category"], string> = {
  Milestone: "New milestone reached",
  Growth: "Growth check-in",
  Vaccine: "Vaccination due",
  Activity: "Recommended activity",
  Product: "Product recommendation",
};

export const milestones: Milestone[] = Array.from({ length: 50 }, (_, index) => {
  const category = CATEGORIES[index % CATEGORIES.length];
  const ageMonths = Math.round((index / 49) * 36);
  const title = TITLES[category];
  return {
    id: `milestone-${index + 1}`,
    ageMonths,
    category,
    title,
    description: `${title} around month ${ageMonths}.`,
  };
});
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run lib/data/milestones.test.ts`
Expected: 2 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/data/milestones.ts lib/data/milestones.test.ts
git commit -m "feat: add 50-milestone mock dataset"
```

---

### Task 6: Mock Data — AI Conversations (10)

**Files:**
- Create: `lib/data/ai-conversations.ts`
- Test: `lib/data/ai-conversations.test.ts`

**Interfaces:**
- Produces: `aiConversations: AiConversation[]` (length 10), `AiConversation = { id: string; question: string; reply: string }` — no consumer this phase (feeds a later AI Assistant phase).

- [ ] **Step 1: Write the failing test**

Create `lib/data/ai-conversations.test.ts`:
```ts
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
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run lib/data/ai-conversations.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement the data module**

Create `lib/data/ai-conversations.ts`:
```ts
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
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run lib/data/ai-conversations.test.ts`
Expected: 3 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/data/ai-conversations.ts lib/data/ai-conversations.test.ts
git commit -m "feat: add 10-conversation AI mock dataset"
```

---

### Task 7: Sidebar Component

**Files:**
- Create: `components/dashboard/sidebar.tsx`
- Test: `components/dashboard/sidebar.test.tsx`

**Interfaces:**
- Produces: `<Sidebar />` — consumed by `app/dashboard/layout.tsx` (Task 8).

- [ ] **Step 1: Write the failing test**

Create `components/dashboard/sidebar.test.tsx`:
```tsx
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Sidebar } from "./sidebar";

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
}));

describe("Sidebar", () => {
  it("renders all seven nav items with correct hrefs", () => {
    render(<Sidebar />);
    const expected: Array<[string, string]> = [
      ["Home", "/dashboard"],
      ["My Child", "/dashboard/child"],
      ["Timeline", "/dashboard/timeline"],
      ["Marketplace", "/dashboard/marketplace"],
      ["Wishlist", "/dashboard/wishlist"],
      ["AI Assistant", "/dashboard/ai-assistant"],
      ["Profile", "/dashboard/profile"],
    ];
    for (const [label, href] of expected) {
      const link = screen.getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
    }
  });

  it("marks the current route as active", () => {
    render(<Sidebar />);
    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink.className).toContain("bg-forest");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run components/dashboard/sidebar.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement `Sidebar`**

Create `components/dashboard/sidebar.tsx`:
```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Baby,
  CalendarDays,
  Heart,
  Home,
  MessageCircle,
  ShoppingBag,
  UserCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "My Child", href: "/dashboard/child", icon: Baby },
  { label: "Timeline", href: "/dashboard/timeline", icon: CalendarDays },
  { label: "Marketplace", href: "/dashboard/marketplace", icon: ShoppingBag },
  { label: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
  { label: "AI Assistant", href: "/dashboard/ai-assistant", icon: MessageCircle },
  { label: "Profile", href: "/dashboard/profile", icon: UserCircle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex h-full w-64 flex-col gap-1 border-r border-charcoal/10 bg-warm-white p-4">
      <div className="mb-6 px-2 text-lg font-semibold text-forest">Mamma Mia!</div>
      {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-forest text-warm-white"
                : "text-charcoal/70 hover:bg-soft-beige hover:text-charcoal"
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run components/dashboard/sidebar.test.tsx`
Expected: 2 tests PASS.

- [ ] **Step 5: Verify the build**

Run: `npm run build`
Expected: build succeeds (Sidebar isn't wired into a route yet, but must type-check standalone).

- [ ] **Step 6: Commit**

```bash
git add components/dashboard/sidebar.tsx components/dashboard/sidebar.test.tsx
git commit -m "feat: add dashboard Sidebar component"
```

---

### Task 8: ComingSoon Component + Dashboard Layout + Stub Pages

**Files:**
- Create: `components/dashboard/coming-soon.tsx`
- Test: `components/dashboard/coming-soon.test.tsx`
- Create: `app/dashboard/layout.tsx`
- Create: `app/dashboard/child/page.tsx`
- Create: `app/dashboard/timeline/page.tsx`
- Create: `app/dashboard/marketplace/page.tsx`
- Create: `app/dashboard/wishlist/page.tsx`
- Create: `app/dashboard/ai-assistant/page.tsx`
- Create: `app/dashboard/profile/page.tsx`

**Interfaces:**
- Consumes: `Sidebar` (Task 7).
- Produces: `<ComingSoon title={string} icon={LucideIcon} />`, and the dashboard route shell that Task 12's Home page renders inside.

- [ ] **Step 1: Write the failing test for `ComingSoon`**

Create `components/dashboard/coming-soon.test.tsx`:
```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Baby } from "lucide-react";
import { ComingSoon } from "./coming-soon";

describe("ComingSoon", () => {
  it("renders the given title, a coming-soon message, and a link back to Home", () => {
    render(<ComingSoon title="My Child" icon={Baby} />);
    expect(screen.getByRole("heading", { name: "My Child" })).toBeInTheDocument();
    expect(screen.getByText("This section is coming soon.")).toBeInTheDocument();
    const backLink = screen.getByRole("link", { name: "Back to Home" });
    expect(backLink).toHaveAttribute("href", "/dashboard");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run components/dashboard/coming-soon.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement `ComingSoon`**

Create `components/dashboard/coming-soon.tsx`:
```tsx
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface ComingSoonProps {
  title: string;
  icon: LucideIcon;
}

export function ComingSoon({ title, icon: Icon }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-soft-beige py-24 text-center">
      <Icon className="h-10 w-10 text-forest" />
      <h1 className="text-2xl font-semibold text-charcoal">{title}</h1>
      <p className="text-charcoal/70">This section is coming soon.</p>
      <Link
        href="/dashboard"
        className="text-sm font-medium text-forest underline-offset-4 hover:underline"
      >
        Back to Home
      </Link>
    </div>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run components/dashboard/coming-soon.test.tsx`
Expected: 1 test PASS.

- [ ] **Step 5: Implement the dashboard layout**

Create `app/dashboard/layout.tsx`:
```tsx
import type { ReactNode } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-warm-white">
      <Sidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
```

- [ ] **Step 6: Implement the six stub pages**

Create `app/dashboard/child/page.tsx`:
```tsx
import { Baby } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function ChildPage() {
  return <ComingSoon title="My Child" icon={Baby} />;
}
```

Create `app/dashboard/timeline/page.tsx`:
```tsx
import { CalendarDays } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function TimelinePage() {
  return <ComingSoon title="Timeline" icon={CalendarDays} />;
}
```

Create `app/dashboard/marketplace/page.tsx`:
```tsx
import { ShoppingBag } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function MarketplacePage() {
  return <ComingSoon title="Marketplace" icon={ShoppingBag} />;
}
```

Create `app/dashboard/wishlist/page.tsx`:
```tsx
import { Heart } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function WishlistPage() {
  return <ComingSoon title="Wishlist" icon={Heart} />;
}
```

Create `app/dashboard/ai-assistant/page.tsx`:
```tsx
import { MessageCircle } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function AiAssistantPage() {
  return <ComingSoon title="AI Assistant" icon={MessageCircle} />;
}
```

Create `app/dashboard/profile/page.tsx`:
```tsx
import { UserCircle } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function ProfilePage() {
  return <ComingSoon title="Profile" icon={UserCircle} />;
}
```

- [ ] **Step 7: Verify the build**

Run: `npm run build`
Expected: build succeeds; routes `/dashboard/child`, `/dashboard/timeline`, `/dashboard/marketplace`, `/dashboard/wishlist`, `/dashboard/ai-assistant`, `/dashboard/profile` all appear in the route list. `/dashboard` itself will 404 until Task 12 adds `page.tsx` — that's expected at this point.

- [ ] **Step 8: Commit**

```bash
git add components/dashboard/coming-soon.tsx components/dashboard/coming-soon.test.tsx app/dashboard/layout.tsx app/dashboard/child/page.tsx app/dashboard/timeline/page.tsx app/dashboard/marketplace/page.tsx app/dashboard/wishlist/page.tsx app/dashboard/ai-assistant/page.tsx app/dashboard/profile/page.tsx
git commit -m "feat: add dashboard layout, ComingSoon stub, and six stub routes"
```

---

### Task 9: GreetingHeader + AppointmentCard

**Files:**
- Create: `components/dashboard/greeting-header.tsx`
- Test: `components/dashboard/greeting-header.test.tsx`
- Create: `components/dashboard/appointment-card.tsx`
- Test: `components/dashboard/appointment-card.test.tsx`

**Interfaces:**
- Consumes: `demoUser`, `nextAppointment` from `lib/data/user.ts` (Task 1).
- Produces: `<GreetingHeader />`, `<AppointmentCard />` — consumed by `app/dashboard/page.tsx` (Task 12).

- [ ] **Step 1: Write the failing test for `GreetingHeader`**

Create `components/dashboard/greeting-header.test.tsx`:
```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GreetingHeader } from "./greeting-header";

describe("GreetingHeader", () => {
  it("renders the greeting and child's age", () => {
    render(<GreetingHeader />);
    expect(
      screen.getByRole("heading", { name: "Good morning, Emily." })
    ).toBeInTheDocument();
    expect(screen.getByText("Emma is 8 months old today.")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run components/dashboard/greeting-header.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement `GreetingHeader`**

Create `components/dashboard/greeting-header.tsx`:
```tsx
import { demoUser } from "@/lib/data/user";

export function GreetingHeader() {
  const firstName = demoUser.name.split(" ")[0];

  return (
    <div className="mb-8">
      <h1 className="text-3xl font-semibold text-charcoal">
        Good morning, {firstName}.
      </h1>
      <p className="mt-1 text-charcoal/70">
        {demoUser.child.name} is {demoUser.child.ageMonths} months old today.
      </p>
    </div>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run components/dashboard/greeting-header.test.tsx`
Expected: 1 test PASS.

- [ ] **Step 5: Write the failing test for `AppointmentCard`**

Create `components/dashboard/appointment-card.test.tsx`:
```tsx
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
```

- [ ] **Step 6: Run the test to verify it fails**

Run: `npx vitest run components/dashboard/appointment-card.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 7: Implement `AppointmentCard`**

Create `components/dashboard/appointment-card.tsx`:
```tsx
import { CalendarCheck } from "lucide-react";
import { nextAppointment } from "@/lib/data/user";

export function AppointmentCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <CalendarCheck className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">
        Next doctor&apos;s appointment
      </h2>
      <p className="mt-1 text-lg font-semibold text-charcoal">
        {nextAppointment.title}
      </p>
      <p className="text-charcoal/70">{nextAppointment.date}</p>
      <p className="text-charcoal/70">{nextAppointment.location}</p>
    </div>
  );
}
```

- [ ] **Step 8: Run the test to verify it passes**

Run: `npx vitest run components/dashboard/appointment-card.test.tsx`
Expected: 1 test PASS.

- [ ] **Step 9: Commit**

```bash
git add components/dashboard/greeting-header.tsx components/dashboard/greeting-header.test.tsx components/dashboard/appointment-card.tsx components/dashboard/appointment-card.test.tsx
git commit -m "feat: add GreetingHeader and AppointmentCard dashboard components"
```

---

### Task 10: ProductsNeededCard + ProductsToSellCard

**Files:**
- Create: `components/dashboard/products-needed-card.tsx`
- Test: `components/dashboard/products-needed-card.test.tsx`
- Create: `components/dashboard/products-to-sell-card.tsx`
- Test: `components/dashboard/products-to-sell-card.test.tsx`

**Interfaces:**
- Consumes: `products` from `lib/data/products.ts` (Task 2).
- Produces: `<ProductsNeededCard />`, `<ProductsToSellCard />` — consumed by `app/dashboard/page.tsx` (Task 12).

- [ ] **Step 1: Write the failing test for `ProductsNeededCard`**

Create `components/dashboard/products-needed-card.test.tsx`:
```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProductsNeededCard } from "./products-needed-card";
import { products } from "@/lib/data/products";

describe("ProductsNeededCard", () => {
  it("renders the label and three upcoming products", () => {
    render(<ProductsNeededCard />);
    expect(screen.getByText("Products you'll need soon")).toBeInTheDocument();
    for (const index of [0, 4, 8]) {
      const product = products[index];
      expect(
        screen.getByText(`${product.name} — €${product.price}`)
      ).toBeInTheDocument();
    }
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run components/dashboard/products-needed-card.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement `ProductsNeededCard`**

Create `components/dashboard/products-needed-card.tsx`:
```tsx
import { ShoppingBag } from "lucide-react";
import { products } from "@/lib/data/products";

const upcomingProducts = [products[0], products[4], products[8]];

export function ProductsNeededCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <ShoppingBag className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">
        Products you&apos;ll need soon
      </h2>
      <ul className="mt-2 space-y-1">
        {upcomingProducts.map((product) => (
          <li key={product.id} className="text-charcoal">
            {product.name} — €{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run components/dashboard/products-needed-card.test.tsx`
Expected: 1 test PASS.

- [ ] **Step 5: Write the failing test for `ProductsToSellCard`**

Create `components/dashboard/products-to-sell-card.test.tsx`:
```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProductsToSellCard } from "./products-to-sell-card";
import { products } from "@/lib/data/products";

describe("ProductsToSellCard", () => {
  it("renders the label and three products to sell", () => {
    render(<ProductsToSellCard />);
    expect(screen.getByText("Products to sell soon")).toBeInTheDocument();
    for (const index of [12, 16, 20]) {
      const product = products[index];
      expect(
        screen.getByText(`${product.name} — €${product.price}`)
      ).toBeInTheDocument();
    }
  });
});
```

- [ ] **Step 6: Run the test to verify it fails**

Run: `npx vitest run components/dashboard/products-to-sell-card.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 7: Implement `ProductsToSellCard`**

Create `components/dashboard/products-to-sell-card.tsx`:
```tsx
import { Recycle } from "lucide-react";
import { products } from "@/lib/data/products";

const productsToSell = [products[12], products[16], products[20]];

export function ProductsToSellCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <Recycle className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">
        Products to sell soon
      </h2>
      <ul className="mt-2 space-y-1">
        {productsToSell.map((product) => (
          <li key={product.id} className="text-charcoal">
            {product.name} — €{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

- [ ] **Step 8: Run the test to verify it passes**

Run: `npx vitest run components/dashboard/products-to-sell-card.test.tsx`
Expected: 1 test PASS.

- [ ] **Step 9: Commit**

```bash
git add components/dashboard/products-needed-card.tsx components/dashboard/products-needed-card.test.tsx components/dashboard/products-to-sell-card.tsx components/dashboard/products-to-sell-card.test.tsx
git commit -m "feat: add ProductsNeededCard and ProductsToSellCard"
```

---

### Task 11: WeeklyInsightsCard + SleepCard + NutritionCard

**Files:**
- Create: `components/dashboard/weekly-insights-card.tsx`
- Test: `components/dashboard/weekly-insights-card.test.tsx`
- Create: `components/dashboard/sleep-card.tsx`
- Test: `components/dashboard/sleep-card.test.tsx`
- Create: `components/dashboard/nutrition-card.tsx`
- Test: `components/dashboard/nutrition-card.test.tsx`

**Interfaces:**
- Consumes: `demoUser` from `lib/data/user.ts` (Task 1), `milestones` from `lib/data/milestones.ts` (Task 5).
- Produces: `<WeeklyInsightsCard />`, `<SleepCard />`, `<NutritionCard />` — consumed by `app/dashboard/page.tsx` (Task 12).

- [ ] **Step 1: Write the failing test for `WeeklyInsightsCard`**

Create `components/dashboard/weekly-insights-card.test.tsx`:
```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WeeklyInsightsCard } from "./weekly-insights-card";
import { demoUser } from "@/lib/data/user";
import { milestones } from "@/lib/data/milestones";

describe("WeeklyInsightsCard", () => {
  it("renders the label and the milestone at or after the child's age", () => {
    render(<WeeklyInsightsCard />);
    expect(screen.getByText("Weekly insights")).toBeInTheDocument();
    const expected =
      milestones.find((m) => m.ageMonths >= demoUser.child.ageMonths) ??
      milestones[0];
    expect(screen.getByText(expected.description)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run components/dashboard/weekly-insights-card.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement `WeeklyInsightsCard`**

Create `components/dashboard/weekly-insights-card.tsx`:
```tsx
import { TrendingUp } from "lucide-react";
import { demoUser } from "@/lib/data/user";
import { milestones } from "@/lib/data/milestones";

const insight =
  milestones.find((m) => m.ageMonths >= demoUser.child.ageMonths) ?? milestones[0];

export function WeeklyInsightsCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <TrendingUp className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">Weekly insights</h2>
      <p className="mt-2 text-charcoal">{insight.description}</p>
    </div>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run components/dashboard/weekly-insights-card.test.tsx`
Expected: 1 test PASS.

- [ ] **Step 5: Write the failing test for `SleepCard`**

Create `components/dashboard/sleep-card.test.tsx`:
```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SleepCard } from "./sleep-card";

describe("SleepCard", () => {
  it("renders the Sleep label and stat", () => {
    render(<SleepCard />);
    expect(screen.getByText("Sleep")).toBeInTheDocument();
    expect(screen.getByText("13.5 hrs / day average")).toBeInTheDocument();
  });
});
```

- [ ] **Step 6: Run the test to verify it fails**

Run: `npx vitest run components/dashboard/sleep-card.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 7: Implement `SleepCard`**

Create `components/dashboard/sleep-card.tsx`:
```tsx
import { Moon } from "lucide-react";

export function SleepCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <Moon className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">Sleep</h2>
      <p className="mt-2 text-lg font-semibold text-charcoal">
        13.5 hrs / day average
      </p>
      <p className="text-charcoal/70">On track for Emma&apos;s age.</p>
    </div>
  );
}
```

- [ ] **Step 8: Run the test to verify it passes**

Run: `npx vitest run components/dashboard/sleep-card.test.tsx`
Expected: 1 test PASS.

- [ ] **Step 9: Write the failing test for `NutritionCard`**

Create `components/dashboard/nutrition-card.test.tsx`:
```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { NutritionCard } from "./nutrition-card";

describe("NutritionCard", () => {
  it("renders the Nutrition label and stat", () => {
    render(<NutritionCard />);
    expect(screen.getByText("Nutrition")).toBeInTheDocument();
    expect(screen.getByText("3 solid meals/day")).toBeInTheDocument();
  });
});
```

- [ ] **Step 10: Run the test to verify it fails**

Run: `npx vitest run components/dashboard/nutrition-card.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 11: Implement `NutritionCard`**

Create `components/dashboard/nutrition-card.tsx`:
```tsx
import { Apple } from "lucide-react";

export function NutritionCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <Apple className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">Nutrition</h2>
      <p className="mt-2 text-lg font-semibold text-charcoal">
        3 solid meals/day
      </p>
      <p className="text-charcoal/70">Introducing new textures this week.</p>
    </div>
  );
}
```

- [ ] **Step 12: Run the test to verify it passes**

Run: `npx vitest run components/dashboard/nutrition-card.test.tsx`
Expected: 1 test PASS.

- [ ] **Step 13: Commit**

```bash
git add components/dashboard/weekly-insights-card.tsx components/dashboard/weekly-insights-card.test.tsx components/dashboard/sleep-card.tsx components/dashboard/sleep-card.test.tsx components/dashboard/nutrition-card.tsx components/dashboard/nutrition-card.test.tsx
git commit -m "feat: add WeeklyInsightsCard, SleepCard, and NutritionCard"
```

---

### Task 12: Compose Home Page

**Files:**
- Create: `app/dashboard/page.tsx`

**Interfaces:**
- Consumes: `GreetingHeader`, `AppointmentCard` (Task 9), `ProductsNeededCard`, `ProductsToSellCard` (Task 10), `WeeklyInsightsCard`, `SleepCard`, `NutritionCard` (Task 11).

- [ ] **Step 1: Compose the Home page**

Create `app/dashboard/page.tsx`:
```tsx
import { GreetingHeader } from "@/components/dashboard/greeting-header";
import { AppointmentCard } from "@/components/dashboard/appointment-card";
import { ProductsNeededCard } from "@/components/dashboard/products-needed-card";
import { ProductsToSellCard } from "@/components/dashboard/products-to-sell-card";
import { WeeklyInsightsCard } from "@/components/dashboard/weekly-insights-card";
import { SleepCard } from "@/components/dashboard/sleep-card";
import { NutritionCard } from "@/components/dashboard/nutrition-card";

export default function DashboardHomePage() {
  return (
    <div>
      <GreetingHeader />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AppointmentCard />
        <ProductsNeededCard />
        <ProductsToSellCard />
        <WeeklyInsightsCard />
        <SleepCard />
        <NutritionCard />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run the full test suite**

Run: `npm test`
Expected: every test file from Tasks 1–11 PASSes, plus all landing-page tests from Phase 1 still pass.

- [ ] **Step 3: Verify the production build**

Run: `npm run build`
Expected: build succeeds; `/dashboard` now appears in the route list alongside the six stub routes.

- [ ] **Step 4: Commit**

```bash
git add app/dashboard/page.tsx
git commit -m "feat: compose dashboard Home page from all cards"
```

---

### Task 13: Landing Page CTA → Dashboard Link

**Files:**
- Modify: `components/sections/hero.tsx`
- Modify: `components/sections/hero.test.tsx`

**Interfaces:**
- Consumes: `buttonVariants` from `components/ui/button.tsx` (existing).

- [ ] **Step 1: Update the failing test first**

Modify `components/sections/hero.test.tsx` — replace the "See how it works" button assertion with a link assertion:
```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "./hero";

describe("Hero", () => {
  it("renders the PRD headline, subheadline, and both CTAs", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", { name: "Parenting, simplified." })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "From baby's first days to the first bike, Mamma Mia! guides your family, helps you make smarter decisions and gives new life to everything your child no longer needs."
      )
    ).toBeInTheDocument();
    const dashboardLink = screen.getByRole("link", { name: "See how it works" });
    expect(dashboardLink).toBeInTheDocument();
    expect(dashboardLink).toHaveAttribute("href", "/dashboard");
    expect(
      screen.getByRole("button", { name: "Explore the experience" })
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run components/sections/hero.test.tsx`
Expected: FAIL — "See how it works" is still a `<button>`, not a `<link>`.

- [ ] **Step 3: Update `Hero`**

Modify `components/sections/hero.tsx` — replace the import and the "See how it works" `Button` with a `Link` styled via `buttonVariants`:
```tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export function Hero() {
  return (
    <Section className="grid items-center gap-12 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-semibold tracking-tight text-charcoal md:text-6xl">
          Parenting, simplified.
        </h1>
        <p className="mt-6 max-w-md text-lg text-charcoal/80">
          From baby&apos;s first days to the first bike, Mamma Mia! guides
          your family, helps you make smarter decisions and gives new life
          to everything your child no longer needs.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/dashboard"
            className={buttonVariants({
              size: "lg",
              className: "bg-forest hover:bg-forest/90",
            })}
          >
            See how it works
          </Link>
          <Button size="lg" variant="outline">
            Explore the experience
          </Button>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="overflow-hidden rounded-2xl shadow-xl aspect-[4/3]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=900&q=80"
          alt="A young family smiling together at home"
          className="h-full w-full object-cover"
        />
      </motion.div>
    </Section>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run components/sections/hero.test.tsx`
Expected: 1 test PASS.

- [ ] **Step 5: Run the full test suite and build**

Run: `npm test && npm run build`
Expected: all tests pass, build succeeds.

- [ ] **Step 6: Commit**

```bash
git add components/sections/hero.tsx components/sections/hero.test.tsx
git commit -m "feat: link Hero's See how it works CTA to /dashboard"
```

---

### Task 14: Final Verification

**Files:** None (verification only).

- [ ] **Step 1: Run the full test suite**

Run: `npm test`
Expected: every test file from both Phase 1 (landing page) and Phase 2a (dashboard) PASSes.

- [ ] **Step 2: Verify the production build**

Run: `npm run build`
Expected: build succeeds with no type errors. Route list includes `/`, `/dashboard`, `/dashboard/child`, `/dashboard/timeline`, `/dashboard/marketplace`, `/dashboard/wishlist`, `/dashboard/ai-assistant`, `/dashboard/profile`.

- [ ] **Step 3: Browser walkthrough (required — do not skip)**

Run: `npm run dev`, open `http://localhost:3000` in a browser and confirm:
- Landing page's "See how it works" button navigates to `/dashboard`.
- Dashboard sidebar shows all 7 items; the active route is visually highlighted as you navigate.
- Home page shows the greeting ("Good morning, Emily." / "Emma is 8 months old today.") and all six cards with real mock data (appointment, 3 products needed, 3 products to sell, a weekly insight, sleep stat, nutrition stat).
- Clicking each of the six non-Home sidebar items (My Child, Timeline, Marketplace, Wishlist, AI Assistant, Profile) renders the `ComingSoon` stub with the correct title and icon, and "Back to Home" returns to `/dashboard`.
- No console errors on any dashboard route.
- Resize to mobile width (375px) and confirm the dashboard cards stack cleanly and the sidebar doesn't break layout (acceptable for this phase if the sidebar simply remains a fixed-width column — a collapsible/responsive sidebar is not required by this spec).

- [ ] **Step 4: Fix anything found during the walkthrough, then commit**

If the walkthrough surfaces a real bug (broken link, wrong data, layout break), fix it and commit with a `fix:` message before considering this phase done — same pattern as Phase 1's hero-image fix.

---

## Self-Review Notes

- **Spec coverage:** every item in the design spec's Scope section maps to a task — dashboard shell/sidebar (Task 7-8), Home page and all six PRD cards (Tasks 9-12), stub pages for the other six routes (Task 8), full mock dataset (Tasks 1-6), landing-page entry link (Task 13). Testing/verification section covered by Task 14.
- **Placeholder scan:** no TBD/TODO markers; every step has complete, runnable code, including all 40/20/15/50/10 mock-data entries generated by explicit deterministic code (not hand-typed, but not vague either — the generation logic is fully specified and testable via length/uniqueness/range assertions).
- **Type consistency:** `Product`, `Family`, `Notification`, `Milestone`, `AiConversation`, `DemoUser`/`Appointment` interfaces are each defined once (Tasks 1-6) and consumed with matching field names by every component that reads them (Tasks 9-11). `ComingSoon`'s `icon: LucideIcon` prop matches every stub page's import (Task 8).
