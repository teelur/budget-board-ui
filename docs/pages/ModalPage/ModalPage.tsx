import { useState } from "react";
import { Button, Checkbox, Modal } from "../../../src";
import { BodyText, HeadingText } from "../../../src";
import { ComponentDemoSection } from "../../components/ComponentDemoSection/ComponentDemoSection";
import demoStyles from "../../components/ComponentDemoSection/ComponentDemoSection.module.css";
import pageStyles from "../Page.module.css";
import styles from "./ModalPage.module.css";

const basicModalExample = `const [opened, setOpened] = useState(false);

<>
  <Button onClick={() => setOpened(true)}>Open settings</Button>
  <Modal
    centered
    opened={opened}
    onClose={() => setOpened(false)}
    title="Account settings"
  >
    <p>Manage your account preferences.</p>
  </Modal>
</>`;

export function ModalPage() {
  const [opened, setOpened] = useState(false);
  const [playgroundOpened, setPlaygroundOpened] = useState(false);
  const [playgroundTitle, setPlaygroundTitle] = useState("Account settings");
  const [playgroundSize, setPlaygroundSize] = useState<"sm" | "md" | "lg">(
    "md",
  );
  const [playgroundCentered, setPlaygroundCentered] = useState(true);
  const [playgroundWithCloseButton, setPlaygroundWithCloseButton] =
    useState(true);
  const renderedPlaygroundTitle = playgroundTitle || "Modal title";
  const playgroundCode = `const [opened, setOpened] = useState(false);

<>
  <Button onClick={() => setOpened(true)}>Open preview</Button>
  <Modal
    centered={${playgroundCentered}}
    opened={opened}
    onClose={() => setOpened(false)}
    size="${playgroundSize}"
    title={${JSON.stringify(renderedPlaygroundTitle)}}
    withCloseButton={${playgroundWithCloseButton}}
  >
    Manage your account preferences.
  </Modal>
</>`;

  return (
    <section className={pageStyles.componentSection} id="modal">
      <div className={pageStyles.sectionHeading}>
        <div>
          <BodyText
            className={pageStyles.eyebrow}
            component="p"
            ff="var(--bb-font-data)"
            fz="0.68rem"
            tone="muted"
          >
            Overlays
          </BodyText>
          <HeadingText level={2} lh={1.5} tone="heading">
            Modal
          </HeadingText>
        </div>
        <code>import {"{ Modal }"} from '@teelur/budget-board-ui';</code>
      </div>
      <BodyText
        className={pageStyles.sectionCopy}
        component="p"
        m="1em 0"
        tone="muted"
      >
        A theme-aware dialog built on Mantine Modal. It keeps Mantine&apos;s
        accessible interaction and styling APIs while using BBUI semantic
        surfaces, text colors, typography, and a 1px border.
      </BodyText>

      <ComponentDemoSection
        description="Use opened and onClose to control visibility; title labels the dialog."
        id="modal-basic"
        title="Basic modal"
        code={basicModalExample}
      >
        <div className={styles.preview}>
          <Button onClick={() => setOpened(true)}>Open settings</Button>
          <Modal
            centered
            onClose={() => setOpened(false)}
            opened={opened}
            title="Account settings"
          >
            <BodyText component="p" m={0}>
              Manage your account preferences.
            </BodyText>
          </Modal>
        </div>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="Configure representative Modal props, open the live result, and view the matching JSX."
        id="modal-playground"
        title="API playground"
        code={playgroundCode}
      >
        <div className={styles.playground}>
          <div className={styles.playgroundControls}>
            <div className={styles.controlGrid}>
              <label className={styles.field}>
                <BodyText component="span">Title</BodyText>
                <input
                  onChange={(event) => setPlaygroundTitle(event.target.value)}
                  type="text"
                  value={playgroundTitle}
                />
              </label>
              <label className={styles.field}>
                <BodyText component="span">Size</BodyText>
                <select
                  onChange={(event) =>
                    setPlaygroundSize(
                      event.target.value as typeof playgroundSize,
                    )
                  }
                  value={playgroundSize}
                >
                  <option value="sm">Small</option>
                  <option value="md">Medium</option>
                  <option value="lg">Large</option>
                </select>
              </label>
            </div>
            <Checkbox
              checked={playgroundCentered}
              className={styles.toggle}
              label="Center modal"
              onChange={(event) =>
                setPlaygroundCentered(event.target.checked)
              }
              size="xs"
            />
            <Checkbox
              checked={playgroundWithCloseButton}
              className={styles.toggle}
              label="Show close button"
              onChange={(event) =>
                setPlaygroundWithCloseButton(event.target.checked)
              }
              size="xs"
            />
          </div>
          <div className={styles.playgroundPreview}>
            <BodyText
              component="span"
              className={styles.previewLabel}
              tone="muted"
              ff="var(--bb-font-data)"
              fz="0.68rem"
            >
              Rendered result
            </BodyText>
            <div className={styles.previewStage}>
              <Button onClick={() => setPlaygroundOpened(true)}>
                Open preview
              </Button>
              <Modal
                centered={playgroundCentered}
                onClose={() => setPlaygroundOpened(false)}
                opened={playgroundOpened}
                size={playgroundSize}
                title={renderedPlaygroundTitle}
                withCloseButton={playgroundWithCloseButton}
              >
                <BodyText component="p" m={0}>
                  Manage your account preferences.
                </BodyText>
              </Modal>
            </div>
          </div>
        </div>
      </ComponentDemoSection>

      <section className={pageStyles.componentReferenceSection} id="modal-api">
        <div className={demoStyles.componentDemoHeading}>
          <div>
            <HeadingText level={3} lh={1.5} tone="heading">
              API reference
            </HeadingText>
            <BodyText
              component="p"
              fz="0.82rem"
              lh={1.55}
              m="0.45rem 0 0"
              tone="secondary"
            >
              Mantine Modal props are forwarded; BBUI adds semantic visual
              defaults and the Chromium inner-layout fix.
            </BodyText>
          </div>
          <a
            aria-label="Link to Modal API reference"
            className={demoStyles.componentDemoAnchor}
            href="#modal-api"
          >
            #
          </a>
        </div>
        <div className={pageStyles.referenceGrid}>
          <div>
            <table>
              <tbody>
                <tr>
                  <th>opened / onClose</th>
                  <td>required</td>
                  <td>
                    Control visibility. Mantine handles focus, Escape, outside
                    clicks, and focus restoration according to its defaults and
                    the related props.
                  </td>
                </tr>
                <tr>
                  <th>title</th>
                  <td>
                    <code>ReactNode</code>
                  </td>
                  <td>
                    Optional dialog title; Mantine uses it as the dialog&apos;s
                    accessible name when provided.
                  </td>
                </tr>
                <tr>
                  <th>radius</th>
                  <td>
                    <code>MantineRadius</code>
                  </td>
                  <td>
                    Defaults to <code>md</code>.
                  </td>
                </tr>
                <tr>
                  <th>p</th>
                  <td>
                    <code>MantineSpacing</code>
                  </td>
                  <td>
                    Defaults to <code>0.5rem</code>. Consumer values override
                    the default. This is Mantine&apos;s root style prop, passed
                    through by the BB wrapper.
                  </td>
                </tr>
                <tr>
                  <th>padding</th>
                  <td>
                    <code>MantineSpacing</code>
                  </td>
                  <td>
                    Controls Mantine Modal content padding; defaults to
                    Mantine&apos;s <code>md</code>.
                  </td>
                </tr>
                <tr>
                  <th>withOverlay / withCloseButton</th>
                  <td>
                    <code>boolean</code>
                  </td>
                  <td>
                    Both default to <code>true</code>. Overlay appearance and
                    behavior use Mantine&apos;s defaults unless configured
                    through <code>overlayProps</code> and other Mantine props.
                  </td>
                </tr>
                <tr>
                  <th>title / body / background</th>
                  <td>BBUI semantic styles</td>
                  <td>
                    Use BBUI <code>HeadingText</code> at level <code>5</code>{" "}
                    with heading tone; body text uses <code>textPrimary</code>,
                    and the content/header background uses <code>page</code>{" "}
                    to match the AppShell main background in both color
                    schemes.
                  </td>
                </tr>
                <tr>
                  <th>content border</th>
                  <td>BBUI semantic style</td>
                  <td>
                    A 1px <code>borderSubtle</code> border; custom Mantine
                    styles can override it.
                  </td>
                </tr>
                <tr>
                  <th>inner layout</th>
                  <td>Mantine Modal styles slot</td>
                  <td>
                    Defaults to <code>left: 0</code>, <code>right: 0</code>, and{" "}
                    <code>padding: 0 !important</code> to avoid a Chromium
                    layout issue. The forced zero padding remains in place;
                    consumers can customize other inner slot styles.
                  </td>
                </tr>
                <tr>
                  <th>classNames / styles</th>
                  <td>Mantine Modal styles API</td>
                  <td>
                    Consumer slot classes and styles are merged with BBUI
                    defaults, with consumer values taking precedence except for
                    the Chromium inner padding reset.
                  </td>
                </tr>
                <tr>
                  <th>other props</th>
                  <td>
                    <code>ModalProps</code>
                  </td>
                  <td>
                    Other Mantine Modal props are forwarded without changing
                    their Mantine defaults.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <pre className={pageStyles.codeBlock}>
            <code>{basicModalExample}</code>
          </pre>
        </div>
      </section>
    </section>
  );
}
