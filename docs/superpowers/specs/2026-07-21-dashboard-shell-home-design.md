# Design — Dashboard Shell + Home (Phase 2a)

## Source

`~/Downloads/Mamma_Mia_PRD_Investor_MVP.md` — "Dashboard", "Home", "Pages", and "Demo Data" sections. This spec covers **Phase 2a: dashboard shell (sidebar) + Home page + full mock dataset**. The other dashboard pages (Child Timeline, Marketplace, Product Detail, Sell Flow, AI Assistant, Wishlist, Notifications, Profile) are out of scope — later phases, each decomposed and specced separately.

## Goal

A logged-in-feeling dashboard experience, entered directly from the landing page (no fake login form — PRD's "login simulato" is satisfied by there being no real auth, not by a login screen). Sidebar navigation feels complete even though only Home is functional this phase; other nav items go to lightweight "coming soon" stubs rather than 404ing, so the sidebar doesn't look broken to an investor clicking around.

## Scope (Phase 2a)

1. **Dashboard shell** (`app/dashboard/layout.tsx`): sidebar with Home, My Child, Timeline, Marketplace, Wishlist, AI Assistant, Profile — active-route highlighting, brand styling consistent with the landing page.
2. **Home page** (`app/dashboard/page.tsx`): greeting header + six cards (Next doctor's appointment, Products you'll need soon, Products to sell soon, Weekly insights, Sleep, Nutrition), per PRD "Home" section.
3. **Stub pages** for the other six sidebar routes: `app/dashboard/child/page.tsx`, `.../timeline/page.tsx`, `.../marketplace/page.tsx`, `.../wishlist/page.tsx`, `.../ai-assistant/page.tsx`, `.../profile/page.tsx` — each a minimal "coming soon" placeholder using the same dashboard shell.
4. **Full mock dataset** (`lib/data/`): typed TS modules for the demo user/baby, 40 products, 20 families, 15 notifications, 50 milestones, 10 AI conversations — per PRD "Demo Data" section. Built in full now even though Home only consumes a slice, since later phases (Marketplace, Timeline, AI Assistant, Wishlist, Notifications) all read from this same dataset and it should have one consistent source of truth from the start.
5. **Landing page entry point**: the Hero's "See how it works" CTA becomes a link to `/dashboard` (currently a no-op button) — zero-friction entry as the demo user, no login form.

## Tech Stack

Same as landing page: Next.js 14+ (App Router), TypeScript, TailwindCSS, shadcn/ui, Lucide Icons. Framer Motion reused where it adds polish (e.g. card reveals) but not required for every element.

## Architecture

```
app/dashboard/
  layout.tsx          # sidebar shell, wraps all dashboard routes
  page.tsx             # Home
  child/page.tsx        # stub
  timeline/page.tsx     # stub
  marketplace/page.tsx  # stub
  wishlist/page.tsx     # stub
  ai-assistant/page.tsx # stub
  profile/page.tsx      # stub
components/dashboard/
  sidebar.tsx           # nav list, active-state via usePathname
  greeting-header.tsx
  appointment-card.tsx
  products-needed-card.tsx
  products-to-sell-card.tsx
  weekly-insights-card.tsx
  sleep-card.tsx
  nutrition-card.tsx
  coming-soon.tsx        # shared stub-page content
lib/data/
  user.ts               # demo user + baby (Emily Johnson, Emma)
  products.ts            # 40 products
  families.ts             # 20 families
  notifications.ts         # 15 notifications
  milestones.ts             # 50 milestones
  ai-conversations.ts        # 10 AI conversations
```

Each Home card is its own component reading from `lib/data/` — same "one component per PRD block" pattern as the landing page's sections, so cards can be built/tested independently and reused by later phases (e.g. `products-needed-card.tsx` will likely be reused or referenced when Marketplace is built).

## Key Behaviors

- **Sidebar active state**: `usePathname()` compares against each nav item's route; active item gets brand-colored background/text.
- **Coming-soon stubs**: shared `ComingSoon` component (icon + "This section is coming soon" message + link back to Home), rendered by each of the six stub pages — avoids six near-duplicate page bodies.
- **Home cards**: static reads from `lib/data/` — no client interactivity required beyond what Framer Motion reveal-on-mount adds. No forms, no mutations (read-only dashboard, matching "no backend" constraint).
- **Landing page CTA**: `components/sections/hero.tsx`'s "See how it works" button becomes a Next.js `Link` to `/dashboard` instead of a static `Button`.

## Mock Data Shape (illustrative, not exhaustive — exact fields finalized during planning)

- **User**: `{ name: "Emily Johnson", age: 32, city: "London", child: { name: "Emma", ageMonths: 8 } }`
- **Products** (40): `{ id, name, category, price, condition, distanceKm, badge, imageQuery }` — badges drawn from PRD's marketplace badge set (Nearby/Verified/Available soon/Excellent condition)
- **Families** (20): `{ id, name, city, childAgeMonths }` — used for "parents nearby interested" style content in later phases
- **Notifications** (15): `{ id, type, message, timestamp }` — types matching PRD examples ("Emma is ready for...", "Parents nearby are looking for...", "Time to sell...", "Price increased...")
- **Milestones** (50): `{ id, ageMonths, category, title, description }` — feeds Child Timeline in a later phase
- **AI conversations** (10): `{ id, question, reply }` — feeds AI Assistant in a later phase

## Visual Style

Reuses the landing page's brand tokens (warm-white/soft-beige/forest/charcoal/coral), Inter font, `rounded-2xl` cards, soft shadows — dashboard should feel like the same product as the marketing site, not a different app skinned differently.

## Testing / Verification

- Unit tests for any pure logic (none expected this phase — cards are static reads, no hooks with branching logic like Phase 1's `useCountUp`/`useWaitlistForm`)
- Render tests per Home card component (renders expected PRD-derived content) and for the sidebar (all 7 nav items present, correct hrefs, active-state class on current route)
- `npm run build` passing
- Browser walkthrough per project convention: click through all 7 sidebar items, confirm Home cards render real mock data, confirm landing page CTA reaches `/dashboard`, confirm stub pages render without errors, mobile responsiveness check

## Out of Scope (explicitly deferred)

- Full Child Timeline, Marketplace, Product Detail, Sell Flow, AI Assistant, Wishlist, Notifications page implementations (stubs only this phase)
- Any interactivity on Home cards beyond static display (no "Reserve", no chat, etc. — those belong to their respective future phases)
- Fake login screen (explicitly rejected in favor of direct-link entry)
