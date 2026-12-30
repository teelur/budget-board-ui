import { SimpleGrid } from "@mantine/core";
import { BodyText, HeadingText, MetricTile, SpotlightCard } from "../../../src";
import { ComponentDemoSection } from "../../components/ComponentDemoSection/ComponentDemoSection";
import pageStyles from "../Page.module.css";

const spotlightCardExample = `<SpotlightCard
  title="Your spending, in focus"
  description="A snapshot of your year so far."
>
  <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
    <MetricTile
      label="Total spending"
      value="$18,420"
      detail="Across 214 transactions"
      variant="inverse"
    />
    <MetricTile
      label="Top category"
      value="Groceries"
      detail="$3,150 this year"
      variant="inverse"
    />
  </SimpleGrid>
</SpotlightCard>`;

export function SpotlightCardsPage() {
  return (
    <section className={pageStyles.componentSection} id="spotlight-cards">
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
            SpotlightCard and MetricTile
          </HeadingText>
        </div>
        <code>
          import {"{ SpotlightCard, MetricTile }"} from
          '@teelur/budget-board-ui';
        </code>
      </div>
      <BodyText
        component="p"
        className={pageStyles.sectionCopy}
        tone="muted"
        m="1em 0"
      >
        Compose a high-emphasis SpotlightCard with reusable MetricTiles. A
        SpotlightCard labels its section and provides the themed presentation
        surface; each MetricTile renders a label, value, and optional detail.
        Both components use semantic colors from the active BBUI profile. Set
        MetricTile to inverse inside SpotlightCard to use the tinted tile
        treatment; standalone tiles use the standard surface palette. Set
        variant to plain to drop the box when the tile already sits inside a
        Card.
      </BodyText>

      <ComponentDemoSection
        description="Use MetricTile elements inside SpotlightCard to present a compact set of related highlights."
        id="spotlight-card-example"
        title="SpotlightCard with MetricTiles"
        code={spotlightCardExample}
      >
        <SpotlightCard
          title="Your spending, in focus"
          description="A snapshot of your year so far."
        >
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            <MetricTile
              label="Total spending"
              value="$18,420"
              detail="Across 214 transactions"
              variant="inverse"
            />
            <MetricTile
              label="Top category"
              value="Groceries"
              detail="$3,150 this year"
              variant="inverse"
            />
          </SimpleGrid>
        </SpotlightCard>
      </ComponentDemoSection>

      <ComponentDemoSection
        description="MetricTile can also be used independently in a grid or list."
        id="metric-tile-example"
        title="MetricTile"
        code={`<MetricTile
  label="Highest spending month"
  value="March"
  detail="$2,840"
/>
<MetricTile label="Total interest" value="$1,028" variant="plain" />`}
      >
        <MetricTile
          label="Highest spending month"
          value="March"
          detail="$2,840"
        />
        <MetricTile label="Total interest" value="$1,028" variant="plain" />
      </ComponentDemoSection>
    </section>
  );
}
