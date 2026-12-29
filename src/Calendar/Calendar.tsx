import { forwardRef, type CSSProperties } from "react";
import { Calendar as MantineCalendar } from "@mantine/dates";
import type { CalendarProps as MantineCalendarProps } from "@mantine/dates";
import { buttonColors, type ButtonColor } from "../shared/buttonStyles";
import { getEmphasisColor } from "../shared/emphasisColor";
import { mergeClassNames } from "../shared/styleSlots";
import { ensureBBUIMantineProvider, useBBUITheme } from "../shared/themeStyles";
import classes from "./Calendar.module.css";

export const calendarItemColors = buttonColors;
export type CalendarItemColor = ButtonColor;

export interface CalendarItem {
  /** Unique within its day. */
  id: string | number;
  label: string;
  /** Color of the item's bar or dot. Default: `primary`. */
  color?: CalendarItemColor;
  /** Draws a line through the label. */
  struckThrough?: boolean;
}

interface CalendarBaseProps extends Omit<
  MantineCalendarProps,
  | "columnsToScroll"
  | "getDayAriaLabel"
  | "numberOfColumns"
  | "renderDay"
  | "static"
> {
  /** Selected day in `YYYY-MM-DD` format, or `null` when no day is selected. */
  selectedDate?: string | null;
  /** Called with the clicked day in `YYYY-MM-DD` format. */
  onDayClick?: (date: string) => void;
}

interface CalendarWithoutItemsProps {
  getDayItems?: undefined;
  maxItemsPerDay?: undefined;
  getMoreItemsLabel?: undefined;
  /** Accessible label for each day. Default: the localized date. */
  getDayAriaLabel?: (date: string) => string;
}

interface CalendarWithItemsProps {
  /** Returns the items of a day, given in `YYYY-MM-DD` format. */
  getDayItems: (date: string) => readonly CalendarItem[];
  /** Number of items shown before the rest are counted. Default: 3. */
  maxItemsPerDay?: number;
  /** Label for the items over the limit, such as "+2 more". */
  getMoreItemsLabel: (hiddenCount: number, date: string) => string;
  /**
   * Accessible label for each day. It replaces the day's visible content for
   * assistive technology, so it should describe the items as well as the date.
   */
  getDayAriaLabel: (date: string) => string;
}

export type CalendarProps = CalendarBaseProps &
  (CalendarWithoutItemsProps | CalendarWithItemsProps);

function getCalendarThemeStyle(
  colors: ReturnType<typeof useBBUITheme>["colors"],
  itemLines: number,
): CSSProperties {
  return {
    "--bbui-calendar-border": `var(--bb-color-border-subtle, ${colors.borderSubtle})`,
    "--bbui-calendar-text": `var(--bb-color-text-primary, ${colors.textPrimary})`,
    "--bbui-calendar-muted": `var(--bb-color-text-muted, ${colors.textMuted})`,
    "--bbui-calendar-hover": `var(--bb-color-surface-hover, ${colors.surfaceHover})`,
    "--bbui-calendar-selection": `var(--bb-color-selection, ${colors.selection})`,
    "--bbui-calendar-emphasis": getEmphasisColor(colors, "primary"),
    "--bbui-calendar-focus": `var(--bb-color-focus-ring, ${colors.focusRing})`,
    "--bbui-calendar-item-lines": itemLines,
  } as CSSProperties;
}

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
  function Calendar(
    {
      className,
      classNames,
      firstDayOfWeek = 0,
      fullWidth = true,
      getDayItems,
      getDayProps,
      getMoreItemsLabel,
      hideOutsideDates = true,
      highlightToday = true,
      maxItemsPerDay = 3,
      onDayClick,
      selectedDate,
      style,
      ...props
    },
    ref,
  ) {
    const { colorScheme, colors, hasMantineContext } = useBBUITheme();

    const renderDay = (date: string) => {
      const items = getDayItems?.(date) ?? [];
      const hiddenCount = items.length - maxItemsPerDay;

      return (
        <span className={classes.dayContent}>
          <span className={classes.dayNumber}>{Number(date.slice(8, 10))}</span>
          {items.length > 0 && (
            <span className={classes.items}>
              {items.slice(0, maxItemsPerDay).map((item) => (
                <span
                  className={classes.item}
                  data-struck-through={item.struckThrough || undefined}
                  key={item.id}
                  style={
                    {
                      "--bbui-calendar-item-color": getEmphasisColor(
                        colors,
                        item.color ?? "primary",
                      ),
                    } as CSSProperties
                  }
                >
                  <span className={classes.itemLabel}>{item.label}</span>
                </span>
              ))}
              {hiddenCount > 0 && (
                <span className={classes.more}>
                  {getMoreItemsLabel?.(hiddenCount, date)}
                </span>
              )}
            </span>
          )}
        </span>
      );
    };

    const calendar = (
      <MantineCalendar
        {...props}
        className={[classes.calendar, className].filter(Boolean).join(" ")}
        classNames={
          mergeClassNames(classNames, {
            calendarHeaderControl: classes.headerControl,
            calendarHeaderLevel: classes.headerControl,
            day: classes.day,
            monthsListControl: classes.pickerControl,
            weekday: classes.weekday,
            yearsListControl: classes.pickerControl,
          }) as NonNullable<MantineCalendarProps["classNames"]>
        }
        data-with-items={getDayItems ? true : undefined}
        firstDayOfWeek={firstDayOfWeek}
        fullWidth={fullWidth}
        getDayProps={(date) => {
          const dayProps = getDayProps?.(date);

          return {
            ...(selectedDate === undefined
              ? {}
              : {
                  "aria-pressed": date === selectedDate,
                  selected: date === selectedDate,
                }),
            ...dayProps,
            onClick: (event) => {
              dayProps?.onClick?.(event);
              onDayClick?.(date);
            },
          };
        }}
        hideOutsideDates={hideOutsideDates}
        highlightToday={highlightToday}
        ref={ref}
        renderDay={renderDay}
        style={[
          // One extra line leaves room for the "more" label.
          getCalendarThemeStyle(colors, getDayItems ? maxItemsPerDay + 1 : 0),
          style,
        ]}
      />
    );

    return ensureBBUIMantineProvider(calendar, hasMantineContext, colorScheme);
  },
);
