// Shaders made in the background before a scene is seen. three.js makes a different shader for drawing to the screen than
// for drawing into a picture, and these scenes are drawn into the composer's picture first: made for the screen, they
// were all made again, at once, on the first frame that needed them (dawn in a town held for two seconds).
export function compileAhead(renderer, composer, scene, cam) {
  const was = renderer.getRenderTarget();
  renderer.setRenderTarget(composer?.renderTarget1 ?? was);
  try {
    return renderer.compileAsync(scene, cam);
  } finally {
    renderer.setRenderTarget(was);
  }
}
