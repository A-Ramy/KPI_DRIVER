const { chromium } = require('playwright'); const fs = require('fs');
const JS22 = fs.readFileSync('/home/user/KPI_DRIVER/webflow/native/kd-site-22.js', 'utf8');
const pages = ['/', '/services', '/services/crm', '/services/ai-suite', '/services/ai-agent', '/our-team', '/contact-us', '/book-discovery-call', '/thank-you', '/policies/privacy-policy', '/policies/terms-conditions', '/blog', '/blog-category/kpis-performance', '/post/lead-manager-vs-acquisition-manager', '/no-such-page-kd'];
async function grab(ctx, url) {
  const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(1800);
  const t = await p.evaluate(() => { const o = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) { const s = n.textContent.replace(/\s+/g, ' ').trim(); if (s && !n.parentElement.closest('script,style,noscript')) o.push(s); } return o; });
  await p.close(); return t;
}
(async () => {
  const b = await chromium.launch();
  const live = await b.newContext(); const stg = await b.newContext();
  await stg.route(/kd-site-20\.js/, r => r.fulfill({ status: 200, contentType: 'application/javascript', body: JS22 }));
  const rep = {};
  for (const pg of pages) {
    const A = await grab(live, 'https://www.kpidriver.com' + pg), B = await grab(stg, 'https://kpidriver.webflow.io' + pg + '?v=' + Date.now());
    const setA = new Set(A); const diffs = [];
    const lowA = new Map(A.map(s => [s.toLowerCase(), s]));
    for (const s of B) if (!setA.has(s)) { const m = lowA.get(s.toLowerCase()); diffs.push(m ? ['CASE', m, s] : ['OTHER', s]); }
    rep[pg] = diffs; console.log(pg, A.length, B.length, 'case', diffs.filter(d => d[0] === 'CASE').length, 'other', diffs.filter(d => d[0] === 'OTHER').length);
  }
  fs.writeFileSync('resid.json', JSON.stringify(rep, null, 1)); await b.close();
})();
