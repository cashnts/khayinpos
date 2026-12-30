# KhaYin — Architecture & Design

## Product
B2B SaaS landing page for **KhaYin**, a cloud POS founded in 2026 by a solo founder, built first for teashops (bubble tea / milk tea shops) and priced to make POS accessible to small restaurants. Static marketing site (no server/db): `pnpm dev:static` on port 3000. Single-page landing at `/` with anchor sections; an interactive in-browser POS demo is the hero product visual.

## Design direction (from user references: Polsia, Mintlify, Sapiom)
These three share: bright airy background, generous whitespace, small caps mono labels, soft bordered cards with subtle shadows, product UI screenshots/mockups as the hero, restrained single accent color, serif-italic accent words in headlines, live-feeling counters/chips, and calm confident copy. KhaYin adopts that language with a tea-appropriate twist.

- **Design Movement**: Modern AI-startup SaaS (Mintlify/Sapiom lineage) warmed for food & beverage — clean light UI, a restrained warm-metal palette, product-first hero. This alternate palette is under test on `experiment/fork-inspired-palette` only.
- **Core Principles**: 1) Product is the hero — a real clickable POS, not a stock photo. 2) Price honesty — numbers everywhere, comparison front and center. 3) Small-shop warmth inside enterprise-grade polish. 4) One accent, used sparingly.
- **Color Philosophy**: Branch-scoped palette trial: warm porcelain, graphite, brushed-steel neutrals, and a burnished copper primary. The metal-inspired base nods to KhaYin’s Burmese “Fork” name; copper keeps the teashop context warm. Green is excluded from brand and interaction states; copper carries primary feedback, amber marks warnings, and red remains for destructive actions.
- **Layout Paradigm**: Centered hero statement → oversized product window → alternating feature bento → workflow tabs → price calculator band → founder letter → pricing → FAQ → dark CTA. Asymmetric bento cards break the uniform grid.
- **Signature Elements**: (1) Mono eyebrow labels with a small status dot; (2) Serif-italic accent word in every H1/H2; (3) The POS window with traffic-light chrome and live receipt; (4) "vs old POS" price strikethrough motif.
- **Interaction Philosophy**: Everything clickable where it implies the product: build a real order in the demo, drag the savings calculator, toggle billing, open FAQs. Motion is quiet fade/rise on scroll, with restrained scale feedback for primary CTAs and no pronounced bounce.
- **Animation**: Framer-motion `whileInView` rises (opacity + 16px), a subtle CTA scale-in, hover lifts on cards, and animated counters. Respect `prefers-reduced-motion` via CSS and motion-component settings.
- **Typography**: Inter (tight tracking, -0.02em headlines) for UI/body; Instrument Serif italic for accent words; JetBrains Mono for eyebrows, prices, receipts.
- **Brand Essence**: "Enterprise-grade POS at a teashop's price, for the shops big POS forgot." Adjectives: honest, warm, sharp.
- **Brand Voice**: Plainspoken numbers-first. Examples: "POS from $19/mo. No hardware lock-in. No surprises." / "Built in 2026 by one founder who talked to 40 teashops first."
- **Wordmark & Logo**: Keep the current Lucide `Leaf` mark and silhouette for this palette-only test; recolor its rounded square with the experimental primary and keep "Kha" in foreground / "Yin" in primary. A fork-specific mark is a separate identity decision. Favicon remains the same leaf mark (SVG data URI).
- **Signature Brand Color**: Burnished copper `#A64E32` (light) / `#E1A07A` (dark), an experiment on `experiment/fork-inspired-palette`, not a replacement for the canonical main-branch brand until reviewed.

## Structure
- `client/src/pages/Home.tsx` — page composition only.
- `client/src/components/khayin/` — Nav, Hero, PosDemo, LogoStrip, PriceProblem, FeatureBento, WorkflowTabs, Calculator, Founder, Testimonials, Pricing, Faq, FinalCta, Footer, Reveal helper, shared data.
- Interactive state is client-only React state (cart, calculator, billing toggle, accordion, waitlist form with success state). No backend calls.

## Pricing story (site copy, editable)
KhaYin: $19/mo per outlet (or $15/mo billed yearly), vs typical legacy POS $49–$99/mo + per-device fees. Calculator compares 12-month cost: KhaYin flat vs competitor per-outlet pricing scaled by outlets/orders.
