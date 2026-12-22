import { useState } from "react";
import { Bell } from "lucide-react";
import { Checkbox, Indicator, indicatorColors } from "../../../src";
import type { IndicatorColor } from "../../../src";
import { ComponentDemoSection } from "../../components/ComponentDemoSection/ComponentDemoSection";
import demoStyles from "../../components/ComponentDemoSection/ComponentDemoSection.module.css";
import pageStyles from "../Page.module.css";
import styles from "./IndicatorPage.module.css";
import { BodyText, HeadingText } from "../../../src";

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function IndicatorPage() {
  const [count, setCount] = useState(8);
  const [selectedColor, setSelectedColor] = useState<IndicatorColor>("error");
  const [size, setSize] = useState(18);
  const [disabled, setDisabled] = useState(false);

  const playgroundCode = `<Indicator
  color="${selectedColor}"
  disabled={${disabled}}
  inline
  label={${count}}
  maxValue={99}
  position="top-end"
  size={${size}}
>
  <Bell size={20} />
</Indicator>`;

  return (
    <section className={pageStyles.componentSection} id="indicator">
      <div className={pageStyles.sectionHeading}>
        <div>
          <BodyText
            component="p"
            className={pageStyles.eyebrow}
            tone="muted"
            ff="var(--bb-font-data)"
            fz="0.68rem"
          >
            Feedback
          </BodyText>
          <HeadingText level={2} tone="heading" lh={1.5}>
            Indicator
          </HeadingText>
        </div>
        <code>import {"{ Indicator }"} from '@teelur/budget-board-ui';</code>
      </div>
      <BodyText
        component="p"
        className={pageStyles.sectionCopy}
        tone="muted"
        m="1em 0"
      >
        A themed Mantine indicator for counts, status markers, and other small
        labels anchored to an element. Its foreground uses the matching BBUI
        content color by default.
      </BodyText>

      <ComponentDemoSection
        description="Use a semantic color and cap large notification counts while keeping the indicator hidden at zero."
        id="indicator-notification-count"
        title="Notification count"
        code={`<Indicator
  color="error"
  disabled={count === 0}
  inline
  label={count}
  maxValue={99}
  position="top-end"
  size={18}
>
  <Bell size={20} />
</Indicator>`}
      >
        <div className={styles.preview}>
          <Indicator
            color="error"
            inline
            label={8}
            maxValue={99}
            position="top-end"
            size={18}
          >
            <Bell size={20} />
          </Indicator>
          <Indicator
            color="error"
            disabled
            inline
            label={0}
            maxValue={99}
            position="top-end"
            size={18}
          >
            <Bell size={20} />
          </Indicator>
        </div>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="Indicator colors use BBUI semantic roles and follow the active light or dark theme."
        id="indicator-colors"
        title="Semantic colors"
        code={indicatorColors
          .map(
            (color) =>
              `<Indicator color="${color}" label="•"><Bell size={20} /></Indicator>`,
          )
          .join("\n")}
      >
        <div className={styles.colorList}>
          {indicatorColors.map((color) => (
            <div className={styles.colorItem} key={color}>
              <BodyText component="span">{capitalize(color)}</BodyText>
              <Indicator color={color} inline label="•">
                <Bell size={20} />
              </Indicator>
            </div>
          ))}
        </div>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="Adjust the count, semantic color, size, and visibility to preview the component props."
        id="indicator-playground"
        title="API playground"
        code={playgroundCode}
      >
        <div className={styles.playground}>
          <div className={styles.controls}>
            <label className={styles.field}>
              <BodyText component="span">Count</BodyText>
              <input
                max={120}
                min={0}
                onChange={(event) => setCount(Number(event.target.value))}
                type="number"
                value={count}
              />
            </label>
            <label className={styles.field}>
              <BodyText component="span">Color</BodyText>
              <select
                onChange={(event) =>
                  setSelectedColor(event.target.value as IndicatorColor)
                }
                value={selectedColor}
              >
                {indicatorColors.map((color) => (
                  <option key={color} value={color}>
                    {capitalize(color)}
                  </option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <BodyText component="span">Size</BodyText>
              <input
                max={32}
                min={10}
                onChange={(event) => setSize(Number(event.target.value))}
                type="number"
                value={size}
              />
            </label>
            <Checkbox
              checked={disabled}
              label="Disable indicator"
              onChange={(event) => setDisabled(event.currentTarget.checked)}
            />
          </div>
          <div className={styles.playgroundPreview}>
            <BodyText component="span" tone="muted">
              Rendered result
            </BodyText>
            <div className={styles.preview}>
              <Indicator
                color={selectedColor}
                disabled={disabled || count === 0}
                inline
                label={count}
                maxValue={99}
                position="top-end"
                size={size}
              >
                <Bell size={20} />
              </Indicator>
            </div>
          </div>
        </div>
      </ComponentDemoSection>

      <section
        className={pageStyles.componentReferenceSection}
        id="indicator-api"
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
              The Mantine Indicator props with BBUI semantic color support.
            </BodyText>
          </div>
          <a
            aria-label="Link to API reference section"
            className={demoStyles.componentDemoAnchor}
            href="#indicator-api"
          >
            #
          </a>
        </div>
        <div className={pageStyles.referenceGrid}>
          <div>
            <table>
              <tbody>
                <tr>
                  <th>children</th>
                  <td>
                    <code>ReactNode</code>
                  </td>
                  <td>-</td>
                </tr>
                <tr>
                  <th>color</th>
                  <td>
                    <code>{indicatorColors.join(" | ")}</code>
                  </td>
                  <td>primary</td>
                </tr>
                <tr>
                  <th>label</th>
                  <td>
                    <code>ReactNode</code>
                  </td>
                  <td>-</td>
                </tr>
                <tr>
                  <th>maxValue</th>
                  <td>
                    <code>number</code>
                  </td>
                  <td>-</td>
                </tr>
                <tr>
                  <th>position</th>
                  <td>
                    <code>Mantine IndicatorPosition</code>
                  </td>
                  <td>top-end</td>
                </tr>
                <tr>
                  <th>size</th>
                  <td>
                    <code>number | string</code>
                  </td>
                  <td>10</td>
                </tr>
                <tr>
                  <th>disabled</th>
                  <td>
                    <code>boolean</code>
                  </td>
                  <td>false</td>
                </tr>
                <tr>
                  <th>autoContrast</th>
                  <td>
                    <code>boolean</code>
                  </td>
                  <td>true</td>
                </tr>
                <tr>
                  <th>other Mantine Indicator props</th>
                  <td>
                    <code>MantineIndicatorProps</code>
                  </td>
                  <td>forwarded to Mantine Indicator</td>
                </tr>
              </tbody>
            </table>
          </div>
          <pre className={pageStyles.codeBlock}>
            <code>{`<Indicator color="error" label={8} maxValue={99} size={18}>
  <Bell size={20} />
</Indicator>`}</code>
          </pre>
        </div>
      </section>
    </section>
  );
}
