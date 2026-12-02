# Lumen — Interactive Analytics Dashboard

Project 022 of Project 100. A fictional commerce dashboard that connects every KPI, chart, and table to the same deterministic synthetic dataset. Built with React, strict TypeScript, Vite, and modern CSS.

![The functioning dashboard at 1440 pixels](docs/screenshots/dashboard-1440.png)

## Run locally

Use Node **24.22.3** (see `.nvmrc`) and npm. Each repository is independently installable.

```sh
npm ci
npm run dev
```

Vite serves the app under `/022-interactive-analytics-dashboard/`. For the production build:

```sh
npm run build
npm run preview
```

## Quality checks

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
```

`npm test` records V8 unit/component coverage in `coverage/`. Playwright runs against the production preview, including 375, 768, and 1440 pixel layouts, automated accessibility checks, keyboard interaction, filters, error recovery, and browser/asset errors. To refresh real screenshots, use `CAPTURE_SCREENSHOTS=1 npm run test:e2e`.

The `playwright-core` override deliberately keeps axe and Playwright Test on the same exact version; their otherwise compatible semver ranges can resolve to incompatible `Page` types.

## What works

- Revenue, order count, average order value, and conversion KPIs.
- Inclusive start/end dates, category filtering, seven-day demo preset, reset controls.
- Inspectable daily revenue line chart; select a day with a native control or a pointer.
- Category revenue bars that filter the dashboard.
- Sortable category breakdown and an accessible daily chart-data table.
- Invalid-range messages, empty states, keyboard navigation, visible focus, reduced-motion support, and responsive layouts.

## Data contract

The app generates 90 date/category records: 30 days in November 2026, three mutually exclusive fictional categories. There is no external analytics service, remote data fetch, storage, tracking, or business claim.

**Conversion = orders / eligible sessions.** Each session belongs to one category and can produce at most one order in this dataset. This explicitly synthetic denominator is additive across the selected categories and dates. Conversion uses the ratio of totals, not an average of row percentages.

All source revenue is integer cents. Average order value divides total cents by order count and rounds once to the nearest cent. Empty denominators display zero. Dates are ISO date-only values, compared inclusively; presentation uses UTC so a viewer's timezone cannot shift a day.

## Documentation

- [Architecture and decisions](docs/architecture.md)
- [Source-reading and learning guide](docs/learning-guide.md)
- [Actual verification evidence](docs/verification.md)
- [Demo walkthrough](docs/demo.md)
- [Project report / résumé evidence draft](docs/project-report.md)

**Reserved independent challenge:** add comparison against the preceding equal-length period, including percentage changes and zero-baseline handling. It is deliberately unimplemented. Documentation review, personal walkthrough, and independent change remain pending; this project is not marked Completed.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](docs/release.md). Application status is **Implemented**; personal learning remains pending.
