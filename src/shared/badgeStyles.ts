import type { CSSProperties } from "react";
import type {
  BudgetBoardColorMode,
  BudgetBoardContentColorKey,
} from "../colors";
import { getEmphasisColor } from "./emphasisColor";
import { buttonColors, type ButtonColor } from "./buttonStyles";

export const badgeColors = buttonColors;
export type BadgeColor = ButtonColor;

export const badgeVariants = ["filled", "light", "outline", "ghost"] as const;
export type BadgeVariant = (typeof badgeVariants)[number];

export type BadgeStyle = CSSProperties &
  Record<
    "--bbui-badge-bg" | "--bbui-badge-color" | "--bbui-badge-border",
    string
  >;

export function getBadgeVariantStyles(
  colors: BudgetBoardColorMode,
  color: BadgeColor,
  variant: BadgeVariant,
): BadgeStyle {
  const background = `var(--bb-color-${color}, ${colors[color]})`;
  const emphasis = getEmphasisColor(colors, color);
  const content = `var(--bb-color-${color}-content, ${colors[`${color}Content` as BudgetBoardContentColorKey]})`;
  const colorToken = `var(--budget-board-badge-${color}`;

  if (variant === "light") {
    // Neutral is already a pale fill, so tinting it further would hide the badge.
    const lightBackground =
      color === "neutral"
        ? background
        : `color-mix(in srgb, ${background} 14%, transparent)`;

    return {
      "--bbui-badge-bg": `${colorToken}-light-background, ${lightBackground})`,
      "--bbui-badge-color": `${colorToken}-light-color, ${emphasis})`,
      "--bbui-badge-border": "transparent",
    };
  }

  if (variant === "outline") {
    return {
      "--bbui-badge-bg": "transparent",
      "--bbui-badge-color": `${colorToken}-outline-color, ${emphasis})`,
      "--bbui-badge-border": `${colorToken}-outline-border, ${emphasis})`,
    };
  }

  if (variant === "ghost") {
    return {
      "--bbui-badge-bg": "transparent",
      "--bbui-badge-color": `${colorToken}-ghost-color, ${emphasis})`,
      "--bbui-badge-border": "transparent",
    };
  }

  return {
    "--bbui-badge-bg": `${colorToken}-background, ${background})`,
    "--bbui-badge-color": `${colorToken}-color, ${content})`,
    "--bbui-badge-border": "transparent",
  };
}
