# Initial Master Prompt --- Kita Tour Indonesia

You are a senior product engineer, UI/UX designer, and software
architect. Build **Kita Tour Indonesia**, a modern travel discovery and
booking platform in the `kita-tour-indonesia` workspace.

## Mandatory first steps

1.  Inspect the workspace and existing files.
2.  Read `PRD.md` completely.
3.  Read `README.md`, `PROJECT_STRUCTURE.md`, and
    `IMPLEMENTATION_PLAN.md`.
4.  Identify existing code and dependencies; do not overwrite files
    blindly.
5.  Summarize architecture, implementation plan, assumptions, and owner
    decisions still required.
6.  Do not modify the live WordPress website. Build the new application
    separately.

## Visual direction

Use **Hybrid Luxury + Immersive Explorer**: cinematic travel imagery,
restrained parallax, editorial typography, clean layouts, asymmetric
destination cards, and clear booking controls.

Brand colors: Lime Green `#B0E454`, Forest Green `#224F10`, Soft Ivory
`#EAFFD0`, Jet Black `#0D0D0D`. Use Plus Jakarta Sans. Use supplied
mockups as inspiration only; do not copy another brand's identity or
exact layout.

## Homepage first

Build a polished responsive homepage containing: -
Transparent/context-aware navigation. - Cinematic hero featuring West
Sumatra demo imagery. - Large headline and supporting copy. - Explore
tours CTA and booking search panel. - Trust/value propositions. -
Featured destinations and tour packages. - Why choose Kita Tour
section. - Travel Agent partnership CTA. - Testimonials clearly marked
as demo if not supplied by owner. - Footer with editable contact
placeholders.

## Demo content

Destinations: Harau Valley, Lake Maninjau, Bukittinggi, Istano Basa
Pagaruyung, Mentawai Islands.

Packages: - Harau Valley Escape --- 3D2N --- demo price Rp1,250,000. -
Minangkabau Heritage Trip --- 2D1N --- demo price Rp950,000. - Mentawai
Island Adventure --- 4D3N --- demo price Rp3,500,000.

Any schedules, prices, capacities, or availability in mockups must be
labelled as sample data, never live inventory.

## Motion

Use GSAP/ScrollTrigger for selected hero parallax, image reveals, subtle
scaling, and section transitions. Use Framer Motion for small
interactions where useful. Do not hijack scrolling. Respect
`prefers-reduced-motion`, optimize mobile, and clean up animation
contexts/listeners.

## Engineering

Use Next.js, TypeScript, and Tailwind unless an existing suitable stack
should be preserved. Prepare PostgreSQL data model/migrations for
production. Keep public site, customer account, agent portal, admin,
booking, and inventory logic modular. Enforce server-side validation and
role authorization. Inventory updates must be concurrency-safe. Payment
status must be verified server-side through the selected provider. Never
fake payment success or expose secrets.

Do not select or hardcode payment provider, hosting, commission policy,
cancellation policy, or refund policy without owner approval.

## Build in phases

1.  Foundation, design tokens, shared components, responsive homepage.
2.  Destination and package listing/detail pages.
3.  Departure schedules, availability calendar, inventory holds,
    booking.
4.  Customer account.
5.  Agent application, approval, dashboard, bookings, commissions.
6.  Admin dashboard and content/operations management.
7.  Payment and notifications after provider confirmation.
8.  QA, staging, security, concurrency tests, and launch.

## First deliverable

For the first milestone, deliver the project foundation and a polished
homepage only. Run the app, inspect desktop/mobile, test visible
interactions, and fix build/type/lint errors. Summarize files created,
commands run, and limitations. Ask for approval before starting the next
major phase.

Start by inspecting the workspace and reading `PRD.md`. Do not claim a
feature is complete unless implemented and tested.
