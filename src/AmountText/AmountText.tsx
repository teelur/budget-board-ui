import { useContext, type ReactNode } from "react";
import { MantineContext, MantineProvider, Text } from "@mantine/core";
import { useColorScheme } from "@mantine/hooks";
import type { TextProps } from "@mantine/core";
import { budgetBoardColors } from "../colors";
import type { BudgetBoardColorMode } from "../colors";
import { getEmphasisColor } from "../shared/emphasisColor";
import textClasses from "../shared/textStyles.module.css";

export enum StatusColorType {
  Expense,
  Income,
  Total,
  Target,
}

const statusButtonColors = {
  neutral: "info",
  good: "success",
  warning: "warning",
  bad: "error",
} as const;

type StatusButtonColor =
  (typeof statusButtonColors)[keyof typeof statusButtonColors];

function getSemanticStatusColor(
  color: StatusButtonColor,
  colors: BudgetBoardColorMode,
) {
  return `var(--bb-color-${color}, ${colors[color]})`;
}

function getStatusButtonColor(
  amount: number,
  total: number,
  type: StatusColorType,
  warningThreshold?: number,
): StatusButtonColor | undefined {
  if (type === StatusColorType.Income) {
    return amount < total ? statusButtonColors.neutral : statusButtonColors.good;
  }

  if (type === StatusColorType.Expense) {
    const invertedAmount = amount * -1;

    if (invertedAmount > total) {
      return statusButtonColors.bad;
    }

    if (
      warningThreshold !== undefined &&
      invertedAmount >= total * (warningThreshold / 100)
    ) {
      return statusButtonColors.warning;
    }

    return statusButtonColors.good;
  }

  if (type === StatusColorType.Total) {
    return amount < 0 ? statusButtonColors.bad : statusButtonColors.good;
  }

  if (type === StatusColorType.Target) {
    return amount < total ? statusButtonColors.bad : statusButtonColors.good;
  }

  return undefined;
}

export function getStatusColor(
  amount: number,
  total: number,
  type: StatusColorType,
  warningThreshold?: number,
  colors: BudgetBoardColorMode = budgetBoardColors.light,
): string {
  const color = getStatusButtonColor(amount, total, type, warningThreshold);

  return color
    ? getSemanticStatusColor(color, colors)
    : `var(--bb-color-text, ${colors.textPrimary})`;
}

export interface AmountTextProps extends TextProps {
  amount: number;
  total?: number;
  type?: StatusColorType;
  warningThreshold?: number;
  isSensitive?: boolean;
  disableStatusColor?: boolean;
  sensitiveText?: ReactNode;
  locale?: string;
  currency?: string;
  decimalPlaces?: number;
  signDisplay?: Intl.NumberFormatOptions["signDisplay"];
  invertSign?: boolean;
  children?: ReactNode;
}

function formatNumericAmount(
  amount: number,
  locale?: string,
  currency?: string,
  decimalPlaces?: number,
  signDisplay?: Intl.NumberFormatOptions["signDisplay"],
  invertSign?: boolean,
): string {
  const options: Intl.NumberFormatOptions = {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
    signDisplay,
  };

  if (currency) {
    options.style = "currency";
    options.currency = currency;
  }

  return new Intl.NumberFormat(locale, options).format(
    (invertSign ? -amount : amount) + 0,
  );
}

export function AmountText({
  amount,
  total,
  type = StatusColorType.Total,
  warningThreshold,
  isSensitive = false,
  disableStatusColor = false,
  sensitiveText = "••••",
  locale,
  currency,
  decimalPlaces,
  signDisplay,
  invertSign = false,
  children,
  c,
  className,
  fw,
  ...textProps
}: AmountTextProps) {
  const mantineContext = useContext(MantineContext);
  const systemColorScheme = useColorScheme("light");
  const colorScheme =
    mantineContext?.colorScheme === "auto"
      ? systemColorScheme
      : mantineContext?.colorScheme === "dark"
        ? "dark"
        : "light";
  const colors = budgetBoardColors[colorScheme];
  const statusColor = getStatusButtonColor(
    amount,
    total ?? 0,
    type,
    warningThreshold,
  );
  const resolvedColor =
    c ??
    (disableStatusColor || isSensitive
      ? undefined
      : statusColor
        ? getEmphasisColor(colors, statusColor)
        : `var(--bb-color-text, ${colors.textPrimary})`);
  const textPropsWithColor =
    resolvedColor === undefined
      ? textProps
      : { ...textProps, c: resolvedColor };
  const text = (
    <Text
      {...textPropsWithColor}
      className={[textClasses.data, className].filter(Boolean).join(" ")}
      fw={fw ?? 500}
    >
      {isSensitive
        ? sensitiveText
        : (children ??
          formatNumericAmount(
            amount,
            locale,
            currency,
            decimalPlaces,
            signDisplay,
            invertSign,
          ))}
    </Text>
  );

  return mantineContext ? text : <MantineProvider>{text}</MantineProvider>;
}
