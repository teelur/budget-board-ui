import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { describe, expect, it } from "vitest";
import { Alert, Card, Menu, Popover } from "../src";
import { budgetBoardTheme } from "../src/theme";

describe("raised surface defaults", () => {
  it("rounds and lightly lifts cards, but keeps recessed cards flat", () => {
    render(
      <>
        <Card data-testid="default" />
        <Card data-testid="sunken" surface="sunken" />
        <Card data-testid="outline" surface="outline" />
      </>,
    );

    const card = screen.getByTestId("default");
    expect(card.style.getPropertyValue("--paper-radius")).toBe(
      "var(--mantine-radius-md)",
    );
    expect(card.style.getPropertyValue("--paper-shadow")).toBe(
      "var(--mantine-shadow-xs)",
    );
    for (const id of ["sunken", "outline"]) {
      expect(
        screen.getByTestId(id).style.getPropertyValue("--paper-shadow"),
      ).toBe("");
    }
  });

  it("lets consumers override radius and shadow", () => {
    render(
      <>
        <Card data-testid="card" radius="xs" shadow="lg" />
        <Alert data-testid="alert" radius="xs" />
      </>,
    );

    const card = screen.getByTestId("card");
    expect(card.style.getPropertyValue("--paper-radius")).toBe(
      "var(--mantine-radius-xs)",
    );
    expect(card.style.getPropertyValue("--paper-shadow")).toBe(
      "var(--mantine-shadow-lg)",
    );
    expect(
      screen.getByTestId("alert").style.getPropertyValue("--alert-radius"),
    ).toBe("var(--mantine-radius-xs)");
  });

  it("lifts menus and popovers by default and accepts overrides", () => {
    render(
      <MantineProvider env="test" theme={budgetBoardTheme}>
        <Popover opened>
          <Popover.Target>
            <button type="button">Popover</button>
          </Popover.Target>
          <Popover.Dropdown data-testid="popover">Details</Popover.Dropdown>
        </Popover>
        <Menu opened radius="xs" shadow="sm">
          <Menu.Target>
            <button type="button">Menu</button>
          </Menu.Target>
          <Menu.Dropdown data-testid="menu">
            <Menu.Item>Edit</Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </MantineProvider>,
    );

    const popover = screen.getByTestId("popover");
    expect(popover.style.getPropertyValue("--popover-radius")).toBe(
      "var(--mantine-radius-md)",
    );
    expect(popover.style.getPropertyValue("--popover-shadow")).toBe(
      "var(--mantine-shadow-md)",
    );

    const menu = screen.getByTestId("menu");
    expect(menu.style.getPropertyValue("--popover-radius")).toBe(
      "var(--mantine-radius-xs)",
    );
    expect(menu.style.getPropertyValue("--popover-shadow")).toBe(
      "var(--mantine-shadow-sm)",
    );
  });
});
