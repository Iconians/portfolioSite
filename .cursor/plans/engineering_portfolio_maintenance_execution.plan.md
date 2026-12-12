---
name: Engineering Portfolio Maintenance Execution Plan
overview: "Accepted maintenance execution plan for branch synchronization, dependency maintenance, and image optimization (cache TTL and responsive sizes). Task 001 ACCEPTED; Task 002 N/A; Task 003 ACCEPTED; Task 004 ACCEPTED; Task 005 ACCEPTED; Task 006 ACCEPTED; Task 007 ACCEPTED; Task 008 ACCEPTED; Task 009 ACCEPTED; Task 010 ACCEPTED; Task 011 ACCEPTED; Task 012 ACCEPTED; Task 013 ACCEPTED; Task 014 NOT AUTHORIZED."
todos:
  - id: ep-mnt-001
    content: "Task 001 — Inspect branch divergence, refs, and Dependabot PR #270 — ACCEPTED"
    status: completed
  - id: ep-mnt-002
    content: "Task 002 — Execute approved branch synchronization — N/A"
    status: cancelled
  - id: ep-mnt-003
    content: "Task 003 — Establish vulnerability and dependency baseline — ACCEPTED"
    status: completed
  - id: ep-mnt-004
    content: "Task 004 — Apply approved compatible dependency updates and lockfile refresh — ACCEPTED"
    status: completed
  - id: ep-mnt-005
    content: "Task 005 — Re-audit dependencies and verify clean validation baseline — ACCEPTED"
    status: completed
  - id: ep-mnt-006
    content: "Task 006 — Independent Architecture & Security review of dependency maintenance — ACCEPTED"
    status: completed
  - id: ep-mnt-007
    content: "Task 007 — Independent QA validation of dependency maintenance baseline — ACCEPTED"
    status: completed
  - id: ep-mnt-008
    content: "Task 008 — Reconfirm Next.js image defaults and set `minimumCacheTTL` — ACCEPTED"
    status: completed
  - id: ep-mnt-009
    content: "Task 009 — Derive and implement responsive `sizes` on the four image components — ACCEPTED"
    status: completed
  - id: ep-mnt-010
    content: "Task 010 — Add scoped image regression tests and verify `sizes`/`srcset` and freshness — ACCEPTED"
    status: completed
  - id: ep-mnt-011
    content: "Task 011 — Verify human-approved DB target for `npm run ci` (conditional) — ACCEPTED"
    status: completed
  - id: ep-mnt-012
    content: "Task 012 — Independent Architecture & Security review of image optimization — ACCEPTED"
    status: completed
  - id: ep-mnt-013
    content: "Task 013 — Independent QA validation of image optimization and release readiness — ACCEPTED"
    status: completed
  - id: ep-mnt-014
    content: "Task 014 — Production deployment and post-deployment telemetry validation — NOT AUTHORIZED"
    status: pending
---

# Engineering Portfolio — Maintenance Execution Plan

- **Repository:** `/Users/claytoncripe/freelance-work/DevLaunchSystems/engineering-portfolio`
- **Status:** `ACCEPTED`
- **Working branch:** `site-updates` (approved; local `main` untouched)
- **Dependabot PR #270:** Intended to be superseded by Phase 2 dependency maintenance; left open until replacement updates are validated and merged.
- **Governance:** Follow `AGENTS.md`, `.cursor/rules.mdc`, `.agents/domains/*`, `stacks/nextjs-typescript.md`, `repo/portfolio-validation.md`, and `git-production.md`. Git writes, dependency/lockfile edits, `eslint.config.mjs` edits, database migrations, and deployment require explicit human authorization.
- **Plan-wide rules:** Never run `npm audit fix --force`, suppress security alerts, weaken validation checks, or introduce unauthorized dependency upgrades. Tasks 001–012 use only the non-migration validation commands (`npm run audit:production`, `npm run lint`, `npm run typecheck`, `npm test`, `npx prisma validate`, `npm run build`, `npm run build-storybook`). Migration-capable `npm run ci` (`db:migrate:deploy`) may run only in Task 013, and only after both explicit human DB-target authorization and Task 011 database target verification; no database migration may execute before both.
- **Residual vulnerabilities and CI:** Treat separately: (a) successful audit results, (b) failed audits with documented remediation blockers, (c) Architecture/Security risk assessment, (d) human residual risk acceptance, and (e) actual CI and deployment eligibility. QA independently reproduces audit results and reports actual pass/fail; Architecture/Security assesses security risk but does not give final risk acceptance; the human retains final residual-risk acceptance authority (S-3, S-4). Human acceptance of residual risk does not constitute a passing audit or override existing CI requirements. If unresolved vulnerabilities prevent required CI checks (`npm run audit:production` / `npm run ci`) from passing, the release is blocked until an authorized, governance-compliant resolution is established. Keep dependency maintenance and image optimization separately verifiable. Preserve existing architecture, image quality, accessibility, SEO, visual presentation, and `package-lock.json` integrity.
- **Out of scope:** CRM or Platform API changes; database schema/migration implementation work; Cloudflare or R2 pipeline changes; new image services; disabling optimization globally; changing `formats`, `qualities`, `deviceSizes`, or `imageSizes`; modifying `ProjectCard`, `AboutContent`, or raw `<img>` surfaces; unrelated refactoring; new architecture/policy docs.

## Key Inspection Findings Affecting Execution

- **Branch state:** The human has already synchronized `site-updates` with `origin/main`. `site-updates` is currently at `c180cfe` (merged from `origin/main` `164eb62` on 2026-12-11 21:31 PT and pushed), so it is 0 behind `origin/main` and 3 ahead (preserving the two governance commits `4d28b52` and `48a9720`, plus the zero-diff merge). Local `main` (`e2a5d56`) is stale. Dependabot PR #270 (`@types/react` `19.2.17 → 19.2.18`) is open and stale against `19.3.3`; its failing check could not be read locally because `gh` is not authenticated. The authorized untracked execution plan file (`.cursor/plans/engineering_portfolio_maintenance_execution.plan.md`) is expected and does not count as a dirty working tree.
- **Current `npm run audit:production` fails (exit 1):** Local production audit reports 9 vulnerabilities (2 critical: `next`, `cross-spawn`; 6 high: `zod`, `sharp`, `source-map-js`, `prisma`, `@prisma/config`, `effect`; 1 moderate). Full local audit reports 45 vs. GitHub’s 34 on the default branch. `prisma`, `@prisma/config`, and `effect` currently flag major-only fixes (and Storybook dev criticals are major-only), and `@prisma/client` (`7.9.1`) is skewed from `prisma` (`7.10.0`).
- **Validation & DB gate:** `npm run ci` runs `audit:production`, `lint`, `db:migrate:deploy`, `prisma validate`, and `build`—it does not run `typecheck` or `npm test` (`bun test`), which `repo/portfolio-validation.md` requires separately. Tasks 001–012 use the non-migration validation commands. Migration-capable `npm run ci` runs only in Task 013, after explicit human authorization of a target database (such as the disposable `ci` database used by `npm run ci:github`) and Task 011 verification of that target.

## Task Summary

| ID | Task | Department | Depends on | Status |
|---|---|---|---|---|
| 001 | Inspect branch divergence, refs, and Dependabot PR #270 | Planner/Architect | — | ACCEPTED |
| 002 | Execute approved branch synchronization | Engineering Lead | 001 | N/A (no additional Git synchronization required) |
| 003 | Establish vulnerability and dependency baseline | Architecture/Security | 002 | ACCEPTED |
| 004 | Apply approved compatible dependency updates and lockfile refresh | Frontend/UI | 003 | ACCEPTED |
| 005 | Re-audit dependencies and verify clean validation baseline | Frontend/UI | 004 | ACCEPTED |
| 006 | Independent Architecture & Security review of dependency maintenance | Architecture/Security | 005 | ACCEPTED |
| 007 | Independent QA validation of dependency maintenance baseline | QA/Testing | 005, 006 | ACCEPTED |
| 008 | Reconfirm Next.js image defaults and set `minimumCacheTTL` | Frontend/UI | 007 | ACCEPTED |
| 009 | Derive and implement responsive `sizes` on the four image components | Frontend/UI | 008 | ACCEPTED |
| 010 | Add scoped image regression tests and verify `sizes`/`srcset` and freshness | Frontend/UI | 008, 009 | ACCEPTED |
| 011 | Verify human-approved DB target for `npm run ci` (conditional) | Data/Database | 010 | ACCEPTED |
| 012 | Independent Architecture & Security review of image optimization | Architecture/Security | 010 | ACCEPTED |
| 013 | Independent QA validation of image optimization and release readiness | QA/Testing | 010, 011, 012 | ACCEPTED |
| 014 | Production deployment and post-deployment telemetry validation | Human | 013 | NOT AUTHORIZED |

---

## Phase 1 — Branch Synchronization

### Task 001 — Inspect branch divergence, refs, and Dependabot PR #270
- **Department:** Planner/Architect
- **Depends on:** None
- **Status:** `ACCEPTED`
- **Goal:** Confirm exact commit history across `main`, `origin/main`, `site-updates`, and `origin/site-updates`, confirm the two unique governance commits (`4d28b52`, `48a9720`) and merge `c180cfe`, identify PR #270’s failing check, and determine whether any additional synchronization is required, given that the human has already synchronized `site-updates` with `origin/main`.
- **Deliverables:** Read-only branch divergence summary, PR #270 failing-check diagnosis, and a recommendation for Task 002 (additional sync actions, or N/A).
- **Definition of Done:**
  - [x] Confirmed unique commits on `site-updates` and verified no application changes are lost or duplicated.
  - [x] Identified PR #270’s failing check and whether PR #270 will be superseded by dependency maintenance.
  - [x] Determined whether additional synchronization is required; documented exact Git commands only if it is.
  - [x] Confirmed working-tree state, treating the authorized untracked execution plan file as expected.
- **Constraints:** Read-only; no Git writes, fetches that modify local branches, merges, or rebases.
- **STOP (S-1):** Human accepts the Task 001 verification and confirms `site-updates` as the working branch, PR #270 disposition, and either authorizes exact Git sync steps or accepts Task 002 as N/A if no additional synchronization is required.

### Task 002 — Execute approved branch synchronization
- **Department:** Engineering Lead
- **Depends on:** 001
- **Status:** `N/A (no additional Git synchronization required)`
- **Goal:** Execute only the S-1-approved Git synchronization actions so the working branch is clean, synchronized, and preserves the unique governance commits; or record N/A if S-1 accepted that no additional synchronization is required.
- **Deliverables:** Clean synchronized working branch verified via `git status` and commit ancestry, or an N/A record.
- **Definition of Done:**
  - [ ] Executed only S-1-approved Git operations and preserved `4d28b52` and `48a9720`, or recorded Task 002 as N/A per S-1.
  - [ ] Working tree on the approved working branch is clean apart from the authorized untracked execution plan file.
- **Constraints:** Do not perform unnecessary Git operations merely to complete Task 002.

---

## Phase 2 — Dependency Maintenance

### Task 003 — Establish vulnerability and dependency baseline
- **Department:** Architecture/Security
- **Depends on:** 002
- **Status:** `ACCEPTED`
- **Goal:** Establish the complete vulnerability and outdated-package baseline on the synchronized branch from both GitHub Dependabot alerts and local audits, and prepare the `git-production.md`-compliant change proposal.
- **Deliverables:** Classified vulnerability inventory (severity, direct vs. transitive, production vs. dev exposure), compatible patch/minor update list (including `next`, `react`/`react-dom`, `@types/react`, `zod`, `sharp`, `cross-spawn`, `source-map-js`, Prisma 7.x skew), separate major-upgrade list (`prisma`/`@prisma/config`/`effect`, Storybook, `eslint`, etc.) with changelog/breaking-change notes, and lockfile/security impact summary.
- **Definition of Done:**
  - [ ] Captured baseline counts from GitHub Dependabot alerts and local `npm audit --omit=dev` and `npm audit`. (local `npm` audits captured; GitHub Dependabot alerts inaccessible — accepted limitation, not verified)
  - [x] Classified every alert by severity, direct/transitive status, and prod/dev exposure.
  - [x] Separated compatible patch/minor fixes from major/breaking upgrades; documented Prisma skew and PR #270 disposition.
- **STOP (S-2):** Human authorizes exact dependency updates, lockfile regeneration, major-upgrade decisions (approve or defer), and PR #270 disposition. Database-target authorization for `npm run ci` is handled later in Task 011.

### Task 004 — Apply approved compatible dependency updates and lockfile refresh
- **Department:** Frontend/UI
- **Depends on:** 003
- **Status:** `ACCEPTED`
- **Goal:** Apply only S-2-approved dependency updates while maintaining framework/React/TypeScript/ESLint compatibility and reproducible lockfile integrity.
- **Deliverables:** Updated `package.json` and `package-lock.json` matching S-2 authorization; any minor compatibility adjustments strictly required by approved updates.
- **Definition of Done:**
  - [x] Applied only S-2-approved updates; no unauthorized majors, new dependencies, or `npm audit fix --force`.
  - [x] Next.js, React, TypeScript (`@typescript/typescript6` / `@typescript/native`), ESLint, and Prisma packages remain version-compatible.
  - [x] `package-lock.json` is consistent and reproduces cleanly (`npm ci` compatible).
- **S-2 authorized scope:**
  - **Approved:** consolidated Architecture/Security proposal — compatible patch/minor updates; exact Prisma alignment at `7.10.1`; `effect` `3.22.6` override; `minimatch` Option B only (Option A requires separate authorization if Option B fails); coordinated Tiptap `3.35.2` update and associated overrides; removal of redundant `deepmerge-ts` and inert `@prisma/dev` / `@hono/node-server` overrides after verification.
  - **Deferred/retained:** retain Storybook `10.6.10` (defer Storybook 11); defer unsupported, prerelease, and unapproved major upgrades; retain production audit and CI deployment requirements.

### Task 005 — Re-audit dependencies and verify clean validation baseline
- **Department:** Frontend/UI
- **Depends on:** 004
- **Status:** `ACCEPTED`
- **Goal:** Measure pre- vs. post-maintenance vulnerability counts, document any unresolved vulnerabilities with remediation blockers, and establish the non-migration validation baseline before image optimization work starts.
- **Deliverables:** Pre/post vulnerability comparison table, unresolved-vulnerability risk list (package, blocker, residual risk), and validation command results.
- **Validation:** Run only `npm run audit:production`, `npm run audit:all`, `npm run lint`, `npm run typecheck`, `npm test`, `npx prisma validate`, `npm run build`, and `npm run build-storybook`.
- **Definition of Done:**
  - [x] Recorded pre- vs. post-maintenance vulnerability counts for both production and full dependency trees.
  - [x] Documented every unresolved vulnerability with affected package, remediation blocker, and residual risk; zero suppressed alerts.
  - [x] Recorded actual audit results: successful, or failed with documented remediation blockers.
  - [x] All other non-migration validation commands pass; residual-risk acceptance is not recorded as a passing audit.

### Task 006 — Independent Architecture & Security review of dependency maintenance
- **Department:** Architecture/Security
- **Depends on:** 005
- **Status:** `ACCEPTED`
- **Goal:** Independently review dependency and lockfile changes, verify no weakened controls, and assess the security risk of any remaining unresolved vulnerabilities (final residual-risk acceptance remains with the human at S-3).
- **Deliverables:** Security review findings and risk assessment for all remaining vulnerabilities, including whether they block required CI checks.
- **Definition of Done:**
  - [x] Verified lockfile integrity, absence of unauthorized major/new packages, and intact security/CI controls.
  - [x] Assessed the security risk of every remaining vulnerability and identified any that prevent required CI checks from passing; did not record risk acceptance.

### Task 007 — Independent QA validation of dependency maintenance baseline
- **Department:** QA/Testing
- **Depends on:** 005, 006
- **Status:** `ACCEPTED`
- **Goal:** Independently reproduce the post-maintenance validation baseline and confirm the repository is clean before image optimization begins.
- **Deliverables:** Independent QA verdict (`PASS` / `FAIL` / `BLOCKED`) with reproduced command outputs and any skipped checks explicitly reported as not run.
- **Definition of Done:**
  - [x] Independently reproduced `audit:production`, `lint`, `typecheck`, `npm test`, `npx prisma validate`, `npm run build`, and `npm run build-storybook` (non-migration commands only).
  - [x] Reported actual audit pass/fail results; failed audits list documented remediation blockers and are not reported as passed.
  - [x] Reported CI eligibility separately from any Architecture/Security assessment or human residual-risk acceptance.
- **STOP (S-3):** Human accepts the dependency maintenance baseline and, if applicable, records residual-risk acceptance before authorizing Phase 3 image optimization. Residual-risk acceptance does not make a failed audit pass or override CI requirements; if unresolved vulnerabilities prevent required CI checks from passing, the release remains blocked until an authorized, governance-compliant resolution is established.

---

## Phase 3 — Image Optimization

### Task 008 — Reconfirm Next.js image defaults and set `minimumCacheTTL`
- **Department:** Frontend/UI
- **Depends on:** 007
- **Status:** `ACCEPTED`
- **Goal:** Reconfirm effective Next.js image optimization defaults on the updated Next.js version, then configure `images.minimumCacheTTL: 2678400` in `next.config.ts`.
- **Deliverables:** Updated `next.config.ts` and brief confirmation of installed Next.js image defaults and upstream `max-age` precedence.
- **Definition of Done:**
  - [x] Confirmed installed Next.js image defaults after Phase 2 updates remain consistent with investigation findings.
  - [x] Set `images.minimumCacheTTL: 2678400` in `next.config.ts`.
  - [x] Preserved existing `remotePatterns` and left `formats`, `qualities`, `deviceSizes`, and `imageSizes` unchanged.

### Task 009 — Derive and implement responsive `sizes` on the four image components
- **Department:** Frontend/UI
- **Depends on:** 008
- **Status:** `ACCEPTED`
- **Goal:** Derive accurate `sizes` expressions directly from the actual rendered layouts and update all four components without altering visual presentation, loading behavior, alt text, or interactions.
- **Deliverables:** Updated `sizes` attributes in:
  - `src/components/patterns/GalleryThumbnailGrid.tsx` (640px `sm:` grid breakpoint, container padding/gap, ~614px max width)
  - `src/components/Portfolio/ProjectDetailHero.tsx` (responsive container ~1248px max width; retain `width`, `height`, `priority`, and layout)
  - `src/components/patterns/ArticleCard.tsx` (verified across both Home `FeaturedArticles` and `/blogs` `blogWrapper` grid contexts)
  - `src/components/Admin/PortfolioList.tsx` (aligned with `AdminShellClient` `md:` 2-column grid, `lg:` 256px sidebar, `max-w-6xl` padding, and `<Card className="p-6">`)
- **Definition of Done:**
  - [x] Derived each `sizes` expression from actual component and parent container CSS/breakpoints rather than report approximations.
  - [x] Updated all four components while preserving `alt` text, loading/priority behavior, gallery/lightbox interaction, and layout.
  - [x] Left `ProjectCard`, `AboutContent`, and raw `<img>` surfaces unchanged.

### Task 010 — Add scoped image regression tests and verify `sizes`/`srcset` and freshness
- **Department:** Frontend/UI
- **Depends on:** 008, 009
- **Status:** `ACCEPTED`
- **Goal:** Add narrowly scoped regression tests and verify rendered `sizes`/`srcset` behavior, cache configuration, and replacement freshness.
- **Deliverables:** Scoped unit/regression tests covering `next.config.ts` (`minimumCacheTTL` and preserved image config) and the four components’ `sizes` definitions; viewport/DPR verification notes (including admin list with an admin session); replacement-freshness check (new storage key/URL per upload); non-migration validation results.
- **Validation:** `npm run audit:production`, `npm run lint`, `npm run typecheck`, `npm test`, `npx prisma validate`, `npm run build`, `npm run build-storybook`.
- **Definition of Done:**
  - [x] Added narrowly scoped regression tests aligned with the repo’s `bun test` unit suite.
  - [x] Verified generated `sizes` and `srcset` across representative viewports and DPRs for all four components (including `/admin/portfolio`).
  - [x] Verified cache TTL configuration and confirmed media replacement still mints new storage keys/public URLs.
  - [x] Non-migration validation commands pass (`audit:production`, `lint`, `typecheck`, `npm test`, `npx prisma validate`, `npm run build`, `npm run build-storybook`); any audit failure is recorded with its documented remediation blocker and is not treated as passed.

---

## Phase 4 — Independent Validation & Deployment Readiness

### Task 011 — Verify human-approved DB target for `npm run ci` (conditional)
- **Department:** Data/Database
- **Depends on:** 010
- **Status:** `ACCEPTED`
- **Goal:** Obtain explicit human DB-target authorization for migration-capable `npm run ci` (`db:migrate:deploy`) in Task 013, verify the exact approved disposable/target Postgres database, and confirm zero impact to any non-approved database. If the human does not authorize a target, record N/A and `npm run ci` is not run.
- **Deliverables:** Verified target DB identity and human authorization record, or explicit N/A record.
- **Definition of Done:**
  - [x] Recorded explicit human DB-target authorization (or human-approved N/A) before any `db:migrate:deploy` execution.
  - [x] Verified the authorized target database and confirmed no non-approved or production database is targeted.
  - [x] Executed no migration in this task.

### Task 012 — Independent Architecture & Security review of image optimization
- **Department:** Architecture/Security
- **Depends on:** 010
- **Status:** `ACCEPTED`
- **Goal:** Independently review the image optimization changes against repository architecture, security, and caching boundaries.
- **Deliverables:** Architecture & Security sign-off covering `next.config.ts`, responsive `sizes` changes, cache-staleness/same-key overwrite boundaries, and scope adherence.
- **Definition of Done:**
  - [x] Verified `next.config.ts` preserves `remotePatterns` and does not weaken security or optimization controls.
  - [x] Confirmed replacement-freshness assumptions and out-of-scope boundaries were respected.
  - [x] Confirmed combined Phase 2 + Phase 3 diff introduces no architectural or security regressions.

### Task 013 — Independent QA validation of image optimization and release readiness
- **Department:** QA/Testing
- **Depends on:** 010, 011, 012
- **Status:** `ACCEPTED`
- **Goal:** Independently verify functional behavior, responsive `sizes`/`srcset`, accessibility, visual presentation, and repository validation checks across the combined changes.
- **Deliverables:** Independent QA verdict (`PASS` / `FAIL` / `BLOCKED`) with reproduced validation results and any skipped checks explicitly labeled as not run.
- **Definition of Done:**
  - [x] Independently reproduced `audit:production`, `lint`, `typecheck`, `npm test`, `npx prisma validate`, `npm run build`, and `npm run build-storybook`, plus `npm run ci` only after both explicit human DB-target authorization and Task 011 target verification.
  - [x] Reported actual audit pass/fail results; if unresolved vulnerabilities prevent `npm run audit:production` or `npm run ci` from passing, reported the release as blocked.
  - [x] Verified rendered `sizes`/`srcset`, alt text, layout, accessibility, gallery/lightbox interaction, and `/admin/portfolio` rendering.
  - [x] Confirmed no skipped check is reported as passed.
- **STOP (S-4):** Human acceptance checkpoint, including final residual-risk acceptance, before commit, push, PR merge, or production deployment. Residual-risk acceptance does not override failing required CI checks; a blocked release is not eligible for deployment.

### Task 014 — Production deployment and post-deployment telemetry validation
- **Department:** Human
- **Depends on:** 013
- **Status:** `NOT AUTHORIZED`
- **Goal:** Deploy the accepted changes to production and validate Vercel image transformation reduction over time.
- **Deliverables:** Production deployment and post-deploy observations of image availability, transformation consumption, requested widths, transfer size, LCP, and CLS, compared against pre-deployment measurements.
- **Definition of Done:**
  - [ ] Human committed, pushed, and deployed to production.
  - [ ] Immediately after deployment, production images load and render correctly on home, blog index, project detail (gallery and lightbox), and `/admin/portfolio`, with no broken images or layout shifts.
  - [ ] Recorded pre-deployment and post-deployment daily transformation consumption from Vercel usage.
  - [ ] Recorded requested width distribution before and after deployment and confirmed reduced oversized widths (e.g., 3840px).
  - [ ] Recorded image transfer size, LCP, and layout stability (CLS) before and after deployment, with no regression.
  - [ ] Completed the initial 7-day effectiveness review, accounting for traffic differences, gradual expiry of previously cached variants, and ISR (`revalidate = 3600`).
  - [ ] Completed the 30-day rolling allowance review against the Vercel rolling 30-day usage window.
  - [ ] Production monitoring remains pending until the applicable effectiveness checks are completed.
