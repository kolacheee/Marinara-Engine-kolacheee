import base from "./playwright.config.js";
// Cloud-only (untracked): WebGL through SwiftShader for the 3D views.
const use = { ...(base.use ?? {}), launchOptions: { args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-audio-output", "--mute-audio"] } };
export default { ...base, use, projects: (base.projects ?? []).map((p) => ({ ...p, use: { ...p.use, ...use } })) };
