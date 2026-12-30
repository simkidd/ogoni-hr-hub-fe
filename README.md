# ogoni-hr-hub-frontend
Next.js, TypeScript, Tailwind, TanStack Query, Zustand, Axios, React Hook Form, Zod.

## Run
Needs Node 20.19+.

    npm install
    cp .env.example .env.local
    npm run dev        # http://localhost:3000

Checks: `npm run typecheck`, `npm run build`, `npm start`.

`NEXT_PUBLIC_API_BASE_URL` is the backend address (public, never a secret). The browser calls `/api/v1` on this site and `src/app/api/v1` passes it on, so sign-in works when the two are on different domains. `SESSION_COOKIE_SECRET` must match the backend.

## Screens
Login, registration and sign-in checks call the API. Public pages, sign-up steps, enquiries, apply and save buttons, the entrepreneur dashboard and the admin verification page use live data. The other dashboards, the business profile editor, the funding application steps, application tracking and the other admin pages still show sample text, and most of their buttons do nothing yet. Photo boxes are placeholders.

## Structure
    src/app          routes, split into route groups (group names never appear in the URL)
    src/components   ui, layout, site (public page sections), auth (forms)
    src/lib          API client, errors and shared helpers
    src/lib/api      API calls, one file per resource
    src/hooks        queries (reading data) and mutations (changing it)
    src/stores       Zustand
    src/providers    TanStack Query
    src/interfaces   shapes of what the API sends and receives, one file per resource; dates are ISO strings, money is whole naira

Project docs live in the backend repository, in `docs/`.

## Route groups
Each group's `layout.tsx` supplies the frame that suits its screens, so pages contain only their own content.

    (public)         /, /about, /centres, /contact, and a list and detail page each for /talent, /businesses, /jobs, /funding
    (auth)           /login, /register
    (admin-auth)     /admin/login, for all staff (staff cannot use /login)
    (onboarding)     /onboarding/personal, /professional, /entrepreneur (any account)
    (artisan)        /dashboard/artisan
    (professional)   /dashboard/professional
    (entrepreneur)   /dashboard/entrepreneur
    (funding-application) /applications/new/* (entrepreneur)
    (applicant)      /applications/tracking (artisan, professional, entrepreneur)
    (diaspora)       /dashboard/diaspora
    (employer)       /employer/*
    (admin)          /admin/*, one dashboard for all staff; each role sees its own sections

Frames: public site header and footer; split screen for login and registration; a plain dark screen for the staff login; a narrow column without a menu for onboarding and funding applications; tabs for members and employers; a side menu for staff.

`src/proxy.ts` decides who can open a page before it loads, using the list in `src/lib/access.ts`. Add every new signed-in page to that list. It needs `SESSION_COOKIE_SECRET`, the same value as in the backend.

`page.tsx` and `layout.tsx` files are always server components. Put anything that needs `'use client'` (state, forms, event handlers) in `src/components` and render it from the page.
