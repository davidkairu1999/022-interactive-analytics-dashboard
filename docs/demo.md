# Demo walkthrough

## Local production demo

```sh
npm ci
npm run build
npm run preview
```

Open the printed URL with `/022-interactive-analytics-dashboard/`. Everything uses bundled deterministic fictional data; no account or external service is required.

1. Start with all November 2026 data. Read the four KPIs and the explicitly documented conversion denominator.
2. Set From and To to November 2, select Studio, and compare the KPI revenue, category bar value, category table total, and daily chart table value.
3. Reset and select a category bar. Observe that the whole dashboard changes together.
4. Use Last 7 demo days; choose a day with Inspect day, then move the pointer over a point.
5. Activate a category table heading twice to reverse sorting.
6. Open Daily chart data and navigate the tabular equivalent.
7. Enter a reversed date range to see validation. Choose January 2027 to see the zero/empty state, then recover with Show all demo data.
8. Reload to observe intentionally reset, nonpersistent filters.
9. Use Tab and Enter from the skip link through inputs, selects, chart controls, sorting, and the disclosure. Resize to 375, 768, and 1440 pixels.

## Screenshots

Real production-preview screenshots, captured with Playwright after successful rendering and accessibility checks:

- [Mobile — 375 px](screenshots/dashboard-375.png)
- [Tablet — 768 px](screenshots/dashboard-768.png)
- [Desktop — 1440 px](screenshots/dashboard-1440.png)

## Live deployment

Publication, exact commit SHA, matching CI run, and HTTPS behavior verification are recorded by the coordinating release step. A guessed URL is not evidence of a live deployment. Until that step is verified, use the reproducible local production demo above.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](release.md). Application status is **Implemented**; personal learning remains pending.
