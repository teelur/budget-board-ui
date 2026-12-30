import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Slider, sliderColors } from "../src/Slider/Slider";
import { budgetBoardDarkTheme } from "../src/theme";

const currency = (value: number) => `$${value.toLocaleString("en-US")}`;

describe("Slider", () => {
  it("names the thumb and reads the formatted value", () => {
    render(
      <Slider
        ariaLabel="Monthly payment"
        formatValue={currency}
        max={2000}
        min={100}
        value={1250}
      />,
    );

    const thumb = screen.getByRole("slider", { name: "Monthly payment" });

    expect(thumb).toHaveAttribute("aria-valuemin", "100");
    expect(thumb).toHaveAttribute("aria-valuemax", "2000");
    expect(thumb).toHaveAttribute("aria-valuenow", "1250");
    expect(thumb).toHaveAttribute("aria-valuetext", "$1,250");
  });

  it("uses the formatter for the visible label so hidden amounts stay hidden", () => {
    render(
      <Slider
        ariaLabel="Monthly payment"
        formatValue={() => "$•••"}
        labelAlwaysOn
        max={2000}
        value={1250}
      />,
    );

    expect(screen.getByText("$•••")).toBeInTheDocument();
    expect(screen.queryByText("1250")).not.toBeInTheDocument();
    expect(screen.getByRole("slider")).toHaveAttribute(
      "aria-valuetext",
      "$•••",
    );
  });

  it("can hide the value label while keeping the value text", () => {
    render(
      <Slider
        ariaLabel="Monthly payment"
        formatValue={currency}
        labelAlwaysOn
        value={50}
        withValueLabel={false}
      />,
    );

    expect(screen.queryByText("$50")).not.toBeInTheDocument();
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuetext", "$50");
  });

  it("reports changes and change ends from the keyboard", () => {
    const onChange = vi.fn();
    const onChangeEnd = vi.fn();

    function Controlled() {
      const [value, setValue] = useState(100);

      return (
        <Slider
          ariaLabel="Monthly payment"
          max={200}
          onChange={(next) => {
            setValue(next);
            onChange(next);
          }}
          onChangeEnd={onChangeEnd}
          step={25}
          value={value}
        />
      );
    }

    render(<Controlled />);
    const thumb = screen.getByRole("slider");

    fireEvent.keyDown(thumb, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith(125);
    expect(onChangeEnd).toHaveBeenLastCalledWith(125);
    expect(thumb).toHaveAttribute("aria-valuenow", "125");

    fireEvent.keyDown(thumb, { key: "End" });
    expect(thumb).toHaveAttribute("aria-valuenow", "200");

    fireEvent.keyDown(thumb, { key: "Home" });
    expect(thumb).toHaveAttribute("aria-valuenow", "0");
  });

  it("renders marks and reserves room for their labels", () => {
    render(
      <Slider
        ariaLabel="Monthly payment"
        data-testid="slider"
        marks={[{ value: 25, label: "Minimum" }]}
      />,
    );

    expect(screen.getByText("Minimum")).toBeInTheDocument();
    expect(screen.getByTestId("slider")).toHaveAttribute(
      "data-has-mark-labels",
    );
  });

  it("keeps a disabled thumb exposed and ignores input", () => {
    const onChange = vi.fn();
    render(
      <Slider
        ariaLabel="Monthly payment"
        disabled
        onChange={onChange}
        value={40}
      />,
    );

    const thumb = screen.getByRole("slider");

    expect(thumb).toHaveAttribute("aria-disabled", "true");
    expect(thumb).toHaveAttribute("tabindex", "-1");
    fireEvent.keyDown(thumb, { key: "ArrowRight" });
    expect(onChange).not.toHaveBeenCalled();
  });

  it.each(sliderColors)("supports the %s semantic color", (color) => {
    render(
      <Slider ariaLabel="Amount" color={color} data-testid="slider" />,
    );

    const root = screen.getByTestId("slider");

    expect(root).toHaveAttribute("data-budget-board-slider-color", color);
    expect(root.style.getPropertyValue("--slider-color")).toContain(
      `--bb-color-${color === "neutral" ? "border-input" : color}`,
    );
  });

  it("resolves dark colors and lets the consumer override root styles", () => {
    render(
      <MantineProvider forceColorScheme="dark" theme={budgetBoardDarkTheme}>
        <Slider
          ariaLabel="Amount"
          data-testid="slider"
          size="lg"
          styles={{ root: { marginTop: 4 } }}
        />
      </MantineProvider>,
    );

    const root = screen.getByTestId("slider");

    expect(root.style.getPropertyValue("--slider-color")).toBe(
      "var(--bb-color-primary, #9dccb3)",
    );
    expect(root.style.getPropertyValue("--slider-size")).toBe(
      "var(--slider-size-lg)",
    );
    expect(root.style.marginTop).toBe("4px");
    expect(root.style.width).toBe("100%");
  });
});
