import { describe, expect, it } from "vitest";
import {
  byCategory,
  byDay,
  DATA,
  DEFAULT_FILTERS,
  displayDate,
  filterError,
  filterRecords,
  generateData,
  isDate,
  money,
  number,
  percent,
  sortCategories,
  summarize,
  type DailyRecord,
} from "./analytics";
const sample: DailyRecord[] = [
  {
    date: "2026-11-01",
    category: "Studio",
    orders: 2,
    revenueCents: 1001,
    sessions: 10,
  },
  {
    date: "2026-11-02",
    category: "Studio",
    orders: 3,
    revenueCents: 2002,
    sessions: 20,
  },
  {
    date: "2026-11-02",
    category: "Workspace",
    orders: 5,
    revenueCents: 4997,
    sessions: 30,
  },
  {
    date: "2026-11-03",
    category: "Essentials",
    orders: 1,
    revenueCents: 100,
    sessions: 40,
  },
];
describe("deterministic synthetic records", () => {
  it("reproduces all 90 date-category records exactly", () => {
    expect(generateData()).toEqual(generateData());
    expect(DATA).toHaveLength(90);
    expect(new Set(DATA.map((row) => `${row.date}:${row.category}`)).size).toBe(
      90,
    );
  });
  it("uses integer cents with at most one converting order per session", () => {
    for (const row of DATA) {
      expect(Number.isInteger(row.revenueCents)).toBe(true);
      expect(row.orders).toBeLessThanOrEqual(row.sessions);
      expect(row.orders).toBeGreaterThan(0);
    }
  });
});
describe("date semantics and combined filters", () => {
  it.each(["2026-11-01", "2024-02-29", "2026-12-31"])(
    "accepts real ISO date %s",
    (value) => expect(isDate(value)).toBe(true),
  );
  it.each([
    "",
    "2026-02-29",
    "2026-11-31",
    "2026-13-01",
    "11/01/2026",
    "2026-1-1",
  ])("rejects invalid date %s", (value) => expect(isDate(value)).toBe(false));
  it("includes both boundaries and supports a single-day range", () => {
    expect(
      filterRecords(sample, {
        ...DEFAULT_FILTERS,
        start: "2026-11-01",
        end: "2026-11-02",
      }),
    ).toEqual(sample.slice(0, 3));
    expect(
      filterRecords(sample, {
        ...DEFAULT_FILTERS,
        start: "2026-11-02",
        end: "2026-11-02",
      }),
    ).toEqual(sample.slice(1, 3));
  });
  it("intersects category and date constraints", () =>
    expect(
      filterRecords(sample, {
        start: "2026-11-02",
        end: "2026-11-03",
        category: "Studio",
      }),
    ).toEqual([sample[1]]));
  it("handles outside-data periods without inventing records", () =>
    expect(
      filterRecords(DATA, {
        ...DEFAULT_FILTERS,
        start: "2027-01-01",
        end: "2027-01-31",
      }),
    ).toEqual([]));
  it("reports reversed or absent bounds and returns no records", () => {
    expect(filterError({ ...DEFAULT_FILTERS, start: "2026-12-01" })).toMatch(
      "on or before",
    );
    expect(filterError({ ...DEFAULT_FILTERS, start: "" })).toMatch("valid");
    expect(filterRecords(sample, { ...DEFAULT_FILTERS, end: "" })).toEqual([]);
  });
});
describe("financial and conversion calculations", () => {
  it("sums integer cents exactly, uses weighted conversion, rounds AOV once", () =>
    expect(summarize(sample)).toEqual({
      orders: 11,
      revenueCents: 8100,
      sessions: 100,
      averageOrderCents: 736,
      conversion: 0.11,
    }));
  it("handles zero orders, zero sessions, and an empty dataset", () => {
    expect(summarize([])).toEqual({
      orders: 0,
      revenueCents: 0,
      sessions: 0,
      averageOrderCents: 0,
      conversion: 0,
    });
    expect(
      summarize([{ orders: 0, revenueCents: 0, sessions: 10 }]).conversion,
    ).toBe(0);
    expect(
      summarize([{ orders: 0, revenueCents: 0, sessions: 0 }])
        .averageOrderCents,
    ).toBe(0);
  });
  it("formats small exact cents and rates", () => {
    expect(money(1001)).toBe("$10.01");
    expect(number(1234)).toBe("1,234");
    expect(percent(1 / 3)).toBe("33.33%");
    expect(displayDate("2026-11-01")).toBe("Nov 1");
  });
});
describe("chart and table agreement", () => {
  it("aggregates chronology independent of input ordering", () => {
    const rows = byDay([...sample].reverse());
    expect(rows.map((row) => row.date)).toEqual([
      "2026-11-01",
      "2026-11-02",
      "2026-11-03",
    ]);
    expect(rows[1].revenueCents).toBe(6999);
  });
  it("preserves aggregate totals for both grouping strategies under combined filtering", () => {
    const rows = filterRecords(DATA, {
      start: "2026-11-04",
      end: "2026-11-23",
      category: "Workspace",
    });
    expect(summarize(byDay(rows))).toEqual(summarize(rows));
    expect(summarize(byCategory(rows))).toEqual(summarize(rows));
  });
  it("produces no empty category groups", () =>
    expect(
      byCategory(sample.filter((row) => row.category === "Studio")).map(
        (row) => row.category,
      ),
    ).toEqual(["Studio"]));
  it("sorts numeric and alphabetical keys without mutating the source", () => {
    const rows = byCategory(sample);
    const original = structuredClone(rows);
    expect(
      sortCategories(rows, "revenueCents", "desc").map((row) => row.category),
    ).toEqual(["Workspace", "Studio", "Essentials"]);
    expect(
      sortCategories(rows, "category", "asc").map((row) => row.category),
    ).toEqual(["Essentials", "Studio", "Workspace"]);
    expect(rows).toEqual(original);
  });
  it("resolves ties alphabetically for repeatable sorting", () => {
    const rows = byCategory(sample).map((row) => ({ ...row, orders: 1 }));
    expect(
      sortCategories(rows, "orders", "desc").map((row) => row.category),
    ).toEqual(["Essentials", "Studio", "Workspace"]);
  });
});
