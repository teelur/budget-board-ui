import { forwardRef } from "react";
import {
  Indicator as MantineIndicator,
  type IndicatorProps as MantineIndicatorProps,
} from "@mantine/core";
import type { BudgetBoardContentColorKey } from "../colors";
import { buttonColors, type ButtonColor } from "../shared/buttonStyles";
import { ensureBBUIMantineProvider, useBBUITheme } from "../shared/themeStyles";

export const indicatorColors = buttonColors;
export type IndicatorColor = ButtonColor;

export type IndicatorProps = Omit<MantineIndicatorProps, "color"> & {
  color?: IndicatorColor;
};

const IndicatorRoot = forwardRef<HTMLDivElement, IndicatorProps>(
  function IndicatorRoot(
    { autoContrast = true, color = "primary", vars, ...props },
    ref,
  ) {
    const { colorScheme, colors, hasMantineContext } = useBBUITheme();
    const contentColor =
      colors[`${color}Content` as BudgetBoardContentColorKey];
    const mergedVars: NonNullable<IndicatorProps["vars"]> = (
      theme,
      indicatorProps,
      ctx,
    ) => {
      const consumerVars = vars?.(theme, indicatorProps, ctx);

      return {
        ...consumerVars,
        root: {
          ...(autoContrast
            ? {
                "--indicator-text-color": `var(--bb-color-${color}-content, ${contentColor})`,
              }
            : {}),
          ...consumerVars?.root,
        },
      };
    };
    const indicator = (
      <MantineIndicator
        {...props}
        autoContrast={autoContrast}
        color={`var(--bb-color-${color}, ${colors[color]})`}
        data-budget-board-indicator-color={color}
        ref={ref}
        vars={mergedVars}
      />
    );

    return ensureBBUIMantineProvider(indicator, hasMantineContext, colorScheme);
  },
);

export const Indicator = IndicatorRoot;
