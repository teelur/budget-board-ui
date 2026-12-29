import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DateInput } from "../src/DateInput/DateInput";
import classes from "../src/shared/inputStyles.module.css";
import popoverClasses from "../src/shared/datePickerStyles.module.css";
import { budgetBoardDarkTheme } from "../src/theme";

describe("DateInput", () => {
  it("renders a labeled free-form date input with BBUI styling", () => {
    render(
      <>
        <DateInput
          defaultValue="2025-06-15"
          label="Transaction date"
          style={{ paddingLeft: "2rem", paddingRight: "4rem" }}
          valueFormat="YYYY-MM-DD"
        />
        <DateInput
          aria-label="Wrapper-styled date"
          wrapperProps={{
            "data-testid": "date-input-wrapper",
            style: { marginTop: "1rem", paddingLeft: "3rem" },
          }}
        />
      </>,
    );

    const input = screen.getByRole("textbox", { name: "Transaction date" });
    const root = input.closest(`.${classes.root}`);

    expect(input).toHaveValue("2025-06-15");
    expect(input).toHaveClass(classes.input);
    expect(root).toHaveAttribute("data-budget-board-color-scheme", "light");
    expect(root?.style.getPropertyValue("--bbui-input-background")).toBe(
      "var(--bb-color-surface-input, #fffdf9)",
    );
    const wrapper = screen.getByTestId("date-input-wrapper");
    expect(root?.style.paddingLeft).toBe("2rem");
    expect(root?.style.paddingRight).toBe("4rem");
    expect(wrapper.style.marginTop).toBe("1rem");
    expect(wrapper.style.paddingLeft).toBe("3rem");
    expect(wrapper.style.paddingRight).toBe("");
  });

  it("preserves controlled date changes and custom input classes", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <DateInput
        aria-label="Due date"
        classNames={{ input: "consumer-date-input" }}
        onChange={onChange}
        value={null}
        valueFormat="YYYY-MM-DD"
      />,
    );

    const input = screen.getByRole("textbox", { name: "Due date" });
    await user.type(input, "2025-06-15");

    expect(input).toHaveClass(classes.input, "consumer-date-input");
    expect(onChange).toHaveBeenLastCalledWith("2025-06-15");
  });

  it("applies the BBUI theme to its calendar dropdown", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <DateInput
        aria-label="Calendar date"
        defaultDate={new Date(2025, 5, 1)}
        popoverProps={{
          classNames: { dropdown: "consumer-date-dropdown" },
          styles: { dropdown: { color: "tomato" } },
        }}
      />,
    );

    await user.click(screen.getByRole("textbox", { name: "Calendar date" }));
    await screen.findByRole("button", { name: "June 2025", hidden: true });

    const dropdown = container.ownerDocument.querySelector(
      `.${popoverClasses.dropdown}`,
    );

    expect(dropdown).toHaveClass("consumer-date-dropdown");
    expect(dropdown).not.toHaveClass("light", "dark");
    expect(dropdown?.style.color).toBe("tomato");
    expect(dropdown?.style.backgroundColor).toBe(
      "var(--bbui-calendar-background)",
    );
    expect(dropdown?.style.getPropertyValue("--bbui-calendar-background")).toBe(
      "var(--bb-color-surface-elevated, #fff9f1)",
    );
    expect(dropdown?.style.getPropertyValue("--bbui-calendar-hover")).toBe(
      "var(--bb-color-surface-hover, #e6d9c9)",
    );
    expect(dropdown?.style.getPropertyValue("--bbui-calendar-selection")).toBe(
      "var(--bb-color-selection, #dcece2)",
    );
    expect(
      dropdown?.style.getPropertyValue("--bbui-calendar-selection-foreground"),
    ).toBe("var(--bb-color-text-primary, #242321)");
  });

  it("starts the calendar week on Sunday by default", async () => {
    const user = userEvent.setup();
    render(
      <DateInput
        aria-label="Sunday-first date"
        defaultDate={new Date(2025, 5, 1)}
      />,
    );

    await user.click(
      screen.getByRole("textbox", { name: "Sunday-first date" }),
    );
    await screen.findByRole("button", { name: "June 2025", hidden: true });
    const weekdays = Array.from(
      document.querySelectorAll(".mantine-DateInput-weekday"),
      (weekday) => weekday.textContent,
    );

    expect(weekdays).toEqual(["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]);
  });

  it("resolves shared field tokens in dark mode", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MantineProvider forceColorScheme="dark" theme={budgetBoardDarkTheme}>
        <DateInput
          aria-label="Dark due date"
          defaultDate={new Date(2025, 5, 1)}
        />
      </MantineProvider>,
    );

    const input = screen.getByRole("textbox", { name: "Dark due date" });
    const root = input.closest(`.${classes.root}`);

    expect(root).toHaveAttribute("data-budget-board-color-scheme", "dark");
    expect(root?.style.getPropertyValue("--bbui-input-background")).toBe(
      "var(--bb-color-surface-input, #1d1a16)",
    );
    await user.click(input);
    await screen.findByRole("button", { name: "June 2025", hidden: true });
    const dropdown = container.ownerDocument.querySelector(
      `.${popoverClasses.dropdown}`,
    );

    expect(dropdown?.style.getPropertyValue("--bbui-calendar-selection")).toBe(
      "var(--bb-color-selection, #315345)",
    );
    expect(
      dropdown?.style.getPropertyValue("--bbui-calendar-selection-foreground"),
    ).toBe("var(--bb-color-text-primary, #f2f0eb)");
  });

  it("names the clear button and lets consumers translate it", () => {
    const { rerender } = render(
      <DateInput aria-label="Period" clearable defaultValue="2025-06-15" />,
    );
    expect(screen.getByRole("button", { name: "Clear date" })).toBeInTheDocument();

    rerender(
      <DateInput
        aria-label="Period"
        clearable
        clearButtonProps={{ "aria-label": "Effacer" }}
        defaultValue="2025-06-15"
      />,
    );
    expect(screen.getByRole("button", { name: "Effacer" })).toBeInTheDocument();
  });
});
