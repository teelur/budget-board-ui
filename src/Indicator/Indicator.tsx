import { forwardRef } from "react";
import {
  Indicator as MantineIndicator,
  type IndicatorProps as MantineIndicatorProps,
} from "@mantine/core";
import { buttonColors, type ButtonColor } from "../shared/buttonStyles";
import { ensureBBUIMantineProvider, useBBUITheme } from "../shared/themeStyles";

export const indicatorColors = buttonColors;
export type IndicatorColor = ButtonColor;

export type IndicatorProps = Omit<MantineIndicatorProps, "color"> & {
  color?: IndicatorColor;
};

const IndicatorRoot = forwardRef<HTMLDivElement, IndicatorProps>(
  function IndicatorRoot({ color = "primary", ...props }, ref) {
    const { colorScheme, colors, hasMantineContext } = useBBUITheme();
    const indicator = (
      <MantineIndicator
        {...props}
        color={`var(--bb-color-${color}, ${colors[color]})`}
        data-budget-board-indicator-color={color}
        ref={ref}
      />
    );

    return ensureBBUIMantineProvider(indicator, hasMantineContext, colorScheme);
  },
);

export const Indicator = IndicatorRoot;
