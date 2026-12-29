import { useState } from "react";
import {
  BodyText,
  Calendar,
  HeadingText,
  calendarItemColors,
} from "../../../src";
import type { CalendarItem, CalendarItemColor } from "../../../src";
import { ApiPlayground } from "../../components/ApiPlayground/ApiPlayground";
import { ComponentDemoSection } from "../../components/ComponentDemoSection/ComponentDemoSection";
import demoStyles from "../../components/ComponentDemoSection/ComponentDemoSection.module.css";
import pageStyles from "../Page.module.css";

const itemsByDay: Record<string, CalendarItem[]> = {
  "03": [{ id: "rent", label: "Rent", color: "success" }],
  "09": [
    { id: "electric", label: "Hudson Valley Electric", color: "success" },
    { id: "gym", label: "Gym membership", color: "muted", struckThrough: true },
  ],
  "14": [
    { id: "internet", label: "Internet", color: "warning" },
    { id: "phone", label: "Phone", color: "primary" },
    { id: "water", label: "Water and sewer", color: "error" },
    { id: "music", label: "Music streaming", color: "primary" },
    { id: "storage", label: "Cloud storage", color: "primary" },
  ],
  "22": [
    { id: "insurance", label: "Car insurance", color: "error" },
    { id: "loan", label: "Student loan", color: "warning" },
  ],
};

const getDayItems = (date: string) => itemsByDay[date.slice(8)] ?? [];
const getMoreItemsLabel = (count: number) => `+${count} more`;
const getDayAriaLabel = (date: string) => {
  const labels = getDayItems(date).map((item) => item.label);
  return labels.length === 0 ? date : `${date}: ${labels.join(", ")}`;
};

function toggleDate(date: string) {
  return (current: string | null) => (current === date ? null : date);
}

export function CalendarPage() {
  const [month, setMonth] = useState("2025-06-01");
  const [selectedDate, setSelectedDate] = useState<string | null>("2025-06-14");
  const [plainDate, setPlainDate] = useState<string | null>(null);

  return (
    <section className={pageStyles.componentSection} id="calendar">
      <div className={pageStyles.sectionHeading}>
        <div>
          <BodyText
            component="p"
            className={pageStyles.eyebrow}
            tone="muted"
            ff="var(--bb-font-data)"
            fz="0.68rem"
          >
            Data display
          </BodyText>
          <HeadingText level={2} tone="heading" lh={1.5}>
            Calendar
          </HeadingText>
        </div>
        <code>import {"{ Calendar }"} from '@teelur/budget-board-ui';</code>
      </div>
      <BodyText
        component="p"
        className={pageStyles.sectionCopy}
        tone="muted"
        m="1em 0"
      >
        A full-width month grid that lists items on each day. At 48em and below,
        item labels are replaced by colored dots.
      </BodyText>

      <ComponentDemoSection
        description="Return the items for each day and supply the translated text for the overflow count and the day's accessible label. The caller decides what a click does; here a second click clears the selection."
        id="calendar-items"
        title="Items and selection"
        code={`const [month, setMonth] = useState("2025-06-01");
const [selectedDate, setSelectedDate] = useState<string | null>("2025-06-14");

<Calendar
  date={month}
  onDateChange={(date) => {
    setMonth(date);
    setSelectedDate(null);
  }}
  previousLabel="Previous"
  nextLabel="Next"
  selectedDate={selectedDate}
  onDayClick={(date) =>
    setSelectedDate((current) => (current === date ? null : date))
  }
  getDayItems={(date) => itemsByDate[date] ?? []}
  getMoreItemsLabel={(count) => \`+\${count} more\`}
  getDayAriaLabel={getDayAriaLabel}
/>`}
      >
        <Calendar
          date={month}
          getDayAriaLabel={getDayAriaLabel}
          getDayItems={getDayItems}
          getMoreItemsLabel={getMoreItemsLabel}
          nextLabel="Next"
          onDateChange={(date) => {
            setMonth(date);
            setSelectedDate(null);
          }}
          onDayClick={(date) => setSelectedDate(toggleDate(date))}
          previousLabel="Previous"
          selectedDate={selectedDate}
        />
      </ComponentDemoSection>

      <ComponentDemoSection
        description="Without items the grid is compact. Today is highlighted by default, and minDate, maxDate and excludeDate disable days."
        id="calendar-dates"
        title="Dates only"
        code={`<Calendar
  previousLabel="Previous"
  nextLabel="Next"
  excludeDate={(date) => date.endsWith("-13")}
  selectedDate={selectedDate}
  onDayClick={setSelectedDate}
/>`}
      >
        <Calendar
          excludeDate={(date) => date.endsWith("-13")}
          nextLabel="Next"
          onDayClick={setPlainDate}
          previousLabel="Previous"
          selectedDate={plainDate}
        />
      </ComponentDemoSection>

      <ApiPlayground
        componentName="Calendar"
        controls={[
          {
            key: "maxItemsPerDay",
            label: "Max items",
            type: "number",
            min: 1,
            max: 5,
          },
          {
            key: "color",
            label: "Item color",
            type: "select",
            options: calendarItemColors,
            formatCode: () => null,
          },
          {
            key: "struckThrough",
            label: "Struck through",
            type: "toggle",
            formatCode: () => null,
          },
          {
            key: "selected",
            label: "Select the 14th",
            type: "toggle",
            formatCode: (value) =>
              `selectedDate={${value ? '"2025-06-14"' : "null"}}`,
          },
          {
            key: "hideOutsideDates",
            label: "Hide outside dates",
            type: "toggle",
            formatCode: (value) => (value ? null : "hideOutsideDates={false}"),
          },
        ]}
        defaultValues={{
          maxItemsPerDay: 3,
          color: "primary",
          struckThrough: false,
          selected: true,
          hideOutsideDates: true,
        }}
        description="Adjust the item limit, item appearance, and selected day."
        id="calendar-playground"
        staticCodeProps={[
          'defaultDate="2025-06-01"',
          "getDayItems={getDayItems}",
          "getMoreItemsLabel={(count) => `+${count} more`}",
          "getDayAriaLabel={getDayAriaLabel}",
        ]}
        render={(values) => (
          <Calendar
            defaultDate="2025-06-01"
            getDayAriaLabel={getDayAriaLabel}
            getDayItems={(date) =>
              getDayItems(date).map((item) => ({
                ...item,
                color: values.color as CalendarItemColor,
                struckThrough: values.struckThrough as boolean,
              }))
            }
            getMoreItemsLabel={getMoreItemsLabel}
            hideOutsideDates={values.hideOutsideDates as boolean}
            maxItemsPerDay={values.maxItemsPerDay as number}
            nextLabel="Next"
            previousLabel="Previous"
            selectedDate={values.selected ? "2025-06-14" : null}
          />
        )}
      />

      <section
        className={pageStyles.componentReferenceSection}
        id="calendar-api"
      >
        <div className={demoStyles.componentDemoHeading}>
          <div>
            <HeadingText level={3} tone="heading" lh={1.5}>
              API reference
            </HeadingText>
            <BodyText
              component="p"
              tone="secondary"
              fz="0.82rem"
              lh={1.55}
              m="0.45rem 0 0"
            >
              Mantine Calendar props with day items and a selected day. Dates
              passed to callbacks are YYYY-MM-DD strings.
            </BodyText>
          </div>
          <a
            aria-label="Link to API reference section"
            className={demoStyles.componentDemoAnchor}
            href="#calendar-api"
          >
            #
          </a>
        </div>
        <div className={pageStyles.referenceGrid}>
          <div>
            <table>
              <tbody>
                <tr>
                  <th>date / defaultDate</th>
                  <td>
                    <code>string | Date</code>
                  </td>
                  <td>displayed month; default: the current month</td>
                </tr>
                <tr>
                  <th>onDateChange</th>
                  <td>
                    <code>(date: string) =&gt; void</code>
                  </td>
                  <td>called when the displayed month changes</td>
                </tr>
                <tr>
                  <th>selectedDate</th>
                  <td>
                    <code>string | null</code>
                  </td>
                  <td>YYYY-MM-DD, or null for no selected day</td>
                </tr>
                <tr>
                  <th>onDayClick</th>
                  <td>
                    <code>(date: string) =&gt; void</code>
                  </td>
                  <td>called on click, Enter, or Space</td>
                </tr>
                <tr>
                  <th>getDayItems</th>
                  <td>
                    <code>(date: string) =&gt; readonly CalendarItem[]</code>
                  </td>
                  <td>items to list on a day</td>
                </tr>
                <tr>
                  <th>maxItemsPerDay</th>
                  <td>
                    <code>number</code>
                  </td>
                  <td>default: 3; also sets the height of the days</td>
                </tr>
                <tr>
                  <th>getMoreItemsLabel</th>
                  <td>
                    <code>(hiddenCount: number, date: string) =&gt; string</code>
                  </td>
                  <td>required with getDayItems; not shown with dots</td>
                </tr>
                <tr>
                  <th>getDayAriaLabel</th>
                  <td>
                    <code>(date: string) =&gt; string</code>
                  </td>
                  <td>
                    required with getDayItems, and should describe the items;
                    otherwise defaults to the localized date
                  </td>
                </tr>
                <tr>
                  <th>CalendarItem.id</th>
                  <td>
                    <code>string | number</code>
                  </td>
                  <td>required; unique within its day</td>
                </tr>
                <tr>
                  <th>CalendarItem.label</th>
                  <td>
                    <code>string</code>
                  </td>
                  <td>required; truncated to one line</td>
                </tr>
                <tr>
                  <th>CalendarItem.color</th>
                  <td>
                    <code>{calendarItemColors.join(" | ")}</code>
                  </td>
                  <td>default: primary</td>
                </tr>
                <tr>
                  <th>CalendarItem.struckThrough</th>
                  <td>
                    <code>boolean</code>
                  </td>
                  <td>default: false; not shown with dots</td>
                </tr>
                <tr>
                  <th>previousLabel / nextLabel</th>
                  <td>
                    <code>string</code>
                  </td>
                  <td>
                    accessible labels for the header buttons; use ariaLabels for
                    separate month, year, and decade labels
                  </td>
                </tr>
                <tr>
                  <th>locale</th>
                  <td>
                    <code>string</code>
                  </td>
                  <td>dayjs locale; default: en or the DatesProvider locale</td>
                </tr>
                <tr>
                  <th>firstDayOfWeek</th>
                  <td>
                    <code>0 | 1 | 2 | 3 | 4 | 5 | 6</code>
                  </td>
                  <td>default: 0 (Sunday)</td>
                </tr>
                <tr>
                  <th>fullWidth / hideOutsideDates / highlightToday</th>
                  <td>
                    <code>boolean</code>
                  </td>
                  <td>default: true</td>
                </tr>
                <tr>
                  <th>className / classNames / styles</th>
                  <td>
                    <code>Mantine Calendar styles API</code>
                  </td>
                  <td>consumer classes and styles are preserved</td>
                </tr>
                <tr>
                  <th>other props</th>
                  <td>
                    <code>Mantine CalendarProps</code>
                  </td>
                  <td>
                    forwarded, except renderDay, static, numberOfColumns, and
                    columnsToScroll
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <pre className={pageStyles.codeBlock}>
            <code>{`const items: CalendarItem[] = [
  { id: 1, label: "Rent", color: "success" },
  { id: 2, label: "Gym", color: "muted", struckThrough: true },
];

<Calendar
  date={month}
  onDateChange={setMonth}
  selectedDate={selectedDate}
  onDayClick={setSelectedDate}
  getDayItems={getDayItems}
  getMoreItemsLabel={getMoreItemsLabel}
  getDayAriaLabel={getDayAriaLabel}
/>`}</code>
          </pre>
        </div>
      </section>
    </section>
  );
}
