import type { ReactElement, ReactNode } from "react";
import { Card } from "../Card/Card";
import type { CardSectionProps } from "../Card/Card";
import { HeadingText } from "../HeadingText/HeadingText";
import { useBBUITheme } from "../shared/themeStyles";
import classes from "./CardHeader.module.css";

export type CardHeaderProps = Omit<
  CardSectionProps,
  "children" | "label" | "labelPosition" | "title"
> & {
  title: ReactNode;
  icon?: ReactNode;
  /** Extra content after the title, such as a date range or actions. */
  children?: ReactNode;
};

function mergeClassName(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

export function CardHeader({
  children,
  className,
  icon,
  title,
  ...sectionProps
}: CardHeaderProps): ReactElement {
  const { colors } = useBBUITheme();

  return (
    <Card.Section
      {...sectionProps}
      className={mergeClassName(classes.root, className)}
    >
      <div className={classes.content}>
        <div className={classes.heading}>
          {icon ? (
            <span
              aria-hidden="true"
              className={classes.icon}
              style={{ color: `var(--bb-color-primary, ${colors.primary})` }}
            >
              {icon}
            </span>
          ) : null}
          <HeadingText
            fw={600}
            fz="0.9375rem"
            level={4}
            lh="1.375rem"
            tone="heading"
          >
            {title}
          </HeadingText>
        </div>
        {children}
      </div>
    </Card.Section>
  );
}

// Card finds its sections by display name, to pull them out to its edges.
CardHeader.displayName = "@mantine/core/CardSection";
