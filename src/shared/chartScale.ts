const niceSteps = [1, 2, 2.5, 5, 10] as const;
const targetIntervals = 4;

/** Rounds a value range out to evenly spaced, readable axis ticks from zero. */
export function getNiceTicks(values: readonly number[]): number[] {
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);

  if (min === max) {
    return [0, 1];
  }

  const rawStep = (max - min) / targetIntervals;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step =
    niceSteps.find((candidate) => candidate * magnitude >= rawStep * 0.999)! *
    magnitude;
  const first = Math.floor(min / step);
  const last = Math.ceil(max / step);

  return Array.from({ length: last - first + 1 }, (_, index) =>
    Number(((first + index) * step).toPrecision(12)),
  );
}
