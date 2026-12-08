# HSM International website

Marketing site and product catalogue for HSM International Limited, Abuja.
Built by EW Studio with Next.js 16, Tailwind CSS 4 and Sanity CMS.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: works without any keys
npm run dev                  # http://localhost:3000
```

Without a Sanity project ID the site uses the starter content in
`src/content/seed.ts` (taken from HSM's signed brief).

## Pages

| Route | What it is |
| --- | --- |
| `/` | Image slider, product range, biscuit spotlight, story, lab, distributor call-to-action |
| `/products` | Catalogue with category filter chips (biscuits, bread, confectionery) |
| `/products/[slug]` | Product page: photos, pack sizes, ingredients, NAFDAC number, bulk-order links |
| `/about` | Story, values, quality lab, NAFDAC table (`/about#quality`) |
| `/distributors` | Distributor application and wholesale order forms |
| `/contact` | Head office and factory details, map, contact form, real product photos |

SEO: per-page titles and descriptions, Organization and Product JSON-LD,
`sitemap.xml`, `robots.txt`, AVIF/WebP images, static prerendering.

## Sanity CMS (`/studio`)

1. `cd studio && npm install`
2. `npx sanity init --env` (or create a project at sanity.io/manage) and put
   the project ID in `studio/sanity.cli.ts` / `SANITY_STUDIO_PROJECT_ID` and in
   the site's `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. `npm run seed` loads all products, categories, slides and settings.
4. `npm run deploy` publishes the Studio to `https://hsm-international.sanity.studio`.
5. In sanity.io/manage → API:
   - add the site's domain under CORS origins,
   - create an Editor token → `SANITY_WRITE_TOKEN` (stores form enquiries),
   - add a webhook to `https://<site>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>`
     so edits go live within seconds.

## Enquiry forms

Each submission is emailed through Resend (`RESEND_API_KEY`,
`ENQUIRY_TO_EMAIL`) and saved in the Studio under **Enquiries** when
`SANITY_WRITE_TOKEN` is set. In production, if neither is configured, the form
shows the phone number and email instead of silently losing the lead.

## Deploy

Import the repository in Vercel, add the variables from `.env.example`, and
point the domain at it.
