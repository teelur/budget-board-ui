import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { budgetBoardColors, budgetBoardDarkTheme, SpotlightCard } from "../src";
import classes from "../src/SpotlightCard/SpotlightCard.module.css";

describe("SpotlightCard", () => {
  it("renders a labelled section with description and composed content", () => {
    render(
      <SpotlightCard
        title="Spending overview"
        description="A summary of this year's spending."
      >
        <span>Top category: Groceries</span>
      </SpotlightCard>,
    );

    const section = screen.getByRole("region", { name: "Spending overview" });

    expect(section).toHaveClass(classes.root);
    expect(
      screen.getByText("A summary of this year's spending."),
    ).toBeInTheDocument();
    expect(screen.getByText("Top category: Groceries")).toBeInTheDocument();
  });

  it("uses the active BBUI color profile", () => {
    render(
      <>
        <SpotlightCard data-testid="light-card" title="Light" />
        <MantineProvider forceColorScheme="dark" theme={budgetBoardDarkTheme}>
          <SpotlightCard data-testid="dark-card" title="Dark" />
        </MantineProvider>
      </>,
    );

    const lightCard = screen.getByTestId("light-card");
    const darkCard = screen.getByTestId("dark-card");

    expect(lightCard.style.getPropertyValue("--bbui-spotlight-primary")).toBe(
      `var(--bb-color-primary, ${budgetBoardColors.light.primary})`,
    );
    expect(darkCard.style.getPropertyValue("--bbui-spotlight-primary")).toBe(
      `var(--bb-color-primary, ${budgetBoardColors.dark.primary})`,
    );
    expect(lightCard.style.getPropertyValue("--bbui-spotlight-secondary")).toBe(
      `var(--bb-color-secondary, ${budgetBoardColors.light.secondary})`,
    );
    expect(darkCard.style.getPropertyValue("--bbui-spotlight-secondary")).toBe(
      `var(--bb-color-secondary, ${budgetBoardColors.dark.secondary})`,
    );
    expect(lightCard.style.getPropertyValue("--bbui-card-text")).toBe(
      `var(--bb-color-text-inverse, ${budgetBoardColors.light.textInverse})`,
    );
    expect(darkCard.style.getPropertyValue("--bbui-card-text")).toBe(
      `var(--bb-color-text-inverse, ${budgetBoardColors.dark.textInverse})`,
    );
  });
});
