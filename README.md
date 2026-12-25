# HASBOB Portfolio (Astro + TypeScript)

Requires Node.js 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production files in dist/
```

## Structure
- `src/data/site.ts` — all content (edit this)
- `src/components/` — one file per section
- `src/layouts/` — the HTML shell and SEO tags
- `src/pages/` — page composition
- `src/scripts/` — one file per behaviour
- `src/styles/` — one file per area

## Architecture
Component-based, data-driven static site. No MVC/MVP/MVVM: there is no backend or complex app state.

## Contact form
Set `formEndpoint` in `src/data/site.ts` to receive messages by email.
