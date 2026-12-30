import { useState } from "react";
import {
  BodyText,
  Checkbox,
  HeadingText,
  Slider,
  sliderColors,
} from "../../../src";
import { ComponentDemoSection } from "../../components/ComponentDemoSection/ComponentDemoSection";
import demoStyles from "../../components/ComponentDemoSection/ComponentDemoSection.module.css";
import pageStyles from "../Page.module.css";
import styles from "./SliderPage.module.css";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

const formatCurrency = (value: number) => `$${value.toLocaleString("en-US")}`;
const formatHidden = () => "$•••";

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function SliderPage() {
  const [payment, setPayment] = useState(450);
  const [savedPayment, setSavedPayment] = useState(450);
  const [hideAmounts, setHideAmounts] = useState(false);

  const [value, setValue] = useState(600);
  const [step, setStep] = useState(50);
  const [color, setColor] = useState<(typeof sliderColors)[number]>("primary");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [showValueLabel, setShowValueLabel] = useState(true);
  const [labelAlwaysOn, setLabelAlwaysOn] = useState(false);
  const [showMarks, setShowMarks] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const playgroundProps = [
    'ariaLabel="Monthly payment"',
    "formatValue={formatCurrency}",
    "min={100}",
    "max={1000}",
    `step={${step}}`,
    "value={payment}",
    "onChange={setPayment}",
    `color="${color}"`,
    `size="${size}"`,
    !showValueLabel && "withValueLabel={false}",
    labelAlwaysOn && "labelAlwaysOn",
    showMarks &&
      'marks={[{ value: 100, label: "$100" }, { value: 550, label: "$550" }, { value: 1000, label: "$1,000" }]}',
    disabled && "disabled",
  ].filter(Boolean);
  const playgroundCode = `<Slider\n${playgroundProps.map((prop) => `  ${prop}`).join("\n")}\n/>`;

  return (
    <section className={pageStyles.componentSection} id="slider">
      <div className={pageStyles.sectionHeading}>
        <div>
          <BodyText component="p" className={pageStyles.eyebrow} tone="muted" ff="var(--bb-font-data)" fz="0.68rem">Forms &amp; inputs</BodyText>
          <HeadingText level={2} tone="heading" lh={1.5}>Slider</HeadingText>
        </div>
        <code>import {"{ Slider }"} from '@teelur/budget-board-ui';</code>
      </div>
      <BodyText component="p" className={pageStyles.sectionCopy} tone="muted" m="1em 0">
        A themed Mantine slider for picking a number from a range. Every slider
        needs an accessible name, and one formatter drives both the value label
        and the text read by screen readers.
      </BodyText>

      <ComponentDemoSection
        description="onChange fires while the value moves; onChangeEnd fires when the drag or key press finishes, which is the place to save."
        id="slider-basic"
        title="Basic usage"
        code={`const [payment, setPayment] = useState(450);

<Slider
  ariaLabel="Monthly payment"
  formatValue={(value) => \`$\${value.toLocaleString("en-US")}\`}
  max={2000}
  min={100}
  onChange={setPayment}
  onChangeEnd={savePayment}
  step={25}
  value={payment}
/>`}
      >
        <div className={styles.stack}>
          <BodyText component="p" m={0}>
            Monthly payment: {formatCurrency(payment)} (saved:{" "}
            {formatCurrency(savedPayment)})
          </BodyText>
          <Slider
            ariaLabel="Monthly payment"
            formatValue={formatCurrency}
            max={2000}
            min={100}
            onChange={setPayment}
            onChangeEnd={setSavedPayment}
            step={25}
            value={payment}
          />
        </div>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="Return a masked string from formatValue to hide amounts from both the label and screen readers. Mark labels are yours to mask, and the raw number stays in the DOM (aria-valuenow)."
        id="slider-privacy"
        title="Hidden amounts"
        code={`<Slider
  ariaLabel="Extra payment"
  formatValue={hideAmounts ? () => "$•••" : formatCurrency}
  labelAlwaysOn
  max={500}
  step={10}
  defaultValue={120}
/>`}
      >
        <div className={styles.stack}>
          <Checkbox
            checked={hideAmounts}
            label="Hide amounts"
            onChange={(event) => setHideAmounts(event.target.checked)}
            size="xs"
          />
          <Slider
            ariaLabel="Extra payment"
            defaultValue={120}
            formatValue={hideAmounts ? formatHidden : formatCurrency}
            labelAlwaysOn
            max={500}
            step={10}
          />
        </div>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="Marks label points along the track. Add restrictToMarks to allow only those values."
        id="slider-marks"
        title="Marks"
        code={`<Slider
  ariaLabel="Payoff term"
  defaultValue={24}
  formatValue={(value) => \`\${value} months\`}
  marks={[
    { value: 12, label: "1 yr" },
    { value: 24, label: "2 yr" },
    { value: 36, label: "3 yr" },
    { value: 48, label: "4 yr" },
  ]}
  max={48}
  min={12}
  restrictToMarks
/>`}
      >
        <div className={styles.stack}>
          <Slider
            ariaLabel="Payoff term"
            defaultValue={24}
            formatValue={(months) => `${months} months`}
            marks={[
              { value: 12, label: "1 yr" },
              { value: 24, label: "2 yr" },
              { value: 36, label: "3 yr" },
              { value: 48, label: "4 yr" },
            ]}
            max={48}
            min={12}
            restrictToMarks
          />
        </div>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="Semantic fills follow the active palette. Warning and neutral use deeper tones so they stay visible against the track."
        id="slider-colors"
        title="Colors"
        code={sliderColors
          .map(
            (name) =>
              `<Slider ariaLabel="${capitalize(name)} amount" color="${name}" defaultValue={60} />`,
          )
          .join("\n")}
      >
        <div className={styles.colorList}>
          {sliderColors.map((name) => (
            <div className={styles.colorRow} key={name}>
              <BodyText component="span">{capitalize(name)}</BodyText>
              <Slider
                ariaLabel={`${capitalize(name)} amount`}
                color={name}
                defaultValue={60}
              />
            </div>
          ))}
        </div>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="Track heights run from xs to xl; md is the default."
        id="slider-sizes"
        title="Sizes"
        code={sizes
          .map(
            (name) =>
              `<Slider ariaLabel="Size ${name}" size="${name}" defaultValue={40} />`,
          )
          .join("\n")}
      >
        <div className={styles.colorList}>
          {sizes.map((name) => (
            <div className={styles.colorRow} key={name}>
              <BodyText component="span">{name}</BodyText>
              <Slider ariaLabel={`Size ${name}`} defaultValue={40} size={name} />
            </div>
          ))}
        </div>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="A disabled slider keeps its thumb so the current value stays readable."
        id="slider-disabled"
        title="Disabled"
        code={`<Slider ariaLabel="Locked payment" defaultValue={35} disabled />`}
      >
        <div className={styles.stack}>
          <Slider ariaLabel="Locked payment" defaultValue={35} disabled />
        </div>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="Adjust the public props and inspect the resulting slider."
        id="slider-playground"
        title="API playground"
        code={playgroundCode}
      >
        <div className={styles.playground}>
          <div className={styles.playgroundControls}>
            <div className={styles.controlGrid}>
              <label className={styles.field}>
                <BodyText component="span">Step</BodyText>
                <select
                  onChange={(event) => setStep(Number(event.target.value))}
                  value={step}
                >
                  {[1, 10, 50, 100].map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <BodyText component="span">Color</BodyText>
                <select
                  onChange={(event) =>
                    setColor(event.target.value as typeof color)
                  }
                  value={color}
                >
                  {sliderColors.map((option) => (
                    <option key={option} value={option}>
                      {capitalize(option)}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <BodyText component="span">Size</BodyText>
                <select
                  onChange={(event) =>
                    setSize(event.target.value as typeof size)
                  }
                  value={size}
                >
                  {sizes.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className={styles.toggles}>
              <Checkbox
                checked={showValueLabel}
                label="Value Label"
                onChange={(event) => setShowValueLabel(event.target.checked)}
                size="xs"
              />
              <Checkbox
                checked={labelAlwaysOn}
                label="Label Always On"
                onChange={(event) => setLabelAlwaysOn(event.target.checked)}
                size="xs"
              />
              <Checkbox
                checked={showMarks}
                label="Marks"
                onChange={(event) => setShowMarks(event.target.checked)}
                size="xs"
              />
              <Checkbox
                checked={disabled}
                label="Disabled"
                onChange={(event) => setDisabled(event.target.checked)}
                size="xs"
              />
            </div>
          </div>
          <div className={styles.playgroundPreview}>
            <BodyText component="span" className={styles.previewLabel} tone="muted" ff="var(--bb-font-data)" fz="0.68rem">Rendered result</BodyText>
            <div className={styles.previewStage}>
              <Slider
                ariaLabel="Monthly payment"
                color={color}
                disabled={disabled}
                formatValue={formatCurrency}
                labelAlwaysOn={labelAlwaysOn}
                marks={
                  showMarks
                    ? [
                        { value: 100, label: "$100" },
                        { value: 550, label: "$550" },
                        { value: 1000, label: "$1,000" },
                      ]
                    : []
                }
                max={1000}
                min={100}
                onChange={setValue}
                size={size}
                step={step}
                value={value}
                withValueLabel={showValueLabel}
              />
            </div>
          </div>
        </div>
      </ComponentDemoSection>

      <section
        className={pageStyles.componentReferenceSection}
        id="slider-api"
      >
        <div className={demoStyles.componentDemoHeading}>
          <div>
            <HeadingText level={3} tone="heading" lh={1.5}>API reference</HeadingText>
            <BodyText component="p" tone="secondary" fz="0.82rem" lh={1.55} m="0.45rem 0 0">Every public prop, its accepted values, and its default.</BodyText>
          </div>
          <a
            aria-label="Link to API reference section"
            className={demoStyles.componentDemoAnchor}
            href="#slider-api"
          >
            #
          </a>
        </div>
        <div className={pageStyles.referenceGrid}>
          <div>
            <table>
              <tbody>
                <tr>
                  <th>ariaLabel</th>
                  <td><code>string</code></td>
                  <td>required; names the thumb</td>
                </tr>
                <tr>
                  <th>value / defaultValue</th>
                  <td><code>number</code></td>
                  <td>controlled or initial value; clamped to min–max; uncontrolled starts at 0, clamped</td>
                </tr>
                <tr>
                  <th>onChange</th>
                  <td><code>(value: number) =&gt; void</code></td>
                  <td>called as the value changes</td>
                </tr>
                <tr>
                  <th>onChangeEnd</th>
                  <td><code>(value: number) =&gt; void</code></td>
                  <td>called when a drag or key press finishes</td>
                </tr>
                <tr>
                  <th>min / max / step</th>
                  <td><code>number</code></td>
                  <td>0 / 100 / 1</td>
                </tr>
                <tr>
                  <th>formatValue</th>
                  <td><code>(value: number) =&gt; string</code></td>
                  <td>String; used for the value label and aria-valuetext</td>
                </tr>
                <tr>
                  <th>withValueLabel</th>
                  <td><code>boolean</code></td>
                  <td>true</td>
                </tr>
                <tr>
                  <th>labelAlwaysOn / showLabelOnHover</th>
                  <td><code>boolean</code></td>
                  <td>false / true</td>
                </tr>
                <tr>
                  <th>marks</th>
                  <td><code>SliderMark[]</code></td>
                  <td>none; each is {"{ value, label?, hidden? }"}</td>
                </tr>
                <tr>
                  <th>restrictToMarks</th>
                  <td><code>boolean</code></td>
                  <td>false</td>
                </tr>
                <tr>
                  <th>disabled</th>
                  <td><code>boolean</code></td>
                  <td>false</td>
                </tr>
                <tr>
                  <th>color</th>
                  <td><code>{sliderColors.join(" | ")}</code></td>
                  <td>primary</td>
                </tr>
                <tr>
                  <th>size</th>
                  <td><code>MantineSize | string | number</code></td>
                  <td>md (8px); xs–xl are 4, 6, 8, 10, and 12px</td>
                </tr>
                <tr>
                  <th>radius</th>
                  <td><code>MantineRadius | number</code></td>
                  <td>xl</td>
                </tr>
                <tr>
                  <th>w</th>
                  <td><code>BoxProps["w"]</code></td>
                  <td>100%</td>
                </tr>
                <tr>
                  <th>largeStep, precision, domain, scale, name, and other Mantine props</th>
                  <td><code>Mantine SliderProps</code></td>
                  <td>forwarded; label, thumbLabel, and thumbValueText are replaced by the props above</td>
                </tr>
              </tbody>
            </table>
          </div>
          <pre className={pageStyles.codeBlock}>
            <code>{`<Slider
  ariaLabel="Monthly payment"
  formatValue={formatCurrency}
  max={2000}
  min={100}
  onChange={setPayment}
  onChangeEnd={savePayment}
  step={25}
  value={payment}
/>`}</code>
          </pre>
        </div>
      </section>
    </section>
  );
}
