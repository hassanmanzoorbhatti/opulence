# Fix missing images on Vercel

## What's wrong

Fifteen of the site's media files (logo, all six service photos, the four car photos, three about photos, and the hero video) don't live in the project. They live on Lovable's CDN and are referenced by pointer files (`*.asset.json`) whose URLs start with `/__l5e/assets-v1/...`.

That path is a root-relative URL served only by Lovable's own hosting layer. On Vercel there is nothing behind `/__l5e/...`, so every one of those requests 404s — which is exactly the broken logo and black service cards in your screenshot. The images that still show (hero backgrounds, interiors, coverage map) are the ones stored normally in the repo.

## The fix

Bring the 15 CDN files back into the project as real files so the build bundles them, the same way the already-working images behave. After this the site is host-agnostic: identical on Lovable preview, Lovable published, and Vercel.

Files to restore:
- `opulence-logo-white.png` (header + footer logo)
- `service-airport / corporate / football / concerts / weddings / hourly .webp`
- `car-eclass / sclass / vclass / rangerover .webp`
- `about-chauffeur / about-story / about-trust .webp`
- `hero-bg.mp4`

## Steps

1. Download each file from its current CDN URL into `src/assets/` under its original filename.
2. Rewrite the six files that reference pointers — `src/lib/services.ts`, `src/lib/fleet.ts`, `src/routes/index.tsx`, `src/routes/about.tsx`, `src/components/site/SiteHeader.tsx`, `src/components/site/SiteFooter.tsx` — to use standard Vite imports (`import logo from "@/assets/opulence-logo-white.png"`) instead of `import x from "....asset.json"` + `x.url`.
3. Remove the now-unused `.asset.json` pointer files.
4. Run a production build and check the built output emits hashed URLs for all 15 files (no `/__l5e/` strings left anywhere in `src/` or `dist/`).
5. Verify the preview renders the logo and service cards correctly before you redeploy.

## Notes

- The hero video is ~2.6 MB and the images total roughly another 700 KB; adding them to the repo is fine and is how Vercel expects to serve them.
- No design, copy, layout, or backend changes — purely how the media is sourced.
- After this lands, deploy again on Vercel and the images will load.
