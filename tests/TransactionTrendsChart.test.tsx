import { MantineProvider } from "@mantine/core";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  budgetBoardColors,
  budgetBoardDataColors,
  budgetBoardTypography,
  TransactionTrendsChart,
  type TransactionTrendsChartData,
  type TransactionTrendsChartSeries,
} from "../src";
import chartClasses from "../src/TransactionTrendsChart/TransactionTrendsChart.module.css";

vi.mock("@mantine/hooks", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@mantine/hooks")>();

  return {
    ...actual,
    useElementSize: () => ({
      height: 0,
      ref: { current: null },
      width: Number(document.documentElement.dataset.chartWidth ?? 880),
    }),
  };
});

const chartData: TransactionTrendsChartData[] = [
  { day: 1, march: 0, april: 0 },
  { day: 2, march: 25, april: 18 },
  { day: 3, march: 40, april: 46 },
];

const series: TransactionTrendsChartSeries[] = [
  { key: "march", label: "March 2026" },
  { key: "april", label: "April 2026" },
];

const formatValue = (value: number) => `$${value.toLocaleString("en-US")}`;

function renderChart(
  overrides: Partial<React.ComponentProps<typeof TransactionTrendsChart>> = {},
) {
  return render(
    <TransactionTrendsChart
      ariaLabel="Cumulative transaction totals by day"
      data={chartData}
      data-testid="transaction-trends-chart"
      formatValue={formatValue}
      series={series}
      {...overrides}
    />,
  );
}

function renderWithColorScheme(colorScheme: "light" | "dark") {
  return (
    <MantineProvider forceColorScheme={colorScheme}>
      <TransactionTrendsChart
        ariaLabel="Cumulative transaction totals by day"
        data={chartData}
        data-testid="transaction-trends-chart"
        formatValue={formatValue}
        series={series}
      />
    </MantineProvider>
  );
}

describe("TransactionTrendsChart", () => {
  beforeEach(() => {
    document.documentElement.dataset.chartWidth = "880";
  });

  afterEach(() => {
    delete document.documentElement.dataset.chartWidth;
  });

  it("renders cumulative area series, axes, an optional grid, and a legend", () => {
    renderChart({ includeGrid: true });

    const chart = screen.getByRole("group", {
      name: "Cumulative transaction totals by day",
    });

    expect(chart.querySelector("svg")).toBeInTheDocument();
    expect(chart.querySelectorAll(".recharts-area-curve")).toHaveLength(2);
    expect(
      chart.querySelectorAll(".recharts-area-dots .recharts-dot"),
    ).toHaveLength(0);
    expect(chart.querySelector(".recharts-xAxis")).toBeInTheDocument();
    expect(chart.querySelector(".recharts-yAxis")).toBeInTheDocument();
    expect(chart.querySelector(".recharts-cartesian-grid")).toBeInTheDocument();
    expect(screen.getByText("March 2026")).toBeInTheDocument();
    expect(screen.getByText("April 2026")).toBeInTheDocument();
  });

  it("marks a lone data point and formats round axis ticks", () => {
    renderChart({
      data: chartData.slice(0, 1),
      formatAxisValue: (value) => `axis ${value}`,
    });

    const chart = screen.getByRole("group", {
      name: "Cumulative transaction totals by day",
    });

    expect(
      chart.querySelectorAll(".recharts-area-dots .recharts-dot"),
    ).toHaveLength(series.length);
    expect(chart).toHaveTextContent("axis 0");
  });

  it("renders dashed line series and supports sharing an area series color", () => {
    renderChart({
      data: [
        { day: 1, march: 0, marchProjected: 0 },
        { day: 2, march: 25, marchProjected: 30 },
        { day: 3, march: 40, marchProjected: 50 },
      ],
      series: [
        { key: "march", label: "March 2026", colorIndex: 2 },
        {
          key: "marchProjected",
          label: "March 2026 (Projected)",
          colorIndex: 2,
          legendLabel: "March 2026",
          strokeDasharray: "6 4",
          type: "line",
        },
      ],
    });

    const chart = screen.getByTestId("transaction-trends-chart");
    const area = chart.querySelector(".recharts-area-curve");
    const line = chart.querySelector(".recharts-line-curve");
    const legendItem = screen.getByText("March 2026").closest("li");
    const legendSwatch = legendItem?.querySelector(
      `.${chartClasses.legendSwatch}`,
    );

    expect(area).not.toBeNull();
    expect(line).toHaveAttribute("stroke", area?.getAttribute("stroke"));
    expect(line).toHaveAttribute("stroke-dasharray", "6 4");
    expect(legendSwatch).toBeInTheDocument();
    expect(legendSwatch).not.toHaveClass(chartClasses.legendLineSwatch);
    expect(
      legendItem?.querySelector(`.${chartClasses.legendSwatches}`),
    ).toBeNull();
    expect(
      screen.queryByText("March 2026 (Projected)"),
    ).not.toBeInTheDocument();
    expect(chart.querySelectorAll(`.${chartClasses.legendItem}`)).toHaveLength(
      1,
    );
    expect(chart.querySelector(`.${chartClasses.legendItem}`)).toHaveAttribute(
      "aria-label",
      "March 2026, March 2026 (Projected)",
    );
  });

  it("uses the BBUI data palette and semantic chart colors in both themes", () => {
    const { rerender } = render(renderWithColorScheme("light"));
    let chart = screen.getByTestId("transaction-trends-chart");

    expect(
      chart.style.getPropertyValue("--bbui-transaction-trends-chart-axis"),
    ).toContain(budgetBoardColors.light.textSecondary);
    expect(
      chart.style.getPropertyValue("--bbui-transaction-trends-chart-border"),
    ).toContain(budgetBoardColors.light.borderSubtle);
    expect(
      chart.style.getPropertyValue(
        "--bbui-transaction-trends-chart-tooltip-surface",
      ),
    ).toContain(budgetBoardColors.light.surfaceOverlay);
    expect(chart.querySelector(".recharts-area-curve")).toHaveAttribute(
      "stroke",
      budgetBoardDataColors.light[0],
    );

    rerender(renderWithColorScheme("dark"));
    chart = screen.getByTestId("transaction-trends-chart");

    expect(
      chart.style.getPropertyValue("--bbui-transaction-trends-chart-focus"),
    ).toContain(budgetBoardColors.dark.focusRing);
    expect(chart.querySelector(".recharts-area-curve")).toHaveAttribute(
      "stroke",
      budgetBoardDataColors.dark[0],
    );
  });

  it("uses BBUI body typography for the chart axis labels", () => {
    renderChart();

    const chart = screen.getByTestId("transaction-trends-chart");
    const axisLabels = chart.querySelectorAll(
      "text.recharts-cartesian-axis-tick-value",
    );

    expect(
      chart.style.getPropertyValue("--bbui-transaction-trends-chart-font-body"),
    ).toBe(`var(--bb-font-body, ${budgetBoardTypography.body})`);
    expect(axisLabels.length).toBeGreaterThan(0);
    axisLabels.forEach((label) => {
      expect(label).toHaveAttribute(
        "font-family",
        "var(--bbui-transaction-trends-chart-font-body)",
      );
    });
  });

  it("highlights the series corresponding to a hovered or focused legend item", async () => {
    renderChart();

    const chart = screen.getByTestId("transaction-trends-chart");
    const getAreaGroups = () => chart.querySelectorAll(".recharts-area");
    const marchLegend = screen.getByText("March 2026").closest("li");
    const aprilLegend = screen.getByText("April 2026").closest("li");

    expect(getAreaGroups()).toHaveLength(2);
    expect(marchLegend).not.toBeNull();
    expect(aprilLegend).not.toBeNull();

    fireEvent.mouseEnter(marchLegend!);

    await waitFor(() =>
      expect(getAreaGroups()[1]).toHaveClass(chartClasses.seriesDimmed),
    );
    expect(getAreaGroups()[0]).not.toHaveClass(chartClasses.seriesDimmed);
    expect(chart.querySelectorAll(".recharts-area-curve")[1]).toHaveAttribute(
      "stroke-opacity",
      "0.25",
    );

    fireEvent.mouseLeave(marchLegend!);
    await waitFor(() =>
      expect(getAreaGroups()[1]).not.toHaveClass(chartClasses.seriesDimmed),
    );

    fireEvent.focus(aprilLegend!);

    expect(getAreaGroups()[0]).toHaveClass(chartClasses.seriesDimmed);
    expect(chart.querySelectorAll(".recharts-area-curve")[1]).toHaveAttribute(
      "stroke-width",
      "3",
    );

    fireEvent.blur(aprilLegend!);
    expect(getAreaGroups()[0]).not.toHaveClass(chartClasses.seriesDimmed);
  });

  it("shows formatted series values in the keyboard-accessible tooltip", () => {
    renderChart();

    const chart = screen.getByTestId("transaction-trends-chart");
    const chartSurface = chart.querySelector(".recharts-surface");

    expect(chartSurface).not.toBeNull();
    fireEvent.focus(chartSurface!);
    fireEvent.keyDown(chartSurface!, { key: "ArrowRight" });

    expect(screen.getByRole("tooltip")).toHaveTextContent("2");
    expect(screen.getByRole("tooltip")).toHaveTextContent("March 2026");
    expect(screen.getByRole("tooltip")).toHaveTextContent("$25");
    expect(screen.getByRole("tooltip")).toHaveTextContent("April 2026");
    expect(screen.getByRole("tooltip")).toHaveTextContent("$18");
  });

  it("shows the difference direction in the tooltip without plotting it", () => {
    renderChart({
      data: [
        { day: 1, march: 0, april: 0, difference: 0 },
        { day: 2, march: 25, april: 18, difference: 7 },
        { day: 3, march: 40, april: 46, difference: -6 },
      ],
      tooltipSummary: (dataPoint) => {
        const difference = dataPoint.difference;
        const amount = formatValue(Math.abs(difference));

        return difference === 0
          ? `Difference: ${amount}`
          : `Difference: ${amount} ${difference > 0 ? "more" : "less"}`;
      },
    });

    const chart = screen.getByTestId("transaction-trends-chart");
    const chartSurface = chart.querySelector(".recharts-surface");

    expect(chartSurface).not.toBeNull();
    fireEvent.focus(chartSurface!);
    fireEvent.keyDown(chartSurface!, { key: "ArrowRight" });

    const tooltip = within(screen.getByRole("tooltip"));
    expect(tooltip.getByText("2")).toBeInTheDocument();
    expect(tooltip.getByText("Difference: $7 more")).toBeInTheDocument();
    fireEvent.keyDown(chartSurface!, { key: "ArrowRight" });
    expect(tooltip.getByText("Difference: $6 less")).toBeInTheDocument();
    fireEvent.keyDown(chartSurface!, { key: "ArrowLeft" });
    fireEvent.keyDown(chartSurface!, { key: "ArrowLeft" });
    expect(tooltip.getByText("Difference: $0")).toBeInTheDocument();
    expect(chart.querySelector(".recharts-line-curve")).toBeNull();
    expect(chart.querySelectorAll(".recharts-area-curve")).toHaveLength(2);
  });

  it("omits a grouped line's duplicate anchor from the tooltip", () => {
    renderChart({
      data: [
        { day: 1, march: 0, april: 0 },
        { day: 2, march: 25, april: 25, marchProjected: 25 },
        { day: 3, march: 35, marchProjected: 40 },
        { day: 4, marchProjected: 40 },
      ],
      series: [
        { key: "march", label: "March 2026" },
        { key: "april", label: "April 2026" },
        {
          key: "marchProjected",
          label: "March 2026 (Projected)",
          legendLabel: "March 2026",
          type: "line",
        },
      ],
    });

    const surface = screen
      .getByTestId("transaction-trends-chart")
      .querySelector(".recharts-surface")!;
    fireEvent.focus(surface);
    fireEvent.keyDown(surface, { key: "ArrowRight" });

    let tooltip = within(screen.getByRole("tooltip"));
    expect(tooltip.getByText("March 2026")).toBeInTheDocument();
    expect(tooltip.getByText("April 2026")).toBeInTheDocument();
    expect(
      tooltip.queryByText("March 2026 (Projected)"),
    ).not.toBeInTheDocument();

    fireEvent.keyDown(surface, { key: "ArrowRight" });
    tooltip = within(screen.getByRole("tooltip"));
    expect(tooltip.getByText("March 2026")).toBeInTheDocument();
    expect(tooltip.getByText("March 2026 (Projected)")).toBeInTheDocument();

    fireEvent.keyDown(surface, { key: "ArrowRight" });
    tooltip = within(screen.getByRole("tooltip"));
    expect(tooltip.queryByText("March 2026")).not.toBeInTheDocument();
    expect(tooltip.getByText("March 2026 (Projected)")).toBeInTheDocument();
  });

  it("supports narrow containers and omitting optional axes and grid", () => {
    document.documentElement.dataset.chartWidth = "480";
    renderChart({ includeGrid: false, includeYAxis: false });

    const chart = screen.getByTestId("transaction-trends-chart");

    expect(chart.querySelector("svg")).toHaveAttribute(
      "viewBox",
      "0 0 480 400",
    );
    expect(chart.querySelector(".recharts-xAxis")).toBeInTheDocument();
    expect(chart.querySelector(".recharts-yAxis")).not.toBeInTheDocument();
    expect(
      chart.querySelector(".recharts-cartesian-grid"),
    ).not.toBeInTheDocument();
  });

  it("renders loading and empty states", () => {
    const { rerender } = renderChart({
      data: [],
      emptyMessage: "Select months to see transaction trends.",
    });

    expect(
      screen.getByText("Select months to see transaction trends."),
    ).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();

    rerender(
      <TransactionTrendsChart
        ariaLabel="Cumulative transaction totals by day"
        data={chartData}
        data-testid="transaction-trends-chart"
        formatValue={formatValue}
        isLoading
        series={series}
      />,
    );

    expect(
      screen.getByRole("status", {
        name: "Cumulative transaction totals by day",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("group")).toHaveAttribute("aria-busy", "true");
  });

  it("forwards root attributes and rejects invalid data and dimensions", () => {
    renderChart({
      className: "custom-chart",
      "data-custom": "forwarded",
    });

    const chart = screen.getByTestId("transaction-trends-chart");
    expect(chart).toHaveClass("custom-chart");
    expect(chart).toHaveAttribute("data-custom", "forwarded");

    expect(() =>
      renderChart({
        data: [{ day: Number.NaN, march: 0, april: 0 }],
      }),
    ).toThrow(RangeError);
    expect(() =>
      renderChart({
        data: [{ day: 1, march: Number.POSITIVE_INFINITY, april: 0 }],
      }),
    ).toThrow(RangeError);
    expect(() => renderChart({ height: 0 })).toThrow(RangeError);
  });
});
