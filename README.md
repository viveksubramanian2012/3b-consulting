# 3B Consulting SARL — Website

Production website for 3B Consulting SARL, a boutique banking technology consultancy based in Luxembourg.

**Stack:** Next.js 14 (App Router) · TypeScript (strict) · Tailwind CSS · Resend · Plausible Analytics · Vercel

---

## Local development

```bash
npm install
cp .env.example .env.local   # then add your RESEND_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes (for contact form) | Get from resend.com — free tier is fine |

Create a `.env.local` file (not committed):
```
RESEND_API_KEY=re_your_key_here
```

---

## Build

```bash
npm run build    # zero TypeScript errors expected
npm run start    # serve production build locally
```

---

## Deployment (Vercel)

1. Push to GitHub
2. Import repo in Vercel
3. Add `RESEND_API_KEY` in Vercel Project Settings → Environment Variables
4. Deploy

The site is fully statically generated except `/api/contact` (dynamic, server-rendered).

---

## Content

All content is hardcoded — no CMS. To update:

| Content | File |
|---|---|
| Service definitions (names, descriptions, copy) | `lib/services.ts` |
| LinkedIn post teasers (Insights) | `content/insights.ts` |
| Nav links | `components/nav.tsx` |
| Footer links | `components/footer.tsx` |
| Credential bar stats | `components/credential-bar.tsx` |

---

## Pre-launch checklist — PLACEHOLDER items

These are marked `// PLACEHOLDER:` in the codebase. Search for `PLACEHOLDER` to find all instances.

| Item | File | What to do |
|---|---|---|
| **Logo file** | `public/logo.svg` | Replace SVG placeholder with final logo file. Also update `components/nav.tsx` Logo component if using an image file instead of inline SVG. |
| **Contact email** | `app/contact/actions.ts`, `app/contact/page.tsx`, `components/footer.tsx` | Confirm `contact@3bconsulting.lu` is set up and receiving mail |
| **Resend sender domain** | `app/contact/actions.ts` | Verify `3bconsulting.lu` domain in Resend dashboard before sending |
| **LinkedIn URL** | `app/page.tsx`, `app/insights/page.tsx`, `app/contact/page.tsx`, `components/footer.tsx` | Add the real LinkedIn company page URL |
| **Plausible domain** | `app/layout.tsx` | Update `data-domain` once site is live at its final domain |
| **Luxembourg RCS number** | `components/footer.tsx` | Add company registration number in footer |
| **Professional headshot** | `app/about/page.tsx` | Replace the placeholder div with `<Image>` using the actual headshot |
| **LinkedIn post content** | `content/insights.ts` | Replace the 3 placeholder excerpts with real post content and URLs |

### Regulatory review items

Search for `// VIVEK REVIEW:` in `lib/services.ts` — there are 5 service pages with regulatory claims flagged for review before launch.

---

## Analytics

Plausible script is in `app/layout.tsx`. The `data-domain` attribute is set to `3bconsulting.lu`. Update this if deploying to a different domain. Plausible is privacy-first and does not use cookies.

---

## Project structure

```
app/
  layout.tsx                      Root layout (nav, footer, fonts, Plausible)
  page.tsx                        Home
  about/page.tsx                  About
  services/
    page.tsx                      Services overview
    [service-slug]/page.tsx       6 individual service pages
  insights/page.tsx               Insights (LinkedIn teasers)
  contact/
    page.tsx                      Contact page
    actions.ts                    Resend server action
  api/contact/route.ts            REST fallback for contact form
  sitemap.ts                      Auto-generated sitemap
  robots.ts                       robots.txt

components/
  nav.tsx                         Fixed top nav with mobile overlay
  footer.tsx                      Footer with service links
  service-card.tsx                Reusable service card
  credential-bar.tsx              Stats band (home + about)
  contact-form.tsx                Controlled form with server action

lib/
  services.ts                     All 6 service definitions (single source of truth)

content/
  insights.ts                     LinkedIn post teasers
```
