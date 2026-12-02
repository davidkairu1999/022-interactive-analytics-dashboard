# Verification evidence

Verified locally on **2026-12-02**, using existing Node **v24.22.3**, npm, macOS arm64, and Playwright Chromium **159.0.8154.6** (build 1255). Tests use the production Vite output, not the development server.

| Required check | Actual result |
| --- | --- |
| `npm ci` | PASS — 206 packages installed from lockfile |
| `npm run lint` | PASS — ESLint |
| `npm run typecheck` | PASS — strict TypeScript, including test sources |
| `npm test` | PASS — **31 tests**, 2 files |
| `npm run build` | PASS — 18 transformed modules |
| `npm run test:e2e` | PASS — **7 Chromium tests** |
| `npm audit` | PASS — **0 vulnerabilities**, 207 packages audited |

## Coverage

Actual V8 coverage from the latest unit/component run:

| Measure | Covered / total | Percentage |
| --- | --- | --- |
| Statements | 97 / 100 | 97.00% |
| Branches | 53 / 55 | 96.36% |
| Functions | 56 / 58 | 96.55% |
| Lines | 88 / 91 | 96.70% |

Coverage includes `analytics.ts`, `App.tsx`, and `Charts.tsx`; it excludes bootstrap, test setup, and Vite type declarations. This measures execution, not correctness or personal understanding. Pure analytics functions have 100% measured coverage. Uncovered UI paths include the directly rendered empty chart fallback and pointer-only marker handlers, whose keyboard equivalent is exercised.

## What was verified

- Deterministic generation, integer-cent totals, weighted conversion denominator, single rounding of AOV, and zero denominators.
- Real ISO date validation, inclusive first/last day, one-day range, combined date/category filtering, reversed/missing dates, and empty periods.
- Immutable deterministic sorting with alphabetical ties.
- Aggregated day/category data preserves the same filtered totals.
- Combined filters update KPIs, chart values, and table values together.
- Category-bar filtering, day inspection, preset/reset, semantic sorting, empty-state recovery, and keyboard navigation.
- Axe checks using WCAG 2 A/AA and 2.1 AA tags: **zero detected violations** in default views at 375, 768, 1440 pixels and the empty state.
- No page-level horizontal overflow at those three viewports. Wide tables intentionally scroll inside labelled keyboard-focusable regions.
- Browser console errors, uncaught page errors, and HTTP 400+ responses fail the E2E suite; none were recorded in the successful run.
- Production asset URLs load under the repository-specific base path.
- Real screenshots were inspected at 375, 768, and 1440 pixels. Visual inspection caught a tablet KPI wrap; the tablet grid was adjusted to two columns before the final capture.

Keyboard checks use real browser Tab/Enter events, verify the skip-link focus target, interact with native category selection, and confirm a visible focus outline. They do not substitute for a full assistive-technology audit, and this project does not claim full WCAG compliance.

## Production output

Vite reports approximately **235.43 kB JavaScript (73.27 kB gzip)**, **15.48 kB CSS (about 4.31 kB gzip)**, and **0.61 kB HTML**. These are local production artifact measurements, not runtime speed claims. No external chart runtime or remote font is loaded.

## Failures found and resolved

- Playwright and axe initially resolved different `playwright-core` versions. An exact override removes incompatible Page types.
- Matching Chromium 1255 was initially absent. It was installed in the batch's ignored workspace cache and selected through `PLAYWRIGHT_BROWSERS_PATH` for local tests.
- Initial accessibility runs found two low-contrast secondary labels. Both were darkened and the scans rerun successfully.
- Initial E2E selectors were ambiguous with nested native select labels and the SVG description. Tests now target the uniquely named combobox roles.

## Release evidence boundary

The coordinating release agent records the exact published SHA, matching successful GitHub Actions run, actual public repository visibility, and verified live HTTPS URL after publication. Local passing checks alone do not establish those facts. No personal learning flags have been set.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](release.md). Application status is **Implemented**; personal learning remains pending.
