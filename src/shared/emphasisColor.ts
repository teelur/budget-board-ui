import type { BudgetBoardColorMode } from "../colors";
import type { ButtonColor } from "./buttonStyles";

/**
 * Returns the readable foreground version of a semantic color, for text, icons,
 * and outlines drawn on page and card surfaces. Fills keep using the base color.
 */
export function getEmphasisColor(
  colors: BudgetBoardColorMode,
  color: ButtonColor,
): string {
  const emphasis = colors[`${color}Emphasis`];
  // When both roles share a value, keep following overrides of the base color.
  const fallback =
    emphasis === colors[color]
      ? `var(--bb-color-${color}, ${colors[color]})`
      : emphasis;

  return `var(--bb-color-${color}-emphasis, ${fallback})`;
}
