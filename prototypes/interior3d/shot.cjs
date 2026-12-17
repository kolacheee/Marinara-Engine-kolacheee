// node tools/shot.cjs "<query>" out.png [w h]
const { chromium } = require('playwright');
(async () => {
  const [q, out, w = 1600, h = 900] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  p.on('console', (m) => { const t = m.text(); if (!t.includes('GPU stall')) console.log('>', t.slice(0, 300)); });
  p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8790/prototypes/interior3d/index.html?' + q);
  await p.waitForSelector('body[data-ready="1"]', { timeout: +(process.env.WAIT || 240000) });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: out });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
