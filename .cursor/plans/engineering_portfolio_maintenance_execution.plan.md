---
name: Engineering Portfolio Maintenance Execution Plan
overview: "Accepted maintenance execution plan amended for Node.js/npm standardization (Bun removal) and article rendering remediation. Tasks 001, 003–013 ACCEPTED; Task 002 N/A; Task 014 superseded by Task 025 (deployment on HOLD); Task 015 ACCEPTED (S-5 approved; Vercel dashboard Node setting remains subject to human verification); Tasks 016–019 ACCEPTED (Node.js/npm standardization scope); article rendering remediation amendment (Tasks 020–025) ACCEPTED; Tasks 020–022 ACCEPTED (with documented framework-level malformed-URL limitation); Task 023 ACCEPTED; Task 024 ACCEPTED (S-6 accepted); Task 025 NOT AUTHORIZED (human-owned, pending human verification and deployment decisions)."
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
    content: "Task 014 — Production deployment and post-deployment telemetry validation — SUPERSEDED BY TASK 025 (HOLD)"
    status: cancelled
  - id: ep-mnt-015
    content: "Task 015 — Finalize Bun usage audit, Node runtime alignment, and migration strategy — ACCEPTED (S-5 approved; Vercel dashboard Node setting remains subject to human verification)"
    status: completed
  - id: ep-mnt-016
    content: "Task 016 — Standardize runtime configuration, package scripts, and lockfile on Node.js/npm — ACCEPTED (Node.js/npm standardization scope)"
    status: completed
  - id: ep-mnt-017
    content: "Task 017 — Migrate test infrastructure and all 86 test files to Vitest — ACCEPTED (Node.js/npm standardization scope)"
    status: completed
  - id: ep-mnt-018
    content: "Task 018 — Clean up Bun-specific repository configuration and documentation — ACCEPTED (Node.js/npm standardization scope)"
    status: completed
  - id: ep-mnt-019
    content: "Task 019 — Implementation-owner validation of Node.js/npm standardization — ACCEPTED (Node.js/npm standardization scope)"
    status: completed
  - id: ep-mnt-020
    content: "Task 020 — Remediate article MDX rendering, slug resolution, and fallback domain typo — ACCEPTED (human exception: framework-level malformed-URL HTTP 500 under next start)"
    status: completed
  - id: ep-mnt-021
    content: "Task 021 — Add focused regression coverage for article rendering and slug resolution — ACCEPTED"
    status: completed
  - id: ep-mnt-022
    content: "Task 022 — Implementation-owner validation of article rendering remediation — ACCEPTED"
    status: completed
  - id: ep-mnt-023
    content: "Task 023 — Independent Architecture & Security review of combined Node.js/npm standardization and article rendering remediation — ACCEPTED"
    status: completed
  - id: ep-mnt-024
    content: "Task 024 — Independent QA validation of the combined release and full CI — ACCEPTED"
    status: completed
  - id: ep-mnt-025
    content: "Task 025 — Human preview verification, production deployment, and post-deployment telemetry validation — NOT AUTHORIZED"
    status: pending
---

# Engineering Portfolio — Maintenance Execution Plan

- **Repository:** `/Users/claytoncripe/freelance-work/DevLaunchSystems/engineering-portfolio`
- **Status:** `ACCEPTED (Tasks 001, 003–013 ACCEPTED; Task 002 N/A; Task 014 superseded by 025; Task 015 ACCEPTED (S-5 approved; Vercel dashboard Node setting remains subject to human verification); Tasks 016–019 ACCEPTED (Node.js/npm standardization scope); article rendering remediation amendment ACCEPTED; Tasks 020–022 ACCEPTED (with documented framework-level malformed-URL limitation); Task 023 ACCEPTED; Task 024 ACCEPTED (S-6 accepted); Task 025 NOT AUTHORIZED (human-owned, pending human verification and deployment decisions))`
- **Working branch:** `site-updates` (approved; local `main` untouched)
- **Git baseline:** `site-updates` at `4c12013` (1 commit ahead of `origin/site-updates`, containing accepted Tasks 001–013 and this tracked plan file); founder's unstaged `AGENTS.md` changes (`+9/-1`) must be preserved untouched.
- **Dependabot PR #270:** Intended to be superseded by Phase 2 dependency maintenance; left open until replacement updates are validated and merged.
- **Governance:** Follow `AGENTS.md`, `.cursor/rules.mdc`, `.agents/domains/*`, `stacks/nextjs-typescript.md`, `repo/portfolio-validation.md`, and `git-production.md`. Git writes, dependency/lockfile edits, `eslint.config.mjs` edits, database migrations, and deployment require explicit human authorization.
- **Plan-wide rules:** Never run `npm audit fix --force`, suppress security alerts, weaken validation checks, or introduce unauthorized dependency upgrades. Tasks 001–012 use only the non-migration validation commands (`npm run audit:production`, `npm run lint`, `npm run typecheck`, `npm test`, `npx prisma validate`, `npm run build`, `npm run build-storybook`). Migration-capable `npm run ci` (`db:migrate:deploy`) may run only in an explicitly designated validation task: Task 013 (completed Phase 4) or Task 024 (combined Phase 5 / Phase 5B release validation; formerly Task 021). Each execution requires its own explicit human DB-target authorization, and the target must be verified before execution (Task 011 verified the Task 013 target; for Task 024 see its DB-target note). No database migration may execute before both authorization and target verification.
- **Residual vulnerabilities and CI:** Treat separately: (a) successful audit results, (b) failed audits with documented remediation blockers, (c) Architecture/Security risk assessment, (d) human residual risk acceptance, and (e) actual CI and deployment eligibility. QA independently reproduces audit results and reports actual pass/fail; Architecture/Security assesses security risk but does not give final risk acceptance; the human retains final residual-risk acceptance authority (S-3, S-4). Human acceptance of residual risk does not constitute a passing audit or override existing CI requirements. If unresolved vulnerabilities prevent required CI checks (`npm run audit:production` / `npm run ci`) from passing, the release is blocked until an authorized, governance-compliant resolution is established. Keep dependency maintenance and image optimization separately verifiable. Preserve existing architecture, image quality, accessibility, SEO, visual presentation, and `package-lock.json` integrity. Phase 5 S-5 approved decisions: standardize on Node.js 24 and npm; `engines.node: "24.x"`; GitHub Actions `node-version: "24"` in `.github/workflows/ci.yml` and `.github/workflows/security-audit.yml`; add `npm run typecheck` and `npm test` to `ci.yml` without removing or weakening any existing check; add exact devDependencies `vitest` `4.1.12` and `tsx` `4.23.15`; remove `@types/bun` and obsolete Bun-specific artifacts (`src/types/bun-test.d.ts`, untracked local `bun.lock`, the `.gitignore` `bun.lock` entry); update `package-lock.json`. The approved Node 24 target (`"24.x"`) is separate from the actual Vercel dashboard Node setting, which remains subject to human verification (not verified in Task 015). Preserve historical phase reports (`docs/phase-10`, `docs/phase-11`, etc.), the founder's unstaged `AGENTS.md` changes, and all accepted application, image optimization, and dependency security improvements. Phase 5 dependency changes beyond these approved items remain unauthorized. Accepted Phase 2 security improvements and Phase 3 image optimizations must be preserved, and no security controls may be weakened. Phase 5 and Phase 5B validation tasks (016–023) use only the non-migration validation commands; full `npm run ci` runs only in Task 024 under the migration gate above. Phase 5B article rendering remediation is limited to: adding `next-mdx-remote` to `transpilePackages` in `next.config.ts` while preserving all existing configuration and security controls; correcting article slug resolution for existing percent-encoded and special-character URLs with safe malformed-encoding handling and no double decoding; correcting the `src/lib/portfolio/public-project.ts` fallback domain typo; and adding focused regression coverage. Phase 5B excludes database slug or content changes, MDX architecture refactors, dependency additions/upgrades/downgrades, unrelated editor or accessibility corrections, and CRM, Platform API, or R2 changes. Previously accepted image optimization, Node.js/npm, and dependency security improvements, and all existing test coverage and security controls, must be preserved.
- **Out of scope:** CRM or Platform API changes; database schema/migration implementation work; Cloudflare or R2 pipeline changes; new image services; disabling optimization globally; changing `formats`, `qualities`, `deviceSizes`, or `imageSizes`; modifying `ProjectCard`, `AboutContent`, or raw `<img>` surfaces; unrelated refactoring; new architecture/policy docs; Phase 5 excludes dependency changes beyond Bun removal and test/script migration, and edits to `AGENTS.md` or governance files.

## Key Inspection Findings Affecting Execution

- **Branch state:** The human has already synchronized `site-updates` with `origin/main`. `site-updates` is currently at `c180cfe` (merged from `origin/main` `164eb62` on 2026-12-11 21:31 PT and pushed), so it is 0 behind `origin/main` and 3 ahead (preserving the two governance commits `4d28b52` and `48a9720`, plus the zero-diff merge). Local `main` (`e2a5d56`) is stale. Dependabot PR #270 (`@types/react` `19.2.17 → 19.2.18`) is open and stale against `19.3.3`; its failing check could not be read locally because `gh` is not authenticated. The authorized untracked execution plan file (`.cursor/plans/engineering_portfolio_maintenance_execution.plan.md`) is expected and does not count as a dirty working tree.
- **Current `npm run audit:production` fails (exit 1):** Local production audit reports 9 vulnerabilities (2 critical: `next`, `cross-spawn`; 6 high: `zod`, `sharp`, `source-map-js`, `prisma`, `@prisma/config`, `effect`; 1 moderate). Full local audit reports 45 vs. GitHub’s 34 on the default branch. `prisma`, `@prisma/config`, and `effect` currently flag major-only fixes (and Storybook dev criticals are major-only), and `@prisma/client` (`7.9.1`) is skewed from `prisma` (`7.10.0`).
- **Validation & DB gate:** `npm run ci` runs `audit:production`, `lint`, `db:migrate:deploy`, `prisma validate`, and `build`—it does not run `typecheck` or `npm test` (`bun test`), which `repo/portfolio-validation.md` requires separately. Tasks 001–012 use the non-migration validation commands. Migration-capable `npm run ci` ran in Task 013 (completed Phase 4) and may run in Phase 5 only in Task 024 (formerly Task 021), in each case after explicit human authorization of a target database (the `npm run ci:github` environment variable does not define the approved target) and verification of that target.

- **Phase 5 Bun baseline:** `npm run dev` (`bun run --bun next dev --turbopack`), `npm test`/`test:watch` (`bun test`), 5 `scripts/*.ts` commands, `@types/bun`, `src/types/bun-test.d.ts`, untracked `bun.lock`, 86 `bun:test` files (79 using `@/*`, 1 `.tsx` using `mock.module` twice), `README.md` (19 mentions), `docs/ARCHITECTURE.md` (1 mention); zero Bun usage in `src/` app code, `prisma/`, `AGENTS.md`, or `.agents/**`; recommended Node-compatible runner: **Vitest**; Node version alignment needed across CI (Node 22), local (Node 24), CRM (`^24.11.0`), and Vercel.
- **Phase 5 DB target:** Task 011 verified the Neon Engineering Portfolio development branch (branch `br-lucky-wave-afyjp8n7`, endpoint `ep-soft-unit-afy8gqhn`, database `neondb`), which Task 013 used successfully; Task 011 did not verify any local database. Task 011 verification may be reused for Task 024 (formerly Task 021) with renewed explicit human authorization and immediate QA preflight verification, provided the target, database configuration, and migration set remain unchanged. The human has renewed authorization for migration-capable `npm run ci` during Task 024 (formerly Task 021) only against that Neon development branch, provided zero migrations are pending and QA verifies target, configuration, and migration status immediately beforehand.
- **Node 24 target vs. Vercel setting:** Approved target is Node 24 (`engines.node: "24.x"`; local Node v24.23.0; Vercel docs list 24.x as supported). The live Vercel dashboard Node setting is not verified and remains subject to human verification in Task 025 / before production deployment.
- **Article rendering (accepted Engineering Lead investigation):** Defect A — `next-mdx-remote` (`6.0.0`) is not transpiled, causing `MDXRemote` SSR to fail with HTTP 500 on `/blogs/[slug]`; approved fix is adding `"next-mdx-remote"` to `transpilePackages` in `next.config.ts`. Defect B — `src/app/blogs/[slug]/page.tsx` passes `params.slug` undecoded to `getPostBySlug` (`src/lib/mdx.ts` → `getArticleBySlug`), so the two special-character article URLs (`Why-Most-Small-Businesses-Don’t-Need-Another-Website-They-Need-Better-Systems`, `Why-Every-Software-Project-Should-Start-With-Questions-Not Code`) 404; the page defines no `generateMetadata`. `src/lib/portfolio/public-project.ts:55` falls back to the misspelled domain `https://www.clytoncripe.com`. `src/app/api/articles/[slug]/route.ts` also passes `params.slug` undecoded but is not in the approved remediation scope.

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
| 014 | Production deployment and post-deployment telemetry validation | Human | 013 | SUPERSEDED BY 025 (HOLD) |
| 015 | Finalize Bun usage audit, Node runtime alignment, and migration strategy | Planner/Architect | 013 | ACCEPTED (S-5 approved; Vercel dashboard Node setting remains subject to human verification) |
| 016 | Standardize runtime configuration, package scripts, and lockfile on Node.js/npm | Frontend/UI | 015 | ACCEPTED (Node.js/npm standardization scope) |
| 017 | Migrate test infrastructure and all 86 test files to Vitest | Frontend/UI | 016 | ACCEPTED (Node.js/npm standardization scope) |
| 018 | Clean up Bun-specific repository configuration and documentation | Frontend/UI | 016, 017 | ACCEPTED (Node.js/npm standardization scope) |
| 019 | Implementation-owner validation of Node.js/npm standardization | Frontend/UI | 016, 017, 018 | ACCEPTED (Node.js/npm standardization scope) |
| 020 | Remediate article MDX rendering, slug resolution, and fallback domain typo | Frontend/UI | 019 | ACCEPTED (with documented malformed-URL exception) |
| 021 | Add focused regression coverage for article rendering and slug resolution | Frontend/UI | 020 | ACCEPTED |
| 022 | Implementation-owner validation of article rendering remediation | Frontend/UI | 020, 021 | ACCEPTED |
| 023 | Independent Architecture & Security review of combined Node.js/npm standardization and article rendering remediation | Architecture/Security | 019, 022 | ACCEPTED |
| 024 | Independent QA validation of the combined release and full CI | QA/Testing | 019, 022, 023 | ACCEPTED |
| 025 | Human preview verification, production deployment, and post-deployment telemetry validation | Human | 024 | NOT AUTHORIZED |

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
- **STOP (S-4):** Human acceptance checkpoint, including final residual-risk acceptance, before commit, push, PR merge, or production deployment. Residual-risk acceptance does not override failing required CI checks; a blocked release is not eligible for deployment. (REOPENED — superseded by S-6 following Phase 5 Node.js/npm standardization; production deployment on HOLD)

### Task 014 — Production deployment and post-deployment telemetry validation
- **Department:** Human
- **Depends on:** 013
- **Status:** `SUPERSEDED BY TASK 025 (production deployment on HOLD pending Phase 5 and Phase 5B)`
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
- **Note:** All criteria are carried forward into Task 025.

---

## Phase 5 — Node.js / npm Standardization

### Task 015 — Finalize Bun usage audit, Node runtime alignment, and migration strategy
- **Department:** Planner/Architect
- **Depends on:** 013
- **Status:** `ACCEPTED (S-5 approved; Vercel dashboard Node setting remains subject to human verification)`
- **Goal:** Finalize the Bun usage audit and replacement strategy for Node.js/npm standardization.
- **Deliverables:**
  - Confirmed Node version alignment across Vercel, CI, and local environments.
  - Verification of whether the 5 `scripts/*.ts` files run under native Node TypeScript execution or require `tsx`.
  - Vitest migration plan for all 86 test files, including `mock.module` in `tests/unit/images/responsive-image-sizes.test.tsx`.
  - `git-production.md`-compliant minimal dependency proposal for `vitest`, optional `tsx`, and removing `@types/bun`.
- **Definition of Done:**
  - [ ] Confirmed exact Node version alignment across Vercel, CI, and local environments. (local Node 24, CI Node 22 → "24", and Vercel-docs support for the "24.x" target verified and approved; live Vercel dashboard Node setting remains subject to human verification — not verified)
  - [x] Verified whether the 5 `scripts/*.ts` files work under native Node TypeScript execution or require `tsx`.
  - [x] Confirmed the Vitest migration plan for all 86 tests, including `mock.module` in `responsive-image-sizes.test.tsx`.
  - [x] Produced the minimal dependency proposal for `vitest`, optional `tsx`, and removing `@types/bun`.
- **Constraints:** Read-only; preserve the founder's unstaged `AGENTS.md` changes.
- **STOP (S-5):** Strategy approved at S-5 with the decisions recorded in Plan-wide rules. Tasks 016–022 still require explicit human authorization before starting.

### Task 016 — Standardize runtime configuration, package scripts, and lockfile on Node.js/npm
- **Department:** Frontend/UI
- **Depends on:** 015
- **Status:** `ACCEPTED (Node.js/npm standardization scope)`
- **Goal:** Apply only S-5-approved changes so runtime configuration, package scripts, and the lockfile use Node.js/npm only.
- **Deliverables:** Updated `package.json` and `package-lock.json` (exact devDependencies `vitest` `4.1.12` and `tsx` `4.23.15`; `@types/bun` removed; `engines.node: "24.x"`); Node/npm `dev`, `test` (`vitest run`), `test:watch` (`vitest`), and `scripts/*.ts` (`tsx`) commands; `node-version: "24"` in both GitHub workflows; `npm run typecheck` and `npm test` added to `ci.yml`; Bun type artifacts removed.
- **Definition of Done:**
  - [x] Applied only S-5-approved dependency and lockfile changes to `package.json` and `package-lock.json` (exact devDependencies `vitest` `4.1.12` and `tsx` `4.23.15`).
  - [x] Updated `dev` to `prisma generate && next dev --turbopack` (removed `--bun`).
  - [x] Updated `test` (`vitest run`), `test:watch` (`vitest`), and the 5 `scripts/*.ts` commands (`tsx`) to Node/npm.
  - [x] Removed `@types/bun` and `src/types/bun-test.d.ts`.
  - [x] Set `engines.node: "24.x"` and `node-version: "24"` in `.github/workflows/ci.yml` and `.github/workflows/security-audit.yml`.
  - [x] Added `npm run typecheck` and `npm test` to `.github/workflows/ci.yml` without removing or weakening any existing check.
  - [x] Confirmed `.husky/pre-commit` operates without Bun.
  - [x] `package-lock.json` remains consistent and `npm ci` compatible.

### Task 017 — Migrate test infrastructure and all 86 test files to Vitest
- **Department:** Frontend/UI
- **Depends on:** 016
- **Status:** `ACCEPTED (Node.js/npm standardization scope)`
- **Goal:** Move the test suite from `bun:test` to Vitest while preserving every existing test case and coverage.
- **Deliverables:** Minimal `vitest.config.ts`; all 86 test files migrated to Vitest.
- **Definition of Done:**
  - [x] Added minimal `vitest.config.ts` resolving the `@/*` alias and TSX without a DOM runtime.
  - [x] Migrated all 86 test files from `bun:test` to `vitest`.
  - [x] Replaced `mock.module` in `tests/unit/images/responsive-image-sizes.test.tsx` with `vi.mock`.
  - [x] Preserved every existing test case and coverage, including Phase 3 image tests.
  - [x] `npm test` passes completely without Bun.

### Task 018 — Clean up Bun-specific repository configuration and documentation
- **Department:** Frontend/UI
- **Depends on:** 016, 017
- **Status:** `ACCEPTED (Node.js/npm standardization scope)`
- **Goal:** Remove remaining Bun-specific configuration and documentation without touching historical reports or governance files.
- **Deliverables:** Bun artifacts and references cleaned up; zero remaining active Bun requirements.
- **Definition of Done:**
  - [x] Removed untracked local `bun.lock` and the `.gitignore` `bun.lock` entry.
  - [x] Updated `README.md`, `docs/ARCHITECTURE.md`, and the two media-URL script comments to Node/npm.
  - [x] Preserved historical phase reports (`docs/phase-10`, `docs/phase-11`, etc.) and the founder's unstaged `AGENTS.md` changes untouched.
  - [x] Verified zero remaining active Bun requirements.

### Task 019 — Implementation-owner validation of Node.js/npm standardization
- **Department:** Frontend/UI
- **Depends on:** 016, 017, 018
- **Status:** `ACCEPTED (Node.js/npm standardization scope)`
- **Goal:** Validate the standardization under Node/npm without Bun.
- **Validation:** Normal `npm run dev` with cold-cache and warm-cache remote `/_next/image` requests (widths 640, 1200, 1920, 3840); `npm run audit:production`, `npm run lint`, `npm run typecheck`, `npm test`, `npx prisma validate`, `npm run build`, `npm run build-storybook`.
- **Definition of Done:**
  - [x] Normal `npm run dev` serves cold-cache and warm-cache remote `/_next/image` requests at widths 640, 1200, 1920, and 3840 without errors.
  - [x] Non-migration validation commands pass, with actual audit results reported, and `.github/workflows/ci.yml` includes `npm run typecheck` and `npm test` with all pre-existing checks retained.
  - [x] Accepted Phase 2 security improvements and Phase 3 image optimizations remain intact.
  - [x] `AGENTS.md` is untouched.

---

## Phase 5B — Article Rendering Remediation

### Task 020 — Remediate article MDX rendering, slug resolution, and fallback domain typo
- **Department:** Frontend/UI
- **Depends on:** 019
- **Status:** `ACCEPTED (with documented framework-level malformed-URL exception)`
- **Goal:** Fix the universal `MDXRemote` SSR HTTP 500 on article pages, the special-character article slug 404s, and the fallback domain typo without changing database content, MDX architecture, or dependencies.
- **Deliverables:**
  - `"next-mdx-remote"` added to `transpilePackages` in `next.config.ts`, preserving all existing configuration (`webpack`, `images`, `serverExternalPackages`, `turbopack`, `experimental`) and security controls.
  - Corrected article slug resolution at the `src/app/blogs/[slug]/page.tsx` boundary (`params.slug` → `getPostBySlug` in `src/lib/mdx.ts`), or a small dedicated helper used there, so existing percent-encoded and special-character URLs resolve, including `Why-Most-Small-Businesses-Don’t-Need-Another-Website-They-Need-Better-Systems` and `Why-Every-Software-Project-Should-Start-With-Questions-Not Code`.
  - Verified decoding behavior: malformed percent-encoding is handled safely (no uncaught `URIError` or HTTP 500; resolves to the existing not-found behavior), and already-decoded slugs are not decoded twice.
  - `src/lib/portfolio/public-project.ts:55` fallback corrected from `https://www.clytoncripe.com` to `https://www.claytoncripe.com`.
- **Not included:** Database slug or content changes; MDX architecture refactor; dependency additions, upgrades, or downgrades; unrelated editor or accessibility corrections; CRM, Platform API, or R2 changes; changes to `src/app/api/articles/[slug]/route.ts` or the `README.md` domain typo.
- **Definition of Done:**
  - [x] Added `"next-mdx-remote"` to `transpilePackages` in `next.config.ts` with all existing configuration and security controls preserved.
  - [x] Corrected `/blogs/[slug]` slug resolution so both special-character article URLs and percent-encoded slugs resolve to the stored article.
  - [ ] Verified decoding behavior handles malformed percent-encoding safely and does not double decode.
  - [x] Corrected the `getSiteUrl()` fallback domain in `src/lib/portfolio/public-project.ts`.
  - [x] Confirmed no database slug/content, MDX architecture, or dependency changes.
- **Human exception:** Accepted with the unchecked framework-level malformed-encoding criterion preserved. Next.js 16.5.1 can return HTTP 500 for malformed percent-encoded requests before page execution under `next start`; no site-wide request guard is authorized. Subject to independent Architecture/Security assessment (Task 023) and Vercel preview verification (Task 025). Newly noted article SEO metadata and raw cover-image optimization gaps are acknowledged as future maintenance items.

### Task 021 — Add focused regression coverage for article rendering and slug resolution
- **Department:** Frontend/UI
- **Depends on:** 020
- **Status:** `ACCEPTED`
- **Goal:** Add focused regression coverage that would catch a recurrence of the article SSR failure and the special-character slug 404s.
- **Deliverables:**
  - Regression test(s) exercising the actual Next.js server rendering path (not exclusively mocked unit rendering) verifying serialized MDX renders without React null-dispatcher or invalid hook errors.
  - Focused slug-resolution tests covering percent-encoded and special-character slugs (curly apostrophe and space), safe handling of malformed percent-encoding, and no double decoding.
  - Regression coverage for the `next.config.ts` `transpilePackages` entry and the corrected fallback domain, if not already covered.
- **Definition of Done:**
  - [x] Added regression coverage exercising the actual Next.js server rendering path for article MDX rendering.
  - [x] Added slug-resolution coverage for percent-encoded/special-character slugs, malformed percent-encoding, and no double decoding.
  - [x] Preserved all existing test coverage; `npm test` passes.

### Task 022 — Implementation-owner validation of article rendering remediation
- **Department:** Frontend/UI
- **Depends on:** 020, 021
- **Status:** `ACCEPTED`
- **Goal:** Validate the article rendering remediation alongside the accepted Node.js/npm and image optimization baselines.
- **Validation:** All 19 published article URLs (including both special-character URLs) requested under normal `npm run dev` and under the local production build (`npm run build && npm run start`); `npm run audit:production`, `npm run lint`, `npm run typecheck`, `npm test`, `npx prisma validate`, `npm run build`, `npm run build-storybook`.
- **Definition of Done:**
  - [x] All 19 published articles return HTTP 200 with actual rendered article content under normal `npm run dev` and under the local production build (`npm run build && npm run start`).
  - [x] Both special-character article URLs resolve with HTTP 200 and rendered content.
  - [x] Existing published URLs, MDX components, metadata, SEO, and article presentation are preserved, with zero React dispatcher or invalid hook errors.
  - [x] Regression coverage confirmed to exercise the actual Next.js server rendering path; `npm test`, lint, typecheck, and build pass.
  - [x] Previously accepted image optimization, Node.js/npm, and dependency security improvements, and existing security controls, remain intact; `AGENTS.md` is untouched.

### Task 023 — Independent Architecture & Security review of combined Node.js/npm standardization and article rendering remediation
- **Department:** Architecture/Security
- **Depends on:** 019, 022
- **Status:** `ACCEPTED`
- **Goal:** Independently review the combined release (Node.js/npm standardization and article rendering remediation) for dependency, runtime, architecture, security, and governance compliance.
- **Deliverables:** Architecture & Security review findings.
- **Definition of Done:**
  - [x] Verified minimal dependency footprint and `package-lock.json` integrity.
  - [x] Verified Node.js runtime alignment with production and CI.
  - [x] Verified no security, audit, or CI controls were weakened.
  - [x] Verified image optimization and security posture preserved.
  - [x] Verified no unauthorized edits to governance files or `AGENTS.md`.
  - [x] Verified `next.config.ts` adds only `transpilePackages: ["next-mdx-remote"]` and preserves all existing configuration and security controls.
  - [x] Verified slug decoding is safe: malformed percent-encoding does not crash, no double decoding, and no database slug/content changes, MDX architecture refactor, or dependency drift.
  - [x] Verified the fallback domain correction and that article rendering remediation stays within the approved Phase 5B scope.

### Task 024 — Independent QA validation of the combined release and full CI
- **Department:** QA/Testing
- **Depends on:** 019, 022, 023
- **Status:** `ACCEPTED`
- **Goal:** Independently validate the combined Node.js/npm standardization and article rendering remediation, image delivery, test suite, and full CI.
- **Deliverables:** Independent QA verdict (`PASS` / `FAIL` / `BLOCKED`), with any skipped check explicitly reported as not run.
- **Definition of Done:**
  - [x] Reproduced the normal dev command (`npm run dev`) with cold-cache and warm-cache remote image requests.
  - [x] Completed browser smoke checks, including the lightbox and `/admin/portfolio`.
  - [x] Verified a clean-cache production build (`npm run build` + `next start`).
  - [x] Reproduced the complete test suite (`npm test`), `npm run typecheck`, `npm run lint`, `npm run audit:production`, and `npm run build-storybook`.
  - [x] Executed full `npm run ci` only against the human-authorized and Task 011-verified Neon development branch under the DB-target conditions below; no migration implicitly authorized.
  - [x] Confirmed the CI workflow changes (Node `24`, added `npm run typecheck` and `npm test`) preserve all pre-existing checks.
  - [x] Verified all 19 published articles return HTTP 200 with actual rendered article content under normal `npm run dev` and a clean-cache local production build.
  - [x] Verified both special-character article URLs resolve correctly; MDX components, metadata, SEO, and article presentation are preserved; zero React dispatcher or invalid hook errors.
  - [x] Verified regression coverage exercises the actual Next.js server rendering path, not exclusively mocked unit rendering.
  - [x] Issued a `PASS` / `FAIL` / `BLOCKED` verdict with skipped checks reported as not run.
- **DB target:** Task 011 verified the Neon Engineering Portfolio development branch (branch `br-lucky-wave-afyjp8n7`, endpoint `ep-soft-unit-afy8gqhn`, database `neondb`), which Task 013 used successfully. That verification may be reused for Task 024, provided the target, database configuration, and migration set remain unchanged. The human has renewed authorization for migration-capable `npm run ci` during Task 024 only against that Neon development branch, provided zero migrations are pending and QA verifies the target, database configuration, and migration status immediately beforehand. If any condition is not met, `npm run ci` is not run and is reported as not run; a changed target, configuration, or migration set requires new Data/Database verification.
- **STOP (S-6 — Reopened Pre-Deployment Gate):** Human acceptance before commit, push, Vercel preview verification, and production deployment. Production deployment remains on HOLD until S-6 is accepted.

### Task 025 — Human preview verification, production deployment, and post-deployment telemetry validation
- **Department:** Human
- **Depends on:** 024
- **Status:** `NOT AUTHORIZED`
- **Goal:** Verify the Vercel preview, deploy to production, and validate image optimization effectiveness, carrying forward all Task 014 criteria.
- **Deliverables:** Vercel preview verification, production deployment, and post-deployment observations.
- **Definition of Done:**
  - [ ] Verified the Vercel preview build, remote image rendering, and responsive `sizes` under Vercel's Node runtime.
  - [ ] Verified all 19 published articles, including both special-character article URLs, return HTTP 200 with actual rendered article content on the Vercel preview deployment.
  - [ ] Human verified the Vercel dashboard Node version and confirmed it matches the approved Node 24 target (`"24.x"`) before production deployment.
  - [ ] Human committed, pushed, and deployed to production.
  - [ ] Immediately after deployment, production images load and render correctly on home, blog index, project detail (gallery and lightbox), and `/admin/portfolio`, with no broken images or layout shifts.
  - [ ] Recorded pre-deployment and post-deployment daily transformation consumption from Vercel usage.
  - [ ] Recorded requested width distribution before and after deployment and confirmed reduced oversized widths (e.g., 3840px).
  - [ ] Recorded image transfer size, LCP, and layout stability (CLS) before and after deployment, with no regression.
  - [ ] Completed the initial 7-day effectiveness review, accounting for traffic differences, gradual expiry of previously cached variants, and ISR (`revalidate = 3600`).
  - [ ] Completed the 30-day rolling allowance review against the Vercel rolling 30-day usage window.
  - [ ] Production monitoring remains pending until the applicable effectiveness checks are completed.
