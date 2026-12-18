const { chromium } = require('playwright');
(async () => {
  const w = process.argv[2];
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 400, height: 300 } });
  p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  p.on('console', (m) => { if (m.type() === 'error') console.log('ERR', m.text()); });
  await p.goto('http://localhost:8790/prototypes/overworld3d/index.html?hq=0&world=' + w);
  await p.waitForSelector('body[data-ready="1"]', { timeout: 240000 });
  console.log(JSON.stringify(await p.evaluate(() => (window.__W.tagMarks||[]).map(([t,x,z])=>[t,(x/4-3.5).toFixed(1),(z/4-3.5).toFixed(1)]))));
  await b.close();
})();
