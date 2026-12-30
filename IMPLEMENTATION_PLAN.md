# Implementation Plan --- Kita Tour Indonesia

Build in reviewable milestones. Demonstrate and obtain approval before
major subsequent phases. The new platform remains separate from the live
WordPress website until launch approval.

## Milestone 0 --- Discovery and workspace audit

-   Read project documents and inspect existing code.
-   Confirm framework, package manager, and dependencies.
-   Record owner decisions and blockers. **Exit:** agreed technical
    plan; no production WordPress changes.

## Milestone 1 --- Foundation and design system

-   Initialize/adapt Next.js, TypeScript, Tailwind.
-   Define brand tokens and typography.
-   Build shared layout, navigation, footer, buttons, inputs, cards.
-   Add responsive and reduced-motion behavior. **Exit:** app runs;
    responsive shell and design tokens reviewed.

## Milestone 2 --- Homepage UI

-   Cinematic hero and restrained parallax.
-   Destination/date/participant search.
-   Trust propositions and West Sumatra destination cards.
-   Featured packages, why-us section, agent CTA, testimonials, footer.
    **Exit:** desktop/mobile review passed; visible interactions work;
    demo content labelled.

## Milestone 3 --- Public discovery

-   Destination listing/detail.
-   Package listing/detail.
-   Search and filters.
-   Itinerary, inclusions, exclusions, gallery. **Exit:** navigation and
    filters work; empty/loading states exist.

## Milestone 4 --- Data and authentication

-   Confirm database provider.
-   Create schema, migrations, and demo seeds.
-   Implement authentication and server-side role authorization.
    **Exit:** data persists; role isolation tested.

## Milestone 5 --- Booking and shared inventory

-   Departure schedules and availability calendar.
-   Booking and participant forms.
-   Temporary inventory holds and expiry.
-   Transaction-safe seat allocation and booking status lifecycle.
    **Exit:** test bookings work; concurrent requests cannot oversell;
    expired holds release seats; customer and agent use same inventory.

## Milestone 6 --- Customer account

-   Profile, booking list/detail, payment status, trip information.
    **Exit:** customers can only access their own records.

## Milestone 7 --- Travel Agent portal

-   Agent application and admin approval.
-   Agent dashboard and bookings.
-   Commission rules and ledger views. **Exit:** pending agents cannot
    transact; approved agents use shared inventory; agent data is
    isolated.

## Milestone 8 --- Admin dashboard

-   Package/destination management.
-   Schedule/quota management.
-   Booking/payment management.
-   Agent/commission management.
-   Content management and audit logs. **Exit:** authorized admins can
    manage required records; sensitive actions are logged.

## Milestone 9 --- Payments and notifications

-   Owner selects providers.
-   Configure sandbox credentials.
-   Implement payment initiation and signed, idempotent webhooks.
-   Configure approved notification channels. **Exit:** sandbox
    lifecycle passes; pending/failed/expired/success states work.

## Milestone 10 --- QA, staging, launch

-   Unit, integration, end-to-end, concurrency tests.
-   Responsive, accessibility, performance, and security review.
-   Validate content with owner.
-   Staging deployment, backup, rollback, domain cutover plan.
-   Obtain owner acceptance. **Exit:** sign-off and launch/rollback plan
    documented.

## Owner decisions required

-   Real package content, prices, dates, and capacity.
-   Hold duration and booking cut-off.
-   Cancellation/refund policy.
-   Agent commission and payout rules.
-   Payment and notification providers.
-   Hosting/database and domain strategy.
-   Privacy policy, terms, and WordPress content/assets to migrate.

## Quality gate for every milestone

Run formatter, lint, type checks, and relevant tests; review
desktop/mobile; inspect loading, empty, error, and success states; check
keyboard/reduced-motion behavior; document changes and limitations.
Never claim a feature is complete unless implemented and tested.
