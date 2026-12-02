# Architecture

## Data flow

```text
generateData() → DATA (90 immutable typed observations)
                       ↓
                filterRecords(filters)
                       ↓
            ┌──────────┼───────────┐
        summarize()  byDay()   byCategory()
            ↓          ↓           ↓
           KPIs     line chart    bar chart
                       ↓           ↓
                    day table  sortable table
```

`src/analytics.ts` owns the pure domain functions, types, deterministic source data, and formatting. `src/App.tsx` owns only filter and table-sort state. `src/Charts.tsx` owns the selected chart-inspection day. `src/styles.css` provides the visual system, responsive layout, focus treatment, and reduced-motion rules.

The app does not independently filter different views. `filterRecords()` produces one selection; all aggregations derive from that selection during the same render. With 90 source records, straightforward pure aggregation is readable and fast enough. Introducing a state library, network cache, chart framework, or memoization layer would add complexity without solving this MVP's needs.

## Date and financial boundaries

- Dates must be real `YYYY-MM-DD` values. Invalid calendar dates, missing bounds, and reversed bounds produce helpful validation messages and zero records.
- Both date bounds are inclusive, with no implicit browser timezone or wall-clock dependence.
- Revenue remains integer cents throughout aggregation. Only display formatting divides by 100.
- AOV is `Math.round(totalRevenueCents / orders)`, with zero when no orders exist.
- Conversion is `orders / sessions`, with zero when no sessions exist. Category sessions are disjoint and each session has at most one order, making aggregation coherent.
- Grouped revenue, orders, and sessions sum back to the same global totals. Rates are computed from grouped totals rather than averaged from rates.

## Interaction and accessibility decisions

- Native labelled date inputs, selects, and buttons preserve familiar keyboard behavior.
- The revenue SVG has a text description, a native day-inspection select, and an expandable daily data table. Pointer point inspection is an enhancement; it is never the sole route to the data.
- Category chart bars are real buttons that apply category filters. The sortable table is an independent accessible equivalent.
- Column headers expose `aria-sort`, and ascending/descending changes use immutable copies with alphabetical category tie-breaks.
- Filter summary changes are announced through a polite `role="status"`; invalid dates use an alert.
- Intentional tabular overflow is confined to named, focusable scroll regions. The overall page must not overflow at tested viewports.
- The local-only app needs no browser-storage namespace because it does not use localStorage, IndexedDB, BroadcastChannel, or service workers.

## Deployment

The Vite base is `/022-interactive-analytics-dashboard/`. The GitHub Actions workflow installs the lockfile, lints, checks types, runs coverage tests, builds, installs Chromium, runs production E2E checks, audits dependencies, and deploys the validated `dist/` artifact through GitHub Pages. It does not deploy at the account root.

## Limitations

The dataset is a fixed educational model, not an accounting system. It has no tax, returns, multi-currency, user-defined data, server API, exports, authentication, or analytics tracking. System fonts and inline SVG/CSS keep all display assets local. Browser checks cover Chromium and selected layouts, not every browser, assistive technology, or WCAG requirement.
