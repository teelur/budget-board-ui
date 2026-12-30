import { Slider as MantineSlider } from "@mantine/core";
import type { SliderProps as MantineSliderProps } from "@mantine/core";
import type { CSSProperties } from "react";
import { buttonColors, type ButtonColor } from "../shared/buttonStyles";
import { mergeClassNames, mergeStyles } from "../shared/styleSlots";
import {
  ensureBBUIMantineProvider,
  useBBUITheme,
} from "../shared/themeStyles";
import { getTrackBackground, getTrackFillColor } from "../shared/trackColors";
import { budgetBoardTypography } from "../theme";
import classes from "./Slider.module.css";

export const sliderColors = buttonColors;
export type SliderColor = ButtonColor;
export type SliderMark = NonNullable<MantineSliderProps["marks"]>[number];

export interface SliderProps extends Omit<
  MantineSliderProps,
  "color" | "label" | "thumbLabel" | "thumbValueText"
> {
  /** Accessible name of the slider thumb. */
  ariaLabel: string;
  color?: SliderColor;
  /**
   * Formats the value for both the value label and the text read by screen
   * readers, so masked or formatted values stay consistent between the two.
   */
  formatValue?: (value: number) => string;
  /** Shows the value label above the thumb on hover, focus, and drag. */
  withValueLabel?: boolean;
}

export function Slider({
  ariaLabel,
  classNames,
  color = "primary",
  formatValue = String,
  labelAlwaysOn,
  marks,
  styles,
  w = "100%",
  withValueLabel = true,
  ...props
}: SliderProps) {
  const { colorScheme, colors, hasMantineContext } = useBBUITheme();
  const rootStyle = {
    "--slider-color": getTrackFillColor(colors, color),
    "--slider-track-bg": getTrackBackground(colors),
    "--bbui-slider-surface": `var(--bb-color-surface-elevated, ${colors.surfaceElevated})`,
    "--bbui-slider-border": `var(--bb-color-border-subtle, ${colors.borderSubtle})`,
    "--bbui-slider-text": `var(--bb-color-text-primary, ${colors.textPrimary})`,
    "--bbui-slider-muted": `var(--bb-color-text-secondary, ${colors.textSecondary})`,
    "--bbui-slider-disabled": `var(--bb-color-text-disabled, ${colors.textDisabled})`,
    "--bbui-slider-focus": `var(--bb-color-focus-ring, ${colors.focusRing})`,
    "--bbui-slider-font": `var(--bb-font-body, ${budgetBoardTypography.body})`,
  } as CSSProperties;

  const slider = (
    <MantineSlider
      {...props}
      classNames={
        mergeClassNames(classNames, {
          root: classes.root,
          thumb: classes.thumb,
          bar: classes.bar,
          label: classes.label,
          mark: classes.mark,
          markLabel: classes.markLabel,
        }) as NonNullable<MantineSliderProps["classNames"]>
      }
      data-budget-board-slider-color={color}
      data-has-label-always-on={
        (withValueLabel && labelAlwaysOn) || undefined
      }
      data-has-mark-labels={
        marks?.some((mark) => !mark.hidden && mark.label) || undefined
      }
      label={withValueLabel ? formatValue : null}
      styles={
        mergeStyles(styles, { root: rootStyle }) as NonNullable<
          MantineSliderProps["styles"]
        >
      }
      thumbLabel={ariaLabel}
      thumbValueText={formatValue}
      w={w}
      {...(labelAlwaysOn === undefined ? {} : { labelAlwaysOn })}
      {...(marks === undefined ? {} : { marks })}
    />
  );

  return ensureBBUIMantineProvider(slider, hasMantineContext, colorScheme);
}
