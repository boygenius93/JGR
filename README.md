# JGR Talent (Just Genius Recruiting)

Marketing and lead-generation site for JGR Talent, a fractional recruiting
partner for growing healthcare and SaaS companies. Positioning:
**"Hand off what's stuck. We run it alongside your team."**

## Stack

- **Next.js 16** (App Router, TypeScript, static rendering where possible)
- **Tailwind CSS** for styling, with brand tokens in `tailwind.config.ts`
- **Resend** for transactional email (lead notification + prospect confirmation)
- **Vercel Analytics** for lightweight, privacy-respecting conversion tracking
- No database. No authentication. No CRM. This is intentional for V1 — see
  "Future Roadmap" below.

This repository was empty when this build started (no prior app, framework,
or branding to preserve), so the project was scaffolded from scratch rather
than migrated.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in RESEND_API_KEY at minimum
npm run dev
```

```bash
npm run lint       # eslint (flat config, eslint-config-next)
npm run typecheck  # tsc --noEmit
npm run build       # production build
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for the contact form to send email | Server-side only — never exposed to the client. |
| `CONTACT_EMAIL` | No (defaults to `team@jgrtalent.com`) | Inbox that receives new lead notifications. |
| `RESEND_FROM_EMAIL` | No | Verified sending address in Resend (e.g. `JGR Talent <hello@jgrtalent.com>`). Falls back to Resend's shared test sender, which works for development but should be replaced with a verified domain before launch. |
| `NEXT_PUBLIC_BOOKING_URL` | No | Calendly (or similar) link. When set, primary CTAs deep-link to it instead of scrolling to the on-page contact form. |
| `NEXT_PUBLIC_SITE_URL` | No (defaults to a placeholder) | Canonical URL used in metadata, sitemap, and Open Graph tags. Set this to the real production domain. |
| `NEXT_PUBLIC_LINKEDIN_BOOKED_CALL_CONVERSION_ID` | No | Numeric LinkedIn Campaign Manager conversion ID for a completed Calendly booking. Leave unset until the conversion exists. The Insight Tag stays loaded either way. |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | No | GA4 measurement ID in the form `G-XXXXXXXXXX`. Leave unset until the ID exists. Blank or malformed values load no GA4 scripts. |

See `.env.example` for the full list with inline comments.

## Architecture notes

- **No database.** Contact submissions are validated and emailed directly
  from a server-side API route (`app/api/contact/route.ts`) via Resend. No
  candidate or lead data is persisted anywhere in this app.
- **No auth, no client portal, no CRM.** Out of scope for V1 by design —
  see the prompt's phased roadmap (blog/case studies in Phase 2, client
  portal in Phase 3, internal ops platform in Phase 4).
- **Spam prevention** is a honeypot field plus a minimum-fill-time check
  (`lib/validation.ts`), enough for an unauthenticated marketing form
  without adding a CAPTCHA dependency.
- **Booking URL toggle**: `lib/constants.ts` exports `PRIMARY_CTA_HREF`,
  which resolves to `NEXT_PUBLIC_BOOKING_URL` when set, or `#contact`
  (the on-page form) otherwise. All primary CTAs use this constant so the
  toggle is a single environment variable change.
- **Analytics**: `components/AnalyticsListener.tsx` is a single delegated
  click listener that fires a Vercel Analytics custom event for any element
  carrying `data-track="event_name"` — see `Button`'s `trackId` prop. This
  keeps conversion tracking (form started/submitted, booking click, email
  click) out of individual component logic. The same component listens once
  for Calendly `calendly.event_scheduled` and records `booking_completed`
  plus `booked_call`. GA4 loads when `NEXT_PUBLIC_GA4_MEASUREMENT_ID` is a
  valid `G-` ID. LinkedIn and Google Ads booking conversions stay gated
  until their IDs exist.
- **Design tokens** (charcoal/ivory/indigo palette, type scale) live in
  `tailwind.config.ts` and `app/globals.css`. Reusable UI primitives are in
  `components/` (Button, Container, SectionHeader, cards, FAQ accordion);
  page sections are in `components/sections/`.
- **SEO**: metadata lives in `app/layout.tsx` and `lib/metadata.ts`; `app/sitemap.ts` and
  `app/robots.ts` use the Next.js file-convention APIs. Share images are the static
  PNGs in `public/og/` (`default.png`, `series-a-saas.png`, `healthcare.png`).
- **Only verified claims are published.** The brief listed "6+ years
  recruiting experience," "150+ hires," and "95%+ offer acceptance" as
  *potential* metrics. Only the 6+ years figure is corroborated (it's
  restated in the About Derek copy), so the Proof section uses that plus
  methodology framing — no invented placement counts, testimonials, client
  logos, or case studies.

## Deploying to Vercel

1. Import the repository into Vercel.
2. Set the environment variables above in Project Settings → Environment
   Variables (at minimum `RESEND_API_KEY` and `NEXT_PUBLIC_SITE_URL`).
3. Verify a sending domain in Resend and set `RESEND_FROM_EMAIL` before
   sending real lead emails — the fallback `onboarding@resend.dev` sender
   is for testing only.
4. Deploy. Build command and output are the Next.js defaults
   (`next build`); no custom `vercel.json` is required.

## Future roadmap (not built — architecture leaves room for it)

- **Phase 2**: blog / recruiting insights, case studies, testimonials,
  expanded SEO pages, lead tracking.
- **Phase 3**: client portal, hiring pipeline dashboard, secure document
  sharing.
- **Phase 4**: internal recruiting operations platform, CRM integration,
  AI-assisted sourcing workflows.

None of these require reworking the current foundation — they're additive
routes/integrations on top of the existing App Router structure.
