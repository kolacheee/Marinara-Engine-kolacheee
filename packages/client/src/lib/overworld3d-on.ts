/** Whether this browser can draw the 3D views (WebGL). The Overworld is 3D only and says so when it cannot be
 *  drawn; dungeons and combat boards fall back to their flat drawing. Asked once. */
let webgl: boolean | undefined;
export const overworld3dOn = () => {
  if (webgl === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webgl = !!(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
    } catch {
      webgl = false;
    }
  }
  return webgl;
};
