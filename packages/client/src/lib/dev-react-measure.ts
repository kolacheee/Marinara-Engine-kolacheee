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
// React compares every changed prop of every render for its "Components" timing track, whether anybody records or not. At
// the start of a game's next session, with seven hundred chats in the list and thirty tabs open, those comparisons took
// 14 GB and the page crashed (N104, 2027-01-02). Without console.timeStamp React keeps no such track.
if (import.meta.env?.DEV && typeof console !== "undefined") (console as { timeStamp?: unknown }).timeStamp = undefined;
export {};
