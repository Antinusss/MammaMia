# Design — Mamma Mia! Landing Page (Phase 1)

## Source

`~/Downloads/Mamma_Mia_PRD_Investor_MVP.md` — full investor MVP PRD. This spec covers **Phase 1: Homepage only**. The dashboard app (Home, Timeline, Marketplace, Product Detail, Sell Flow, AI Assistant, Wishlist, Profile, Notifications) and other marketing pages (Vision, About, How it Works, Pricing) are out of scope — Phase 2+, decomposed and specced separately later.

## Goal

Investor-facing, high-fidelity, fully static homepage. No backend, no database, no real auth. Must feel like a real, finished product (Apple/Airbnb/Notion-level polish), not a tech demo.

## Scope (Phase 1)

Single route (`/`) containing, in order, per PRD "Homepage" section:

1. Hero
2. The Problem (3 animated stats)
3. Imagine if... (growth timeline: Pregnancy → 0mo → 6mo → 1yr → 2yr → 3yr)
4. The Experience (4 cards: Learn / Prepare / Buy smarter / Pass it on)
5. iPhone Mockup showcase (animated screen sequence)
6. Marketplace Preview (product cards w/ badges)
7. AI Companion (simulated chat demo)
8. Impact (animated counters)
9. Vision statement
10. Final CTA (waitlist)

All copy is taken verbatim from the PRD (English, as written there).

## Tech Stack

Next.js 14 (App Router), TypeScript, TailwindCSS, Framer Motion, shadcn/ui, Lucide Icons — per PRD "Tech Stack" section. Scaffolded fresh via `create-next-app` in this directory.

## Architecture

One page (`app/page.tsx`) composed of one component per section:

- `components/sections/Hero.tsx`
- `components/sections/ProblemStats.tsx`
- `components/sections/ImagineTimeline.tsx`
- `components/sections/ExperienceCards.tsx`
- `components/sections/PhoneMockupShowcase.tsx`
- `components/sections/MarketplacePreview.tsx`
- `components/sections/AiCompanionDemo.tsx`
- `components/sections/ImpactCounters.tsx`
- `components/sections/VisionStatement.tsx`
- `components/sections/FinalCta.tsx`

Shared primitives in `components/ui/` (mostly shadcn) plus custom:
- `AnimatedCounter` — count-up on scroll into view
- `PhoneFrame` — CSS iPhone frame + crossfade screen slot
- `Section` — consistent vertical padding/max-width wrapper

These primitives are intentionally reusable so Phase 2 (dashboard) can build on them rather than duplicating.

## Key Behaviors

- **iPhone Mockup**: `PhoneFrame` cycles through 5 simplified illustrative screens (Dashboard, Timeline, Marketplace, AI Companion, Sell Flow) via Framer Motion crossfade. Autoplay (~3s interval) + manual dot navigation. Screens are stylized mock UI matching brand colors, not the real dashboard build.
- **Impact Counters**: Framer `useInView` triggers count-up animation for Money saved, CO₂ avoided, Products reused, Families helped. Static demo numbers, no data source.
- **AI Companion demo**: scripted fake exchange — user message "My baby doesn't sleep." → typing-indicator animation → canned AI reply. No real LLM call, no network.
- **Waitlist CTA**: inline email input, client-side validation only, submit → animated success state ("You're on the list!"). No network call, nothing persisted.
- **Data**: all copy/numbers hardcoded in components for this phase. No JSON/mock-data layer needed yet (that starts in Phase 2 for marketplace/dashboard per PRD "Demo Data" section).

## Visual Style

- Font: Inter
- Palette (Tailwind theme tokens): Warm White, Soft Beige, Forest Green, Charcoal, Accent Coral
- Generous whitespace, `rounded-2xl` cards, soft/light shadows
- Hero: large lifestyle photo of a young family — royalty-free stock (Unsplash-sourced), warm/candid, matching Apple/Airbnb/Notion tone
- Motion: fade-up reveals on scroll, gentle parallax on hero, hover lifts on cards. Subtle and premium — no bounce/playful easing (tone is "not infantile").

## Testing / Verification

No backend or business logic to unit test. Verification is:
1. `npm run build` — type-check and lint pass
2. Dev server + browser walkthrough of every section, scroll behavior, waitlist flow, phone mockup autoplay/nav, and mobile responsiveness (per project CLAUDE.md rule: UI changes must be exercised in-browser before being called done)

## Out of Scope (explicitly deferred)

- Dashboard app and all its subpages
- Vision / About / How it Works / Pricing marketing pages
- Any real marketplace data, AI backend, or persistence
- Mock JSON data generation (40 products, 20 families, etc. — PRD "Demo Data" section, Phase 2)
