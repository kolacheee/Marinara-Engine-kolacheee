// node shots.cjs <outdir> "<query>" ...   one browser, one page per query: <outdir>/<name>.png and .txt (ASCII plan)
// name = query with & -> _ and = -> - ; env W,H (default 1280x720)
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [out, ...qs] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const q of qs) {
    const name = q.replace(/&/g, '_').replace(/=/g, '-').replace(/[^\w.,-]/g, '');
    const t0 = Date.now();
    const p = await b.newPage({ viewport: { width: +(process.env.W || 1280), height: +(process.env.H || 720) } });
    const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    try {
      await p.goto('http://localhost:8790/prototypes/dungeon3d/qc.html?' + q);
      await p.waitForSelector('body[data-ready="1"]', { timeout: 150000 });
      await p.waitForTimeout(2500);
      await p.screenshot({ path: `${out}/${name}.png` });
      fs.writeFileSync(`${out}/${name}.txt`, await p.evaluate(() => window.__qc.text));
      console.log('ok', name, ((Date.now() - t0) / 1000).toFixed(1) + 's');
    } catch (e) { console.log('FAIL', name, e.message.split('\n')[0], errs.join(' | ').slice(0, 300)); }
    await p.close();
  }
  await b.close();
})();
