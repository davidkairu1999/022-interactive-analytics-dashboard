import { useState } from "react";
import {
  displayDate,
  money,
  number,
  type Category,
  type CategoryTotal,
  type DailyTotal,
} from "./analytics";

export function RevenueChart({ rows }: { rows: DailyTotal[] }) {
  const [selected, setSelected] = useState("");
  const active = rows.find((row) => row.date === selected) ?? rows.at(-1);
  if (!active)
    return (
      <p className="empty-chart">No revenue to plot. Try another date range.</p>
    );
  const ceiling = Math.max(...rows.map((row) => row.revenueCents), 1) * 1.15;
  const pointX = (index: number) =>
    rows.length === 1 ? 50 : 3 + (index / (rows.length - 1)) * 94;
  const pointY = (value: number) => 88 - (value / ceiling) * 78;
  const points = rows
    .map((row, index) => `${pointX(index)},${pointY(row.revenueCents)}`)
    .join(" ");
  const selectedIndex = rows.indexOf(active);
  return (
    <>
      <div className="chart-inspector">
        <div>
          <strong>{money(active.revenueCents)}</strong>
          <span>
            {displayDate(active.date)} · {number(active.orders)} orders
          </span>
        </div>
        <label>
          Inspect day
          <select
            value={active.date}
            onChange={(event) => setSelected(event.target.value)}
          >
            {rows.map((row) => (
              <option key={row.date} value={row.date}>
                {displayDate(row.date)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="line-chart" role="group" aria-label="Daily revenue chart">
        <div className="chart-y-labels" aria-hidden="true">
          <span>{money(Math.round(ceiling))}</span>
          <span>{money(Math.round(ceiling / 2))}</span>
          <span>$0</span>
        </div>
        <svg
          className="plot"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          role="img"
          aria-label="Revenue by day. Choose Inspect day for values or open the daily data table."
        >
          <defs>
            <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4468e8" stopOpacity=".2" />
              <stop offset="100%" stopColor="#4468e8" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[10, 49, 88].map((y) => (
            <line
              key={y}
              x1="0"
              x2="100"
              y1={y}
              y2={y}
              stroke="#e4e8f1"
              strokeWidth=".4"
            />
          ))}
          <polygon
            points={`${pointX(0)},88 ${points} ${pointX(rows.length - 1)},88`}
            fill="url(#revenue-fill)"
          />
          <polyline
            points={points}
            fill="none"
            stroke="#3558d4"
            strokeWidth=".8"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 3 }}
          />
          <line
            x1={pointX(selectedIndex)}
            x2={pointX(selectedIndex)}
            y1="5"
            y2="88"
            stroke="#8197df"
            strokeDasharray="1.2"
            strokeWidth=".3"
          />
        </svg>
        <div className="chart-point-layer" aria-hidden="true">
          {rows.map((row, index) => (
            <span
              key={row.date}
              className={
                row.date === active.date ? "chart-point active" : "chart-point"
              }
              title={`${displayDate(row.date)}: ${money(row.revenueCents)}`}
              style={{
                left: `${pointX(index)}%`,
                top: `${pointY(row.revenueCents)}%`,
              }}
              onPointerEnter={() => setSelected(row.date)}
              onClick={() => setSelected(row.date)}
            />
          ))}
        </div>
      </div>
      <div className="chart-x-labels" aria-hidden="true">
        <span>{displayDate(rows[0].date)}</span>
        <span>{displayDate(rows[Math.floor((rows.length - 1) / 2)].date)}</span>
        <span>{displayDate(rows[rows.length - 1].date)}</span>
      </div>
      <p className="chart-hint">Hover a point or choose a day to inspect.</p>
    </>
  );
}
export function CategoryChart({
  rows,
  onSelect,
}: {
  rows: CategoryTotal[];
  onSelect: (category: Category) => void;
}) {
  const max = Math.max(...rows.map((row) => row.revenueCents), 1);
  return (
    <div className="category-bars" aria-label="Revenue by category">
      {rows.map((row, index) => (
        <button
          className="bar-row"
          key={row.category}
          onClick={() => onSelect(row.category)}
          aria-label={`Filter ${row.category}: ${money(row.revenueCents)} revenue`}
        >
          <span className="bar-label">
            <span>{row.category}</span>
            <strong>{money(row.revenueCents)}</strong>
          </span>
          <span className="bar-track" aria-hidden="true">
            <span
              className={`bar-fill shade-${index}`}
              style={{ width: `${(row.revenueCents / max) * 100}%` }}
            />
          </span>
          <span className="bar-note">{number(row.orders)} orders</span>
        </button>
      ))}
    </div>
  );
}
