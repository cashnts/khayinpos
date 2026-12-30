# KhaYin landing page — Requirements

Source: user brief (2026-12-29). B2B SaaS landing page for cloud POS brand **KhaYin**; primary target = teashops; founded 2026 by a solo founder; mission = cheapen the average price of POS so more restaurants can afford one. UI style references: polsia.com, mintlify.com, sapiom.ai (modern AI-startup look).

## Must have
- Hero that immediately says: cloud POS for teashops, cheap/simple, modern SaaS polish.
- A live interactive POS demo as the hero product visual — visitors can build an order from a locally relevant sample menu: traditional Tea is defined by its Cho Seint, Pone Mhan, or Pot Seint style only (no sugar, temperature/ice, or toppings). Display snacks as Ei Kyar Kway / Htat Ta Yar in English and အီကြာကွေး / ပလာတာ in Burmese; do not append explanatory glosses such as Youtiao or Paratha. Support configurable product-specific options and only show modifiers explicitly offered by an item.
- Price-led positioning: explicit comparison vs typical POS cost + an interactive savings calculator (outlets / orders per day → 12-month savings).
- Feature sections relevant to teashops: fast ordering with applicable modifiers (sugar and ice where relevant; toppings only for items that offer them), offline mode, queue/order status, inventory for pearls/milk/tea, reports, multi-outlet cloud sync.
- Founder story section: founded 2026, solo founder, why (talked to teashops, saw POS pricing exclude small shops).
- Pricing tiers with monthly/yearly toggle.
- Testimonials from teashop owners, FAQ, footer, CTA + waitlist/start-free email capture (client-side success state; no backend in this build).
- Responsive (mobile → desktop), accessible labels, keyboard-operable accordion/tabs/sliders. CTA motion should be subtle and calm, respect reduced-motion preferences, and avoid a pronounced bounce.

## Constraints
- Static site: no server, database, auth, or real payments. Forms show a success state only.
- No real trademarked teashop logos; use invented shop names as text wordmarks.
- Currency: USD on pricing (editable copy). Prices are illustrative marketing numbers the founder can change.
- Test a non-green palette inspired by fork/table-service materials on `experiment/fork-inspired-palette` only: graphite and brushed-steel neutrals with a warm copper accent, including cursor-follow and interactive hover states. Preserve responsive English/Burmese rendering, readable contrast, and reduced-motion behavior; do not merge into `main` or publish before review.

## Page outline
Nav · Hero + POS demo · Trusted-by strip · "POS got expensive" price problem · Feature bento · How it works (3 tabs) · Savings calculator · Founder letter · Testimonials · Pricing · FAQ · Final CTA · Footer
