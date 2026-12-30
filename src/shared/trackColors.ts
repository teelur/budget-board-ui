import type { BudgetBoardColorMode } from "../colors";
import type { ButtonColor } from "./buttonStyles";

/** Semantic fill for progress and slider bars, drawn against `getTrackBackground`. */
export function getTrackFillColor(
  colors: BudgetBoardColorMode,
  color: ButtonColor,
): string {
  // The plain warning and neutral fills are too close to the track to read.
  if (color === "warning") {
    return `color-mix(in srgb, var(--bb-color-warning, ${colors.warning}) 33%, var(--bb-color-warning-emphasis, ${colors.warningEmphasis}))`;
  }

  if (color === "neutral") {
    return `var(--bb-color-border-input, ${colors.borderInput})`;
  }

  return `var(--bb-color-${color}, ${colors[color]})`;
}

export function getTrackBackground(colors: BudgetBoardColorMode): string {
  return `color-mix(in srgb, var(--bb-color-border-subtle, ${colors.borderSubtle}) 40%, var(--bb-color-surface, ${colors.surface}))`;
}
