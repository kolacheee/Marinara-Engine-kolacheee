// node tools/eval.cjs "<query>" "<js expression using W>"
const { chromium } = require('playwright');
(async () => {
  const [q, expr] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 400, height: 300 } });
  p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8790/prototypes/overworld3d/index.html?hq=0&' + q);
  await p.waitForSelector('body[data-ready="1"]', { timeout: 240000 });
  console.log(JSON.stringify(await p.evaluate(expr), null, 0).slice(0, 4000));
  await b.close();
})();
