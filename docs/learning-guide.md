# Learning guide — pending personal work

Implementation evidence is separate from personal learning. Read this guide, perform your own walkthrough, and complete an independently implemented change before requesting any Completed status.

## Source-reading order

1. `src/analytics.ts`: read the record type, generator, validation, filter, summary, and grouping functions.
2. `src/analytics.test.ts`: predict the expected results before running each boundary or aggregation test.
3. `src/App.tsx`: trace one category change from the labelled select into filter state and then every derived view.
4. `src/Charts.tsx`: compare pointer inspection with the native keyboard-accessible day selector and table equivalent.
5. `src/styles.css`: inspect grid breakpoints, focus rules, typography, and intentional table scrolling.
6. `e2e/dashboard.spec.ts` and `.github/workflows/deploy.yml`: trace how production output becomes verified deployment input.

## Prediction exercises

- With start and end both November 2, how many records remain for All categories? What changes when Studio is selected?
- Two rows have conversion rates 10% and 20%, with different session counts. Why can the overall conversion differ from 15%?
- What happens when dates are cleared or the start comes after the end? Which components still render?
- Why can total revenue be summed exactly while AOV needs a rounding rule?
- After inspecting November 1, switch to the final seven days. Which inspection day appears, and why?

## Debugging exercises

Work on a separate learning branch and restore these intentional faults after understanding them:

1. Replace the inclusive end comparison with a strict comparison. Identify the failing unit and browser checks.
2. Average category conversion percentages. Build a small unequal-denominator fixture that proves the result wrong.
3. Remove the repository-specific base path in a local experiment. Inspect the generated asset URLs and explain the Pages failure.
4. Remove a field label or weaken focus styling. Compare keyboard behavior and automated accessibility coverage; explain which tool cannot prove a complete user experience.

## Interview questions

- Why do date-only filters avoid timezone boundary bugs here?
- What must be true of the session model for category conversion totals to be additive?
- Why is `sort()` applied to a copy, and why define a tie-breaker?
- How would you keep charts and tables consistent if the data moved behind an API?
- What are the limitations of automated accessibility scans and code coverage percentages?

## Reserved independent challenge — unimplemented

Add comparison with the preceding equal-length period. Define the current period's inclusive length, derive the previous period without overlap, apply the same category filter, calculate percentage changes, and provide meaningful zero-baseline behavior. Add focused tests for month/year boundaries, empty periods, positive-to-zero changes, and zero-to-positive changes. Explain how the chosen UI communicates unavailable comparisons.

Do not claim personal mastery from generated implementation or passing tests. Documentation review, personal code walkthrough, and independent change are all pending.
