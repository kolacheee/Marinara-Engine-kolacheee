const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 760 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.addInitScript(() => { window.PAUSE = true; localStorage.setItem('hd2d-town', '{}'); });
  await p.goto('http://localhost:8766/town-local.html');
  await p.waitForFunction(() => window.__walk && window.__walk.world, null, { timeout: 90000 });
  await p.waitForTimeout(5000);
  await p.evaluate(() => { const W = window.__walk.world; W.folk.forEach(F => { F.m.visible = false; F.sh.visible = false; }); W.party.forEach((C, j) => C.pos.set(27.5 + j * .6, 25.5)); W.trail = []; window.__walk.step(30); });
  await p.waitForTimeout(500); await p.screenshot({ path: 'shots/crowd.png' });
  for (let i = 0; i < (+process.argv[2] || 44); i++) { await p.evaluate(() => window.__walk.step(2, .04)); await p.waitForTimeout(120); await p.screenshot({ path: `shots/c-${String(i).padStart(3, '0')}.png`, clip: { x: 240, y: 100, width: 800, height: 440 } }); }
  await b.close();
})();
