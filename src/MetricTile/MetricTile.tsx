import type {
  CSSProperties,
  HTMLAttributes,
  ReactElement,
  ReactNode,
} from "react";
import { BodyText } from "../BodyText/BodyText";
import { DisplayText } from "../DisplayText/DisplayText";
import { useBBUITheme } from "../shared/themeStyles";
import classes from "./MetricTile.module.css";

export interface MetricTileProps extends Omit<
  HTMLAttributes<HTMLDListElement>,
  "children"
> {
  label: ReactNode;
  value: ReactNode;
  detail?: ReactNode;
  variant?: MetricTileVariant;
}

export type MetricTileVariant = "default" | "inverse" | "plain";

function mergeClassName(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

export function MetricTile({
  className,
  detail,
  label,
  style,
  variant = "default",
  value,
  ...props
}: MetricTileProps): ReactElement {
  const { colors } = useBBUITheme();
  const isInverse = variant === "inverse";
  const textColor = isInverse
    ? `var(--bb-color-text-inverse, ${colors.textInverse})`
    : `var(--bb-color-text-primary, ${colors.textPrimary})`;
  const tileStyle = {
    ...style,
    "--bbui-metric-tile-surface": isInverse
      ? `color-mix(in srgb, ${textColor} 9%, transparent)`
      : `var(--bb-color-surface-elevated, ${colors.surfaceElevated})`,
    "--bbui-metric-tile-border": isInverse
      ? `color-mix(in srgb, ${textColor} 18%, transparent)`
      : `var(--bb-color-border-subtle, ${colors.borderSubtle})`,
    "--bbui-metric-tile-text": textColor,
    "--bbui-metric-tile-label": isInverse
      ? `color-mix(in srgb, ${textColor} 76%, transparent)`
      : `var(--bb-color-text-secondary, ${colors.textSecondary})`,
    "--bbui-metric-tile-detail": isInverse
      ? `color-mix(in srgb, ${textColor} 76%, transparent)`
      : `var(--bb-color-text-muted, ${colors.textMuted})`,
  } as CSSProperties;

  return (
    <dl
      {...props}
      className={mergeClassName(
        classes.root,
        variant === "plain" ? classes.plain : undefined,
        className,
      )}
      style={tileStyle}
    >
      <BodyText
        c="var(--bbui-metric-tile-label)"
        className={classes.label}
        component="dt"
      >
        {label}
      </BodyText>
      <DisplayText
        c="var(--bbui-metric-tile-text)"
        className={classes.value}
        component="dd"
        fz="clamp(1.2rem, 3vw, 2rem)"
        fw={700}
        lh={1.2}
      >
        {value}
      </DisplayText>
      {detail != null && (
        <BodyText
          c="var(--bbui-metric-tile-detail)"
          className={classes.detail}
          component="dd"
        >
          {detail}
        </BodyText>
      )}
    </dl>
  );
}
