// Development only: React hands every changed prop of a slow render to performance.measure, which copies them. In a long
// game that copy ran out of memory, and React stopped in the middle of its work: no menu closed until a reload (playtests
// N99 and N100, 2027-01-01). A timing nobody reads is not worth a screen.
if (import.meta.env?.DEV && typeof performance !== "undefined" && typeof performance.measure === "function") {
  const measure = performance.measure.bind(performance);
  performance.measure = ((name: string, options?: unknown, end?: string) => {
    try {
      if (!options || typeof options !== "object") return measure(name, options as string | undefined, end);
      // (the props are all in `detail`)
      const { detail: _detail, ...times } = options as PerformanceMeasureOptions;
      return measure(name, times);
    } catch {
      return undefined as unknown as PerformanceMeasure;
    }
  }) as typeof performance.measure;
}
export {};
