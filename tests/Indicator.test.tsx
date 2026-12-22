import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Indicator, indicatorColors } from "../src/Indicator/Indicator";
import { budgetBoardColors, budgetBoardDarkTheme } from "../src/theme";

describe("Indicator", () => {
  it("supports Mantine's count props and resolves semantic colors", () => {
    render(
      <Indicator
        color="error"
        data-testid="indicator"
        inline
        label={120}
        maxValue={99}
        position="top-end"
        size={18}
      >
        <span>Notifications</span>
      </Indicator>,
    );

    const indicator = screen.getByTestId("indicator");

    expect(screen.getByText("Notifications")).toBeInTheDocument();
    expect(screen.getByText("99+")).toBeInTheDocument();
    expect(indicator).toHaveAttribute(
      "data-budget-board-indicator-color",
      "error",
    );
    expect(indicator.style.getPropertyValue("--indicator-color")).toBe(
      `var(--bb-color-error, ${budgetBoardColors.light.error})`,
    );
  });

  it("uses semantic content colors for auto-contrast by default", () => {
    const { rerender } = render(
      <Indicator color="warning" data-testid="indicator">
        Notifications
      </Indicator>,
    );

    const indicator = screen.getByTestId("indicator");

    expect(indicator.style.getPropertyValue("--indicator-text-color")).toBe(
      `var(--bb-color-warning-content, ${budgetBoardColors.light.warningContent})`,
    );

    rerender(
      <Indicator autoContrast={false} color="warning" data-testid="indicator">
        Notifications
      </Indicator>,
    );

    expect(
      screen
        .getByTestId("indicator")
        .style.getPropertyValue("--indicator-text-color"),
    ).toBe("");
  });

  it("accepts every BBUI semantic color", () => {
    render(
      <>
        {indicatorColors.map((color) => (
          <Indicator
            color={color}
            data-testid={`indicator-${color}`}
            key={color}
          >
            {color}
          </Indicator>
        ))}
      </>,
    );

    for (const color of indicatorColors) {
      expect(screen.getByTestId(`indicator-${color}`)).toHaveAttribute(
        "data-budget-board-indicator-color",
        color,
      );
    }
  });

  it("uses the active dark palette and forwards the disabled state", () => {
    render(
      <MantineProvider
        env="test"
        forceColorScheme="dark"
        theme={budgetBoardDarkTheme}
      >
        <Indicator
          color="error"
          data-testid="dark-indicator"
          disabled
          label={0}
        >
          Notifications
        </Indicator>
      </MantineProvider>,
    );

    const indicator = screen.getByTestId("dark-indicator");

    expect(indicator.style.getPropertyValue("--indicator-color")).toBe(
      `var(--bb-color-error, ${budgetBoardColors.dark.error})`,
    );
    expect(screen.queryByText("0")).not.toBeInTheDocument();
  });

  it("works without a Mantine provider", () => {
    render(<Indicator label={3}>Notifications</Indicator>);

    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("Notifications")).toBeVisible();
  });
});
