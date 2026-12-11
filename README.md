# SkateLib

SkateLib is a responsive, client-side skateboard trick **reference library** built with React, TypeScript, Vite, Zustand and CSS. It includes a searchable trick index, aliases, category, difficulty, stance and terrain filters, detail sheets, generated stance-name references, community suggestions, and optional YouTube links.

## Run locally

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

Validate the dataset and run tests:

```bash
npm run validate:data
npm test
```

## Dataset notes

- `src/data/tricks.json` is the static JSON dataset.
- The seed contains **175 base entries** and **174 generated stance-name entries** (349 total rows).
- Generated rows have `parentId` and `variantType: "generated-stance-label"` so they are distinguishable from independently documented trick names.
- Aliases are merged into the canonical entry where a clear equivalence is commonly used (for example, Tre Flip / 360 Flip and Shuvit / Shove-it).
- Difficulty values are editorial browsing estimates, not a universal standard.
- Inventor/year fields remain empty unless attribution has been corroborated; this seed does not guess.
- Prerequisite arrays are empty where the available documentation does not establish a reliable formal progression.

## Extend the dataset

Add a base trick object to `src/data/tricks.json`. Keep IDs unique and lowercase kebab-case. Include a concise neutral description, group/subgroup, terrain, stance labels, difficulty, and aliases where appropriate. A `videoUrl` field may contain a related YouTube URL. For a generated stance-name row, set `parentId` to the base trick ID and `variantType` to `generated-stance-label`. Do not turn arbitrary combinations into canonical tricks: mark uncertain regional or uncommon terminology as such in descriptions and editorial notes.

Run `npm run validate:data` and `npm test` after editing.

## Architecture

- `src/main.tsx`: app shell, search/filter UI, cards and detail modal.
- `src/store.ts`: versioned Zustand/localStorage persistence abstraction.
- `src/data`: static trick catalogue data.
- `scripts/validate-data.mjs`: duplicate, missing-field, parent and prerequisite checks.
- `tests`: dataset integrity tests.

The persistence layer is local-first and can later be replaced with an API-backed repository. No account or backend is required.

## Scope and editorial limitations

This version is an informational taxonomy, not a training guide. It intentionally omits step-by-step trick coaching, practice progression, landed-trick tracking, user profiles, and combo building. Skateboarding trick names are not fully standardized; generated stance labels are naming references, not claims that every stance/trick pairing is conventional or appropriate. Difficulty labels are subjective. Always use appropriate protective equipment and qualified in-person supervision for physical activities.


## Rider profile and catalogue admin (v1.1)

- Open the administration panel with **Command + F6** on macOS or **Ctrl + F6** on Windows/Linux (the visible Admin button also opens it).
- Enter the configured client-side password to edit catalogue metadata: name, category/group, subgroup, editorial difficulty, description, aliases, stance/direction labels, terrain/search tags, attribution, year, prerequisite/parent references, and optional related YouTube URL.
- Catalogue edits are saved in this browser's local storage. Use **Export JSON** to save the edited catalogue, or **Import JSON** to load an export. To publish edits for all visitors, incorporate the exported data into `src/data/tricks.json` and deploy the site again.
- The Rider Profile page supports a rider name, avatar, short bio, preferred terrain, and skate style. Profile data is local to the current browser.

### Community suggestions and shared inbox (v1.2)

The suggestion form works locally out of the box, but local browser storage is not shared between visitors. To enable a shared inbox for all visitors, configure the included Supabase Edge Function:

1. Create a Supabase project.
2. In the Supabase SQL Editor, run `supabase/suggestions.sql`.
3. Install the Supabase CLI and log in, then link this project with `supabase link --project-ref YOUR_PROJECT_REF`.
4. Set the server-side admin password secret to match the password used to unlock the site's admin panel: `supabase secrets set SKATELIB_ADMIN_PASSWORD="YOUR_ADMIN_PASSWORD"`.
5. Deploy the function without JWT verification (it performs its own admin-password check for inbox actions): `supabase functions deploy skatelib-api --no-verify-jwt`.
6. Copy the function URL, put it in `.env` as `VITE_SKATELIB_API_URL=https://YOUR_PROJECT_REF.supabase.co/functions/v1/skatelib-api`, then rebuild and redeploy the site.

The function uses Supabase's server-side service-role key, which must never be added to the website or committed to GitHub. The SQL enables row-level security and grants no direct table access to visitors. The public endpoint accepts only suggestion submissions; inbox reading and moderation require the admin password. Because the existing site's admin gate is client-side, it is still a convenience gate rather than strong identity-based authentication. Use Supabase Auth for a production admin account.

- Admin can create a new catalogue entry with **+ Add new trick**.
- Visitors can submit suggestions; admins can review them in **Suggestion inbox** and accept or reject them.
- Accepting adds the trick to the admin's local catalogue. Export JSON and redeploy to publish accepted entries to every visitor.
- The editor accepts a YouTube URL; the public trick detail displays it as an external related-video link. Review links before publishing.
- Source sections and source-reference fields have been removed from the public interface and seed catalogue.

Without the Supabase URL configured, suggestions are saved only in the current browser and cannot be seen by other visitors.

The profile intentionally focuses on identity and preferences rather than trick-performance or progression scores. The catalogue remains a naming/classification reference and does not provide trick tutorials or coaching instructions.
