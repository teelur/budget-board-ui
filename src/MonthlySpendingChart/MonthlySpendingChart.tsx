import { useElementSize } from "@mantine/hooks";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { useCallback, useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
  useYAxisScale,
} from "recharts";
import type { BarShapeProps } from "recharts";
import { BodyText } from "../BodyText/BodyText";
import { DataText } from "../DataText/DataText";
import { Skeleton } from "../Skeleton/Skeleton";
import { getBudgetBoardDataColor } from "../colors";
import { budgetBoardTypography } from "../theme";
import { ensureBBUIMantineProvider, useBBUITheme } from "../shared/themeStyles";
import {
  chartGridOpacity,
  getBarPath,
  normalizeBarRect,
} from "../shared/chartBars";
import { getNiceTicks } from "../shared/chartScale";
import classes from "./MonthlySpendingChart.module.css";

export interface MonthlySpendingChartData {
  month: string;
  total: number;
}

export interface MonthlySpendingChartProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  ariaLabel: string;
  average: number;
  averageLabel: ReactNode;
  data: MonthlySpendingChartData[];
  emptyMessage?: ReactNode;
  /** Formats y-axis ticks; defaults to `formatValue`. */
  formatAxisValue?: (value: number) => string;
  formatValue: (value: number) => string;
  height?: number;
  includeGrid?: boolean;
  includeYAxis?: boolean;
  isLoading?: boolean;
}

function validateData(data: MonthlySpendingChartData[], average: number) {
  if (!Number.isFinite(average)) {
    throw new RangeError("Monthly spending chart average must be finite.");
  }

  data.forEach((datum, index) => {
    if (typeof datum.month !== "string" || datum.month.trim().length === 0) {
      throw new RangeError(
        `Monthly spending chart datum at index ${index} must have a month label.`,
      );
    }

    if (!Number.isFinite(datum.total)) {
      throw new RangeError(
        `Monthly spending chart datum at index ${index} must have a finite total.`,
      );
    }
  });
}

const barMaxSize = 56;
const chartMargin = { top: 24, right: 12, bottom: 8, left: 12 };
const yAxisWidth = 72;
const angledAxisHeight = 64;
const labelCharacterWidth = 7;
const labelHeight = 16;
const labelInset = 4;

interface SpendingBarProps {
  average: number;
  formatValue: (value: number) => string;
  shapeProps: BarShapeProps;
}

// Draws the value itself: Recharts hides LabelList labels while a bar animates.
function SpendingBar({ average, formatValue, shapeProps }: SpendingBarProps) {
  const yScale = useYAxisScale();
  const rect = normalizeBarRect(shapeProps);
  const total = (shapeProps.payload as MonthlySpendingChartData | undefined)
    ?.total;

  if (total === undefined) {
    return <g />;
  }

  const isNegative = total < 0;
  const label = formatValue(total);
  const inward = isNegative ? -1 : 1;
  const edgeOffset = labelInset + labelHeight / 2;
  // Place the label from the bar's final size so it does not jump, or change
  // color, while the bar animates.
  const zeroY = yScale?.(0);
  const totalY = yScale?.(total);
  const averageY = yScale?.(average);
  const finalHeight =
    zeroY !== undefined && totalY !== undefined
      ? Math.abs(zeroY - totalY)
      : rect.height;
  const labelWidth = label.length * labelCharacterWidth;
  const lineClearance = 3;
  let insideOffset = edgeOffset;
  let outsideOffset = edgeOffset;
  // Distance from the baseline to the start of a sideways label.
  let uprightOffset = labelInset * 2;

  if (averageY !== undefined && totalY !== undefined) {
    const averageOffset = (averageY - totalY) * inward;

    // Move the label further inside when the average line would cross it.
    if (Math.abs(averageOffset - insideOffset) < labelHeight / 2 + 2) {
      insideOffset = averageOffset + labelHeight / 2 + lineClearance;
    }

    if (Math.abs(-averageOffset - outsideOffset) < labelHeight / 2 + 2) {
      outsideOffset = -averageOffset + labelHeight / 2 + lineClearance;
    }

    const averageFromBaseline = finalHeight - averageOffset;

    if (
      averageFromBaseline > uprightOffset - lineClearance &&
      averageFromBaseline < uprightOffset + labelWidth + lineClearance
    ) {
      uprightOffset = averageFromBaseline + lineClearance * 2;
    }
  }

  const fitsAcross =
    labelWidth + labelInset <= rect.width &&
    insideOffset + labelHeight / 2 + 2 <= finalHeight;
  // Narrow bars carry the label sideways, reading up from the baseline.
  const fitsUpright =
    !fitsAcross &&
    rect.width >= labelHeight &&
    uprightOffset + labelWidth + labelInset * 2 <= finalHeight;
  const isInside = fitsAcross || fitsUpright;
  const outerY = isNegative ? rect.y + rect.height : rect.y;
  const baselineY = isNegative ? rect.y : rect.y + rect.height;
  const labelX = rect.x + rect.width / 2;
  const labelY = fitsUpright
    ? baselineY - inward * uprightOffset
    : fitsAcross
      ? outerY + inward * insideOffset
      : (totalY ?? outerY) - inward * outsideOffset;

  return (
    <g>
      <path
        className={shapeProps.className ?? "recharts-rectangle"}
        d={getBarPath(rect, isNegative)}
        fill={shapeProps.fill}
      />
      <text
        dominantBaseline="central"
        fill={
          isInside
            ? "var(--bbui-monthly-spending-chart-bar-label)"
            : "var(--bbui-monthly-spending-chart-axis)"
        }
        fontFamily="var(--bbui-monthly-spending-chart-font-body)"
        fontSize="var(--mantine-font-size-xs, 0.75rem)"
        fontWeight={isInside ? 500 : 400}
        pointerEvents="none"
        textAnchor={
          fitsUpright ? (isNegative ? "end" : "start") : "middle"
        }
        {...(fitsUpright
          ? { transform: `rotate(-90 ${labelX} ${labelY})` }
          : {})}
        x={labelX}
        y={labelY}
      >
        {label}
      </text>
    </g>
  );
}

export function MonthlySpendingChart({
  ariaLabel,
  average,
  averageLabel,
  className,
  data,
  emptyMessage = "No monthly spending data available.",
  formatAxisValue,
  formatValue,
  height = 400,
  includeGrid = false,
  includeYAxis = true,
  isLoading = false,
  style,
  ...rootProps
}: MonthlySpendingChartProps) {
  const { colorScheme, colors, hasMantineContext } = useBBUITheme();
  const { ref: sizeRef, width } = useElementSize<HTMLDivElement>();
  const chartData = useMemo(() => {
    validateData(data, average);
    return data;
  }, [average, data]);
  const axisTicks = useMemo(
    () => getNiceTicks([average, ...chartData.map((datum) => datum.total)]),
    [average, chartData],
  );
  const renderBarShape = useCallback(
    (shapeProps: BarShapeProps) => (
      <SpendingBar
        average={average}
        formatValue={formatValue}
        shapeProps={shapeProps}
      />
    ),
    [average, formatValue],
  );
  // Long month labels are angled only when they would not fit side by side.
  const monthSlotWidth =
    (width -
      chartMargin.left -
      chartMargin.right -
      (includeYAxis ? yAxisWidth : 0)) /
    Math.max(chartData.length, 1);
  const hasAngledMonths = chartData.some(
    (datum) => datum.month.length * labelCharacterWidth > monthSlotWidth,
  );

  if (!Number.isFinite(height) || height <= 0) {
    throw new RangeError(
      "Monthly spending chart height must be a positive number.",
    );
  }

  const chartStyle = {
    ...style,
    "--bbui-monthly-spending-chart-average": `var(--bb-color-text-primary, ${colors.textPrimary})`,
    "--bbui-monthly-spending-chart-axis": `var(--bb-color-text-secondary, ${colors.textSecondary})`,
    "--bbui-monthly-spending-chart-bar": getBudgetBoardDataColor(
      0,
      colorScheme,
    ),
    "--bbui-monthly-spending-chart-bar-label": `var(--bb-color-surface-input, ${colors.surfaceInput})`,
    "--bbui-monthly-spending-chart-border": `var(--bb-color-border-subtle, ${colors.borderSubtle})`,
    "--bbui-monthly-spending-chart-focus": `var(--bb-color-focus-ring, ${colors.focusRing})`,
    "--bbui-monthly-spending-chart-font-body": `var(--bb-font-body, ${budgetBoardTypography.body})`,
  } as CSSProperties;

  const content = (
    <div
      {...rootProps}
      aria-busy={isLoading}
      aria-label={ariaLabel}
      className={[classes.root, className].filter(Boolean).join(" ")}
      ref={sizeRef}
      role="group"
      style={chartStyle}
    >
      {isLoading && chartData.length === 0 ? (
        <div aria-label={ariaLabel} role="status">
          <Skeleton aria-hidden="true" height={height + 56} />
        </div>
      ) : chartData.length === 0 ? (
        <BodyText className={classes.emptyMessage} component="p" tone="muted">
          {emptyMessage}
        </BodyText>
      ) : (
        <>
          <div className={classes.averageSummary}>
            <div className={classes.averageLabel}>
              <span aria-hidden="true" className={classes.averageSwatch} />
              <BodyText size="sm" tone="secondary">
                {averageLabel}
              </BodyText>
            </div>
            <DataText fw={500} size="sm" tone="primary">
              {formatValue(average)}
            </DataText>
          </div>
          <div className={classes.chartViewport} style={{ height }}>
            <BarChart
              accessibilityLayer
              className={classes.chart ?? ""}
              data={chartData}
              height={height}
              margin={chartMargin}
              width={Math.max(width, 1)}
            >
              {includeGrid && (
                <CartesianGrid
                  stroke="var(--bbui-monthly-spending-chart-border)"
                  strokeOpacity={chartGridOpacity}
                  vertical={false}
                />
              )}
              <XAxis
                axisLine={{
                  stroke: "var(--bbui-monthly-spending-chart-border)",
                }}
                dataKey="month"
                {...(hasAngledMonths
                  ? {
                      angle: -20,
                      height: angledAxisHeight,
                      textAnchor: "end" as const,
                    }
                  : {})}
                tick={{
                  fill: "var(--bbui-monthly-spending-chart-axis)",
                  fontFamily: "var(--bbui-monthly-spending-chart-font-body)",
                  fontSize: "var(--mantine-font-size-xs, 0.75rem)",
                }}
                tickLine={false}
                tickMargin={8}
              />
              <YAxis
                axisLine={false}
                domain={[axisTicks[0]!, axisTicks[axisTicks.length - 1]!]}
                hide={!includeYAxis}
                tick={{
                  fill: "var(--bbui-monthly-spending-chart-axis)",
                  fontFamily: "var(--bbui-monthly-spending-chart-font-body)",
                  fontSize: "var(--mantine-font-size-xs, 0.75rem)",
                }}
                ticks={axisTicks}
                tickFormatter={formatAxisValue ?? formatValue}
                tickLine={false}
                width={yAxisWidth}
              />
              <Bar
                dataKey="total"
                animationBegin={0}
                animationDuration={700}
                animationEasing="ease-out"
                fill="var(--bbui-monthly-spending-chart-bar)"
                isAnimationActive="auto"
                maxBarSize={barMaxSize}
                shape={renderBarShape}
              />
              <ReferenceLine
                ifOverflow="extendDomain"
                stroke="var(--bbui-monthly-spending-chart-average)"
                strokeDasharray="6 4"
                strokeWidth={1.5}
                y={average}
              />
            </BarChart>
          </div>
        </>
      )}
    </div>
  );

  return ensureBBUIMantineProvider(content, hasMantineContext, colorScheme);
}
