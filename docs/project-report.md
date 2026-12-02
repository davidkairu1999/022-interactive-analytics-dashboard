# Project 022 — Interactive Analytics Dashboard

**PASS — Implemented. Personal learning remains pending; this is not Completed.**

Verification date: 2026-12-02.

## Published application evidence

- Public repository: [022-interactive-analytics-dashboard](https://github.com/davidkairu1999/022-interactive-analytics-dashboard).
- Verified application commit: [`a56dbc11c050eb4b50a2092fb9ae9a63812e5b0f`](https://github.com/davidkairu1999/022-interactive-analytics-dashboard/commit/a56dbc11c050eb4b50a2092fb9ae9a63812e5b0f).
- Matching successful validation/deployment: [GitHub Actions run 46922571346](https://github.com/davidkairu1999/022-interactive-analytics-dashboard/actions/runs/46922571346).
- Verified live HTTPS demonstration: [Interactive Analytics Dashboard](https://davidkairu1999.github.io/022-interactive-analytics-dashboard/).
- The full 7-test browser suite passed against this live site on 2026-12-02, including project-specific functionality and responsive accessibility.

The application commit above identifies the tested implementation. Later documentation-only checkpoints do not change that implementation. The consolidated batch release ledger records each final published HEAD and its matching workflow, plus the separate portfolio and master-index release SHAs.

## Implemented scope

A fictional analytics dashboard with integer-cent revenue calculations, inclusive date/category filtering, interactive charts, sortable tables, and a documented session-based conversion rate. Personal learning remains pending.

Technologies: React 19, Strict TypeScript, Vite, CSS, Vitest, React Testing Library, Playwright, axe-core, ESLint, GitHub Actions, SVG.

## Architecture

Pure TypeScript filtering and aggregation derive KPIs, daily series, and category summaries from the same 90 deterministic observations. React owns filters and chart inspection; SVG/CSS charts share data with semantic table alternatives.

## Engineering challenges

- Keeping all KPIs, charts, and tables consistent under combined filters and empty selections.
- Defining inclusive calendar boundaries, exact monetary arithmetic, weighted conversion, and zero denominators.
- Providing keyboard chart inspection and readable responsive tables while resolving contrast and tablet-layout findings.

## Technical decisions

- Represent revenue in integer cents and round average order value once at the aggregation boundary.
- Define conversion as orders divided by eligible sessions, with mutually exclusive category sessions.
- Use lightweight inline SVG and accessible tables without an external analytics service or chart runtime.

## Verification evidence

- 31 unit/component tests and 7 production Chromium tests passed.
- V8 coverage: 97.00% statements, 96.36% branches, 96.55% functions, and 96.70% lines.
- Zero axe violations in tested default/empty states; 375/768/1440px layouts, keyboard behavior, data consistency, and asset loading verified.
- Clean install, lint, strict typecheck, and build passed; npm audit reported zero vulnerabilities.

All required local commands ran: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e`, `npm audit`. Coverage is measured unit/component coverage within each documented source scope; browser-only behavior is additional evidence. Automated accessibility checks do not establish full WCAG compliance.

Actual functioning-application screenshots: [375px](screenshots/dashboard-375.png) · [768px](screenshots/dashboard-768.png) · [1440px](screenshots/dashboard-1440.png).

## Documentation

[Setup](../README.md), [architecture](architecture.md), [verification and production asset sizes](verification.md), [demo](demo.md), [learning guide](learning-guide.md), [release checkpoint](release.md).

## Limitations

Deterministic fictional business data; no external analytics, multi-currency handling, tax/refund model, authentication or server. Chromium verification does not establish universal browser behavior.

## Reserved independent challenge

Add comparison against the preceding equal-length period, including percentage changes and zero-baseline handling. **Unimplemented and reserved for the learner.**

- Pending personal review: derived data, integer-cent arithmetic, inclusive dates, and conversion denominators.
- Pending personal walkthrough: chart inspection, semantic tables, and combined-filter invariants.
- Pending independent practice: preceding equal-length-period comparison with percentage changes and zero-baseline handling.

Documentation review: **pending**. Personal code walkthrough: **pending**. Independently implemented change: **pending**. No personal mastery or real commercial impact is claimed.

## Evidence-based draft résumé bullet

Built interactive analytics dashboard using React and strict TypeScript; pure TypeScript filtering and aggregation derive KPIs, daily series, and category summaries from the same 90 deterministic observations. React owns filters and chart inspection; SVG/CSS charts share data with semantic table alternatives. Verified with 31 unit/component tests, 7 production-browser tests, responsive accessibility scans and a successful GitHub Pages deployment. This draft describes engineering evidence, not completed personal study.
