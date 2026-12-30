# Project Structure --- Kita Tour Indonesia

Suggested structure. Antigravity must inspect the workspace and adapt to
the selected framework/version instead of blindly creating unused
directories.

``` text
kita-tour-indonesia/
├── PRD.md
├── ANTIGRAVITY_PROMPT.md
├── README.md
├── PROJECT_STRUCTURE.md
├── IMPLEMENTATION_PLAN.md
├── .env.example
├── package.json
├── next.config.ts
├── tsconfig.json
├── public/
│   ├── images/
│   │   ├── destinations/
│   │   ├── packages/
│   │   └── brand/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── destinations/
│   │   │   ├── packages/
│   │   │   ├── about/
│   │   │   └── contact/
│   │   ├── (auth)/login/
│   │   ├── account/
│   │   ├── agent/
│   │   ├── admin/
│   │   ├── api/
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── destinations/
│   │   ├── packages/
│   │   ├── booking/
│   │   ├── account/
│   │   ├── agent/
│   │   └── admin/
│   ├── features/
│   │   ├── auth/
│   │   ├── destinations/
│   │   ├── packages/
│   │   ├── schedules/
│   │   ├── inventory/
│   │   ├── bookings/
│   │   ├── payments/
│   │   ├── agents/
│   │   └── commissions/
│   ├── lib/
│   │   ├── auth/
│   │   ├── db/
│   │   ├── validation/
│   │   ├── permissions/
│   │   └── utils/
│   ├── services/
│   │   ├── booking/
│   │   ├── inventory/
│   │   ├── payment/
│   │   └── notification/
│   ├── hooks/
│   ├── types/
│   └── config/
├── database/
│   ├── migrations/
│   └── seeds/
├── docs/
│   ├── decisions/
│   ├── api/
│   └── operations/
└── tests/
    ├── unit/
    ├── integration/
    └── e2e/
```

## Organization rules

-   Keep route components focused on composition.
-   Put business logic in feature modules/services.
-   Reuse design-system components.
-   Enforce authorization and validation on the server.
-   Centralize database access and migrations.
-   Keep inventory mutation transaction-safe.
-   Hide payment providers behind an integration interface.
-   Separate demo seeds from production data.
-   Never commit `.env` or credentials.
-   Add directories when their features are implemented.
