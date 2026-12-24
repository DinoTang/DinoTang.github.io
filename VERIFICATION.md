# Verification report

24 December 2026, Windows 11, Node.js 24, production build served locally, Google Chrome.

| Check | Result |
| --- | --- |
| `npm run typecheck`, `npm run lint`, `npm run build` | Passed, no errors |
| `npm test` | 3 of 3 passed |
| 9 pages: one h1, description, canonical link, social image | Passed |
| axe accessibility scan, 9 pages at 1280 px | No violations |
| Horizontal overflow at 320, 375, 768, 1024, 1280, 1920 px, 9 pages | None |
| Console and network errors, 9 pages | None |
| Internal links and anchors | All resolve |
| Draft studies (performance, tutorial, analytics) and an unknown address | 404 |
| Sitemap has 9 pages and no drafts; robots.txt and social image load | Passed |
| Skip link, copy email, mobile menu, contents list, gallery keys and focus return | Passed |
| Main content with JavaScript off | Visible |
| Missing portrait, CV, trailer, APK | Buttons and media hidden, portrait silhouette kept |
| The same files added temporarily (development server) | Shown; CV and APK download; video is requested only after Play and portrait footage is not cropped |
| github.com/DinoTang | Responds 200 |

## Lighthouse, mobile preset, final build, three runs per page

| Page | Performance | Accessibility | Best practices | SEO | LCP | Total blocking time | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 72, 70, 73 | 100 | 100 | 100 | 1.1 s | 1.57 to 2.25 s | 0 |
| Pirate Match! | 72, 73, 72 | 100 | 100 | 100 | 0.9 to 1.0 s | 1.47 to 1.73 s | 0 |

Performance is below the 90 target because of total blocking time. The figure varies with load on this computer: an earlier build with the same home page code measured 90, 74 and 89. Measure again on the deployed site before quoting a number.

## Not tested

Vercel deployment, Safari, Firefox, real phones, screen readers. None of the Unity project's tests were run for this site.
