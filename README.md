# Khanh, Unity Game Developer: portfolio

One flagship project, Pirate Match!, presented through technical case studies. Next.js App Router, TypeScript (strict), Tailwind CSS, Framer Motion, Lucide. Every page is static; there is no backend and no database.

## Run locally

Needs Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm test           # checks the prepared turn in the board illustration
npm run build && npm start
```

## Edit the content

All text and personal data live in `src/content`. Components contain no personal data.

| File | Contents |
| --- | --- |
| `profile.ts` | Name, email, links, location, availability, about text |
| `skills.ts` | Skills; `notYet(...)` keeps one hidden |
| `experience.ts` | Experience and education |
| `project.ts` | Pirate Match! description, links, screenshots, results |
| `case-studies/*.ts` | One file per case study |
| `performance.ts` | Profiler measurements |
| `site.ts` | Homepage section switches, SEO text, principles |

**Publish a case study:** complete its sections (`performance`, `tutorial` and `analytics` are in `case-studies/drafts.ts`) and set `published: true`. The page, card, links and sitemap entry follow. In development, a draft opens by URL. Empty sections and missing media are left out.

**Performance:** fill in every environment field and both values of each measured row in `performance.ts`. The report stays hidden until then.

## Replace assets

Put files at these paths under `public/`, then rebuild. A missing file is hidden in production and never leaves a broken image or button. The portrait keeps a neutral silhouette, with its path shown in development.

| Path | Format | Status |
| --- | --- | --- |
| `images/profile/profile.webp` | Portrait, 3:4, about 900x1200 | Present at 345x460, replace with a larger file |
| `documents/Khanh-Unity-Developer-CV.pdf` | Final CV, phone number removed | **Missing** |
| `videos/pirate-match/gameplay-trailer.mp4` | H.264; portrait footage is shown whole | **Missing** |
| `images/pirate-match/cover.webp` | 16:9 key art, also the trailer poster | **Missing** |
| `images/pirate-match/{home,gameplay,gameplay-hard,gameplay-super-hard,loading}.webp` | 828x1792 | Present, replace with current captures |
| `images/pirate-match/{special-items,boosters,obstacles,win,lose,shop,tutorial}.webp` | 828x1792 | **Missing** |
| `videos/pirate-match/level-editor-demo.mp4` | H.264, landscape | **Missing** |
| `images/case-studies/level-editor/editor.webp` | 16:9 | **Missing** |
| `videos/pirate-match/game-feel-demo.mp4` | H.264 | **Missing** |
| `images/case-studies/performance/{profiler-before,profiler-after,memory-profiler,frame-debugger}.webp` | 16:9 | **Missing** |
| `downloads/pirate-match.apk` | Signed release build | **Missing** |

Also missing: a LinkedIn URL (`profile.ts`). For a trailer on YouTube, set `gameplayUrl` in `project.ts`.

A large APK or video may exceed Git host limits. Put it on external storage or a release page if so.

## GitHub Pages

Live at https://dinotang.github.io/. Commit the change, then run `npm run deploy`. It builds the static site and replaces the `gh-pages` branch, which GitHub Pages serves. Pushing to `main` alone does not update the site.

## Deploy to Vercel

1. Never add the Unity project to this repository.
2. In Vercel, choose Add New Project, import the repository and keep the detected Next.js settings.
3. With a custom domain, set `NEXT_PUBLIC_SITE_URL` to it, for example `https://example.com`. Without it, Vercel's production domain is used for canonical links, the sitemap and social previews.
4. Deploy, then open `/sitemap.xml` and check that the addresses are right.

`VERIFICATION.md` records what was tested.
