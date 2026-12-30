import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { budgetBoardColors, budgetBoardDarkTheme, MetricTile } from "../src";
import classes from "../src/MetricTile/MetricTile.module.css";

describe("MetricTile", () => {
  it("renders a labelled definition with an optional detail", () => {
    render(
      <MetricTile
        label="Total spending"
        value="$2,450"
        detail="Across 38 transactions"
      />,
    );

    expect(screen.getByText("Total spending")).toHaveClass(classes.label);
    expect(screen.getByText("$2,450").tagName).toBe("DD");
    expect(screen.getByText("Across 38 transactions")).toBeInTheDocument();
  });

  it("renders without a detail when one is not provided", () => {
    render(<MetricTile label="Highest month" value="March" />);

    expect(screen.getByText("Highest month")).toHaveClass(classes.label);
    expect(screen.getByText("March")).toBeInTheDocument();
  });

  it("drops the box for the plain variant", () => {
    render(
      <MetricTile
        data-testid="tile"
        label="Debt free"
        value="Oct 2028"
        variant="plain"
      />,
    );

    expect(screen.getByTestId("tile")).toHaveClass(classes.plain);
  });

  it("uses the active BBUI color profile", () => {
    render(
      <>
        <MetricTile data-testid="light-tile" label="Light" value="Light" />
        <MantineProvider forceColorScheme="dark" theme={budgetBoardDarkTheme}>
          <MetricTile data-testid="dark-tile" label="Dark" value="Dark" />
        </MantineProvider>
      </>,
    );

    const lightTile = screen.getByTestId("light-tile");
    const darkTile = screen.getByTestId("dark-tile");

    expect(lightTile.style.getPropertyValue("--bbui-metric-tile-surface")).toBe(
      `var(--bb-color-surface-elevated, ${budgetBoardColors.light.surfaceElevated})`,
    );
    expect(darkTile.style.getPropertyValue("--bbui-metric-tile-surface")).toBe(
      `var(--bb-color-surface-elevated, ${budgetBoardColors.dark.surfaceElevated})`,
    );
    expect(lightTile.style.getPropertyValue("--bbui-metric-tile-border")).toBe(
      `var(--bb-color-border-subtle, ${budgetBoardColors.light.borderSubtle})`,
    );
    expect(darkTile.style.getPropertyValue("--bbui-metric-tile-border")).toBe(
      `var(--bb-color-border-subtle, ${budgetBoardColors.dark.borderSubtle})`,
    );
    expect(lightTile.style.getPropertyValue("--bbui-metric-tile-text")).toBe(
      `var(--bb-color-text-primary, ${budgetBoardColors.light.textPrimary})`,
    );
    expect(darkTile.style.getPropertyValue("--bbui-metric-tile-text")).toBe(
      `var(--bb-color-text-primary, ${budgetBoardColors.dark.textPrimary})`,
    );
    expect(lightTile.style.getPropertyValue("--bbui-metric-tile-label")).toBe(
      `var(--bb-color-text-secondary, ${budgetBoardColors.light.textSecondary})`,
    );
    expect(darkTile.style.getPropertyValue("--bbui-metric-tile-label")).toBe(
      `var(--bb-color-text-secondary, ${budgetBoardColors.dark.textSecondary})`,
    );
    expect(lightTile.style.getPropertyValue("--bbui-metric-tile-detail")).toBe(
      `var(--bb-color-text-muted, ${budgetBoardColors.light.textMuted})`,
    );
    expect(darkTile.style.getPropertyValue("--bbui-metric-tile-detail")).toBe(
      `var(--bb-color-text-muted, ${budgetBoardColors.dark.textMuted})`,
    );
  });

  it("uses BBUI inverse colors for tinted tiles", () => {
    render(
      <>
        <MetricTile
          data-testid="light-tile"
          label="Light"
          value="Light"
          variant="inverse"
        />
        <MantineProvider forceColorScheme="dark" theme={budgetBoardDarkTheme}>
          <MetricTile
            data-testid="dark-tile"
            label="Dark"
            value="Dark"
            variant="inverse"
          />
        </MantineProvider>
      </>,
    );

    const lightTile = screen.getByTestId("light-tile");
    const darkTile = screen.getByTestId("dark-tile");
    const lightText = `var(--bb-color-text-inverse, ${budgetBoardColors.light.textInverse})`;
    const darkText = `var(--bb-color-text-inverse, ${budgetBoardColors.dark.textInverse})`;

    expect(lightTile.style.getPropertyValue("--bbui-metric-tile-text")).toBe(
      lightText,
    );
    expect(darkTile.style.getPropertyValue("--bbui-metric-tile-text")).toBe(
      darkText,
    );
    expect(lightTile.style.getPropertyValue("--bbui-metric-tile-surface")).toBe(
      `color-mix(in srgb, ${lightText} 9%, transparent)`,
    );
    expect(darkTile.style.getPropertyValue("--bbui-metric-tile-surface")).toBe(
      `color-mix(in srgb, ${darkText} 9%, transparent)`,
    );
  });
});
