import { createRef, useState } from "react";
import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Calendar, type CalendarItem } from "../src/Calendar/Calendar";
import classes from "../src/Calendar/Calendar.module.css";
import { budgetBoardDarkTheme } from "../src/theme";

const items: Record<string, CalendarItem[]> = {
  "2025-06-10": [
    { id: 1, label: "Rent", color: "error" },
    { id: 2, label: "Gym", color: "muted", struckThrough: true },
    { id: 3, label: "Internet" },
    { id: 4, label: "Phone" },
    { id: 5, label: "Water" },
  ],
};

const itemProps = {
  getDayItems: (date: string) => items[date] ?? [],
  getMoreItemsLabel: (count: number) => `${count} weitere`,
  getDayAriaLabel: (date: string) =>
    `${date}, ${items[date]?.length ?? 0} items`,
};

describe("Calendar", () => {
  it("reports month changes without changing a controlled month", async () => {
    const user = userEvent.setup();
    const onDateChange = vi.fn();
    render(
      <Calendar
        date="2025-06-01"
        nextLabel="Next"
        onDateChange={onDateChange}
        previousLabel="Previous"
      />,
    );

    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(onDateChange).toHaveBeenLastCalledWith("2025-07-01");
    await user.click(screen.getByRole("button", { name: "Previous" }));
    expect(onDateChange).toHaveBeenLastCalledWith("2025-05-01");
    expect(screen.getByText("June 2025")).toBeInTheDocument();
  });

  it("styles the month and year pickers behind the header label", async () => {
    const user = userEvent.setup();
    render(<Calendar defaultDate="2025-06-01" />);

    await user.click(screen.getByRole("button", { name: "June 2025" }));
    expect(screen.getByRole("button", { name: "Jun" })).toHaveClass(
      classes.pickerControl!,
    );
    await user.click(screen.getByRole("button", { name: "2025" }));
    expect(screen.getByRole("button", { name: "2025" })).toHaveClass(
      classes.pickerControl!,
    );
  });

  it("starts weeks on Sunday, hides outside dates and allows overrides", () => {
    const { container, rerender } = render(<Calendar date="2025-06-01" />);
    const firstWeekday = () => container.querySelector("th")?.textContent;
    const outsideDay = () =>
      container.querySelector<HTMLElement>("[data-outside]");

    expect(firstWeekday()).toBe("Su");
    expect(outsideDay()?.style.display).toBe("none");

    rerender(
      <Calendar
        date="2025-06-01"
        firstDayOfWeek={1}
        hideOutsideDates={false}
      />,
    );
    expect(firstWeekday()).toBe("Mo");
    expect(outsideDay()?.style.display).not.toBe("none");
  });

  it("highlights today unless disabled", () => {
    const { container, rerender } = render(<Calendar />);
    const today = () => container.querySelector("[data-today]");

    expect(today()).toHaveAttribute("data-highlight-today");
    rerender(<Calendar highlightToday={false} />);
    expect(today()).not.toHaveAttribute("data-highlight-today");
  });

  it("limits items and labels the rest with the caller's text", () => {
    const { rerender } = render(<Calendar date="2025-06-01" {...itemProps} />);
    const day = screen.getByRole("button", { name: "2025-06-10, 5 items" });

    expect(day).toHaveTextContent("RentGymInternet2 weitere");
    expect(day).not.toHaveTextContent("Phone");

    rerender(
      <Calendar date="2025-06-01" {...itemProps} maxItemsPerDay={5} />,
    );
    expect(day).toHaveTextContent("RentGymInternetPhoneWater");
    expect(day).not.toHaveTextContent("weitere");
  });

  it("applies item colors and the struck-through state", () => {
    render(<Calendar date="2025-06-01" {...itemProps} />);
    const getItem = (label: string) =>
      screen.getByText(label).closest<HTMLElement>(`.${classes.item}`)!;
    const getColor = (label: string) =>
      getItem(label).style.getPropertyValue("--bbui-calendar-item-color");

    expect(getColor("Rent")).toContain("--bb-color-error-emphasis");
    expect(getColor("Gym")).toContain("--bb-color-muted-emphasis");
    expect(getColor("Internet")).toContain("--bb-color-primary-emphasis");
    expect(getItem("Gym")).toHaveAttribute("data-struck-through");
    expect(getItem("Rent")).not.toHaveAttribute("data-struck-through");
  });

  it("lets the caller toggle the selected day", async () => {
    const user = userEvent.setup();

    function ToggleCalendar() {
      const [selected, setSelected] = useState<string | null>(null);
      return (
        <Calendar
          date="2025-06-01"
          onDayClick={(date) =>
            setSelected((current) => (current === date ? null : date))
          }
          selectedDate={selected}
          {...itemProps}
        />
      );
    }

    render(<ToggleCalendar />);
    const day = screen.getByRole("button", { name: "2025-06-10, 5 items" });

    expect(day).toHaveAttribute("aria-pressed", "false");
    await user.click(day);
    expect(day).toHaveAttribute("aria-pressed", "true");
    expect(day).toHaveAttribute("data-selected");
    await user.click(day);
    expect(day).toHaveAttribute("aria-pressed", "false");
    expect(day).not.toHaveAttribute("data-selected");
  });

  it("keeps arrow key navigation and keyboard selection", async () => {
    const user = userEvent.setup();
    const onDayClick = vi.fn();
    render(
      <Calendar date="2025-06-01" onDayClick={onDayClick} {...itemProps} />,
    );

    screen.getByRole("button", { name: "2025-06-10, 5 items" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(
      screen.getByRole("button", { name: "2025-06-11, 0 items" }),
    ).toHaveFocus();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onDayClick).toHaveBeenCalledExactlyOnceWith("2025-06-18");
  });

  it("combines getDayProps with its own day behavior", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const onDayClick = vi.fn();
    render(
      <Calendar
        date="2025-06-01"
        getDayProps={(date) => ({
          disabled: date === "2025-06-11",
          onClick,
        })}
        onDayClick={onDayClick}
        {...itemProps}
      />,
    );

    await user.click(screen.getByRole("button", { name: /^2025-06-10/ }));
    await user.click(screen.getByRole("button", { name: /^2025-06-11/ }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(onDayClick).toHaveBeenCalledExactlyOnceWith("2025-06-10");
  });

  it("follows dark mode and preserves consumer styling", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <MantineProvider forceColorScheme="dark" theme={budgetBoardDarkTheme}>
        <Calendar
          className="consumer-calendar"
          classNames={{ day: "consumer-day" }}
          date="2025-06-01"
          ref={ref}
          style={{ marginTop: "1rem" }}
          {...itemProps}
        />
      </MantineProvider>,
    );

    expect(ref.current).toHaveClass(classes.calendar!, "consumer-calendar");
    expect(ref.current?.style.marginTop).toBe("1rem");
    expect(
      ref.current?.style.getPropertyValue("--bbui-calendar-selection"),
    ).toBe("var(--bb-color-selection, #315345)");
    expect(screen.getByRole("button", { name: /^2025-06-10/ })).toHaveClass(
      classes.day!,
      "consumer-day",
    );
  });
});
