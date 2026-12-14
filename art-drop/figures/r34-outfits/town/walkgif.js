const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 760 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.addInitScript(() => { window.PAUSE = true; localStorage.setItem('hd2d-town', '{}'); });
  await p.goto('http://localhost:8766/town-local.html');
  await p.waitForFunction(() => window.__walk && window.__walk.world, null, { timeout: 90000 });
  await p.waitForTimeout(5000); await p.evaluate(() => window.__walk.step(2));
  let i = 0;
  for (const [k, n] of [['KeyD', 13], ['KeyS', 11], ['KeyW', 11], ['KeyA', 13]]) {
    await p.evaluate((k) => window.__walk.keys.add(k), k);
    for (let j = 0; j < n; j++) { await p.evaluate(() => window.__walk.step(2, .04)); await p.waitForTimeout(120); await p.screenshot({ path: `shots/g-${String(i++).padStart(3, '0')}.png`, clip: { x: 340, y: 160, width: 600, height: 440 } }); }
    await p.evaluate((k) => window.__walk.keys.delete(k), k);
  }
  for (let j = 0; j < 22; j++) { await p.evaluate(() => window.__walk.step(3, .05)); await p.waitForTimeout(120); await p.screenshot({ path: `shots/g-${String(i++).padStart(3, '0')}.png`, clip: { x: 340, y: 160, width: 600, height: 440 } }); }
  await b.close();
})();
