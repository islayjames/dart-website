@AGENTS.md

## Forge

Product: dart (Forge product 0607f9f5-6259-483c-8689-2ac0ee6e5072); this repository is the Dart marketing site, heydart.com. Base branch: `main`. Merging to `main` deploys to production through Vercel's Git integration (project `dart-website`, team james-simmons-projects).

This is the site's PM charter. The dart product's PM, and the sessions it starts, follow it. It is deliberately lighter than the app's charter in `lightning-lane`: the owner asked for site changes with less ceremony (2026-11-30).

**How a change gets made.**

- Content (wording in guides and pages that Sanity holds) is edited in Sanity Studio (`/studio`), with no pull request.
- A small code change (copy in code, styling, links, a component fix) is one coding session with a tight brief: what to change, which files, what to check. It opens a pull request to `main` with before and after screenshots of each page it touches, at 1440 px and 390 px wide. There is no PRD, TRD, design board or audit.
- A list of small changes is one session working through the list, one pull request.
- Work with a real product decision in it (a new page, pricing, sign-up, analytics) is planned first with `/forge:plan-fix --auto --fixes` or `/forge:plan-feature`, in the dart product.

**Checks before merge.** `npm run lint`, `npm run build` and `npm test` pass; the PM reads the diff and the screenshots, and compares the look with the last owner-approved design. The site has no CI, so these run in the session and their output goes in the pull request.

**Shipped.** A site change is shipped when it is merged into `main`, the Vercel production deployment of that merge commit reports Ready, and the live page on heydart.com shows the change (fetched and checked by the PM).

**Rules.**

- The marketing site keeps its own look: never apply the app's design system to it, and never sync the app's design tokens into it.
- One wording per fact: a fact or price shown on several pages comes from one shared source in `lib/`, never typed on each page.
- Never commit secrets or `.env*` files, `.tmp-*` files, `.next/` or run records.

**Decisions.** The PM decides routine changes within these rules and records each as an OWNER-CALL. New pages, pricing, legal pages, sign-up and anything that collects data, and credentials are the owner's decisions.
