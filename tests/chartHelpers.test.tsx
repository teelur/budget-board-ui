import { render } from "@testing-library/react";
import type { BarShapeProps } from "recharts";
import { describe, expect, it } from "vitest";
import { createStackedBarShape, getBarPath } from "../src/shared/chartBars";
import { getNiceTicks } from "../src/shared/chartScale";

function renderPath(
  seriesKey: string,
  payload: Record<string, number>,
  rect = { x: 0, y: 0, width: 40, height: 100 },
) {
  const Shape = createStackedBarShape(["cash", "stocks", "debt"], seriesKey);
  const { container } = render(
    <svg>
      <Shape {...({ ...rect, payload } as unknown as BarShapeProps)} />
    </svg>,
  );
  return container.querySelector("path")?.getAttribute("d");
}

describe("getNiceTicks", () => {
  it.each([
    [[1800, 2600, 2130], [0, 1000, 2000, 3000]],
    [[120, -40, 160], [-50, 0, 50, 100, 150, 200]],
    [[-300, -900], [-1000, -750, -500, -250, 0]],
    [[0.1, 0.3], [0, 0.1, 0.2, 0.3]],
    [[0], [0, 1]],
    [[], [0, 1]],
  ])("covers %j with round ticks", (values, expected) => {
    expect(getNiceTicks(values)).toEqual(expected);
  });
});

describe("stacked bar shapes", () => {
  it("rounds only the outermost bar on each side of zero", () => {
    const payload = { cash: 10, stocks: 20, debt: -5 };

    expect(renderPath("cash", payload)).not.toContain("Q");
    expect(renderPath("stocks", payload)).toContain("Q");
    expect(renderPath("debt", payload)).toContain("Q");
  });

  it("rounds an inner series when nothing is stacked beyond it", () => {
    expect(renderPath("cash", { cash: 10, stocks: 0, debt: -5 })).toContain(
      "Q",
    );
  });

  it("separates touching bars and handles negative heights", () => {
    expect(renderPath("stocks", { cash: 10, stocks: 20 })).toContain("V98");
    expect(
      renderPath(
        "debt",
        { debt: -5 },
        { x: 0, y: 100, width: 40, height: -100 },
      ),
    ).toBe(
      getBarPath({ x: 0, y: 0, width: 40, height: 100 }, true),
    );
  });

  it("draws nothing for empty values", () => {
    expect(renderPath("cash", { cash: 0 })).toBeUndefined();
  });
});
