// node batch.cjs outdir "q1" "q2" ... : one browser, a shot per query (file name = query with & -> _)
const { chromium } = require('playwright');
(async () => { const [out, ...qs] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const q of qs) { const p = await b.newPage({ viewport: { width: +(process.env.VW || 1400), height: +(process.env.VH || 900) } }); p.on('pageerror', (e) => console.log('PAGEERR', q, e.message));
    p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('CONSOLE', m.text().slice(0, 200)); });
    await p.goto('http://localhost:8790/prototypes/town3d/index.html?' + q); await p.waitForSelector('body[data-ready="1"]', { timeout: 240000 }); await p.waitForTimeout(1500);
    await p.screenshot({ path: `${out}/${q.replace(/[&=]/g, '_')}.png` }); await p.close(); console.log('ok', q); }
  await b.close(); })().catch((e) => { console.error(e); process.exit(1); });
