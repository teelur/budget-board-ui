import { Stack } from "@mantine/core";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { useId } from "react";
import { BodyText } from "../BodyText/BodyText";
import { Card } from "../Card/Card";
import type { CardProps } from "../Card/Card";
import { HeadingText } from "../HeadingText/HeadingText";
import { useBBUITheme } from "../shared/themeStyles";
import classes from "./SpotlightCard.module.css";

export interface SpotlightCardProps extends Omit<
  CardProps,
  "children" | "component" | "style" | "surface"
> {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  style?: CSSProperties;
}

function mergeClassName(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

export function SpotlightCard({
  children,
  className,
  description,
  p,
  style,
  title,
  ...cardProps
}: SpotlightCardProps): ReactElement {
  const titleId = useId();
  const { colors } = useBBUITheme();
  const cardStyle = {
    ...style,
    "--bbui-spotlight-primary": `var(--bb-color-primary, ${colors.primary})`,
    "--bbui-spotlight-secondary": `var(--bb-color-secondary, ${colors.secondary})`,
    "--bbui-card-surface": "transparent",
    "--bbui-card-border": "transparent",
    "--bbui-card-text": `var(--bb-color-text-inverse, ${colors.textInverse})`,
  } as CSSProperties;

  return (
    <Card
      {...cardProps}
      aria-labelledby={titleId}
      className={mergeClassName(classes.root, className)}
      component="section"
      p={p ?? "xl"}
      style={cardStyle}
      withBorder={false}
    >
      <Stack className={classes.content} gap="xl">
        <Stack className={classes.header} gap="xs">
          <HeadingText
            c="inherit"
            className={classes.title}
            fz="clamp(1.75rem, 4vw, 2.75rem)"
            id={titleId}
            level={2}
          >
            {title}
          </HeadingText>
          {description != null && (
            <BodyText
              c="inherit"
              className={classes.description}
              component="p"
              fz="var(--mantine-font-size-lg)"
            >
              {description}
            </BodyText>
          )}
        </Stack>
        {children}
      </Stack>
    </Card>
  );
}
