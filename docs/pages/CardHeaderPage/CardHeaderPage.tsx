import { BodyText, Card, CardHeader, HeadingText } from "../../../src";
import { ApiPlayground } from "../../components/ApiPlayground/ApiPlayground";
import { ComponentDemoSection } from "../../components/ComponentDemoSection/ComponentDemoSection";
import demoStyles from "../../components/ComponentDemoSection/ComponentDemoSection.module.css";
import pageStyles from "../Page.module.css";

const exampleCode = `<Card>
  <CardHeader icon={<Landmark />} title="Accounts" />
  <p>Checking account balance: $4,218.32</p>
</Card>`;

const body = (
  <BodyText component="p" m={0} pt="0.5rem">
    Checking account balance: <strong>$4,218.32</strong>
  </BodyText>
);

export function CardHeaderPage() {
  return (
    <section className={pageStyles.componentSection} id="card-header">
      <div className={pageStyles.sectionHeading}>
        <div>
          <BodyText
            component="p"
            className={pageStyles.eyebrow}
            tone="muted"
            ff="var(--bb-font-data)"
            fz="0.68rem"
          >
            Content
          </BodyText>
          <HeadingText level={2} tone="heading" lh={1.5}>
            CardHeader
          </HeadingText>
        </div>
        <code>import {"{ CardHeader }"} from '@teelur/budget-board-ui';</code>
      </div>
      <BodyText
        component="p"
        className={pageStyles.sectionCopy}
        tone="muted"
        m="1em 0"
      >
        The title row of a Card, split from the body by a thin divider.
      </BodyText>

      <ComponentDemoSection
        description="Place CardHeader as the first child of a Card."
        id="card-header-example"
        title="Card with a header"
        code={exampleCode}
      >
        <Card maw="36rem">
          <CardHeader title="Accounts" />
          {body}
        </Card>
      </ComponentDemoSection>

      <ApiPlayground
        componentName="CardHeader"
        controls={[{ key: "title", label: "Title", type: "text" }]}
        defaultValues={{ title: "Accounts" }}
        description="Change the title of the header."
        id="card-header-playground"
        render={(values) => (
          <Card maw="36rem">
            <CardHeader title={String(values.title)} />
            {body}
          </Card>
        )}
      />

      <section
        className={pageStyles.componentReferenceSection}
        id="card-header-api"
      >
        <div className={demoStyles.componentDemoHeading}>
          <HeadingText level={3} tone="heading" lh={1.5}>
            API reference
          </HeadingText>
          <a
            aria-label="Link to CardHeader API reference"
            className={demoStyles.componentDemoAnchor}
            href="#card-header-api"
          >
            #
          </a>
        </div>
        <div className={pageStyles.referenceGrid}>
          <div>
            <table>
              <tbody>
                <tr>
                  <th>title</th>
                  <td>
                    <code>ReactNode</code>
                  </td>
                  <td>
                    Required; the card title, rendered as a level 4 heading.
                  </td>
                </tr>
                <tr>
                  <th>icon</th>
                  <td>
                    <code>ReactNode</code>
                  </td>
                  <td>
                    Decorative icon before the title, sized to 1rem in the
                    primary color.
                  </td>
                </tr>
                <tr>
                  <th>children</th>
                  <td>
                    <code>ReactNode</code>
                  </td>
                  <td>Extra content after the title, such as a date range.</td>
                </tr>
                <tr>
                  <th>Card.Section props</th>
                  <td>
                    <code>CardSectionProps</code>
                  </td>
                  <td>
                    Forwarded to the section, including the divider and DOM
                    attributes.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <pre className={pageStyles.codeBlock}>
            <code>{exampleCode}</code>
          </pre>
        </div>
      </section>
    </section>
  );
}
