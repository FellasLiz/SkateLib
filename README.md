# SkateLib

SkateLib is a responsive, client-side skateboard trick **reference library** built with React, TypeScript, Vite, Zustand and CSS. It includes a searchable trick index, aliases, category, difficulty, stance and terrain filters, detail sheets, generated stance-name references, and source links.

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
- `src/data/sources.json` stores the bibliography.
- The seed contains **175 base entries** and **174 generated stance-name entries** (349 total rows).
- Generated rows have `parentId` and `variantType: "generated-stance-label"` so they are distinguishable from independently documented trick names.
- Aliases are merged into the canonical entry where a clear equivalence is commonly used (for example, Tre Flip / 360 Flip and Shuvit / Shove-it).
- Difficulty values are editorial browsing estimates, not a universal standard.
- Inventor/year fields remain empty unless attribution has been corroborated; this seed does not guess.
- Prerequisite arrays are empty where the sources do not establish a reliable formal progression.

## Extend the dataset

Add a base trick object to `src/data/tricks.json`. Keep IDs unique and lowercase kebab-case. Include at least one source ID from `sources.json`, a concise neutral description, group/subgroup, terrain, stance labels, difficulty, and aliases where appropriate. For a generated stance-name row, set `parentId` to the base trick ID and `variantType` to `generated-stance-label`. Do not turn arbitrary combinations into canonical tricks: mark uncertain regional or uncommon terminology as such in descriptions and source notes.

Run `npm run validate:data` and `npm test` after editing.

## Architecture

- `src/main.tsx`: app shell, search/filter UI, cards and detail modal.
- `src/store.ts`: versioned Zustand/localStorage persistence abstraction.
- `src/data`: static data and source bibliography.
- `scripts/validate-data.mjs`: duplicate, missing-field, parent and prerequisite checks.
- `tests`: dataset integrity tests.

The persistence layer is local-first and can later be replaced with an API-backed repository. No account or backend is required.

## Scope and editorial limitations

This version is an informational taxonomy, not a training guide. It intentionally omits step-by-step trick coaching, practice progression, landed-trick tracking, user profiles, and combo building. Skateboarding trick names are not fully standardized; generated stance labels are naming references, not claims that every stance/trick pairing is conventional or appropriate. Difficulty labels are subjective. Always use appropriate protective equipment and qualified in-person supervision for physical activities.

## Research references

The seed taxonomy was cross-checked against the following independent references:

- [Complete Skateboarding Trick Glossary](https://skateboardsession.com/skateboarding-tricks-list/) — glossary\n- [Skateboarding Glossary](https://radratvideo.com/glossary/) — glossary\n- [ISCP & SKATZ Glossary Terminology](https://goskatzboarding.com/wp-content/uploads/2021/04/210406_ISCP_SKATZ_GlossaryTerminology_Watermarked.pdf) — technical glossary\n- [Skateboarding Overview — Paris 2024 Team Leaders Guide](https://www.olympic.sk/sites/default/files/field_media_file/2024-07/Paris%202024%20%E2%80%93%20Skateboarding%20Team%20Leaders%20Guide_July%202024.pdf) — sport overview\n- [Skateboard glossary from A to Z](https://blog.skate.ch/en/wiki/glossar) — glossary\n- [Every Skateboard Trick Name, Sorted by Category](https://thrillappeal.com/skateboard-tricks) — categorized reference\n

## Rider profile and catalogue admin (v1.1)

- Open the administration panel with **Command + F6** on macOS or **Ctrl + F6** on Windows/Linux (the visible Admin button also opens it).
- Enter the configured client-side password to edit catalogue metadata: name, category/group, subgroup, editorial difficulty, description, aliases, stance/direction labels, terrain/search tags, attribution, year, prerequisite/parent references, and source IDs.
- Catalogue edits are saved in this browser's local storage. Use **Export JSON** to save the edited catalogue, or **Import JSON** to load an export. To publish edits for all visitors, incorporate the exported data into `src/data/tricks.json` and deploy the site again.
- The Rider Profile page supports a rider name, avatar, short bio, preferred terrain, and skate style. Profile data is local to the current browser.

### Important security and hosting notes

This is a static GitHub Pages app. The admin password is checked in client-side code and is visible to anyone inspecting the built JavaScript; it is only a convenience gate, not secure authentication. Local profile and catalogue changes do not sync across devices or users. A backend and real authentication are required for secure, shared administration.

The profile intentionally focuses on identity and preferences rather than trick-performance or progression scores. The catalogue remains a naming/classification reference and does not provide trick tutorials or coaching instructions.
