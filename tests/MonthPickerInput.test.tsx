import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MantineProvider } from "@mantine/core";
import { describe, expect, it, vi } from "vitest";
import { MonthPickerInput } from "../src/MonthPickerInput/MonthPickerInput";
import popoverClasses from "../src/shared/datePickerStyles.module.css";
import classes from "../src/shared/inputStyles.module.css";

describe("MonthPickerInput", () => {
  it("applies BBUI field styling and selects a month", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <MantineProvider env="test">
        <MonthPickerInput
          aria-label="Pick a month"
          data-testid="month-picker-trigger"
          defaultDate={new Date(2025, 5, 1)}
          onChange={onChange}
          valueFormat="MMMM YYYY"
        />
      </MantineProvider>,
    );

    const trigger = screen.getByTestId("month-picker-trigger");
    expect(trigger).toHaveClass(classes.input);
    expect(trigger.closest(`.${classes.root}`)).toHaveAttribute(
      "data-budget-board-color-scheme",
      "light",
    );

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const selectedMonth = await screen.findByRole("button", { name: "Jun" });
    const dropdown = await screen.findByRole("dialog");
    expect(dropdown).toHaveClass(popoverClasses.dropdown);
    expect(dropdown.style.getPropertyValue("--bbui-calendar-primary")).toBe(
      "var(--bb-color-primary, #2f5d4a)",
    );
    expect(selectedMonth).toHaveClass("mantine-MonthPickerInput-pickerControl");
    await user.click(selectedMonth);

    expect(onChange).toHaveBeenCalled();
  });

  it("names the clear button and lets consumers translate it", () => {
    const { rerender } = render(
      <MonthPickerInput aria-label="Period" clearable defaultValue="2025-06-01" />,
    );
    expect(screen.getByRole("button", { name: "Clear month" })).toBeInTheDocument();

    rerender(
      <MonthPickerInput
        aria-label="Period"
        clearable
        clearButtonProps={{ "aria-label": "Effacer" }}
        defaultValue="2025-06-01"
      />,
    );
    expect(screen.getByRole("button", { name: "Effacer" })).toBeInTheDocument();
  });
});
