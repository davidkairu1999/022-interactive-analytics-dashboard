import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  DATA,
  filterRecords,
  money,
  number,
  summarize,
} from "../src/analytics";

const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("./");
});
test.afterEach(() => {
  expect(errors).toEqual([]);
});

for (const width of [375, 768, 1440]) {
  test(`responsive dashboard and accessibility at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await expect(
      page.getByRole("heading", { name: "Analytics overview." }),
    ).toBeVisible();
    await expect(page.getByTestId("Total revenue")).toHaveText(
      money(summarize(DATA).revenueCents),
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze()
      ).violations,
    ).toEqual([]);
    if (process.env.CAPTURE_SCREENSHOTS)
      await page.screenshot({
        path: `docs/screenshots/dashboard-${width}.png`,
        fullPage: true,
      });
  });
}

test("combined filters keep KPIs, charts, and tables consistent", async ({
  page,
}) => {
  await page.getByLabel("From", { exact: true }).fill("2026-11-02");
  await page.getByLabel("To", { exact: true }).fill("2026-11-02");
  await page.getByRole("combobox", { name: "Category", exact: true }).selectOption("Studio");
  const expected = summarize(
    filterRecords(DATA, {
      start: "2026-11-02",
      end: "2026-11-02",
      category: "Studio",
    }),
  );
  await expect(page.getByTestId("Total revenue")).toHaveText(
    money(expected.revenueCents),
  );
  await expect(page.getByTestId("Orders")).toHaveText(number(expected.orders));
  await expect(page.getByRole("combobox", { name: "Inspect day", exact: true })).toHaveValue("2026-11-02");
  await expect(
    page.getByRole("button", {
      name: `Filter Studio: ${money(expected.revenueCents)} revenue`,
    }),
  ).toBeVisible();
  await page.getByText("Daily chart data", { exact: false }).click();
  await expect(
    page
      .getByRole("region", { name: "Daily revenue table" })
      .getByRole("cell", { name: money(expected.revenueCents), exact: true }),
  ).toBeVisible();
});

test("category bar, day inspector, preset, sorting and reset work", async ({
  page,
}) => {
  await page.getByRole("button", { name: /^Filter Workspace:/ }).click();
  await expect(page.getByRole("combobox", { name: "Category", exact: true })).toHaveValue(
    "Workspace",
  );
  await page.getByRole("button", { name: "Last 7 demo days" }).click();
  await expect(page.getByLabel("From", { exact: true })).toHaveValue(
    "2026-11-24",
  );
  await page.getByRole("combobox", { name: "Inspect day", exact: true }).selectOption("2026-11-25");
  await expect(page.getByRole("combobox", { name: "Inspect day", exact: true })).toHaveValue("2026-11-25");
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.getByRole("combobox", { name: "Category", exact: true })).toHaveValue("All");
  const table = page.getByRole("region", { name: "Category breakdown table" });
  await table.getByRole("button", { name: /^Category/ }).click();
  await expect(
    table.getByRole("columnheader", { name: /^Category/ }),
  ).toHaveAttribute("aria-sort", "descending");
  await table.getByRole("button", { name: /^Category/ }).click();
  await expect(table.getByRole("row").nth(1)).toContainText("Essentials");
});

test("invalid and empty periods are actionable and accessible", async ({
  page,
}) => {
  await page.getByLabel("From", { exact: true }).fill("2027-01-01");
  await expect(page.getByRole("alert")).toHaveText(
    "Start date must be on or before end date.",
  );
  await page.getByLabel("To", { exact: true }).fill("2027-01-31");
  await expect(
    page.getByRole("heading", { name: "No records in this view" }),
  ).toBeVisible();
  await expect(page.getByTestId("Conversion rate")).toHaveText("0.00%");
  await expect(page.getByTestId("Average order value")).toHaveText("$0.00");
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.getByRole("button", { name: "Show all demo data" }).click();
  await expect(page.getByTestId("Total revenue")).toHaveText(
    money(summarize(DATA).revenueCents),
  );
});

test("keyboard skip link, visible focus, selection and sortable controls", async ({
  page,
}) => {
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to dashboard" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
  await page.getByRole("combobox", { name: "Category", exact: true }).focus();
  await page.keyboard.press("s");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("combobox", { name: "Category", exact: true })).toHaveValue(
    "Studio",
  );
  await page.getByRole("button", { name: "Reset filters" }).focus();
  const outlineStyle = await page
    .getByRole("button", { name: "Reset filters" })
    .evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(outlineStyle).not.toBe("none");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("combobox", { name: "Category", exact: true })).toHaveValue("All");
});
