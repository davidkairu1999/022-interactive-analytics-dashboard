import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";
import {
  DATA,
  DEFAULT_FILTERS,
  filterRecords,
  money,
  number,
  summarize,
} from "./analytics";

describe("interactive dashboard", () => {
  it("shows exact unified KPIs and explains the conversion denominator", () => {
    render(<App />);
    const result = summarize(DATA);
    expect(screen.getByTestId("Total revenue")).toHaveTextContent(
      money(result.revenueCents),
    );
    expect(screen.getByTestId("Orders")).toHaveTextContent(
      number(result.orders),
    );
    expect(
      screen.getByText(/Each session belongs to one category/),
    ).toBeVisible();
  });
  it("filters dates and category together and updates the table and chart inspector", async () => {
    render(<App />);
    const user = userEvent.setup();
    fireEvent.change(screen.getByLabelText("From"), {
      target: { value: "2026-11-02" },
    });
    fireEvent.change(screen.getByLabelText("To"), {
      target: { value: "2026-11-02" },
    });
    await user.selectOptions(screen.getByLabelText("Category"), "Studio");
    const expected = summarize(
      filterRecords(DATA, {
        start: "2026-11-02",
        end: "2026-11-02",
        category: "Studio",
      }),
    );
    expect(screen.getByTestId("Total revenue")).toHaveTextContent(
      money(expected.revenueCents),
    );
    expect(screen.getByLabelText("Inspect day")).toHaveValue("2026-11-02");
    expect(
      within(
        screen.getByRole("region", { name: "Category breakdown table" }),
      ).getAllByRole("row"),
    ).toHaveLength(3);
    expect(
      screen.getByRole("button", {
        name: `Filter Studio: ${money(expected.revenueCents)} revenue`,
      }),
    ).toBeVisible();
  });
  it("handles invalid dates and an empty period with recovery", async () => {
    render(<App />);
    const user = userEvent.setup();
    fireEvent.change(screen.getByLabelText("From"), {
      target: { value: "2027-01-01" },
    });
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Start date must be on or before end date.",
    );
    fireEvent.change(screen.getByLabelText("To"), {
      target: { value: "2027-01-31" },
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "No records in this view" }),
    ).toBeVisible();
    expect(screen.getByTestId("Conversion rate")).toHaveTextContent("0.00%");
    expect(screen.getByTestId("Average order value")).toHaveTextContent(
      "$0.00",
    );
    await user.click(
      screen.getByRole("button", { name: "Show all demo data" }),
    );
    expect(screen.getByLabelText("From")).toHaveValue(DEFAULT_FILTERS.start);
    expect(
      screen.queryByRole("heading", { name: "No records in this view" }),
    ).not.toBeInTheDocument();
  });
  it("surfaces missing dates without rendering invalid-date text", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("From"), { target: { value: "" } });
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Choose a valid start and end date.",
    );
    expect(screen.getByRole("status")).toHaveTextContent("Invalid date range");
  });
  it("provides keyboard-compatible day inspection", async () => {
    render(<App />);
    const user = userEvent.setup();
    await user.selectOptions(
      screen.getByLabelText("Inspect day"),
      "2026-11-01",
    );
    expect(screen.getByLabelText("Inspect day")).toHaveValue("2026-11-01");
    const expected = summarize(DATA.filter((row) => row.date === "2026-11-01"));
    expect(
      screen.getByText(`${number(expected.orders)} orders`, { exact: false }),
    ).toBeVisible();
  });
  it("lets a category bar filter and resets all controls", async () => {
    render(<App />);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole("button", { name: /^Filter Workspace:/ }),
    );
    expect(screen.getByLabelText("Category")).toHaveValue("Workspace");
    await user.click(screen.getByRole("button", { name: "Last 7 demo days" }));
    expect(screen.getByLabelText("From")).toHaveValue("2026-11-24");
    await user.click(screen.getByRole("button", { name: "Reset filters" }));
    expect(screen.getByLabelText("Category")).toHaveValue("All");
    expect(screen.getByLabelText("From")).toHaveValue("2026-11-01");
  });
  it("sorts both directions using semantic sortable headers", async () => {
    render(<App />);
    const user = userEvent.setup();
    const table = screen.getByRole("region", {
      name: "Category breakdown table",
    });
    await user.click(within(table).getByRole("button", { name: /^Category/ }));
    expect(
      within(table).getByRole("columnheader", { name: /^Category/ }),
    ).toHaveAttribute("aria-sort", "descending");
    await user.click(within(table).getByRole("button", { name: /^Category/ }));
    expect(
      within(table).getByRole("columnheader", { name: /^Category/ }),
    ).toHaveAttribute("aria-sort", "ascending");
    expect(within(table).getAllByRole("row")[1]).toHaveTextContent(
      "Essentials",
    );
  });
  it("exposes the daily tabular chart alternative with matching first-day data", async () => {
    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByText("Daily chart data"));
    const table = screen.getByRole("region", { name: "Daily revenue table" });
    expect(within(table).getAllByRole("row")).toHaveLength(31);
    expect(within(table).getAllByRole("row")[1]).toHaveTextContent(
      money(
        summarize(DATA.filter((row) => row.date === "2026-11-01")).revenueCents,
      ),
    );
  });
});
