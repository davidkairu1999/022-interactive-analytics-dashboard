import { useState } from "react";
import {
  byCategory,
  byDay,
  CATEGORIES,
  DATA,
  DEFAULT_FILTERS,
  displayDate,
  filterError,
  filterRecords,
  money,
  number,
  percent,
  sortCategories,
  summarize,
  type Filters,
  type SortKey,
} from "./analytics";
import { CategoryChart, RevenueChart } from "./Charts";

const columns: { key: SortKey; title: string }[] = [
  { key: "category", title: "Category" },
  { key: "revenueCents", title: "Revenue" },
  { key: "orders", title: "Orders" },
  { key: "sessions", title: "Sessions" },
  { key: "conversion", title: "Conversion" },
];
function App() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<{ key: SortKey; direction: "asc" | "desc" }>(
    { key: "revenueCents", direction: "desc" },
  );
  const records = filterRecords(DATA, filters);
  const summary = summarize(records);
  const days = byDay(records);
  const categories = byCategory(records);
  const sorted = sortCategories(categories, sort.key, sort.direction);
  const error = filterError(filters);
  const update = (next: Partial<Filters>) =>
    setFilters((previous) => ({ ...previous, ...next }));
  const reset = () => {
    setFilters(DEFAULT_FILTERS);
    setSort({ key: "revenueCents", direction: "desc" });
  };
  const toggleSort = (key: SortKey) =>
    setSort((previous) => ({
      key,
      direction:
        previous.key === key && previous.direction === "desc" ? "asc" : "desc",
    }));
  const kpis = [
    {
      title: "Total revenue",
      value: money(summary.revenueCents),
      detail: "USD · integer-cent source data",
      icon: "$",
      className: "primary",
    },
    {
      title: "Orders",
      value: number(summary.orders),
      detail: `${number(records.length)} daily category records`,
      icon: "▦",
      className: "",
    },
    {
      title: "Average order value",
      value: money(summary.averageOrderCents),
      detail: "Revenue ÷ orders · rounded to cents",
      icon: "◇",
      className: "",
    },
    {
      title: "Conversion rate",
      value: percent(summary.conversion),
      detail: `${number(summary.sessions)} eligible sessions`,
      icon: "%",
      className: "",
    },
  ];
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to dashboard
      </a>
      <aside className="sidebar" aria-label="Workspace navigation">
        <a className="brand" href="#main" aria-label="Lumen dashboard">
          <span className="brand-mark" aria-hidden="true">
            l
          </span>
          <span>
            lumen<span className="brand-dot">.</span>
          </span>
        </a>
        <div className="workspace">
          <span className="workspace-icon" aria-hidden="true">
            M
          </span>
          <div>
            <strong>Meridian Studio</strong>
            <span>Fictional workspace</span>
          </div>
        </div>
        <p className="nav-caption">WORKSPACE</p>
        <nav>
          <a href="#main" className="active" aria-current="page">
            <span aria-hidden="true">▦</span> Overview
          </a>
          <a href="#breakdown">
            <span aria-hidden="true">▤</span> Data breakdown
          </a>
          <a href="#methodology">
            <span aria-hidden="true">◉</span> Data methodology
          </a>
        </nav>
        <div className="sidebar-note">
          <span className="note-symbol" aria-hidden="true">
            ✧
          </span>
          <strong>A clearer view.</strong>
          <p>Explore the story behind the numbers, one filter at a time.</p>
          <span className="synthetic-pill">SYNTHETIC DATA</span>
        </div>
        <div className="sidebar-footer">
          <span className="avatar" aria-hidden="true">
            MS
          </span>
          <div>
            <strong>Demo workspace</strong>
            <span>Project 100 · 022</span>
          </div>
        </div>
      </aside>
      <div className="app-shell">
        <header className="topbar">
          <p>
            Workspace <span aria-hidden="true">/</span>{" "}
            <strong>Overview</strong>
          </p>
          <span className="demo-label">Interactive demo</span>
        </header>
        <main id="main" tabIndex={-1}>
          <div className="page-heading">
            <div>
              <p className="eyebrow">YOUR BUSINESS, IN FOCUS</p>
              <h1>
                Analytics overview<span>.</span>
              </h1>
              <p>A little clarity for your next big decision.</p>
            </div>
            <a className="text-link" href="#methodology">
              About this data
            </a>
          </div>
          <section className="filter-panel" aria-label="Dashboard filters">
            <div className="filter-controls">
              <label>
                From
                <input
                  type="date"
                  value={filters.start}
                  onChange={(event) => update({ start: event.target.value })}
                />
              </label>
              <span className="date-divider" aria-hidden="true">
                —
              </span>
              <label>
                To
                <input
                  type="date"
                  value={filters.end}
                  onChange={(event) => update({ end: event.target.value })}
                />
              </label>
              <label className="category-filter">
                Category
                <select
                  value={filters.category}
                  onChange={(event) => {
                    const value = event.target.value;
                    update({
                      category:
                        CATEGORIES.find((category) => category === value) ??
                        "All",
                    });
                  }}
                >
                  <option value="All">All categories</option>
                  {CATEGORIES.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="filter-actions">
              <button
                className="quiet-button"
                onClick={() =>
                  update({ start: "2026-11-24", end: "2026-11-30" })
                }
              >
                Last 7 demo days
              </button>
              <button className="reset-button" onClick={reset}>
                Reset filters
              </button>
            </div>
          </section>
          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}
          <p className="filter-summary" role="status">
            {error
              ? "Invalid date range"
              : `${displayDate(filters.start)} – ${displayDate(filters.end)}, ${filters.end.slice(0, 4)}`}{" "}
            <span aria-hidden="true">·</span>{" "}
            {filters.category === "All" ? "All categories" : filters.category}{" "}
            <span aria-hidden="true">·</span> {number(summary.orders)} orders
          </p>
          <section className="kpi-grid" aria-label="Key performance indicators">
            {kpis.map((kpi) => (
              <article className={`kpi ${kpi.className}`} key={kpi.title}>
                <div className="kpi-heading">
                  <h2>{kpi.title}</h2>
                  <span className="kpi-icon" aria-hidden="true">
                    {kpi.icon}
                  </span>
                </div>
                <p className="kpi-value" data-testid={kpi.title}>
                  {kpi.value}
                </p>
                <p className="kpi-detail">{kpi.detail}</p>
              </article>
            ))}
          </section>
          {!records.length ? (
            <section className="empty-state">
              <span aria-hidden="true">⌁</span>
              <h2>No records in this view</h2>
              <p>
                The demo contains November 2026 data. Adjust your dates or reset
                the filters to explore.
              </p>
              <button onClick={reset} className="primary-button">
                Show all demo data
              </button>
            </section>
          ) : (
            <>
              <div className="chart-grid">
                <section className="panel revenue-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Revenue over time</h2>
                      <p>Daily revenue across your selection</p>
                    </div>
                    <span className="legend">
                      <i aria-hidden="true" /> Revenue
                    </span>
                  </div>
                  <RevenueChart rows={days} />
                </section>
                <section className="panel category-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Category mix</h2>
                      <p>Where the revenue comes from</p>
                    </div>
                  </div>
                  <CategoryChart
                    rows={categories}
                    onSelect={(category) => update({ category })}
                  />
                  <p className="chart-hint">
                    Select a bar to filter your dashboard.
                  </p>
                  <div className="category-total">
                    <span>Selected revenue</span>
                    <strong>{money(summary.revenueCents)}</strong>
                  </div>
                </section>
              </div>
              <section className="panel breakdown" id="breakdown">
                <div className="panel-heading">
                  <div>
                    <h2>Category breakdown</h2>
                    <p>The same filtered data, with every number in view.</p>
                  </div>
                  <span className="record-count">
                    {categories.length} categories
                  </span>
                </div>
                <div
                  className="table-scroll"
                  role="region"
                  aria-label="Category breakdown table"
                  tabIndex={0}
                >
                  <table>
                    <caption className="sr-only">
                      Category totals for the selected dates. Activate a column
                      heading to change sorting.
                    </caption>
                    <thead>
                      <tr>
                        {columns.map((column) => (
                          <th
                            key={column.key}
                            scope="col"
                            aria-sort={
                              sort.key === column.key
                                ? sort.direction === "asc"
                                  ? "ascending"
                                  : "descending"
                                : "none"
                            }
                          >
                            <button onClick={() => toggleSort(column.key)}>
                              {column.title}
                              <span aria-hidden="true">
                                {sort.key === column.key
                                  ? sort.direction === "asc"
                                    ? " ↑"
                                    : " ↓"
                                  : " ↕"}
                              </span>
                            </button>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sorted.map((row) => (
                        <tr key={row.category}>
                          <th scope="row">
                            <span
                              className={`category-dot category-${row.category.toLowerCase()}`}
                              aria-hidden="true"
                            />
                            {row.category}
                          </th>
                          <td>{money(row.revenueCents)}</td>
                          <td>{number(row.orders)}</td>
                          <td>{number(row.sessions)}</td>
                          <td>{percent(row.conversion)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th scope="row">Total</th>
                        <td>{money(summary.revenueCents)}</td>
                        <td>{number(summary.orders)}</td>
                        <td>{number(summary.sessions)}</td>
                        <td>{percent(summary.conversion)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </section>
              <section className="daily-data panel">
                <details>
                  <summary>
                    Daily chart data <span>Accessible table alternative</span>
                  </summary>
                  <div
                    className="table-scroll"
                    role="region"
                    aria-label="Daily revenue table"
                    tabIndex={0}
                  >
                    <table>
                      <caption>
                        Daily totals from the same filtered records as the
                        revenue chart.
                      </caption>
                      <thead>
                        <tr>
                          <th scope="col">Date</th>
                          <th scope="col">Revenue</th>
                          <th scope="col">Orders</th>
                          <th scope="col">Sessions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {days.map((row) => (
                          <tr key={row.date}>
                            <th scope="row">{displayDate(row.date)}</th>
                            <td>{money(row.revenueCents)}</td>
                            <td>{number(row.orders)}</td>
                            <td>{number(row.sessions)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              </section>
            </>
          )}
          <section className="methodology" id="methodology">
            <div>
              <p className="eyebrow">BUILT ON TRANSPARENCY</p>
              <h2>Understand the numbers.</h2>
            </div>
            <div>
              <p>
                <strong>Fictional, by design.</strong> This is a deterministic
                demo of 90 daily category records for November 2026. Products,
                sessions, orders, and revenue are synthetic.
              </p>
              <p>
                <strong>Conversion = orders ÷ eligible sessions.</strong> Each
                session belongs to one category and produces at most one order
                in this model. All filters apply to the same records. Date
                boundaries are inclusive UTC calendar days. Revenue uses integer
                cents; average order value is rounded to the nearest cent. With
                no orders or sessions, corresponding rates display zero.
              </p>
            </div>
          </section>
        </main>
        <footer className="page-footer">
          <span>Lumen analytics · A fictional product experience</span>
          <span>Project 022 / Project 100</span>
        </footer>
      </div>
    </>
  );
}
export default App;
