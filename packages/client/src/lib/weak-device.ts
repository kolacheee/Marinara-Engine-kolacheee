/** True on a phone, a tablet, or a computer with very few cores or little memory: 3D scenes draw their lighter tier. */
export function weakDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const device = navigator as Navigator & { deviceMemory?: number };
  return (
    (navigator.hardwareConcurrency || 4) <= 2 ||
    (device.deviceMemory ?? 4) <= 2 ||
    /Android|iPhone|iPad|Mobi/i.test(navigator.userAgent) ||
    // an iPad calls itself a Mac
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
  );
}
