# PRD --- Kita Tour Indonesia

**Project folder:** `kita-tour-indonesia`\
**Version:** 1.0 · Initial specification · Google Antigravity

## 1. Product overview

Kita Tour Indonesia is a modern travel discovery and booking platform
connecting customers, travel agents, and administrators through shared
tour inventory. The new platform is developed independently; the
existing WordPress website remains the reference for branding, business
information, and content. Do not modify the live WordPress site during
development.

**Vision:** Make it easy to discover destinations, compare tours, check
departure availability, and book online.

## 2. User roles

-   **Customer:** browse destinations/packages, search and filter,
    inspect itinerary and inclusions, check schedules, book, pay, and
    manage bookings.
-   **Travel Agent:** apply for approval, browse packages and shared
    availability, book for customers, track sales and commissions,
    access promotional materials.
-   **Administrator:** manage content, destinations, packages,
    schedules, inventory, bookings, payments, agents, commissions, and
    reports.

## 3. Design system

**Direction:** Hybrid Luxury + Immersive Explorer. Combine cinematic
travel imagery and restrained parallax with editorial layouts, clean
booking controls, and clear CTAs.

  Token          Hex         Use
  -------------- ----------- --------------------------------
  Lime Green     `#B0E454`   CTA, highlights, active states
  Forest Green   `#224F10`   Brand surfaces, dark sections
  Soft Ivory     `#EAFFD0`   Light backgrounds
  Jet Black      `#0D0D0D`   Typography

Primary typeface: Plus Jakarta Sans. Use accessible contrast, responsive
layouts, and consistent spacing. Use GSAP/ScrollTrigger selectively for
parallax/reveal effects and Framer Motion for small interactions.
Respect `prefers-reduced-motion`.

## 4. Public website

-   **Homepage:** cinematic hero, navigation, destination/date search,
    featured destinations/packages, why choose us, agent CTA,
    testimonials, footer.
-   **Destination listing/detail:** search, categories, gallery,
    attractions, related packages, available departures.
-   **Package listing/detail:** filters, gallery, overview, itinerary,
    inclusions/exclusions, price, schedules, availability, booking CTA.
-   **About/contact:** company information, contact details, inquiry
    form.
-   **Customer account:** registration/login, profile, booking history,
    payment status, trip details.

## 5. Booking and inventory

Booking flow: select package → select departure → check server-side
availability → choose participants → enter details → create temporary
inventory hold → pay → verify payment server-side → confirm booking.
Expired/failed holds release seats.

Customer and agent bookings share the same schedule capacity. Use
database transactions/locking or equivalent concurrency-safe logic to
prevent overselling. Availability states: Available, Limited Seats,
Fully Booked, Closed, Cancelled. Hold duration, limited-seat threshold,
booking cut-off, cancellation, and refund rules require owner
confirmation.

## 6. Travel Agent portal

Agent application requires administrator approval before transactions.
Dashboard shows bookings, sales, commission, recent activity. Agents can
browse packages, check shared availability, create customer bookings,
track statuses, and access approved promotional materials. Commission
may support fixed or percentage rules; actual policy and payout process
require owner approval.

## 7. Admin dashboard

Manage destinations, packages, categories, images, itineraries,
inclusions/exclusions, departure schedules, capacity, prices, holds,
bookings, payments, agents, commission rules, homepage content,
promotions, testimonials, and audit logs.

## 8. Payments and notifications

Payment gateway and notification providers must be selected by the
owner. Verify payment server-side through signed webhooks; make webhook
processing idempotent; store transaction references; never trust browser
redirects as proof of payment; never expose secrets in client code. Do
not simulate real payment success or notification delivery.

## 9. Demo content --- West Sumatra

Destinations: Harau Valley (Lima Puluh Kota), Lake Maninjau (Agam),
Bukittinggi, Istano Basa Pagaruyung (Tanah Datar), Mentawai Islands.

  -------------------------------------------------------------------------
  Demo package        Duration     Demo price  Demo capacity Demo available
  ------------- -------------- -------------- -------------- --------------
  Harau Valley            3D2N    Rp1,250,000             20             12
  Escape                                                     

  Minangkabau             2D1N      Rp950,000             20              5
  Heritage Trip                                              

  Mentawai                4D3N    Rp3,500,000             16              8
  Island                                                     
  Adventure                                                  
  -------------------------------------------------------------------------

All prices, dates, capacities, and availability are illustrative only.
Clearly label demo data. Production inventory must come from the
database and authorized admin updates.

## 10. Technical recommendation

Next.js, TypeScript, Tailwind CSS, PostgreSQL, secure authentication,
server-side authorization, database migrations/seeds,
GSAP/ScrollTrigger, and Framer Motion. Confirm hosting, database
provider, authentication, and payment gateway before production.

Core entities: users, customer_profiles, agent_profiles, destinations,
tour_packages, package_categories, package_images, itineraries,
departure_schedules, bookings, booking_participants, inventory_holds,
payments, commissions, agent_transactions, promotions, testimonials,
notifications, audit_logs.

## 11. Security and quality

Hash passwords; enforce server-side role authorization; isolate
customer/agent records; validate inputs; rate-limit sensitive endpoints;
protect sessions/secrets; verify webhooks; audit important changes; use
transactional inventory; provide loading/empty/error states; optimize
images and performance; support mobile and reduced motion.

## 12. Development phases

1.  Foundation and design system.
2.  Public website and discovery pages.
3.  Schedules, calendar, inventory, booking.
4.  Customer account.
5.  Agent portal and commissions.
6.  Admin dashboard.
7.  Payment/notification integrations.
8.  QA, staging, owner approval, launch.

## 13. Acceptance criteria

-   Responsive pages use the approved brand system.
-   Admin can manage destinations, packages, and schedules.
-   Customer can book a departure.
-   Availability is server-side and shared with agents.
-   Concurrent requests cannot oversell quota.
-   Expired holds release inventory.
-   Payment status is verified and idempotent.
-   Agents require approval and cannot access unauthorized records.
-   Demo content is not presented as live production data.
-   Features are not called complete until implemented and tested.

## 14. Owner decisions before production

Confirm package content/prices/dates/capacity; hold duration and booking
cut-off; cancellation/refund policy; agent commission/payout rules;
payment gateway; notification provider; hosting/database; domain;
privacy policy/terms; and WordPress content/assets to migrate.

## 15. Project rules

Keep the existing WordPress site untouched until approval. Build
separately in staging. Preserve Kita Tour branding. Use West Sumatra as
demo content only. Do not invent business policies, real availability,
or payment success. Keep code modular and test each phase.
