import { detectBrowserGpu } from "./support-diagnostics";

/** Set to "1" to draw every 3D scene in full whatever the device: for films, pictures and tests. */
const FULL_DETAIL_KEY = "marinara.3d.fullDetail";

export function wantsFullDetail(): boolean {
  try {
    return localStorage.getItem(FULL_DETAIL_KEY) === "1";
  } catch {
    return false;
  }
}

let software: boolean | undefined;
/** Whether the browser draws WebGL on the processor, with no graphics chip behind it: a full scene takes seconds. */
function drawsInSoftware(): boolean {
  return (software ??= /swiftshader|llvmpipe|softpipe|software|basic render/iu.test(detectBrowserGpu()));
}

/** True on a phone, a tablet, a computer with very few cores or little memory, or one whose browser draws without a
 *  graphics chip: 3D scenes draw their lighter tier. */
export function weakDevice(): boolean {
  if (typeof navigator === "undefined" || wantsFullDetail()) return false;
  const device = navigator as Navigator & { deviceMemory?: number };
  return (
    (navigator.hardwareConcurrency || 4) <= 2 ||
    (device.deviceMemory ?? 4) <= 2 ||
    /Android|iPhone|iPad|Mobi/i.test(navigator.userAgent) ||
    // an iPad calls itself a Mac
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ||
    drawsInSoftware()
  );
}
