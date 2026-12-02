export const CATEGORIES = ["Studio", "Workspace", "Essentials"] as const;
export type Category = (typeof CATEGORIES)[number];
export type DailyRecord = Readonly<{
  date: string;
  category: Category;
  orders: number;
  revenueCents: number;
  sessions: number;
}>;
export type Filters = Readonly<{
  start: string;
  end: string;
  category: Category | "All";
}>;
export type Summary = Readonly<{
  orders: number;
  revenueCents: number;
  sessions: number;
  averageOrderCents: number;
  conversion: number;
}>;
export type DailyTotal = Summary & { date: string };
export type CategoryTotal = Summary & { category: Category };
export type SortKey =
  "category" | "orders" | "revenueCents" | "sessions" | "conversion";
export const DEFAULT_FILTERS: Filters = {
  start: "2026-11-01",
  end: "2026-11-30",
  category: "All",
};

/** Deterministic synthetic observations, no clock, randomness, or network dependency. */
export function generateData(): DailyRecord[] {
  return Array.from({ length: 30 }, (_, index) => {
    const day = index + 1;
    return CATEGORIES.map((category, categoryIndex) => {
      const orders =
        13 + ((day * 7 + categoryIndex * 11) % 23) + Math.floor(day / 8) * 3;
      return {
        date: `2026-11-${String(day).padStart(2, "0")}`,
        category,
        orders,
        revenueCents:
          orders * (2900 + categoryIndex * 1700 + ((day * 13) % 17) * 100),
        sessions: orders * (16 + ((day + categoryIndex * 3) % 13)),
      };
    });
  }).flat();
}
export const DATA = generateData();
export function isDate(value: string): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value)) &&
    new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value
  );
}
export function filterError(filters: Filters): string | null {
  if (!isDate(filters.start) || !isDate(filters.end))
    return "Choose a valid start and end date.";
  if (filters.start > filters.end)
    return "Start date must be on or before end date.";
  return null;
}
/** ISO date-only values: both inclusive, independent of the viewer's timezone. */
export function filterRecords(
  records: readonly DailyRecord[],
  filters: Filters,
): DailyRecord[] {
  if (filterError(filters)) return [];
  return records.filter(
    (row) =>
      row.date >= filters.start &&
      row.date <= filters.end &&
      (filters.category === "All" || row.category === filters.category),
  );
}
export function summarize(
  records: readonly Pick<DailyRecord, "orders" | "revenueCents" | "sessions">[],
): Summary {
  const totals = records.reduce(
    (sum, row) => ({
      orders: sum.orders + row.orders,
      revenueCents: sum.revenueCents + row.revenueCents,
      sessions: sum.sessions + row.sessions,
    }),
    { orders: 0, revenueCents: 0, sessions: 0 },
  );
  return {
    ...totals,
    averageOrderCents: totals.orders
      ? Math.round(totals.revenueCents / totals.orders)
      : 0,
    conversion: totals.sessions ? totals.orders / totals.sessions : 0,
  };
}
export function byDay(records: readonly DailyRecord[]): DailyTotal[] {
  return [...new Set(records.map((row) => row.date))]
    .sort()
    .map((date) => ({
      date,
      ...summarize(records.filter((row) => row.date === date)),
    }));
}
export function byCategory(records: readonly DailyRecord[]): CategoryTotal[] {
  return CATEGORIES.filter((category) =>
    records.some((row) => row.category === category),
  ).map((category) => ({
    category,
    ...summarize(records.filter((row) => row.category === category)),
  }));
}
export function sortCategories(
  rows: readonly CategoryTotal[],
  key: SortKey,
  direction: "asc" | "desc",
): CategoryTotal[] {
  return [...rows].sort((a, b) => {
    const compared =
      key === "category"
        ? a.category.localeCompare(b.category, "en")
        : a[key] - b[key];
    return (
      (direction === "asc" ? compared : -compared) ||
      a.category.localeCompare(b.category, "en")
    );
  });
}
export const money = (cents: number): string =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100,
  );
export const number = (value: number): string =>
  new Intl.NumberFormat("en-US").format(value);
export const percent = (value: number): string =>
  `${(value * 100).toFixed(2)}%`;
export const displayDate = (iso: string): string =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
