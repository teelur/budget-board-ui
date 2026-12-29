import type { BarShapeProps } from "recharts";

export const chartBarRadius = 4;
export const chartBarMaxSize = 48;
export const chartGridOpacity = 0.55;

const stackGap = 2;

interface BarRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Bar path with rounded corners on the end furthest from the baseline. */
export function getBarPath(
  { x, y, width, height }: BarRect,
  isNegative: boolean,
  isRounded = true,
) {
  const radius = isRounded
    ? Math.max(0, Math.min(chartBarRadius, height, width / 2))
    : 0;
  const right = x + width;
  const bottom = y + height;

  if (radius === 0) {
    return `M${x},${y}H${right}V${bottom}H${x}Z`;
  }

  return isNegative
    ? `M${x},${y}H${right}V${bottom - radius}Q${right},${bottom} ${right - radius},${bottom}H${x + radius}Q${x},${bottom} ${x},${bottom - radius}Z`
    : `M${x},${bottom}V${y + radius}Q${x},${y} ${x + radius},${y}H${right - radius}Q${right},${y} ${right},${y + radius}V${bottom}Z`;
}

/** Recharts reports negative bars with a negative height in some layouts. */
export function normalizeBarRect(props: BarShapeProps): BarRect {
  const y = props.y ?? 0;
  const height = props.height ?? 0;

  return {
    x: props.x ?? 0,
    y: Math.min(y, y + height),
    width: Math.max(0, props.width ?? 0),
    height: Math.abs(height),
  };
}

/**
 * Creates the bar shape for one series of a sign-stacked chart. Only the
 * outermost bar on each side of zero is rounded, and touching bars are
 * separated by a small gap.
 */
export function createStackedBarShape(
  seriesKeys: readonly string[],
  seriesKey: string,
) {
  const seriesIndex = seriesKeys.indexOf(seriesKey);

  return function StackedBarShape(props: BarShapeProps) {
    const datum = (props.payload ?? {}) as Record<string, unknown>;
    const value = datum[seriesKey];
    const rect = normalizeBarRect(props);

    if (typeof value !== "number" || value === 0 || rect.height <= 0) {
      return <g />;
    }

    const isNegative = value < 0;
    const sharesSide = (key: string) => {
      const other = datum[key];
      return (
        typeof other === "number" &&
        other !== 0 &&
        other < 0 === isNegative
      );
    };
    const isOuter = !seriesKeys.slice(seriesIndex + 1).some(sharesSide);
    const isStacked = seriesKeys.slice(0, seriesIndex).some(sharesSide);
    const gap = isStacked && rect.height > stackGap * 2 ? stackGap : 0;

    return (
      <path
        className="recharts-rectangle"
        d={getBarPath(
          {
            ...rect,
            y: isNegative ? rect.y + gap : rect.y,
            height: rect.height - gap,
          },
          isNegative,
          isOuter,
        )}
        fill={props.fill}
      />
    );
  };
}
